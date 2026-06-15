export const chromeStorage = {
  async get<T>(key: string): Promise<T | null> {
    return new Promise((resolve) => {
      chrome.storage.local.get(
        [key],
        (result: Record<string, unknown>) => {
          resolve((result[key] as T) ?? null);
        }
      );
    });
  },

  async set(key: string, value: unknown): Promise<void> {
    return new Promise((resolve) => {
      chrome.storage.local.set(
        { [key]: value },
        () => resolve()
      );
    });
  }
};