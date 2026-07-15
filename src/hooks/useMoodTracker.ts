import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { MoodEntry } from '../types';

const STORAGE_KEY = 'safespace-mood-history';

export function useMoodTracker() {
  const [entries, setEntries] = useLocalStorage<MoodEntry[]>(STORAGE_KEY, []);

  const addEntry = useCallback(
    (entry: Omit<MoodEntry, 'id' | 'timestamp'>) => {
      const newEntry: MoodEntry = {
        ...entry,
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        timestamp: Date.now(),
      };
      setEntries((prev) => [newEntry, ...prev]);
      return newEntry;
    },
    [setEntries],
  );

  const deleteEntry = useCallback(
    (id: string) => {
      setEntries((prev) => prev.filter((e) => e.id !== id));
    },
    [setEntries],
  );

  const getEntriesForDate = useCallback(
    (date: string) => entries.filter((e) => e.date === date),
    [entries],
  );

  return { entries, addEntry, deleteEntry, getEntriesForDate };
}
