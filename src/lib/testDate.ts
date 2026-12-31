import { YEAR } from '../config/year';
import { getTodayKey, parseDateKey, toDateKey } from './calendar';

/** Separate from practice records. Session-only so a refresh can still test, but it never writes practice data. */
const STORAGE_KEY = 'little-steps-365:dev-today';
export const TEST_DATE_EVENT = 'littlesteps-dev-date';

function isYearDateKey(value: string | null): value is string {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const { year, month, day } = parseDateKey(value);
  if (year !== YEAR || month < 1 || month > 12 || day < 1) return false;
  const check = new Date(year, month - 1, day);
  return (
    check.getFullYear() === year &&
    check.getMonth() === month - 1 &&
    check.getDate() === day &&
    toDateKey(year, month, day) === value
  );
}

export function getTestDateOverride(): string | null {
  if (!import.meta.env.DEV) return null;
  try {
    const value = sessionStorage.getItem(STORAGE_KEY);
    return isYearDateKey(value) ? value : null;
  } catch {
    return null;
  }
}

export function setTestDateOverride(dateKey: string | null): void {
  if (!import.meta.env.DEV) return;
  if (dateKey !== null && !isYearDateKey(dateKey)) return;
  if (dateKey) sessionStorage.setItem(STORAGE_KEY, dateKey);
  else sessionStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(TEST_DATE_EVENT));
}

/** Real system date unless a development test date is active. */
export function getEffectiveTodayKey(): string {
  return getTestDateOverride() ?? getTodayKey();
}
