import { useState } from 'react';
import { YEAR } from '../../config/year';
import { formatDisplayDate } from '../../lib/calendar';
import { getTestDateOverride, setTestDateOverride } from '../../lib/testDate';
import { useEffectiveTodayKey } from '../../hooks/useEffectiveToday';

export function DevDateOverride() {
  const todayKey = useEffectiveTodayKey();
  const override = getTestDateOverride();
  const [draft, setDraft] = useState(override ?? `${YEAR}-06-15`);

  return (
    <div className="fixed bottom-3 right-3 z-40 w-64 rounded-2xl border border-dashed border-[rgba(92,74,58,0.25)] bg-white/95 p-3 text-xs text-[var(--ink)] shadow-[var(--shadow)]">
      <p className="font-bold">Dev test date</p>
      <p className="mt-1 text-[var(--ink-soft)]">
        {override ? `Simulating ${formatDisplayDate(override)}` : 'Using the real system date'}
      </p>
      <label className="mt-2 block font-semibold" htmlFor="dev-test-date">
        Simulate a {YEAR} date
      </label>
      <input
        id="dev-test-date"
        type="date"
        min={`${YEAR}-01-01`}
        max={`${YEAR}-12-31`}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        className="mt-1 w-full rounded-xl border border-[rgba(92,74,58,0.12)] bg-white px-2 py-1.5"
      />
      <div className="mt-2 flex gap-2">
        <button
          type="button"
          className="rounded-xl bg-[var(--lavender)] px-2.5 py-1.5 font-bold"
          onClick={() => setTestDateOverride(draft)}
        >
          Use test date
        </button>
        <button
          type="button"
          className="rounded-xl bg-black/5 px-2.5 py-1.5 font-bold"
          onClick={() => setTestDateOverride(null)}
          disabled={!override}
        >
          Use real date
        </button>
      </div>
      <p className="mt-2 text-[var(--ink-soft)]">Status compares against {todayKey}. Practice records stay unchanged.</p>
    </div>
  );
}
