import { motion } from 'framer-motion';
import { MONTH_THEMES } from '../config/monthThemes';
import { YEAR } from '../config/year';
import { usePractice } from '../context/PracticeContext';
import { PracticeStatsBar } from '../components/home/PracticeStatsBar';
import { daysInMonth, getTodayKey, getMonthDayKeys } from '../lib/calendar';
import { countCompletedInMonth } from '../lib/doorStatus';
import { derivePracticeStats } from '../lib/stats';
import { AppShell } from '../components/layout/AppShell';
import { Header } from '../components/layout/Header';
import { DataBackupControls } from '../components/home/DataBackupControls';
import { MonthLevelCard } from '../components/home/MonthLevelCard';

export function HomePage() {
  const { store } = usePractice();
  const stats = derivePracticeStats(store.days, getTodayKey());

  return (
    <AppShell>
      <Header title="Little Steps 365" />

      <PracticeStatsBar stats={stats} />

      <motion.div
        aria-hidden="true"
        className="my-7 flex items-center justify-center gap-4 px-2 sm:my-9 sm:gap-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <span
          className="h-px flex-1 max-w-[14rem]"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(212, 166, 178, 0.55) 60%, rgba(196, 162, 186, 0.65) 100%)',
          }}
        />
        <span className="flex items-center gap-2 text-[#c99aa8]">
          <span className="h-1 w-1 rounded-full bg-[#e6b9c6]" />
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            className="opacity-90"
          >
            <path
              d="M12 2.5C12.8 7.6 16.4 11.2 21.5 12C16.4 12.8 12.8 16.4 12 21.5C11.2 16.4 7.6 12.8 2.5 12C7.6 11.2 11.2 7.6 12 2.5Z"
              fill="#e4b2c4"
            />
            <circle cx="12" cy="12" r="2" fill="#f7e2a8" />
          </svg>
          <span className="h-1 w-1 rounded-full bg-[#cbbfe2]" />
        </span>
        <span
          className="h-px flex-1 max-w-[14rem]"
          style={{
            background:
              'linear-gradient(270deg, transparent 0%, rgba(190, 174, 214, 0.55) 60%, rgba(196, 162, 186, 0.65) 100%)',
          }}
        />
      </motion.div>

      <h2 className="mb-5 text-center text-xl tracking-tight text-[var(--ink)] sm:mb-6 sm:text-2xl">
        Choose Your Next Adventure
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {MONTH_THEMES.map((theme, index) => {
          const dayKeys = getMonthDayKeys(theme.month, YEAR);
          const completed = countCompletedInMonth(store.days, dayKeys);
          const total = daysInMonth(YEAR, theme.month);
          return (
            <MonthLevelCard
              key={theme.month}
              theme={theme}
              completed={completed}
              total={total}
              index={index}
            />
          );
        })}
      </div>

      <DataBackupControls />
    </AppShell>
  );
}
