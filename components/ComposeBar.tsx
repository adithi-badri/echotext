import { View, Text, TextInput, Pressable, ScrollView, StyleSheet, Share, Linking } from 'react-native';
import { usePreferences } from '@/contexts/PreferencesContext';
import { getPredictions } from '@/lib/wordPrediction';

type ComposeBarProps = {
  value: string;
  onChangeText: (t: string) => void;
  onSend?: () => void;
  onSpeak?: () => void;
  onShare?: () => void;
  placeholder?: string;
  isDictationListening?: boolean;
};

export function ComposeBar({
  value,
  onChangeText,
  onSend,
  onSpeak,
  onShare,
  placeholder = 'Message…',
  isDictationListening = false,
}: ComposeBarProps) {
  const { prefs } = usePreferences();
  const predictions = prefs.word_prediction ? getPredictions(value.split(/\s+/).pop() || '', 5) : [];
  const baseFontSize = prefs.font_size;
  const lineHeight = baseFontSize * prefs.line_height;
  const fontFamily = prefs.font_family === 'opendyslexic' ? 'OpenDyslexic' : undefined;

  const insertPrediction = (word: string) => {
    const parts = value.trimEnd().split(/\s+/);
    parts.pop();
    const newText = (parts.length ? parts.join(' ') + ' ' : '') + word + ' ';
    onChangeText(newText);
  };

  const handleShare = () => {
    if (!value.trim()) return;
    Share.share({
      message: value.trim(),
      title: 'EchoText message',
    }).catch(() => {});
    onShare?.();
  };

  const handleSendAsSms = () => {
    if (!value.trim()) return;
    Linking.openURL(`sms:?body=${encodeURIComponent(value.trim())}`).catch(() => {});
    onShare?.();
  };

  return (
    <View style={styles.container}>
      {predictions.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.predictionRow}
          contentContainerStyle={styles.predictionContent}
        >
          {predictions.map((w) => (
            <Pressable
              key={w}
              style={styles.chip}
              onPress={() => insertPrediction(w)}
            >
              <Text style={[styles.chipText, { fontSize: baseFontSize * 0.9 }, fontFamily && { fontFamily }]}>{w}</Text>
            </Pressable>
          ))}
        </ScrollView>
      )}
      <View style={styles.row}>
        {onSpeak && (
          <Pressable
            style={[styles.micBtn, isDictationListening && styles.micBtnActive]}
            onPress={onSpeak}
          >
            <Text style={styles.micBtnText}>{isDictationListening ? '⏹' : '🎤'}</Text>
          </Pressable>
        )}
        <TextInput
          style={[
            styles.input,
            {
              fontSize: baseFontSize,
              lineHeight,
              minHeight: Math.max(44, lineHeight + 20),
              ...(fontFamily && { fontFamily }),
            },
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#888"
          multiline
          maxLength={2000}
        />
        {value.trim() && onShare && (
          <>
            <Pressable style={styles.shareBtn} onPress={handleShare}>
              <Text style={[styles.shareBtnText, fontFamily && { fontFamily }]}>Share</Text>
            </Pressable>
            <Pressable style={styles.shareBtn} onPress={handleSendAsSms}>
              <Text style={[styles.shareBtnText, fontFamily && { fontFamily }]}>SMS</Text>
            </Pressable>
          </>
        )}
        {onSend && (
          <Pressable
            style={[styles.sendBtn, !value.trim() && styles.sendBtnDisabled]}
            onPress={onSend}
            disabled={!value.trim()}
          >
            <Text style={[styles.sendBtnText, fontFamily && { fontFamily }]}>Send</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1a1a2e',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#333',
    paddingBottom: 24,
  },
  predictionRow: {
    maxHeight: 40,
    marginBottom: 4,
  },
  predictionContent: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    gap: 8,
    alignItems: 'center',
  },
  chip: {
    backgroundColor: '#2d2d44',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
  },
  chipText: {
    color: '#a5b4fc',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 12,
    gap: 8,
  },
  micBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#2d2d44',
    justifyContent: 'center',
    alignItems: 'center',
  },
  micBtnActive: {
    backgroundColor: '#6366f1',
  },
  micBtnText: {
    fontSize: 22,
  },
  input: {
    flex: 1,
    backgroundColor: '#2d2d44',
    color: '#fff',
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 10,
    maxHeight: 120,
  },
  sendBtn: {
    backgroundColor: '#6366f1',
    paddingHorizontal: 18,
    height: 44,
    justifyContent: 'center',
    borderRadius: 22,
  },
  shareBtn: {
    paddingHorizontal: 12,
    height: 44,
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: '#2d2d44',
  },
  shareBtnText: {
    color: '#a5b4fc',
    fontSize: 14,
    fontWeight: '600',
  },
  sendBtnDisabled: {
    opacity: 0.5,
  },
  sendBtnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
