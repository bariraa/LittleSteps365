type Props = {
  completed: number;
  total: number;
  accent: string;
};

export function MonthProgressBar({ completed, total, accent }: Props) {
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="mb-6 rounded-3xl border border-white/70 bg-white/60 p-4 shadow-[var(--shadow)] backdrop-blur-sm">
      <div className="mb-2 flex items-center justify-between gap-3 text-sm font-bold text-[var(--ink)]">
        <span>
          {completed} of {total} days practiced
        </span>
        <span className="text-[var(--ink-soft)]">{pct}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-[rgba(92,74,58,0.08)]">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, background: accent }}
        />
      </div>
    </div>
  );
}
