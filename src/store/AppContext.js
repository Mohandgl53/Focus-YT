import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useMemo, useState } from 'react';
const AppContext = createContext(null);
export function AppProvider({ children }) {
    const [mode, setMode] = useState('study');
    const [analytics, setAnalytics] = useState({
        focusScore: 0,
        videosCompleted: 0,
        watchTimeMinutes: 0,
        streakDays: 0
    });
    const updateAnalytics = (data) => setAnalytics(prev => ({ ...prev, ...data }));
    const value = useMemo(() => ({
        mode,
        setMode,
        analytics,
        updateAnalytics
    }), [mode, analytics]);
    return _jsx(AppContext.Provider, { value: value, children: children });
}
export const useApp = () => {
    const ctx = useContext(AppContext);
    if (!ctx)
        throw new Error('AppContext missing');
    return ctx;
};
