import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_PREFS, type AccessibilityPrefs } from '@/lib/types';
import { loadPreferences, savePreferences } from '@/lib/preferencesStorage';

type PreferencesContextType = {
  prefs: AccessibilityPrefs;
  setPrefs: (p: Partial<AccessibilityPrefs>) => void;
  savePrefs: () => Promise<void>;
};

const PreferencesContext = createContext<PreferencesContextType | null>(null);

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [prefs, setPrefsState] = useState<AccessibilityPrefs>(DEFAULT_PREFS);

  useEffect(() => {
    loadPreferences().then((saved) => {
      if (saved) setPrefsState((prev) => ({ ...prev, ...saved }));
    });
  }, []);

  const setPrefs = (partial: Partial<AccessibilityPrefs>) => {
    setPrefsState((prev) => ({ ...prev, ...partial }));
  };

  const savePrefs = async () => {
    await savePreferences(prefs);
  };

  return (
    <PreferencesContext.Provider value={{ prefs, setPrefs, savePrefs }}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error('usePreferences must be used within PreferencesProvider');
  return ctx;
}
