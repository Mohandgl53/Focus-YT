export type VideoStatus = 'not_started' | 'in_progress' | 'completed';

export interface PlaylistVideo {
  id: string;
  title: string;
  position: number;
  status: VideoStatus;
}

export interface PlaylistProgress {
  playlistId: string;
  playlistTitle: string;
  currentVideoId: string;
  completedVideos: number;
  totalVideos: number;
  progressPercent: number;
}
