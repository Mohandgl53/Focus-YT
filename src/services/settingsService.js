const KEY = 'yt-focus-settings';
export const settingsService = {
    save(settings) {
        localStorage.setItem(KEY, JSON.stringify(settings));
    },
    load() {
        const data = localStorage.getItem(KEY);
        return data ? JSON.parse(data) : { mode: 'study' };
    }
};
