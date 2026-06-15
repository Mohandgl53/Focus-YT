export const messageBus = {
  send(type: string, payload: unknown) {
    chrome.runtime.sendMessage({ type, payload });
  }
};
