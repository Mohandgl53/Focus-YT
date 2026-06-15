export interface ResumeState {
  playlistId: string;
  videoId: string;
  timestampSeconds: number;
}

const KEY = 'yt-focus-resume';

export const resumeLearning = {
  save(data: ResumeState) {
    localStorage.setItem(KEY, JSON.stringify(data));
  },

  load(): ResumeState | null {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  }
};
