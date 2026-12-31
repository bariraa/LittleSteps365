import { useEffect, useState } from 'react';
import { getEffectiveTodayKey, TEST_DATE_EVENT } from '../lib/testDate';

export function useEffectiveTodayKey(): string {
  const [todayKey, setTodayKey] = useState(getEffectiveTodayKey);

  useEffect(() => {
    const sync = () => setTodayKey(getEffectiveTodayKey());
    window.addEventListener(TEST_DATE_EVENT, sync);
    return () => window.removeEventListener(TEST_DATE_EVENT, sync);
  }, []);

  return todayKey;
}
