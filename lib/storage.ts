// lib/storage.ts

// Set an item in localStorage
export function setStorageItem(key: string, value: any) {
  if (typeof window !== "undefined") {
    localStorage.setItem(key, JSON.stringify(value));
  }
}

// Get an item from localStorage
export function getStorageItem<T = any>(key: string): T | null {
  if (typeof window !== "undefined") {
    const item = localStorage.getItem(key) as string | null;
    return item ? JSON.parse(item) : null;
  }
    return null;
}

// Remove an item from localStorage
export function removeStorageItem(key: string) {
  if (typeof window !== "undefined") {
    localStorage.removeItem(key);
  }
}