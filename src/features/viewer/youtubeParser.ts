export interface ParsedYouTubeUrl {
  videoId: string | null;
  playlistId: string | null;
}

export function parseYouTubeUrl(url: string): ParsedYouTubeUrl {
  const u = new URL(url);
  return {
    videoId: u.searchParams.get('v'),
    playlistId: u.searchParams.get('list')
  };
}
