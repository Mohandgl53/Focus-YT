export const messageBus = {
    send(type, payload) {
        chrome.runtime.sendMessage({ type, payload });
    }
};
