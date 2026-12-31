import type { MonthTheme } from '../../config/monthThemes';
import { useEffectiveTodayKey } from '../../hooks/useEffectiveToday';
import { parseDateKey } from '../../lib/calendar';
import { deriveDoorStatus } from '../../lib/doorStatus';
import type { PracticeDay } from '../../types/practice';
import { DayDoor } from './DayDoor';

type Props = {
  dayKeys: string[];
  days: Record<string, PracticeDay>;
  theme: MonthTheme;
  onSelectDay: (dateKey: string) => void;
};

export function DoorGrid({ dayKeys, days, theme, onSelectDay }: Props) {
  const todayKey = useEffectiveTodayKey();

  return (
    <div className="grid grid-cols-4 gap-2 sm:grid-cols-5 sm:gap-3 md:grid-cols-7">
      {dayKeys.map((dateKey) => {
        const { day } = parseDateKey(dateKey);
        const status = deriveDoorStatus(dateKey, days[dateKey], todayKey);
        return (
          <DayDoor
            key={dateKey}
            day={day}
            status={status}
            theme={theme}
            onClick={() => onSelectDay(dateKey)}
          />
        );
      })}
    </div>
  );
}
