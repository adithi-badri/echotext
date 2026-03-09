export type AccessibilityPrefs = {
  tts_enabled: boolean;
  tts_speed: number;
  tts_voice_id: string | null;
  font_family: 'system' | 'opendyslexic';
  font_size: number;
  line_height: number;
  letter_spacing: number;
  word_prediction: boolean;
  read_back_before_send: boolean;
  simple_mode: boolean;
};

export const DEFAULT_PREFS: AccessibilityPrefs = {
  tts_enabled: true,
  tts_speed: 1,
  tts_voice_id: null,
  font_family: 'opendyslexic',
  font_size: 18,
  line_height: 1.5,
  letter_spacing: 0,
  word_prediction: true,
  read_back_before_send: false,
  simple_mode: false,
};
