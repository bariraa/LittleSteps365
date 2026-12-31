import type { DoorStatus, PracticeDay } from '../types/practice';
import { compareDateKeys } from './calendar';
import { getEffectiveTodayKey } from './testDate';

export function deriveDoorStatus(
  dateKey: string,
  day: PracticeDay | undefined,
  todayKey: string = getEffectiveTodayKey(),
): DoorStatus {
  const hasProblems = (day?.problems.length ?? 0) >= 1;
  if (hasProblems) return 'completed';

  const cmp = compareDateKeys(dateKey, todayKey);
  if (cmp > 0) return 'locked';
  if (cmp === 0) return 'available';
  return 'skipped';
}

export function countCompletedInMonth(
  days: Record<string, PracticeDay>,
  dayKeys: string[],
): number {
  return dayKeys.filter((key) => (days[key]?.problems.length ?? 0) >= 1).length;
}
