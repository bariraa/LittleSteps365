import { useCallback, useEffect, useState } from 'react';
import { YEAR } from '../config/year';
import { loadStore, saveStore } from '../lib/storage';
import type { PracticeDay, PracticeStore, ProblemEntry } from '../types/practice';

function createId(): string {
  return crypto.randomUUID();
}

export function usePracticeStore() {
  const [store, setStore] = useState<PracticeStore>(() => loadStore());

  useEffect(() => {
    saveStore(store);
  }, [store]);

  const getDay = useCallback(
    (dateKey: string): PracticeDay | undefined => store.days[dateKey],
    [store.days],
  );

  const addProblem = useCallback(
    (dateKey: string, number: number, title?: string, note?: string) => {
      setStore((prev) => {
        const existing = prev.days[dateKey];
        const entry: ProblemEntry = {
          id: createId(),
          number,
          title: title?.trim() || undefined,
          note: note?.trim() || undefined,
          createdAt: new Date().toISOString(),
        };
        const problems = [...(existing?.problems ?? []), entry];
        return {
          ...prev,
          year: YEAR,
          days: {
            ...prev.days,
            [dateKey]: { date: dateKey, problems },
          },
        };
      });
    },
    [],
  );

  const updateProblem = useCallback(
    (dateKey: string, problemId: string, patch: Partial<Pick<ProblemEntry, 'number' | 'title' | 'note'>>) => {
      setStore((prev) => {
        const day = prev.days[dateKey];
        if (!day) return prev;
        const problems = day.problems.map((p) => {
          if (p.id !== problemId) return p;
          return {
            ...p,
            number: patch.number ?? p.number,
            title: patch.title !== undefined ? patch.title.trim() || undefined : p.title,
            note: patch.note !== undefined ? patch.note.trim() || undefined : p.note,
          };
        });
        return {
          ...prev,
          days: {
            ...prev.days,
            [dateKey]: { date: dateKey, problems },
          },
        };
      });
    },
    [],
  );

  const removeProblem = useCallback((dateKey: string, problemId: string) => {
    setStore((prev) => {
      const day = prev.days[dateKey];
      if (!day) return prev;
      const problems = day.problems.filter((p) => p.id !== problemId);
      const days = { ...prev.days };
      if (problems.length === 0) {
        delete days[dateKey];
      } else {
        days[dateKey] = { date: dateKey, problems };
      }
      return { ...prev, days };
    });
  }, []);

  const replaceStore = useCallback(
    (next: PracticeStore): { ok: true } | { ok: false; error: string } => {
      try {
        saveStore(next);
      } catch {
        return {
          ok: false,
          error: 'Could not save imported data to browser storage. Your previous data is unchanged.',
        };
      }
      setStore(next);
      return { ok: true };
    },
    [],
  );

  return {
    store,
    getDay,
    addProblem,
    updateProblem,
    removeProblem,
    replaceStore,
  };
}

export type PracticeStoreApi = ReturnType<typeof usePracticeStore>;
