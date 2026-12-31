import { STORAGE_KEY, YEAR } from '../config/year';
import type { PracticeStore } from '../types/practice';

export function emptyStore(): PracticeStore {
  return {
    version: 1,
    year: YEAR,
    days: {},
  };
}

function isPracticeStore(value: unknown): value is PracticeStore {
  if (!value || typeof value !== 'object') return false;
  const obj = value as Record<string, unknown>;
  return obj.version === 1 && typeof obj.year === 'number' && typeof obj.days === 'object' && obj.days !== null;
}

export function loadStore(): PracticeStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyStore();
    const parsed: unknown = JSON.parse(raw);
    if (!isPracticeStore(parsed)) return emptyStore();
    return parsed;
  } catch {
    return emptyStore();
  }
}

export function saveStore(store: PracticeStore): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}
