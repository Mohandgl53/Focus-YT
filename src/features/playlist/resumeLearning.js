const KEY = 'yt-focus-resume';
export const resumeLearning = {
    save(data) {
        localStorage.setItem(KEY, JSON.stringify(data));
    },
    load() {
        const raw = localStorage.getItem(KEY);
        return raw ? JSON.parse(raw) : null;
    }
};
