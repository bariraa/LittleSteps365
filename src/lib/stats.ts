import { YEAR } from '../config/year';
import type { PracticeDay } from '../types/practice';
import { getTodayKey, parseDateKey, toDateKey } from './calendar';

export type PracticeStats = {
  totalQuestions: number;
  totalPracticeDays: number;
  currentStreak: number;
  longestStreak: number;
};

function shiftDateKey(dateKey: string, days: number): string {
  const { year, month, day } = parseDateKey(dateKey);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() + days);
  return toDateKey(date.getFullYear(), date.getMonth() + 1, date.getDate());
}

function isPracticeDay(day: PracticeDay | undefined): boolean {
  return (day?.problems.length ?? 0) >= 1;
}

function practiceDatesInYear(days: Record<string, PracticeDay>, year: number): string[] {
  return Object.keys(days)
    .filter((dateKey) => dateKey.startsWith(`${year}-`) && isPracticeDay(days[dateKey]))
    .sort();
}

/** Longest run of consecutive calendar days with at least one logged problem. */
export function longestStreak(practiceDates: string[]): number {
  if (practiceDates.length === 0) return 0;

  let best = 1;
  let run = 1;
  for (let i = 1; i < practiceDates.length; i += 1) {
    const expected = shiftDateKey(practiceDates[i - 1], 1);
    if (practiceDates[i] === expected) {
      run += 1;
      best = Math.max(best, run);
    } else {
      run = 1;
    }
  }
  return best;
}

/**
 * Consecutive practice days ending on the real system date.
 * If that date has no logged problem, the streak is 0.
 */
export function currentStreak(days: Record<string, PracticeDay>, todayKey: string = getTodayKey()): number {
  if (!isPracticeDay(days[todayKey])) return 0;

  let streak = 0;
  let cursor = todayKey;
  while (isPracticeDay(days[cursor])) {
    streak += 1;
    cursor = shiftDateKey(cursor, -1);
  }
  return streak;
}

export function derivePracticeStats(
  days: Record<string, PracticeDay>,
  todayKey: string = getTodayKey(),
): PracticeStats {
  const practiceDates = practiceDatesInYear(days, YEAR);
  const totalQuestions = practiceDates.reduce((sum, dateKey) => sum + days[dateKey].problems.length, 0);

  return {
    totalQuestions,
    totalPracticeDays: practiceDates.length,
    currentStreak: currentStreak(days, todayKey),
    longestStreak: longestStreak(practiceDates),
  };
}
