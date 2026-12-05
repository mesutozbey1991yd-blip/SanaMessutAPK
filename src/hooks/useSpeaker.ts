import { useCallback } from 'react';
import { speak, stopSpeech, type SpeechLanguage } from '@/lib/speech';
import { getStoredSpeechSettings, useSpeechSettings } from '@/hooks/useSpeechSettings';

export function useSpeaker() {
  const { settings } = useSpeechSettings();
  return useCallback(
    (text: string, language: SpeechLanguage) => {
      stopSpeech();
      const currentSettings = getStoredSpeechSettings(settings);
      return speak(text, {
        language,
        rate: currentSettings.rate,
        voiceURI: language === 'fi' ? currentSettings.fiVoiceURI : currentSettings.trVoiceURI,
      });
    },
    [settings],
  );
}
