chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'YT_VIDEO_DETECTED') {
    console.log('Video detected', message.payload);
  }
  sendResponse({ ok: true });
  return true;
});
