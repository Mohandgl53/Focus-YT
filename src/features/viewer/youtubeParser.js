export function parseYouTubeUrl(url) {
    const u = new URL(url);
    return {
        videoId: u.searchParams.get('v'),
        playlistId: u.searchParams.get('list')
    };
}
