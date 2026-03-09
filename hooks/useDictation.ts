import { useState, useEffect, useCallback } from 'react';
import {
  isSpeechToTextSupported,
  startSpeechToText,
  stopSpeechToText,
  isSpeechToTextListening,
  subscribeSpeechToText,
} from '@/lib/speechToText';

export function useDictation(
  onResult: (transcript: string, isFinal: boolean) => void,
  onError?: (err: string) => void
) {
  const [isListening, setListening] = useState(false);
  const isSupported = isSpeechToTextSupported();

  useEffect(() => {
    const unsub = subscribeSpeechToText(() => setListening(isSpeechToTextListening()));
    return unsub;
  }, []);

  const toggle = useCallback(() => {
    if (isListening) {
      stopSpeechToText();
    } else {
      startSpeechToText(
        (transcript, isFinal) => onResult(transcript, isFinal),
        (err) => {
          onError?.(err);
          setListening(false);
        }
      );
    }
  }, [isListening, onResult, onError]);

  return { isSupported, isListening, toggle };
}
