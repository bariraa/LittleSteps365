export type DoorStatus = 'completed' | 'skipped' | 'available' | 'locked';

export type ProblemEntry = {
  id: string;
  number: number;
  title?: string;
  note?: string;
  createdAt: string;
};

export type PracticeDay = {
  date: string;
  problems: ProblemEntry[];
};

export type PracticeStore = {
  version: 1;
  year: number;
  days: Record<string, PracticeDay>;
};
