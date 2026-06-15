const KEY = 'yt-focus-playlists';
export const playlistService = {
    loadAll() {
        const raw = localStorage.getItem(KEY);
        return raw ? JSON.parse(raw) : [];
    },
    save(progress) {
        const items = this.loadAll();
        const filtered = items.filter(p => p.playlistId !== progress.playlistId);
        filtered.push(progress);
        localStorage.setItem(KEY, JSON.stringify(filtered));
    }
};
