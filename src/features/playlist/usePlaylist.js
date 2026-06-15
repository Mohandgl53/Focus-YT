import { useState } from 'react';
export function usePlaylist() {
    const [playlist, setPlaylist] = useState(null);
    return {
        playlist,
        setPlaylist
    };
}
