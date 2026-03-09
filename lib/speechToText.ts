import { Platform } from 'react-native';

const SpeechRecognition =
  typeof window !== 'undefined'
    ? (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionInstance }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionInstance }).webkitSpeechRecognition
    : null;

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: (event: SpeechRecognitionResultEvent) => void;
  onerror: (event: { error: string }) => void;
  onend: () => void;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionResultEvent {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}

export function isSpeechToTextSupported(): boolean {
  if (Platform.OS !== 'web') return false;
  return typeof SpeechRecognition === 'function';
}

let recognition: SpeechRecognitionInstance | null = null;
let listening = false;
let lastProcessedResultIndex = -1;

const listeners: Array<() => void> = [];

function notifyListening(): void {
  listeners.forEach((fn) => fn());
}

export function startSpeechToText(
  onResult: (transcript: string, isFinal: boolean) => void,
  onError?: (err: string) => void
): void {
  if (!isSpeechToTextSupported() || !SpeechRecognition) {
    onError?.('Speech-to-text is not supported on this device. Try the web app in Chrome or Edge.');
    return;
  }
  stopSpeechToText();
  try {
    lastProcessedResultIndex = -1;
    recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    recognition.onresult = (event: SpeechRecognitionResultEvent) => {
      const results = event.results;
      if (results.length === 0) return;
      const idx = typeof event.resultIndex === 'number' ? event.resultIndex : -1;
      if (idx >= 0) {
        if (idx >= results.length) return;
        lastProcessedResultIndex = idx;
        const result = results[idx];
        const len = result.length;
        if (len > 0) {
          const last = result[len - 1];
          onResult(last.transcript, result.isFinal);
        }
      } else {
        for (let i = lastProcessedResultIndex + 1; i < results.length; i++) {
          const result = results[i];
          const len = result.length;
          if (len > 0) {
            const last = result[len - 1];
            onResult(last.transcript, result.isFinal);
          }
        }
        lastProcessedResultIndex = results.length - 1;
      }
    };
    recognition.onerror = (e: { error: string }) => {
      if (e.error !== 'aborted') onError?.(e.error);
    };
    recognition.onend = () => {
      listening = false;
      notifyListening();
    };
    recognition.start();
    listening = true;
    notifyListening();
  } catch (e) {
    onError?.(e instanceof Error ? e.message : 'Could not start speech recognition');
  }
}

export function stopSpeechToText(): void {
  if (recognition && listening) {
    try {
      recognition.stop();
    } catch (_) {}
    recognition = null;
    listening = false;
    notifyListening();
  }
}

export function isSpeechToTextListening(): boolean {
  return listening;
}

export function subscribeSpeechToText(callback: () => void): () => void {
  listeners.push(callback);
  return () => {
    const i = listeners.indexOf(callback);
    if (i !== -1) listeners.splice(i, 1);
  };
}
