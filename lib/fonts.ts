import * as Font from 'expo-font';

// OpenDyslexic – designed to improve readability for many people with dyslexia
const OPEN_DYSLEXIC_URI = 'https://cdn.jsdelivr.net/npm/open-dyslexic@1.0.0/compiled/OpenDyslexic-Regular.woff';

const customFonts: Record<string, number> = {};

export async function loadFonts() {
  const toLoad: Record<string, string | number | { uri: string }> = { ...customFonts };
  toLoad['OpenDyslexic'] = { uri: OPEN_DYSLEXIC_URI };
  try {
    await Font.loadAsync(toLoad);
  } catch (_) {
    // OpenDyslexic may fail on some platforms (e.g. native without network); app still works with system font
  }
}

export const FONT_FAMILY_SYSTEM = 'System';
export const FONT_FAMILY_DYSLEXIC = 'OpenDyslexic';
export const FONT_FAMILY_DEFAULT = undefined;
