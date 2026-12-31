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
    wash: 'linear-gradient(155deg, #fff5e1 0%, #fffaf2 55%, #fae3be 100%)',
    border: 'rgba(222, 186, 128, 0.45)',
    iconBg: 'rgba(245, 220, 128, 0.65)',
  },
  {
    key: 'totalPracticeDays' as const,
    label: 'Total Practice Days',
    hint: 'Days with a question',
    icon: CalendarCheck,
    wash: 'linear-gradient(155deg, #f0f8ea 0%, #fbfdf9 55%, #d6eac6 100%)',
    border: 'rgba(164, 198, 146, 0.45)',
    iconBg: 'rgba(200, 224, 184, 0.72)',
  },
  {
    key: 'currentStreak' as const,
    label: 'Current Streak',
    hint: 'Ending today',
    icon: Flame,
    wash: 'linear-gradient(155deg, #ffedf2 0%, #fff9fb 55%, #f7cdd9 100%)',
    border: 'rgba(224, 166, 184, 0.45)',
    iconBg: 'rgba(242, 184, 203, 0.68)',
  },
  {
    key: 'longestStreak' as const,
    label: 'Longest Streak',
    hint: 'Best run in 2027',
    icon: Trophy,
    wash: 'linear-gradient(155deg, #f3eefc 0%, #fbf9ff 55%, #e1d7f4 100%)',
    border: 'rgba(186, 170, 218, 0.45)',
    iconBg: 'rgba(212, 200, 236, 0.72)',
  },
];

export function PracticeStatsBar({ stats }: Props) {
  return (
    <section aria-label="Practice statistics" className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <article
            key={card.key}
            className="flex h-full flex-col justify-between rounded-[1.6rem] border p-5 shadow-[0_8px_22px_rgba(120,86,64,0.08)] sm:p-5"
            style={{ background: card.wash, borderColor: card.border }}
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[13px] font-bold leading-snug text-[var(--ink)] sm:text-sm">
                {card.label}
              </h2>
              <span
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[var(--ink)]"
                style={{ background: card.iconBg }}
              >
                <Icon size={14} strokeWidth={2.2} aria-hidden="true" />
              </span>
            </div>

            <div className="mt-5">
              <p className="text-4xl font-extrabold leading-none tracking-tight tabular-nums text-[var(--ink)] sm:text-[2.65rem]">
                {stats[card.key]}
              </p>
              <p className="mt-2.5 text-xs font-semibold text-[var(--ink-soft)]">{card.hint}</p>
            </div>
          </article>
        );
      })}
    </section>
  );
}
