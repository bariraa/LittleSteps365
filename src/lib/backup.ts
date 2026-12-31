import { YEAR } from '../config/year';
import type { PracticeDay, PracticeStore, ProblemEntry } from '../types/practice';
import { parseDateKey, toDateKey } from './calendar';

export const BACKUP_APP_ID = 'little-steps-365';
export const BACKUP_VERSION = 1;
const MAX_BACKUP_BYTES = 5 * 1024 * 1024;
const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export type PracticeBackup = {
  app: typeof BACKUP_APP_ID;
  version: typeof BACKUP_VERSION;
  year: number;
  exportedAt: string;
  days: Record<string, PracticeDay>;
};

export type ImportValidationResult =
  | {
      ok: true;
      store: PracticeStore;
      exportedAt: string;
      dayCount: number;
      problemCount: number;
    }
  | {
      ok: false;
      error: string;
    };

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isValidIsoTimestamp(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0 && !Number.isNaN(Date.parse(value));
}

function isValidYearDateKey(key: string, expectedYear: number): boolean {
  if (!DATE_KEY_PATTERN.test(key)) return false;
  const { year, month, day } = parseDateKey(key);
  if (year !== expectedYear || month < 1 || month > 12 || day < 1) return false;
  const check = new Date(year, month - 1, day);
  return (
    check.getFullYear() === year &&
    check.getMonth() === month - 1 &&
    check.getDate() === day &&
    toDateKey(year, month, day) === key
  );
}

export function createBackupPayload(store: PracticeStore): PracticeBackup {
  return {
    app: BACKUP_APP_ID,
    version: BACKUP_VERSION,
    year: YEAR,
    exportedAt: new Date().toISOString(),
    days: store.days,
  };
}

export function getBackupFilename(year: number = YEAR): string {
  return `little-steps-365-backup-${year}.json`;
}

export function countStoreTotals(days: Record<string, PracticeDay>): {
  dayCount: number;
  problemCount: number;
} {
  let dayCount = 0;
  let problemCount = 0;
  for (const day of Object.values(days)) {
    if (day.problems.length > 0) {
      dayCount += 1;
      problemCount += day.problems.length;
    }
  }
  return { dayCount, problemCount };
}

export function downloadBackup(store: PracticeStore): string {
  const payload = createBackupPayload(store);
  const json = JSON.stringify(payload, null, 2);
  const filename = getBackupFilename(payload.year);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  try {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
  } finally {
    // Allow the browser a tick to initiate download before revoking the object URL.
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return filename;
}

export async function readBackupFile(file: File): Promise<ImportValidationResult> {
  if (file.size > MAX_BACKUP_BYTES) {
    return { ok: false, error: 'This file is too large to be a valid Little Steps 365 backup.' };
  }

  let text: string;
  try {
    text = await file.text();
  } catch {
    return { ok: false, error: 'Could not read the selected file. Please try again.' };
  }

  return parseAndValidateBackup(text);
}

export function parseAndValidateBackup(rawJson: string): ImportValidationResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { ok: false, error: 'This file is not valid JSON. Please choose an exported backup file.' };
  }

  if (!isPlainObject(parsed)) {
    return { ok: false, error: 'Invalid backup format: expected a JSON object.' };
  }

  if (parsed.app !== BACKUP_APP_ID) {
    return { ok: false, error: 'This file is not a Little Steps 365 backup.' };
  }

  if (parsed.version !== BACKUP_VERSION) {
    const found = parsed.version === undefined ? 'missing' : String(parsed.version);
    return {
      ok: false,
      error: `Incompatible backup schema version (${found}). Expected version ${BACKUP_VERSION}.`,
    };
  }

  if (parsed.year !== YEAR) {
    const found = parsed.year === undefined ? 'missing' : String(parsed.year);
    return {
      ok: false,
      error: `Backup year mismatch (${found}). This app tracks ${YEAR}.`,
    };
  }

  if (!isValidIsoTimestamp(parsed.exportedAt)) {
    return { ok: false, error: 'Backup is missing a valid export timestamp.' };
  }

  if (!isPlainObject(parsed.days)) {
    return { ok: false, error: 'Invalid backup format: "days" must be an object.' };
  }

  const validatedDays: Record<string, PracticeDay> = {};

  for (const [dateKey, rawDay] of Object.entries(parsed.days)) {
    if (!isValidYearDateKey(dateKey, YEAR)) {
      return { ok: false, error: `Invalid date entry "${dateKey}" for year ${YEAR}.` };
    }

    if (!isPlainObject(rawDay)) {
      return { ok: false, error: `Invalid data structure for date "${dateKey}".` };
    }

    if (rawDay.date !== dateKey) {
      return { ok: false, error: `Date mismatch found inside record "${dateKey}".` };
    }

    if (!Array.isArray(rawDay.problems)) {
      return { ok: false, error: `Invalid problems list for date "${dateKey}".` };
    }

    const seenIds = new Set<string>();
    const problems: ProblemEntry[] = [];

    for (let i = 0; i < rawDay.problems.length; i += 1) {
      const rawProblem = rawDay.problems[i];
      if (!isPlainObject(rawProblem)) {
        return { ok: false, error: `Invalid problem entry on ${dateKey} (item ${i + 1}).` };
      }

      if (typeof rawProblem.id !== 'string' || rawProblem.id.trim().length === 0) {
        return { ok: false, error: `Missing problem ID on ${dateKey} (item ${i + 1}).` };
      }

      if (seenIds.has(rawProblem.id)) {
        return { ok: false, error: `Duplicate problem ID found on ${dateKey}.` };
      }
      seenIds.add(rawProblem.id);

      if (
        typeof rawProblem.number !== 'number' ||
        !Number.isInteger(rawProblem.number) ||
        rawProblem.number < 1
      ) {
        return { ok: false, error: `Invalid problem number on ${dateKey} (item ${i + 1}).` };
      }

      if (rawProblem.title !== undefined && typeof rawProblem.title !== 'string') {
        return { ok: false, error: `Invalid problem title on ${dateKey} (item ${i + 1}).` };
      }

      if (rawProblem.note !== undefined && typeof rawProblem.note !== 'string') {
        return { ok: false, error: `Invalid problem note on ${dateKey} (item ${i + 1}).` };
      }

      if (!isValidIsoTimestamp(rawProblem.createdAt)) {
        return { ok: false, error: `Invalid timestamp on ${dateKey} (item ${i + 1}).` };
      }

      const entry: ProblemEntry = {
        id: rawProblem.id,
        number: rawProblem.number,
        createdAt: rawProblem.createdAt,
      };
      if (rawProblem.title !== undefined) entry.title = rawProblem.title;
      if (rawProblem.note !== undefined) entry.note = rawProblem.note;

      problems.push(entry);
    }

    validatedDays[dateKey] = {
      date: dateKey,
      problems,
    };
  }

  const { dayCount, problemCount } = countStoreTotals(validatedDays);

  return {
    ok: true,
    store: {
      version: BACKUP_VERSION,
      year: YEAR,
      days: validatedDays,
    },
    exportedAt: parsed.exportedAt,
    dayCount,
    problemCount,
  };
}

