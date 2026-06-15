import { useState } from 'react';
export function useViewer() {
    const [videoId, setVideoId] = useState('');
    return {
        videoId,
        setVideoId
    };
}
