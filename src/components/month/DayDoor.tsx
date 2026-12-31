import { motion } from 'framer-motion';
import type { MonthTheme } from '../../config/monthThemes';
import type { DoorStatus } from '../../types/practice';
import { DoorSvg } from '../decorations/DoorSvg';

type Props = {
  day: number;
  status: DoorStatus;
  theme: MonthTheme;
  onClick: () => void;
};

const statusLabel: Record<DoorStatus, string> = {
  completed: 'completed',
  skipped: 'skipped',
  available: 'available today',
  locked: 'locked',
};

export function DayDoor({ day, status, theme, onClick }: Props) {
  const isAvailable = status === 'available';
  const isCompleted = status === 'completed';

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -4, scale: 1.045 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
      className={`group relative aspect-[4/5] w-full rounded-2xl p-1.5 outline-none ring-[var(--pink)] transition-shadow duration-300 focus-visible:ring-2 sm:p-2 ${
        isAvailable
          ? 'bg-white/62 shadow-[0_6px_18px_rgba(120,88,68,0.12)]'
          : isCompleted
            ? 'bg-white/48 shadow-[0_4px_14px_rgba(120,88,68,0.09)]'
            : 'bg-white/34 shadow-sm'
      }`}
      aria-label={`Day ${day}, ${statusLabel[status]}`}
    >
      {/* soft pastel hover glow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${theme.accentSoft} 0%, transparent 74%)`,
          boxShadow: `0 10px 24px -6px ${theme.accent}66, 0 0 0 1px rgba(255,255,255,0.85) inset`,
        }}
      />

      {/* subtle fairy-tale hover sparkles */}
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="pointer-events-none absolute -right-0.5 top-1 h-3 w-3 scale-50 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-95"
      >
        <path
          d="M8 1 C8.7 4.9 11.1 7.3 15 8 C11.1 8.7 8.7 11.1 8 15 C7.3 11.1 4.9 8.7 1 8 C4.9 7.3 7.3 4.9 8 1Z"
          fill="#F9DE82"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="pointer-events-none absolute bottom-2 left-0.5 h-2.5 w-2.5 scale-50 opacity-0 transition-all delay-75 duration-300 group-hover:scale-100 group-hover:opacity-90"
      >
        <path
          d="M8 1 C8.7 4.9 11.1 7.3 15 8 C11.1 8.7 8.7 11.1 8 15 C7.3 11.1 4.9 8.7 1 8 C4.9 7.3 7.3 4.9 8 1Z"
          fill="#FFFFFF"
        />
      </svg>

      <div className="relative z-10 h-full w-full">
        <DoorSvg
          status={status}
          day={day}
          frame={theme.doorFrame}
          panel={theme.doorPanel}
          openColor={theme.doorOpen}
          motif={theme.motif}
          accent={theme.accent}
        />
      </div>
    </motion.button>
  );
}
