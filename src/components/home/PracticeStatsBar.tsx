import { CalendarCheck, Flame, Sparkles, Trophy } from 'lucide-react';
import type { PracticeStats } from '../../lib/stats';

type Props = {
  stats: PracticeStats;
};

const cards = [
  {
    key: 'totalQuestions' as const,
    label: 'Total Questions',
    hint: 'Every problem logged',
    icon: Sparkles,
    wash: 'linear-gradient(160deg, #fff6e8 0%, #fffdf9 60%, #fde7c8 100%)',
    iconBg: '#f5dc80',
  },
  {
    key: 'totalPracticeDays' as const,
    label: 'Total Practice Days',
    hint: 'Days with a question',
    icon: CalendarCheck,
    wash: 'linear-gradient(160deg, #f3faee 0%, #fffdf9 60%, #dcecc8 100%)',
    iconBg: '#c8e0b8',
  },
  {
    key: 'currentStreak' as const,
    label: 'Current Streak',
    hint: 'Ending today',
    icon: Flame,
    wash: 'linear-gradient(160deg, #fff0f4 0%, #fffdf9 60%, #f8d0dc 100%)',
    iconBg: '#f2b8cb',
  },
  {
    key: 'longestStreak' as const,
    label: 'Longest Streak',
    hint: 'Best run in 2027',
    icon: Trophy,
    wash: 'linear-gradient(160deg, #f6f2fc 0%, #fffdf9 60%, #e4dcf4 100%)',
    iconBg: '#d4c8ec',
  },
];

export function PracticeStatsBar({ stats }: Props) {
  return (
    <section aria-label="Practice statistics" className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <article
            key={card.key}
            className="rounded-[1.5rem] border border-white/70 p-4 shadow-[var(--shadow)]"
            style={{ background: card.wash }}
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-[var(--ink)]">{card.label}</h2>
              <span
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--ink)]"
                style={{ background: card.iconBg }}
              >
                <Icon size={16} aria-hidden="true" />
              </span>
            </div>
            <p className="text-3xl font-extrabold leading-none text-[var(--ink)] sm:text-4xl">{stats[card.key]}</p>
            <p className="mt-2 text-xs font-semibold text-[var(--ink-soft)]">{card.hint}</p>
          </article>
        );
      })}
    </section>
  );
}
