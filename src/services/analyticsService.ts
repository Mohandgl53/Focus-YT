const KEY = 'yt-focus-analytics';

export interface AnalyticsData {
  focusScore: number;
  videosCompleted: number;
  watchTimeMinutes: number;
  streakDays: number;
}

export const analyticsService = {
  load(): AnalyticsData {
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

  save(data: AnalyticsData) {
    localStorage.setItem(KEY, JSON.stringify(data));
  }
};
