import { useMemo, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { DayDetailModal } from '../components/day/DayDetailModal';
import { AppShell } from '../components/layout/AppShell';
import { Header } from '../components/layout/Header';
import { DoorGrid } from '../components/month/DoorGrid';
import { MonthProgressBar } from '../components/month/MonthProgressBar';
import { MonthScene } from '../components/month/MonthScene';
import { getMonthTheme } from '../config/monthThemes';
import { YEAR } from '../config/year';
import { usePractice } from '../context/PracticeContext';
import { getMonthDayKeys } from '../lib/calendar';
import { countCompletedInMonth } from '../lib/doorStatus';

export function MonthPage() {
  const { month: monthParam } = useParams();
  const month = Number(monthParam);
  const { store, getDay, addProblem, updateProblem, removeProblem } = usePractice();
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const valid = Number.isInteger(month) && month >= 1 && month <= 12;
  const theme = useMemo(() => (valid ? getMonthTheme(month) : null), [month, valid]);
  const dayKeys = useMemo(() => (valid ? getMonthDayKeys(month, YEAR) : []), [month, valid]);

  if (!valid || !theme) {
    return <Navigate to="/" replace />;
  }

  const completed = countCompletedInMonth(store.days, dayKeys);

  return (
    <AppShell>
      <Header
        showBack
        eyebrow={`Little Steps 365 · ${YEAR}`}
        title={theme.name}
        subtitle={theme.theme}
      />
      <MonthProgressBar completed={completed} total={dayKeys.length} accent={theme.accent} />
      <MonthScene theme={theme}>
        <DoorGrid
          dayKeys={dayKeys}
          days={store.days}
          theme={theme}
          onSelectDay={setSelectedDate}
        />
      </MonthScene>

      <DayDetailModal
        dateKey={selectedDate}
        day={selectedDate ? getDay(selectedDate) : undefined}
        onClose={() => setSelectedDate(null)}
        onAdd={addProblem}
        onUpdate={updateProblem}
        onRemove={removeProblem}
      />
    </AppShell>
  );
}
