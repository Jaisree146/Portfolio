import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Endpoint, Reveal } from '../components/ui';

type Mode = 'lock' | 'nolock';
type SeatState = 'free' | 'held' | 'booked' | 'double';
type Lane = { text: string; res?: string; tone?: 'ok' | 'bad' | 'wait' };
type Line = { cls: string; text: string };
type Step = {
  at: number;
  log?: Line[];
  a?: Lane;
  b?: Lane;
  seat?: SeatState;
  verdict?: { tone: 'good' | 'bad'; text: string };
};

const ROWS = 'ABCD';
const COLS = 10;
const TARGET = 2 * COLS + 3; // C4
const TAKEN = new Set([1, 2, 7, 12, 15, 16, 28, 31, 33, 34, 38]);

const A = (t: string): Line => ({ cls: 'lg-a', text: `[thread-A] ${t}` });
const B = (t: string): Line => ({ cls: 'lg-b', text: `[thread-B] ${t}` });
const SQL = (who: 'A' | 'B', t: string): Line => ({ cls: 'lg-sql', text: `  ${who} ▸ ${t}` });

const SCRIPTS: Record<Mode, Step[]> = {
  lock: [
    { at: 0, log: [A('POST /api/v1/bookings {"seat":"C4","show":42}'), B('POST /api/v1/bookings {"seat":"C4","show":42}')], a: { text: 'request sent' }, b: { text: 'request sent' } },
    { at: 450, log: [SQL('A', 'BEGIN; SELECT * FROM seats WHERE id=\'C4\' FOR UPDATE;'), { cls: 'lg-ok', text: '  A ▸ row lock acquired ✔' }], a: { text: 'holds row lock', res: 'LOCKED', tone: 'wait' }, seat: 'held' },
    { at: 750, log: [SQL('B', 'BEGIN; SELECT * FROM seats WHERE id=\'C4\' FOR UPDATE;'), { cls: 'lg-dim', text: '  B ▸ waiting for row lock held by A …' }], b: { text: 'blocked on lock', res: 'WAITING', tone: 'wait' } },
    { at: 1700, log: [SQL('A', "status = AVAILABLE → UPDATE seats SET status='BOOKED';"), SQL('A', 'INSERT INTO bookings(...); COMMIT;')], a: { text: 'committed', res: '201 Created', tone: 'ok' }, seat: 'booked' },
    { at: 2000, log: [{ cls: 'lg-ok', text: '  A ▸ kafka.send("booking.confirmed", C4) → partition 0 offset 1287' }] },
    { at: 2350, log: [SQL('B', 'lock acquired → status = BOOKED'), SQL('B', 'ROLLBACK;'), { cls: 'lg-err', text: '[thread-B] 409 Conflict {"error":"SEAT_ALREADY_BOOKED"}' }], b: { text: 'rolled back safely', res: '409 Conflict', tone: 'bad' } },
    { at: 2650, verdict: { tone: 'good', text: 'Exactly one ticket for C4. Pessimistic row-level locking serialised the two transactions, and the loser got a clean 409 instead of a ghost booking.' } },
  ],
  nolock: [
    { at: 0, log: [A('POST /api/v1/bookings {"seat":"C4","show":42}'), B('POST /api/v1/bookings {"seat":"C4","show":42}')], a: { text: 'request sent' }, b: { text: 'request sent' } },
    { at: 450, log: [SQL('A', "SELECT status FROM seats WHERE id='C4';  → AVAILABLE")], a: { text: 'reads AVAILABLE' } },
    { at: 620, log: [SQL('B', "SELECT status FROM seats WHERE id='C4';  → AVAILABLE")], b: { text: 'reads AVAILABLE' } },
    { at: 1400, log: [SQL('A', "UPDATE seats SET status='BOOKED'; INSERT booking; COMMIT;")], a: { text: 'committed', res: '201 Created', tone: 'ok' }, seat: 'booked' },
    { at: 1700, log: [SQL('B', "UPDATE seats SET status='BOOKED'; INSERT booking; COMMIT;"), { cls: 'lg-err', text: '  !! two bookings now reference seat C4' }], b: { text: 'committed', res: '201 Created', tone: 'ok' }, seat: 'double' },
    { at: 2050, verdict: { tone: 'bad', text: 'Race condition: two customers, one seat, two paid tickets. Check-then-act without a lock is exactly the bug her Booking Service is built to prevent. Switch to "row lock" and run it again.' } },
  ],
};

const IDEMPOTENT: Step[] = [
  { at: 0, log: [{ cls: 'lg-dim', text: '— network flake: client retries thread-A —' }, A('POST /api/v1/bookings  Idempotency-Key: 7f3c-a91e')], a: { text: 'retry sent', res: 'RETRY', tone: 'wait' } },
  { at: 500, log: [SQL('A', "SELECT response FROM idempotency_keys WHERE key='7f3c-a91e'; → HIT")] },
  { at: 850, log: [{ cls: 'lg-ok', text: '[thread-A] 201 Created (replayed) — no new row, no double charge' }], a: { text: 'replayed cached response', res: '201 (replay)', tone: 'ok' }, verdict: { tone: 'good', text: 'Idempotency keys make retries safe: same request, same response, no duplicate booking or payment.' } },
];

export const RaceDemo: React.FC = () => {
  const [mode, setMode] = useState<Mode>('lock');
  const [log, setLog] = useState<Line[]>([{ cls: 'lg-dim', text: '$ ready. two threads will try to book seat C4 at the same instant.' }]);
  const [a, setA] = useState<Lane>({ text: 'idle' });
  const [b, setB] = useState<Lane>({ text: 'idle' });
  const [seat, setSeat] = useState<SeatState>('free');
  const [verdict, setVerdict] = useState<Step['verdict']>();
  const [running, setRunning] = useState(false);
  const [ran, setRan] = useState<Mode | null>(null);
  const timers = useRef<number[]>([]);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' });
  }, [log]);

  const play = (steps: Step[], reset: boolean, m: Mode | null) => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (reset) {
      setLog([{ cls: 'lg-dim', text: `$ run --mode=${mode === 'lock' ? 'pessimistic-lock' : 'no-lock'} --threads=2` }]);
      setA({ text: '…' });
      setB({ text: '…' });
      setSeat('free');
    }
    setVerdict(undefined);
    setRunning(true);
    const last = steps[steps.length - 1].at;
    steps.forEach((s) => {
      timers.current.push(
        window.setTimeout(() => {
          if (s.log) setLog((l) => [...l, ...s.log!]);
          if (s.a) setA(s.a);
          if (s.b) setB(s.b);
          if (s.seat) setSeat(s.seat);
          if (s.verdict) setVerdict(s.verdict);
          if (s.at === last) {
            setRunning(false);
            if (m) setRan(m);
          }
        }, s.at)
      );
    });
  };

  const seatClass = (i: number) => {
    if (i === TARGET) return `seat target ${seat === 'free' ? '' : seat}`;
    return `seat ${TAKEN.has(i) ? 'taken' : ''}`;
  };

  return (
    <section id="lock-demo">
      <div className="wrap">
        <Endpoint verb="PUT" path="/api/v1/bookings/concurrency-test" status="live demo" />
        <Reveal>
          <h2 className="h2">
            Two users. One seat. <em>Zero</em> double bookings.
          </h2>
          <p className="lede">
            The hardest part of a ticketing backend is the moment two people click "Book" on the same seat. This is a
            replay of how her Booking Service handles it — run it with and without row-level locking.
          </p>
        </Reveal>

        <div className="race">
          <Reveal className="panel race-ctrl">
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <div className="toggle" role="radiogroup" aria-label="Locking strategy">
                <button className={mode === 'lock' ? 'on' : ''} onClick={() => setMode('lock')} disabled={running} role="radio" aria-checked={mode === 'lock'}>
                  🔒 row lock
                </button>
                <button className={mode === 'nolock' ? 'on' : ''} onClick={() => setMode('nolock')} disabled={running} role="radio" aria-checked={mode === 'nolock'}>
                  ⚠ no lock
                </button>
              </div>
              <button className="btn btn-primary btn-sm" disabled={running} onClick={() => play(SCRIPTS[mode], true, mode)}>
                {running ? 'running…' : '▶ Fire 2 requests'}
              </button>
            </div>

            <div>
              <div className="screen">SCREEN</div>
              <div style={{ height: 14 }} />
              <div className="seats" aria-label="Seat map, target seat C4">
                {Array.from({ length: ROWS.length * COLS }, (_, i) => (
                  <motion.div
                    key={i}
                    className={seatClass(i)}
                    title={`${ROWS[Math.floor(i / COLS)]}${(i % COLS) + 1}`}
                    animate={i === TARGET && seat !== 'free' ? { scale: [1, 1.25, 1] } : {}}
                    transition={{ duration: 0.4 }}
                  />
                ))}
              </div>
            </div>

            <div className="lanes">
              {[['Customer A', a], ['Customer B', b]].map(([who, l]) => {
                const lane = l as Lane;
                return (
                  <div className="lane" key={who as string}>
                    <div className="who">{who as string}</div>
                    <div>{lane.text}</div>
                    <AnimatePresence mode="wait">
                      {lane.res && (
                        <motion.div key={lane.res} className={`res ${lane.tone}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
                          {lane.res}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className={`verdict ${verdict?.tone ?? ''}`}>
              {verdict?.text ?? 'Pick a strategy and fire the requests. Watch the SQL on the right.'}
            </div>
            {ran === 'lock' && !running && (
              <button className="btn btn-ghost btn-sm" style={{ alignSelf: 'flex-start' }} onClick={() => play(IDEMPOTENT, false, null)}>
                ↻ Retry A with same Idempotency-Key
              </button>
            )}
          </Reveal>

          <Reveal delay={0.1} className="panel console">
            <div className="console-bar">
              <i /> <i /> <i />
              <span>booking-service · postgres · kafka</span>
            </div>
            <div className="console-log" ref={logRef} aria-live="polite">
              {log.map((l, i) => (
                <motion.div key={i} className={l.cls} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}>
                  {l.text}
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
