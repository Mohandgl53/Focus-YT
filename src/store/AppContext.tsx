import { createContext, useContext, useMemo, useState } from 'react';

export type Mode = 'study' | 'research' | 'ultra';

interface Analytics {
  focusScore: number;
  videosCompleted: number;
  watchTimeMinutes: number;
  streakDays: number;
}

interface AppState {
  mode: Mode;
  setMode: (m: Mode) => void;
  analytics: Analytics;
  updateAnalytics: (data: Partial<Analytics>) => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>('study');

  const [analytics, setAnalytics] = useState<Analytics>({
    focusScore: 0,
    videosCompleted: 0,
    watchTimeMinutes: 0,
    streakDays: 0
  });

  const updateAnalytics = (data: Partial<Analytics>) =>
    setAnalytics(prev => ({ ...prev, ...data }));

  const value = useMemo(() => ({
    mode,
    setMode,
    analytics,
    updateAnalytics
  }), [mode, analytics]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('AppContext missing');
  return ctx;
};
