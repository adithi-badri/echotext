import { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { usePreferences } from '@/contexts/PreferencesContext';
import { speak, stopSpeaking, isSpeaking } from '@/lib/tts';
import { ComposeBar } from '@/components/ComposeBar';
import { useDictation } from '@/hooks/useDictation';

export default function ComposeScreen() {
  const router = useRouter();
  const { prefs } = usePreferences();
  const [text, setText] = useState('');
  const [dictationError, setDictationError] = useState<string | null>(null);

  const onDictationResult = useCallback((transcript: string, isFinal: boolean) => {
    if (!isFinal) return;
    setText((prev) => (prev ? prev + ' ' + transcript.trim() : transcript.trim()));
  }, []);

  const { isSupported: dictationSupported, isListening: isDictationListening, toggle: toggleDictation } = useDictation(
    onDictationResult,
    (err) => setDictationError(err)
  );

  const handleReadAloud = () => {
    if (!text.trim()) return;
    if (prefs.tts_enabled) {
      if (isSpeaking()) stopSpeaking();
      else speak(text.trim(), { rate: prefs.tts_speed });
    }
  };

  const baseFontSize = prefs.font_size;
  const lineHeight = baseFontSize * prefs.line_height;
  const fontFamily = prefs.font_family === 'opendyslexic' ? 'OpenDyslexic' : undefined;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={80}
    >
      <View style={styles.header}>
        <Text style={[styles.title, fontFamily && { fontFamily }]}>EchoText</Text>
        <Pressable style={styles.settingsBtn} onPress={() => router.push('/(app)/settings')}>
          <Text style={[styles.settingsBtnText, fontFamily && { fontFamily }]}>Settings</Text>
        </Pressable>
      </View>

      <View style={styles.main}>
        <Text style={[styles.hint, fontFamily && { fontFamily }]}>
          Type your message. Tap Read aloud to hear it, then Share or SMS to send.
        </Text>
        <TextInput
          style={[
            styles.input,
            {
              fontSize: baseFontSize,
              lineHeight,
              letterSpacing: prefs.letter_spacing,
              ...(fontFamily && { fontFamily }),
            },
          ]}
          value={text}
          onChangeText={setText}
          placeholder="Type here…"
          placeholderTextColor="#888"
          multiline
          maxLength={2000}
        />
        {dictationError && (
          <Text style={styles.errorText}>{dictationError}</Text>
        )}
        <Pressable
          style={[styles.readAloudBtn, !text.trim() && styles.readAloudBtnDisabled]}
          onPress={handleReadAloud}
          disabled={!text.trim()}
        >
          <Text style={[styles.readAloudBtnText, fontFamily && { fontFamily }]}>
            {isSpeaking() ? 'Stop' : 'Read aloud'}
          </Text>
        </Pressable>
      </View>

      <ComposeBar
        value={text}
        onChangeText={setText}
        onShare={() => {}}
        onSpeak={dictationSupported ? toggleDictation : undefined}
        isDictationListening={isDictationListening}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    paddingTop: 56,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#eee',
  },
  settingsBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  settingsBtnText: {
    color: '#6366f1',
    fontSize: 16,
  },
  main: {
    flex: 1,
    padding: 16,
  },
  hint: {
    fontSize: 14,
    color: '#888',
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#2d2d44',
    color: '#fff',
    borderRadius: 12,
    padding: 16,
    minHeight: 120,
    maxHeight: 200,
    marginBottom: 16,
  },
  readAloudBtn: {
    backgroundColor: '#6366f1',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  readAloudBtnDisabled: {
    opacity: 0.5,
  },
  readAloudBtnText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },
  errorText: {
    fontSize: 13,
    color: '#ef4444',
    marginBottom: 8,
  },
});
