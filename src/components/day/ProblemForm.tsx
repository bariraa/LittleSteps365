import { useState, type FormEvent } from 'react';
import { Button } from '../ui/Button';

type Props = {
  onSubmit: (number: number, title?: string, note?: string) => void;
  initialNumber?: number;
  initialTitle?: string;
  initialNote?: string;
  submitLabel?: string;
  onCancel?: () => void;
};

export function ProblemForm({
  onSubmit,
  initialNumber,
  initialTitle = '',
  initialNote = '',
  submitLabel = 'Add problem',
  onCancel,
}: Props) {
  const [number, setNumber] = useState(initialNumber?.toString() ?? '');
  const [title, setTitle] = useState(initialTitle);
  const [note, setNote] = useState(initialNote);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = Number(number);
    if (!Number.isInteger(parsed) || parsed < 1) {
      setError('Enter a positive LeetCode problem number.');
      return;
    }
    setError('');
    onSubmit(parsed, title, note);
    if (initialNumber === undefined) {
      setNumber('');
      setTitle('');
      setNote('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-3xl bg-white/70 p-4">
      <div>
        <label htmlFor="problem-number" className="mb-1 block text-sm font-bold text-[var(--ink)]">
          Problem number
        </label>
        <input
          id="problem-number"
          type="number"
          min={1}
          inputMode="numeric"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          className="w-full rounded-2xl border border-[rgba(92,74,58,0.12)] bg-white px-3 py-2.5 outline-none ring-[var(--pink)] focus:ring-2"
          placeholder="e.g. 1"
          required
        />
      </div>
      <div>
        <label htmlFor="problem-title" className="mb-1 block text-sm font-bold text-[var(--ink)]">
          Title <span className="font-normal text-[var(--ink-soft)]">(optional)</span>
        </label>
        <input
          id="problem-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full rounded-2xl border border-[rgba(92,74,58,0.12)] bg-white px-3 py-2.5 outline-none ring-[var(--pink)] focus:ring-2"
          placeholder="Two Sum"
        />
      </div>
      <div>
        <label htmlFor="problem-note" className="mb-1 block text-sm font-bold text-[var(--ink)]">
          Note <span className="font-normal text-[var(--ink-soft)]">(optional)</span>
        </label>
        <textarea
          id="problem-note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={2}
          className="w-full max-h-48 resize-y rounded-2xl border border-[rgba(92,74,58,0.12)] bg-white px-3 py-2.5 outline-none ring-[var(--pink)] focus:ring-2"
          placeholder="Hash map approach…"
        />
      </div>
      {error ? <p className="text-sm font-semibold text-[#a05050]">{error}</p> : null}
      <div className="flex flex-wrap gap-2">
        <Button type="submit">{submitLabel}</Button>
        {onCancel ? (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        ) : null}
      </div>
    </form>
  );
}
