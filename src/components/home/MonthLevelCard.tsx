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
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.35 }}
    >
      <Link
        to={`/month/${theme.month}`}
        className="group relative block overflow-hidden rounded-[1.75rem] border border-white/70 p-4 shadow-[var(--shadow)] transition hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(120,90,70,0.16)] sm:p-5"
        style={{
          background: `linear-gradient(160deg, ${theme.accentSoft} 0%, #fffdf9 55%, ${theme.skyTo} 100%)`,
        }}
      >
        <MotifCluster motif={theme.motif} className="opacity-80" />
        <div className="relative z-10">
          <div className="mb-6 flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--ink-soft)]">
                Level {theme.month}
              </p>
              <h2 className="mt-1 text-2xl text-[var(--ink)]">{theme.name}</h2>
              <p className="mt-1 text-sm font-semibold" style={{ color: theme.doorFrame }}>
                {theme.theme}
              </p>
            </div>
            <span
              className="rounded-full px-3 py-1 text-xs font-bold text-white shadow-sm"
              style={{ background: theme.accent }}
            >
              {completed}/{total}
            </span>
          </div>

          <div className="h-2.5 overflow-hidden rounded-full bg-white/70">
            <motion.div
              className="h-full rounded-full"
              style={{ background: theme.accent }}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ delay: 0.15 + index * 0.03, duration: 0.5 }}
            />
          </div>
          <p className="mt-2 text-xs font-semibold text-[var(--ink-soft)]">
            {progress}% of doors opened
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
