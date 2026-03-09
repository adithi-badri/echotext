/**
 * Speech-to-text: uses native APIs where available.
 * On iOS/Android, expo-speech does not include STT; this module provides
 * a placeholder that can be replaced with @react-native-voice/voice or
 * Expo's future STT API. For now we expose a simple callback-based API.
 */

export type STTResult = {
  text: string;
  isFinal: boolean;
};

export type STTOptions = {
  onResult?: (result: STTResult) => void;
  onError?: (error: Error) => void;
};

let isListening = false;

export function startListening(_options: STTOptions = {}): void {
  // Placeholder: in a full implementation, wire to native STT (e.g. @react-native-voice/voice).
  // For MVP we show a "Speak to type" button that opens the keyboard; user can paste or type.
  isListening = true;
}

export function stopListening(): void {
  isListening = false;
}

export function getIsListening(): boolean {
  return isListening;
}

// Optional: when using Expo development build or a package that provides STT,
// implement startListening/stopListening to call the native module and invoke onResult.
// Example with @react-native-voice/voice:
// Voice.onSpeechResults = (e) => options?.onResult?.({ text: e.value?.[0] ?? '', isFinal: true });
// Voice.start(locale);
