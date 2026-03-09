import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { usePreferences } from '@/contexts/PreferencesContext';
import { speak, stopSpeaking, isSpeaking } from '@/lib/tts';

type MessageBubbleProps = {
  id: string;
  body: string;
  isOwn: boolean;
  onPlaying?: (id: string) => void;
  onStopped?: () => void;
};

export function MessageBubble({ id, body, isOwn, onPlaying, onStopped }: MessageBubbleProps) {
  const { prefs } = usePreferences();
  const [playingId, setPlayingId] = React.useState<string | null>(null);

  const handlePress = async () => {
    if (!prefs.tts_enabled) return;
    if (isSpeaking() && playingId === id) {
      stopSpeaking();
      setPlayingId(null);
      onStopped?.();
      return;
    }
    stopSpeaking();
    setPlayingId(id);
    onPlaying?.(id);
    try {
      await speak(body, {
        rate: prefs.tts_speed,
        volume: 1,
        onDone: () => {
          setPlayingId(null);
          onStopped?.();
        },
        onError: () => {
          setPlayingId(null);
          onStopped?.();
        },
      });
    } catch {
      setPlayingId(null);
      onStopped?.();
    }
  };

  const baseFontSize = prefs.font_size;
  const lineHeight = baseFontSize * prefs.line_height;
  const fontFamily = prefs.font_family === 'opendyslexic' ? undefined : undefined; // System or load OpenDyslexic

  return (
    <Pressable
      style={[styles.bubble, isOwn ? styles.own : styles.other, playingId === id && styles.playing]}
      onPress={handlePress}
    >
      <Text
        style={[
          styles.body,
          {
            fontSize: baseFontSize,
            lineHeight,
            letterSpacing: prefs.letter_spacing,
            fontFamily,
          },
          isOwn && styles.ownText,
        ]}
      >
        {body}
      </Text>
      {prefs.tts_enabled && (
        <Text style={styles.hint}>
          {playingId === id ? 'Tap to stop' : 'Tap to read aloud'}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bubble: {
    maxWidth: '82%',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 16,
    marginVertical: 4,
  },
  own: {
    alignSelf: 'flex-end',
    backgroundColor: '#6366f1',
  },
  other: {
    alignSelf: 'flex-start',
    backgroundColor: '#2d2d44',
  },
  playing: {
    borderWidth: 2,
    borderColor: '#a5b4fc',
  },
  body: {
    color: '#eee',
  },
  ownText: {
    color: '#fff',
  },
  hint: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
  },
});
