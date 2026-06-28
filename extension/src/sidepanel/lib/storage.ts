// Wrapper for chrome.storage with localStorage fallback for local browser development

export const isExtensionEnvironment = (): boolean => {
  return typeof chrome !== "undefined" && !!chrome.storage;
};

export const storage = {
  sync: {
    get: async <T>(key: string, defaultValue: T): Promise<T> => {
      if (isExtensionEnvironment()) {
        return new Promise((resolve) => {
          chrome.storage.sync.get([key], (result: { [key: string]: any }) => {
            resolve(
              result[key] !== undefined ? (result[key] as T) : defaultValue,
            );
          });
        });
      } else {
        const val = localStorage.getItem(`sync_${key}`);
        return val ? (JSON.parse(val) as T) : defaultValue;
      }
    },
    set: async <T>(key: string, value: T): Promise<void> => {
      if (isExtensionEnvironment()) {
        return new Promise((resolve) => {
          chrome.storage.sync.set({ [key]: value }, () => {
            resolve();
          });
        });
      } else {
        localStorage.setItem(`sync_${key}`, JSON.stringify(value));
      }
    },
  },
  local: {
    get: async <T>(key: string, defaultValue: T): Promise<T> => {
      if (isExtensionEnvironment()) {
        return new Promise((resolve) => {
          chrome.storage.local.get([key], (result: { [key: string]: any }) => {
            resolve(
              result[key] !== undefined ? (result[key] as T) : defaultValue,
            );
          });
        });
      } else {
        const val = localStorage.getItem(`local_${key}`);
        return val ? (JSON.parse(val) as T) : defaultValue;
      }
    },
    set: async <T>(key: string, value: T): Promise<void> => {
      if (isExtensionEnvironment()) {
        return new Promise((resolve) => {
          chrome.storage.local.set({ [key]: value }, () => {
            resolve();
          });
        });
      } else {
        localStorage.setItem(`local_${key}`, JSON.stringify(value));
      }
    },
  },
};
