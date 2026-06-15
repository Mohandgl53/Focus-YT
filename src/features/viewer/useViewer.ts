import { useState } from 'react';

export function useViewer() {
  const [videoId, setVideoId] = useState<string>('');
  return {
    videoId,
    setVideoId
  };
}
