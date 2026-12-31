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
import { MonthLevelCard } from '../components/home/MonthLevelCard';

export function HomePage() {
  const { store } = usePractice();
  const stats = derivePracticeStats(store.days, getTodayKey());

  return (
    <AppShell>
      <Header
        title="Little Steps 365"
        subtitle="Your cozy LeetCode adventure through 2027. Open a monthly level and step through each day’s door."
      />

      <PracticeStatsBar stats={stats} />

      <motion.div
        className="mb-6 rounded-[2rem] border border-white/70 bg-white/50 px-5 py-4 text-sm font-semibold text-[var(--ink-soft)] shadow-[var(--shadow)] backdrop-blur-sm sm:text-base"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Twelve dreamy levels · one door per day · practice opens the door
      </motion.div>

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
    </AppShell>
  );
}
