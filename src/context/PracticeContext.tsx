import { createContext, useContext, type ReactNode } from 'react';
import { usePracticeStore, type PracticeStoreApi } from '../hooks/usePracticeStore';

const PracticeContext = createContext<PracticeStoreApi | null>(null);

export function PracticeProvider({ children }: { children: ReactNode }) {
  const api = usePracticeStore();
  return <PracticeContext.Provider value={api}>{children}</PracticeContext.Provider>;
}

export function usePractice(): PracticeStoreApi {
  const ctx = useContext(PracticeContext);
  if (!ctx) throw new Error('usePractice must be used within PracticeProvider');
  return ctx;
}
