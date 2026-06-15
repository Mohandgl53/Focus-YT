import { useState } from 'react';
import { PlaylistProgress } from './types';

export function usePlaylist() {
  const [playlist, setPlaylist] =
    useState<PlaylistProgress | null>(null);

  return {
    playlist,
    setPlaylist
  };
}
