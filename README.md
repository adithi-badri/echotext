# EchoText

Accessibility-focused messaging app: text-to-speech, speech-to-text, dyslexia-friendly fonts and settings, in-app chat and share/SMS.

## Setup

1. **Install dependencies**

   ```bash
   cd echotext && npm install
   ```

2. **Supabase**

   - Create a project at [supabase.com](https://supabase.com).
   - In the SQL Editor, run the contents of `supabase/migrations/001_initial.sql`.
   - In **Database > Replication**, enable Realtime for the `messages` table so new messages appear live.
   - In Project Settings > API, copy the project URL and anon key.
   - Copy `.env.example` to `.env` and set:

   ```env
   EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

3. **Run the app**

   ```bash
   npx expo start
   ```

   Then press `i` for iOS simulator or `a` for Android emulator, or scan the QR code with Expo Go.

## Features

- **Auth:** Sign up / sign in with email.
- **Conversations:** Add a contact by email; start a 1:1 conversation.
- **Chat:** Send messages; tap a message to hear it read aloud (TTS); compose with word prediction; optional read-back before send.
- **Settings:** TTS on/off and speed; font (system / OpenDyslexic); font size and line height; word prediction; read-back before send; simple mode.
- **Share / SMS:** From the compose box, use “Share” to open the system share sheet or “SMS” to open the SMS app with the message.

## OpenDyslexic font

To use the OpenDyslexic font, add the font file (e.g. `OpenDyslexic-Regular.otf`) to `assets/fonts/` and load it in `lib/fonts.ts` (see the comment there). Otherwise the app uses the system font.

## Speech-to-text (STT)

The mic button is wired in the UI; actual “speak to type” requires a native STT module (e.g. `@react-native-voice/voice` or Expo’s future STT API). Install and connect it in `lib/stt.ts` and the compose screen.
