import * as Speech from 'expo-speech';

export type TTSOptions = {
  rate?: number;
  pitch?: number;
  volume?: number;
  voice?: string;
  onDone?: () => void;
  onError?: (err: Error) => void;
};

let currentSpeaking = false;

export function speak(text: string, options: TTSOptions = {}) {
  const {
    rate = 1,
    pitch = 1,
    volume = 1,
    voice,
    onDone,
    onError,
  } = options;

  stopSpeaking();

  return new Promise<void>((resolve, reject) => {
    currentSpeaking = true;
    Speech.speak(text, {
      language: 'en-US',
      rate,
      pitch,
      volume,
      voice: voice || undefined,
      onDone: () => {
        currentSpeaking = false;
        onDone?.();
        resolve();
      },
      onError: (err) => {
        currentSpeaking = false;
        onError?.(err as Error);
        reject(err);
      },
    });
  });
}

export function stopSpeaking() {
  if (currentSpeaking) {
    Speech.stop();
    currentSpeaking = false;
  }
}

export function isSpeaking() {
  return currentSpeaking;
}

export async function getAvailableVoices() {
  return Speech.getAvailableVoicesAsync();
}
