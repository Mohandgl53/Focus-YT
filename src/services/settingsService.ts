export interface Settings {
  mode: 'study' | 'research' | 'ultra';
}

const KEY = 'yt-focus-settings';

export const settingsService = {
  save(settings: Settings) {
    localStorage.setItem(KEY, JSON.stringify(settings));
  },

  load(): Settings {
    const data = localStorage.getItem(KEY);
    return data ? JSON.parse(data) : { mode: 'study' };
  }
};
