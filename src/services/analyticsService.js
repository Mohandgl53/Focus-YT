const KEY = 'yt-focus-analytics';
export const analyticsService = {
    load() {
        const raw = localStorage.getItem(KEY);
        return raw
            ? JSON.parse(raw)
            : {
                focusScore: 0,
                videosCompleted: 0,
                watchTimeMinutes: 0,
                streakDays: 0
            };
    },
    save(data) {
        localStorage.setItem(KEY, JSON.stringify(data));
    }
};
