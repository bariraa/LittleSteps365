import { Lock } from 'lucide-react';
import { useState } from 'react';
import { useEffectiveTodayKey } from '../../hooks/useEffectiveToday';
import { formatDisplayDate } from '../../lib/calendar';
import { deriveDoorStatus } from '../../lib/doorStatus';
import type { PracticeDay, ProblemEntry } from '../../types/practice';
import { Modal } from '../ui/Modal';
import { ProblemForm } from './ProblemForm';
import { ProblemList } from './ProblemList';

type Props = {
  dateKey: string | null;
  day: PracticeDay | undefined;
  onClose: () => void;
  onAdd: (dateKey: string, number: number, title?: string, note?: string) => void;
  onUpdate: (
    dateKey: string,
    problemId: string,
    patch: Partial<Pick<ProblemEntry, 'number' | 'title' | 'note'>>,
  ) => void;
  onRemove: (dateKey: string, problemId: string) => void;
};

const statusCopy = {
  completed: 'Door opened — great practice!',
  skipped: 'This day passed without logged problems.',
  available: 'Today is ready — log a problem to open the door.',
  locked: 'This door is still locked. Come back on that day!',
} as const;

export function DayDetailModal({ dateKey, day, onClose, onAdd, onUpdate, onRemove }: Props) {
  const todayKey = useEffectiveTodayKey();
  const [editing, setEditing] = useState<ProblemEntry | null>(null);
  const open = dateKey !== null;
  const status = dateKey ? deriveDoorStatus(dateKey, day, todayKey) : 'locked';
  const readOnly = status === 'locked';
  const problems = day?.problems ?? [];

  return (
    <Modal
      open={open}
      title={dateKey ? formatDisplayDate(dateKey) : ''}
      onClose={() => {
        setEditing(null);
        onClose();
      }}
    >
      {dateKey ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2 rounded-2xl bg-white/70 px-3 py-2 text-sm font-semibold text-[var(--ink-soft)]">
            {status === 'locked' ? <Lock size={16} /> : null}
            <span>{statusCopy[status]}</span>
          </div>

          <ProblemList
            problems={problems}
            readOnly={readOnly}
            onEdit={(problem) => setEditing(problem)}
            onDelete={(id) => {
              if (editing?.id === id) setEditing(null);
              onRemove(dateKey, id);
            }}
          />

          {!readOnly ? (
            editing ? (
              <ProblemForm
                key={editing.id}
                initialNumber={editing.number}
                initialTitle={editing.title ?? ''}
                initialNote={editing.note ?? ''}
                submitLabel="Save changes"
                onCancel={() => setEditing(null)}
                onSubmit={(number, title, note) => {
                  onUpdate(dateKey, editing.id, { number, title, note });
                  setEditing(null);
                }}
              />
            ) : (
              <ProblemForm onSubmit={(number, title, note) => onAdd(dateKey, number, title, note)} />
            )
          ) : (
            <p className="text-center text-sm text-[var(--ink-soft)]">
              You can peek, but practice logging unlocks when the day arrives.
            </p>
          )}
        </div>
      ) : null}
    </Modal>
  );
}
