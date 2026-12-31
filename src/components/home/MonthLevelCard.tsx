import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { MonthTheme } from '../../config/monthThemes';
import { MotifCluster } from '../decorations/motifs';

type Props = {
  theme: MonthTheme;
  completed: number;
  total: number;
  index: number;
};

export function MonthLevelCard({ theme, completed, total, index }: Props) {
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <motion.div
      className="h-full"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.35 }}
    >
      <Link
        to={`/month/${theme.month}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/75 p-5 shadow-[var(--shadow)] transition hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(120,90,70,0.16)]"
        style={{
          background: `linear-gradient(160deg, ${theme.accentSoft} 0%, #fffdf9 55%, ${theme.skyTo} 100%)`,
        }}
      >
        <MotifCluster motif={theme.motif} className="opacity-80" />
        <div className="relative z-10 flex h-full flex-col justify-between gap-6">
          <div className="flex items-start justify-between gap-2.5">
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-soft)]">
                Level {theme.month}
              </p>
              <h2 className="mt-1 text-2xl leading-tight text-[var(--ink)]">{theme.name}</h2>
              <p className="mt-1 text-sm font-semibold leading-snug" style={{ color: theme.doorFrame }}>
                {theme.theme}
              </p>
            </div>
            <span
              className="shrink-0 rounded-full px-3 py-1 text-xs font-bold tabular-nums text-white shadow-sm"
              style={{ background: theme.accent }}
            >
              {completed}/{total}
            </span>
          </div>

          <div>
            <div className="h-2.5 overflow-hidden rounded-full bg-white/75">
              <motion.div
                className="h-full rounded-full"
                style={{ background: theme.accent }}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ delay: 0.15 + index * 0.03, duration: 0.5 }}
              />
            </div>
            <p className="mt-2 text-xs font-semibold tabular-nums text-[var(--ink-soft)]">
              {progress}% of doors opened
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
