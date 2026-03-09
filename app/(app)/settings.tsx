import { View, Text, ScrollView, Pressable, StyleSheet, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { usePreferences } from '@/contexts/PreferencesContext';

export default function SettingsScreen() {
  const router = useRouter();
  const { prefs, setPrefs, savePrefs } = usePreferences();
  const fontFamily = prefs.font_family === 'opendyslexic' ? 'OpenDyslexic' : undefined;

  const update = (partial: Parameters<typeof setPrefs>[0]) => {
    setPrefs(partial);
    savePrefs();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={[styles.backText, fontFamily && { fontFamily }]}>Back</Text>
        </Pressable>
        <Text style={[styles.title, fontFamily && { fontFamily }]}>Settings</Text>
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.sectionTitle, fontFamily && { fontFamily }]}>Hearing</Text>
        <View style={styles.row}>
          <Text style={[styles.label, fontFamily && { fontFamily }]}>Read messages aloud (TTS)</Text>
          <Switch
            value={prefs.tts_enabled}
            onValueChange={(v) => update({ tts_enabled: v })}
            trackColor={{ false: '#333', true: '#6366f1' }}
          />
        </View>
        <View style={styles.row}>
          <Text style={[styles.label, fontFamily && { fontFamily }]}>TTS speed</Text>
          <View style={styles.speedRow}>
            {[0.75, 1, 1.25, 1.5].map((s) => (
              <Pressable
                key={s}
                style={[styles.speedBtn, prefs.tts_speed === s && styles.speedBtnActive]}
                onPress={() => update({ tts_speed: s })}
              >
                <Text style={[styles.speedBtnText, fontFamily && { fontFamily }]}>{s}x</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <Text style={[styles.sectionTitle, fontFamily && { fontFamily }]}>Reading & typing</Text>
        <View style={styles.row}>
          <Text style={[styles.label, fontFamily && { fontFamily }]}>Font</Text>
          <View style={styles.fontOptions}>
            <Pressable
              style={[styles.optionBtn, prefs.font_family === 'system' && styles.optionBtnActive]}
              onPress={() => update({ font_family: 'system' })}
            >
              <Text style={[styles.optionBtnText, fontFamily && { fontFamily }]}>System</Text>
            </Pressable>
            <Pressable
              style={[styles.optionBtn, prefs.font_family === 'opendyslexic' && styles.optionBtnActive]}
              onPress={() => update({ font_family: 'opendyslexic' })}
            >
              <Text style={[styles.optionBtnText, fontFamily && { fontFamily }]}>OpenDyslexic</Text>
            </Pressable>
          </View>
        </View>
        <View style={styles.row}>
          <Text style={[styles.label, fontFamily && { fontFamily }]}>Font size</Text>
          <View style={styles.speedRow}>
            {[16, 18, 20, 22].map((s) => (
              <Pressable
                key={s}
                style={[styles.speedBtn, prefs.font_size === s && styles.speedBtnActive]}
                onPress={() => update({ font_size: s })}
              >
                <Text style={[styles.speedBtnText, fontFamily && { fontFamily }]}>{s}</Text>
              </Pressable>
            ))}
          </View>
        </View>
        <View style={styles.row}>
          <Text style={[styles.label, fontFamily && { fontFamily }]}>Line height</Text>
          <View style={styles.speedRow}>
            {[1.2, 1.5, 1.8, 2].map((s) => (
              <Pressable
                key={s}
                style={[styles.speedBtn, prefs.line_height === s && styles.speedBtnActive]}
                onPress={() => update({ line_height: s })}
              >
                <Text style={[styles.speedBtnText, fontFamily && { fontFamily }]}>{s}</Text>
              </Pressable>
            ))}
          </View>
        </View>
        <View style={styles.row}>
          <Text style={[styles.label, fontFamily && { fontFamily }]}>Word prediction</Text>
          <Switch
            value={prefs.word_prediction}
            onValueChange={(v) => update({ word_prediction: v })}
            trackColor={{ false: '#333', true: '#6366f1' }}
          />
        </View>
        <View style={styles.row}>
          <Text style={[styles.label, fontFamily && { fontFamily }]}>Read aloud before Share/SMS</Text>
          <Switch
            value={prefs.read_back_before_send}
            onValueChange={(v) => update({ read_back_before_send: v })}
            trackColor={{ false: '#333', true: '#6366f1' }}
          />
        </View>
        <View style={styles.row}>
          <Text style={[styles.label, fontFamily && { fontFamily }]}>Simple mode (fewer options)</Text>
          <Switch
            value={prefs.simple_mode}
            onValueChange={(v) => update({ simple_mode: v })}
            trackColor={{ false: '#333', true: '#6366f1' }}
          />
        </View>
      </ScrollView>
    </View>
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
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  backText: {
    color: '#6366f1',
    fontSize: 16,
    marginRight: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#eee',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 48,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#a5b4fc',
    marginTop: 24,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#333',
  },
  label: {
    fontSize: 16,
    color: '#eee',
    flex: 1,
  },
  speedRow: {
    flexDirection: 'row',
    gap: 8,
  },
  speedBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#2d2d44',
  },
  speedBtnActive: {
    backgroundColor: '#6366f1',
  },
  speedBtnText: {
    color: '#fff',
    fontSize: 14,
  },
  optionBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#2d2d44',
    marginLeft: 8,
  },
  optionBtnActive: {
    backgroundColor: '#6366f1',
  },
  optionBtnText: {
    color: '#fff',
    fontSize: 14,
  },
  fontOptions: {
    flexDirection: 'row',
    gap: 8,
  },
});
