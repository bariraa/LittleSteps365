import type { MonthTheme } from '../../config/monthThemes';
import { MotifCluster } from '../decorations/motifs';
import type { ReactNode } from 'react';

type Props = {
  theme: MonthTheme;
  children: ReactNode;
};

export function MonthScene({ theme, children }: Props) {
  return (
    <section
      className="relative overflow-hidden rounded-[2rem] border border-white/70 p-4 shadow-[var(--shadow)] sm:p-6"
      style={{
        background: `linear-gradient(180deg, ${theme.skyFrom} 0%, ${theme.skyTo} 100%)`,
      }}
    >
      <MotifCluster motif={theme.motif} className="opacity-50" />
      <div className="relative z-10">{children}</div>
    </section>
  );
}
