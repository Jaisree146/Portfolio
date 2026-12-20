import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LayerHead, Split, Fade } from '../components/motion';

type Mode = 'lock' | 'race';
type Seat = 'free' | 'held' | 'booked' | 'double';
type Lane = { text: string; res?: string; tone?: 'ok' | 'bad' | 'wait' };
type Line = { c: string; t: string };
type Step = { at: number; log?: Line[]; a?: Lane; b?: Lane; seat?: Seat; verdict?: React.ReactNode };

const COLS = 12;
const ROWS = 6;
const GAPS = new Set([2, 9]);
const TARGET = 2 * COLS + 4; // row C, seat 4
const TAKEN = new Set([0, 4, 5, 13, 18, 19, 20, 30, 31, 40, 43, 47, 52, 55, 56, 63, 66, 70]);

const A = (t: string): Line => ({ c: 'lg-a', t: `thread-A  ${t}` });
const B = (t: string): Line => ({ c: 'lg-b', t: `thread-B  ${t}` });
const Q = (t: string): Line => ({ c: 'lg-sql', t: `  ${t}` });

const SCRIPTS: Record<Mode, Step[]> = {
  lock: [
    { at: 0, log: [A('POST /bookings {seat:"C4", show:42}'), B('POST /bookings {seat:"C4", show:42}')], a: { text: 'request in flight' }, b: { text: 'request in flight' } },
    { at: 500, log: [Q("A ▸ SELECT * FROM seats WHERE id='C4' FOR UPDATE"), { c: 'lg-ok', t: '  A ▸ row lock acquired' }], a: { text: 'holds the row lock', res: 'LOCKED', tone: 'wait' }, seat: 'held' },
    { at: 850, log: [Q("B ▸ SELECT * FROM seats WHERE id='C4' FOR UPDATE"), { c: 'lg-dim', t: '  B ▸ blocked… waiting on A' }], b: { text: 'blocked on lock', res: 'WAITING', tone: 'wait' } },
    { at: 1800, log: [Q("A ▸ UPDATE seats SET status='BOOKED'"), Q('A ▸ INSERT INTO bookings … ; COMMIT')], a: { text: 'transaction committed', res: '201 Created', tone: 'ok' }, seat: 'booked' },
    { at: 2100, log: [{ c: 'lg-ok', t: '  A ▸ kafka ← booking.confirmed (p0, offset 1287)' }] },
    { at: 2450, log: [Q('B ▸ lock acquired → status = BOOKED'), Q('B ▸ ROLLBACK'), { c: 'lg-err', t: 'thread-B  409 Conflict  SEAT_ALREADY_BOOKED' }], b: { text: 'rolled back cleanly', res: '409 Conflict', tone: 'bad' } },
    { at: 2750, verdict: <><b>One seat, one ticket.</b> Pessimistic row-level locking serialised both transactions; the loser gets a clean 409 instead of a ghost booking.</> },
  ],
  race: [
    { at: 0, log: [A('POST /bookings {seat:"C4", show:42}'), B('POST /bookings {seat:"C4", show:42}')], a: { text: 'request in flight' }, b: { text: 'request in flight' } },
    { at: 500, log: [Q("A ▸ SELECT status FROM seats WHERE id='C4'  → AVAILABLE")], a: { text: 'reads AVAILABLE' } },
    { at: 700, log: [Q("B ▸ SELECT status FROM seats WHERE id='C4'  → AVAILABLE")], b: { text: 'reads AVAILABLE' } },
    { at: 1500, log: [Q("A ▸ UPDATE seats SET status='BOOKED'; COMMIT")], a: { text: 'committed', res: '201 Created', tone: 'ok' }, seat: 'booked' },
    { at: 1800, log: [Q("B ▸ UPDATE seats SET status='BOOKED'; COMMIT"), { c: 'lg-err', t: '  !! 2 bookings reference seat C4' }], b: { text: 'committed', res: '201 Created', tone: 'ok' }, seat: 'double' },
    { at: 2150, verdict: <><b>Two people, one seat, two paid tickets.</b> Check-then-act without a lock is the classic race condition. Switch to <b>row lock</b> and fire again.</> },
  ],
};

const RETRY: Step[] = [
  { at: 0, log: [{ c: 'lg-dim', t: '— network blip: client retries thread-A —' }, A('POST /bookings  Idempotency-Key: 7f3c-a91e')], a: { text: 'retrying…', res: 'RETRY', tone: 'wait' } },
  { at: 550, log: [Q("A ▸ SELECT response FROM idempotency_keys WHERE key='7f3c-a91e'  → HIT")] },
  { at: 900, log: [{ c: 'lg-ok', t: 'thread-A  201 Created (replayed) — no new row, no double charge' }], a: { text: 'cached response replayed', res: '201 · replay', tone: 'ok' }, verdict: <><b>Retries are safe.</b> An idempotency key makes the same request return the same result — never a second booking.</> },
];

export const Transaction: React.FC = () => {
  const [mode, setMode] = useState<Mode>('race');
  const [log, setLog] = useState<Line[]>([{ c: 'lg-dim', t: '$ two threads will try to book seat C4 at the same instant' }]);
  const [a, setA] = useState<Lane>({ text: 'idle' });
  const [b, setB] = useState<Lane>({ text: 'idle' });
  const [seat, setSeat] = useState<Seat>('free');
  const [verdict, setVerdict] = useState<React.ReactNode>(null);
  const [running, setRunning] = useState(false);
  const [ran, setRan] = useState<Mode | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const play = (steps: Step[], fresh: boolean, m: Mode | null) => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (fresh) {
      setLog([{ c: 'lg-dim', t: `$ ./load-test --threads=2 --strategy=${mode === 'lock' ? 'PESSIMISTIC_WRITE' : 'NONE'}` }]);
      setA({ text: '…' });
      setB({ text: '…' });
      setSeat('free');
    }
    setVerdict(null);
    setRunning(true);
    const end = steps[steps.length - 1].at;
    for (const s of steps) {
      timers.current.push(
        window.setTimeout(() => {
          if (s.log) setLog((l) => [...l, ...s.log!]);
          if (s.a) setA(s.a);
          if (s.b) setB(s.b);
          if (s.seat) setSeat(s.seat);
          if (s.verdict) setVerdict(s.verdict);
          if (s.at === end) {
            setRunning(false);
            setRan(m);
          }
        }, s.at)
      );
    }
  };

  return (
    <section className="layer pad" id="transaction">
      <LayerHead num="L03" name="BookingService" ann="@Transactional(isolation = READ_COMMITTED)" />
      <Split className="h2" text="Two users. One seat. / *Zero* double bookings." />
      <Fade delay={0.15}>
        <p className="lead" style={{ marginTop: 30, maxWidth: '52ch' }}>
          The hardest moment in a ticketing backend is when two people hit "Book" on the same seat. Here's a replay of how
          my Booking Service handles it. Run it unsafe first, then with row locking.
        </p>
      </Fade>

      <div className="tx">
        <Fade>
          <div className="controls">
            <div className="seg" role="radiogroup" aria-label="Locking strategy">
              {(['race', 'lock'] as Mode[]).map((m) => (
                <button key={m} className={mode === m ? 'on' : ''} onClick={() => setMode(m)} disabled={running} role="radio" aria-checked={mode === m} style={{ position: 'relative' }}>
                  {mode === m && <motion.span layoutId="segbg" className="bg" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                  <span>{m === 'race' ? 'no lock' : 'row lock'}</span>
                </button>
              ))}
            </div>
            <button className="fire" onClick={() => play(SCRIPTS[mode], true, mode)} disabled={running}>
              {running ? 'running…' : 'Fire 2 requests'} <span aria-hidden>→</span>
            </button>
          </div>

          <div className="screen-arc" />
          <div className="screen-lbl">SCREEN</div>
          <div className="seats">
            {Array.from({ length: ROWS * COLS }, (_, i) => {
              const col = i % COLS;
              if (GAPS.has(col)) return <div key={i} className="seat gap" />;
              const isT = i === TARGET;
              const cls = isT ? `target ${seat === 'free' ? '' : seat}` : TAKEN.has(i) ? 'taken' : '';
              return (
                <motion.div
                  key={i}
                  className={`seat ${cls}`}
                  initial={{ opacity: 0, scale: 0.4 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  animate={isT && seat !== 'free' ? { scale: [1, 1.35, 1] } : undefined}
                  transition={{ delay: isT && seat !== 'free' ? 0 : (i % COLS) * 0.025 + Math.floor(i / COLS) * 0.04, duration: 0.4 }}
                >
                  {isT && <span className="tag">C4</span>}
                </motion.div>
              );
            })}
          </div>

          <div className="who">
            {([['customer A', a], ['customer B', b]] as const).map(([w, l]) => (
              <div key={w}>
                {w} — {l.text}
                <AnimatePresence mode="wait">
                  {l.res && (
                    <motion.div key={l.res} className={`res ${l.tone}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                      {l.res}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
          <div className="verdict">{verdict ?? 'Pick a strategy and fire. Watch the SQL on the right.'}</div>
          {ran === 'lock' && !running && (
            <button className="retry" onClick={() => play(RETRY, false, 'lock')}>
              ↻ retry customer A with the same Idempotency-Key
            </button>
          )}
        </Fade>

        <Fade delay={0.1}>
          <div className="term" aria-live="polite">
            <div className="hd">BOOKING-SERVICE · POSTGRES · KAFKA</div>
            {log.map((l, i) => (
              <motion.div key={i} className={l.c} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
                {l.t}
              </motion.div>
            ))}
          </div>
        </Fade>
      </div>
    </section>
  );
};
