import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { PreferencesProvider } from '@/contexts/PreferencesContext';
import { loadFonts } from '@/lib/fonts';

export default function RootLayout() {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [fontError, setFontError] = useState<Error | null>(null);

  useEffect(() => {
    loadFonts().then(() => setFontsLoaded(true)).catch(setFontError);
  }, []);

  useEffect(() => {
    if (fontError) console.warn('Font loading error:', fontError);
  }, [fontError]);

  if (!fontsLoaded) return null;

  return (
    <PreferencesProvider>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(app)" />
      </Stack>
    </PreferencesProvider>
  );
}
