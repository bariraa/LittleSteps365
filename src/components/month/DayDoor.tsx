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
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -3, scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className="aspect-[4/5] w-full rounded-2xl bg-white/35 p-1.5 shadow-sm outline-none ring-[var(--pink)] transition focus-visible:ring-2 sm:p-2"
      aria-label={`Day ${day}, ${statusLabel[status]}`}
    >
      <DoorSvg
        status={status}
        day={day}
        frame={theme.doorFrame}
        panel={theme.doorPanel}
        openColor={theme.doorOpen}
      />
    </motion.button>
  );
}
