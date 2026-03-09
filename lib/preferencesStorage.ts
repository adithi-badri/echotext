import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import type { AccessibilityPrefs } from './types';

const PREFS_KEY = 'echotext_prefs';

function getStorage() {
  if (Platform.OS === 'web' && typeof localStorage !== 'undefined') {
    return {
      getItem: async () => localStorage.getItem(PREFS_KEY),
      setItem: async (_: string, value: string) => {
        localStorage.setItem(PREFS_KEY, value);
      },
      removeItem: async () => localStorage.removeItem(PREFS_KEY),
    };
  }
  return {
    getItem: (key: string) => SecureStore.getItemAsync(key),
    setItem: (key: string, value: string) => SecureStore.setItemAsync(key, value),
    removeItem: (key: string) => SecureStore.deleteItemAsync(key),
  };
}

const storage = getStorage();

export async function loadPreferences(): Promise<Partial<AccessibilityPrefs> | null> {
  try {
    const raw = await storage.getItem(PREFS_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Partial<AccessibilityPrefs>;
  } catch {
    return null;
  }
}

export async function savePreferences(prefs: AccessibilityPrefs): Promise<void> {
  try {
    await storage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {}
}
