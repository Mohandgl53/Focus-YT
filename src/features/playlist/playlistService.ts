import { PlaylistProgress } from './types';

const KEY = 'yt-focus-playlists';

export const playlistService = {
  loadAll(): PlaylistProgress[] {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  },

  save(progress: PlaylistProgress) {
    const items = this.loadAll();
    const filtered = items.filter(
      p => p.playlistId !== progress.playlistId
    );
    filtered.push(progress);
    localStorage.setItem(KEY, JSON.stringify(filtered));
  }
};
