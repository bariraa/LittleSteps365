import { AlertTriangle, Check, Download, Upload, X } from 'lucide-react';
import { useRef, useState, type ChangeEvent } from 'react';
import { usePractice } from '../../context/PracticeContext';
import {
  countStoreTotals,
  downloadBackup,
  readBackupFile,
  type ImportValidationResult,
} from '../../lib/backup';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

type ValidImport = Extract<ImportValidationResult, { ok: true }> & {
  filename: string;
};

type Feedback = {
  tone: 'success' | 'error';
  message: string;
};

function formatCount(count: number, singular: string, plural: string = `${singular}s`): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

function formatExportTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function DataBackupControls() {
  const { store, replaceStore } = usePractice();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [pendingImport, setPendingImport] = useState<ValidImport | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  const currentTotals = countStoreTotals(store.days);

  const handleExport = () => {
    try {
      const filename = downloadBackup(store);
      setFeedback({ tone: 'success', message: `Exported backup to ${filename}.` });
    } catch {
      setFeedback({ tone: 'error', message: 'Could not export your backup. Please try again.' });
    }
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Reset so selecting the same file again still triggers onChange.
    event.target.value = '';
    if (!file) return;

    const result = await readBackupFile(file);
    if (!result.ok) {
      setPendingImport(null);
      setFeedback({ tone: 'error', message: result.error });
      return;
    }

    setFeedback(null);
    setPendingImport({ ...result, filename: file.name });
  };

  const handleConfirmImport = () => {
    if (!pendingImport) return;
    const saved = replaceStore(pendingImport.store);
    if (!saved.ok) {
      setPendingImport(null);
      setFeedback({ tone: 'error', message: saved.error });
      return;
    }

    const { dayCount, problemCount } = pendingImport;
    setPendingImport(null);
    setFeedback({
      tone: 'success',
      message: `Imported ${formatCount(problemCount, 'problem')} across ${formatCount(dayCount, 'practice day')}.`,
    });
  };

  return (
    <section aria-label="Backup and restore" className="mt-10 flex flex-col items-center gap-3 pb-2">
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex items-center gap-2 rounded-full border border-white/75 bg-white/55 px-4 py-2 text-xs font-bold text-[var(--ink-soft)] shadow-[0_4px_14px_rgba(120,86,64,0.07)] backdrop-blur-sm transition hover:bg-white/80 hover:text-[var(--ink)] sm:text-sm"
        >
          <Download size={14} strokeWidth={2.2} aria-hidden="true" />
          Export Data
        </button>

        <button
          type="button"
          onClick={handleImportClick}
          className="inline-flex items-center gap-2 rounded-full border border-white/75 bg-white/55 px-4 py-2 text-xs font-bold text-[var(--ink-soft)] shadow-[0_4px_14px_rgba(120,86,64,0.07)] backdrop-blur-sm transition hover:bg-white/80 hover:text-[var(--ink)] sm:text-sm"
        >
          <Upload size={14} strokeWidth={2.2} aria-hidden="true" />
          Import Data
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          onChange={handleFileChange}
          className="sr-only"
          aria-label="Choose JSON backup file"
        />
      </div>

      {feedback ? (
        <div
          role={feedback.tone === 'error' ? 'alert' : 'status'}
          className={`inline-flex max-w-md items-center gap-2 rounded-2xl border px-3.5 py-2 text-xs font-semibold shadow-sm ${
            feedback.tone === 'success'
              ? 'border-[rgba(148,186,128,0.45)] bg-[#f2faec]/90 text-[#48623d]'
              : 'border-[rgba(216,148,148,0.45)] bg-[#fff1f1]/95 text-[#8a4040]'
          }`}
        >
          {feedback.tone === 'success' ? (
            <Check size={14} className="shrink-0" aria-hidden="true" />
          ) : (
            <AlertTriangle size={14} className="shrink-0" aria-hidden="true" />
          )}
          <span className="wrap-anywhere">{feedback.message}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            aria-label="Dismiss message"
            className="ml-1 shrink-0 rounded-full p-0.5 opacity-70 transition hover:opacity-100"
          >
            <X size={13} aria-hidden="true" />
          </button>
        </div>
      ) : null}

      <Modal
        open={pendingImport !== null}
        title="Replace practice data?"
        onClose={() => setPendingImport(null)}
      >
        {pendingImport ? (
          <div className="space-y-4">
            <p className="text-sm text-[var(--ink-soft)]">
              Importing this backup will replace your current 2027 practice records. Your existing
              data has not been changed yet.
            </p>

            <div className="space-y-2.5 rounded-3xl bg-white/75 p-4 text-sm">
              <div className="flex items-start justify-between gap-3">
                <span className="font-semibold text-[var(--ink-soft)]">Current data</span>
                <span className="text-right font-bold tabular-nums text-[var(--ink)]">
                  {formatCount(currentTotals.dayCount, 'day')} ·{' '}
                  {formatCount(currentTotals.problemCount, 'problem')}
                </span>
              </div>
              <div className="h-px bg-[rgba(92,74,58,0.08)]" />
              <div className="flex items-start justify-between gap-3">
                <span className="font-semibold text-[var(--ink-soft)]">Incoming backup</span>
                <span className="text-right font-bold tabular-nums text-[var(--ink)]">
                  {formatCount(pendingImport.dayCount, 'day')} ·{' '}
                  {formatCount(pendingImport.problemCount, 'problem')}
                </span>
              </div>
              <p className="pt-1 text-xs text-[var(--ink-soft)] wrap-anywhere">
                {pendingImport.filename} · Exported {formatExportTimestamp(pendingImport.exportedAt)}
              </p>
            </div>

            {currentTotals.problemCount > 0 ? (
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ink-soft)] underline decoration-[rgba(92,74,58,0.3)] underline-offset-2 transition hover:text-[var(--ink)]"
              >
                <Download size={13} aria-hidden="true" />
                Export current data first
              </button>
            ) : null}

            <div className="flex flex-wrap gap-2 pt-1">
              <Button type="button" onClick={handleConfirmImport}>
                Replace data
              </Button>
              <Button type="button" variant="ghost" onClick={() => setPendingImport(null)}>
                Cancel
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}

