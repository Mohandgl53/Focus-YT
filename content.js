(function () {
  const url = new URL(window.location.href);

  if (
    url.hostname.includes('youtube.com') &&
    url.pathname === '/watch'
  ) {
    const videoId = url.searchParams.get('v');
    const playlistId = url.searchParams.get('list');

    chrome.runtime.sendMessage({
      type: 'YT_VIDEO_DETECTED',
      payload: { videoId, playlistId }
    });
  }
})();
