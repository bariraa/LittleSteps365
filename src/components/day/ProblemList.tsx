import { Pencil, Trash2 } from 'lucide-react';
import type { ProblemEntry } from '../../types/practice';

type Props = {
  problems: ProblemEntry[];
  readOnly?: boolean;
  onEdit: (problem: ProblemEntry) => void;
  onDelete: (problemId: string) => void;
};

export function ProblemList({ problems, readOnly = false, onEdit, onDelete }: Props) {
  if (problems.length === 0) {
    return (
      <p className="rounded-3xl bg-white/60 px-4 py-6 text-center text-sm font-semibold text-[var(--ink-soft)]">
        No problems logged for this day yet.
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {problems.map((problem) => (
        <li
          key={problem.id}
          className="flex items-start justify-between gap-3 rounded-3xl bg-white/75 px-4 py-3 shadow-sm"
        >
          <div className="min-w-0 flex-1 wrap-anywhere">
            <p className="font-bold text-[var(--ink)]">
              #{problem.number}
              {problem.title ? (
                <span className="font-semibold text-[var(--ink-soft)]"> · {problem.title}</span>
              ) : null}
            </p>
            {problem.note ? (
              <p className="mt-1 whitespace-pre-wrap text-sm text-[var(--ink-soft)]">
                {problem.note}
              </p>
            ) : null}
          </div>
          {!readOnly ? (
            <div className="flex shrink-0 gap-1">
              <button
                type="button"
                className="rounded-xl p-2 text-[var(--ink-soft)] transition hover:bg-black/5"
                aria-label={`Edit problem ${problem.number}`}
                onClick={() => onEdit(problem)}
              >
                <Pencil size={16} />
              </button>
              <button
                type="button"
                className="rounded-xl p-2 text-[#a05050] transition hover:bg-[#f5d0d0]/60"
                aria-label={`Delete problem ${problem.number}`}
                onClick={() => onDelete(problem.id)}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
