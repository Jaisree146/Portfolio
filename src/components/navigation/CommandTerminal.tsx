import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CornerDownLeft, Sparkles, Terminal, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { NAV_ITEMS, scrollToSection } from './navItems';

interface CommandTerminalProps {
  open: boolean;
  onClose: () => void;
  onOpenProject: (projectId: string) => void;
  onToggleTheme: () => void;
  onToggleOverclock: () => void;
  overclocked: boolean;
}

interface LogLine {
  id: number;
  kind: 'input' | 'output' | 'accent';
  text: string;
}

const INITIAL_LOGS: LogLine[] = [
  {
    id: 1,
    kind: 'accent',
    text: 'DEVELOPER UNIVERSE // COMMAND CONSOLE v2.8',
  },
  {
    id: 2,
    kind: 'output',
    text: 'Type "help" for commands, or navigate directly (e.g. "goto projects", "open civicpulse", "whoami").',
  },
];

export const CommandTerminal: React.FC<CommandTerminalProps> = ({
  open,
  onClose,
  onOpenProject,
  onToggleTheme,
  onToggleOverclock,
  overclocked,
}) => {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState<LogLine[]>(INITIAL_LOGS);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef(10);

  useEffect(() => {
    if (open) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(id);
    }
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const pushLog = (kind: LogLine['kind'], text: string) => {
    counterRef.current += 1;
    setLogs((prev) => [...prev, { id: counterRef.current, kind, text }]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const cmd = trimmed.toLowerCase();
    pushLog('input', `jaisree@universe:~$ ${trimmed}`);

    if (cmd === 'help' || cmd === '?') {
      pushLog(
        'output',
        [
          'Available commands:',
          '  goto <section>   → universe | about | projects | lab | journey | skills | contact',
          '  open <project>   → civicpulse | careerforge | wiperecov | movie-booking-system | hiremind',
          '  whoami           → print developer identity summary',
          '  ls               → list sections & featured systems',
          '  theme            → toggle dark / light observatory mode',
          '  overclock        → secret visual frequency shift',
          '  clear            → reset terminal buffer',
          '  exit             → close console',
        ].join('\n')
      );
      return;
    }

    if (cmd === 'whoami') {
      pushLog(
        'output',
        `${PROFILE.name} — ${PROFILE.role}\n${PROFILE.education}, ${PROFILE.institution} (${PROFILE.graduation})\n${PROFILE.location}`
      );
      return;
    }

    if (cmd === 'ls') {
      pushLog(
        'output',
        `SECTIONS: ${NAV_ITEMS.map((n) => n.id).join('  ')}\nPROJECTS: ${PROJECTS.map((p) => p.id).join('  ')}`
      );
      return;
    }

    if (cmd === 'clear') {
      setLogs(INITIAL_LOGS);
      return;
    }

    if (cmd === 'exit' || cmd === 'quit') {
      onClose();
      return;
    }

    if (cmd === 'theme' || cmd === 'toggle theme') {
      onToggleTheme();
      pushLog('accent', 'Theme polarity switched.');
      return;
    }

    if (cmd === 'overclock' || cmd === 'sudo' || cmd === 'matrix' || cmd === 'secret') {
      onToggleOverclock();
      pushLog(
        'accent',
        !overclocked
          ? '⚡ EASTER EGG UNLOCKED: Quantum Overclock mode engaged.'
          : 'Returning orbital palette to nominal frequency.'
      );
      return;
    }

    if (cmd.startsWith('goto ') || cmd.startsWith('cd ')) {
      const target = cmd.replace(/^(goto|cd)\s+/, '').trim();
      const matched = NAV_ITEMS.find(
        (n) => n.id === target || n.label.toLowerCase() === target
      );
      if (matched) {
        pushLog('accent', `Navigating to sector [${matched.code}] ${matched.label}...`);
        scrollToSection(matched.id);
        window.setTimeout(onClose, 260);
      } else {
        pushLog('output', `Unknown sector "${target}". Try: ${NAV_ITEMS.map((n) => n.id).join(', ')}`);
      }
      return;
    }

    if (cmd.startsWith('open ')) {
      const target = cmd.replace(/^open\s+/, '').trim();
      const matched = PROJECTS.find(
        (p) => p.id === target || p.title.toLowerCase().includes(target)
      );
      if (matched) {
        pushLog('accent', `Opening dossier: ${matched.title} (${matched.code})...`);
        onClose();
        window.setTimeout(() => onOpenProject(matched.id), 140);
      } else {
        pushLog('output', `Project "${target}" not found. Try: civicpulse, careerforge, wiperecov, movie-booking-system, hiremind`);
      }
      return;
    }

    const directNav = NAV_ITEMS.find((n) => n.id === cmd);
    if (directNav) {
      pushLog('accent', `Jumping to ${directNav.label}...`);
      scrollToSection(directNav.id);
      window.setTimeout(onClose, 260);
      return;
    }

    pushLog('output', `Command not recognized: "${trimmed}". Type "help" for available commands.`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const quickCommands = ['whoami', 'open civicpulse', 'open movie-booking-system', 'open hiremind', 'overclock'];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-void/75 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Developer Universe Command Terminal"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl border border-line-strong bg-[#0a071a]/95 text-[#f4f3ff] shadow-2xl overflow-hidden"
          >
            {/* Title bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.03]">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-signal/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-signal/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-signal/80" />
                <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#b9b5d6]">
                  <Terminal className="h-3.5 w-3.5 text-azure-core" />
                  universe-shell — interactive navigation
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="h-7 w-7 rounded-lg flex items-center justify-center text-[#b9b5d6] hover:bg-white/10 hover:text-white"
                aria-label="Close terminal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Output area */}
            <div className="h-64 sm:h-72 overflow-y-auto px-4 py-4 font-mono text-xs sm:text-[13px] leading-relaxed space-y-2.5">
              {logs.map((line) => (
                <pre
                  key={line.id}
                  className={`whitespace-pre-wrap break-words font-mono ${
                    line.kind === 'input'
                      ? 'text-azure-glow'
                      : line.kind === 'accent'
                      ? 'text-emerald-signal'
                      : 'text-[#d3cff0]'
                  }`}
                >
                  {line.text}
                </pre>
              ))}
              <div ref={endRef} />
            </div>

            {/* Quick actions */}
            <div className="px-4 py-2 border-t border-white/10 bg-white/[0.02] flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#847fa8] mr-1">
                <Sparkles className="h-3 w-3 text-violet-glow" />
                Quick:
              </span>
              {quickCommands.map((qc) => (
                <button
                  key={qc}
                  type="button"
                  onClick={() => runCommand(qc)}
                  className="px-2 py-1 rounded-md border border-white/10 bg-white/[0.04] font-mono text-[11px] text-[#d3cff0] hover:border-azure-core/50 hover:text-white transition-colors"
                >
                  {qc}
                </button>
              ))}
            </div>

            {/* Input bar */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 px-4 py-3 border-t border-white/10 bg-black/30"
            >
              <span className="font-mono text-xs text-violet-glow shrink-0">~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='Type a command (try "help")...'
                className="flex-1 bg-transparent text-sm font-mono text-white placeholder:text-[#6f6a94] focus:outline-none min-w-0"
                autoComplete="off"
                spellCheck={false}
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-violet-core/25 border border-violet-glow/40 font-mono text-[11px] text-white hover:bg-violet-core/40"
                aria-label="Execute command"
              >
                Run
                <CornerDownLeft className="h-3 w-3" />
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
