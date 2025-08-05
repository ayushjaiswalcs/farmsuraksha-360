import * as Speech from 'expo-speech';

class VoiceService {
  constructor() {
    this.currentLanguage = 'en';
  }

  setLanguage(language) {
    this.currentLanguage = language;
  }

  speak(text, options = {}) {
    const speechOptions = {
      language: this.currentLanguage === 'hi' ? 'hi-IN' : 'en-US',
      pitch: 1.0,
      rate: 0.8,
      ...options
    };

    Speech.speak(text, speechOptions);
  }

  stop() {
    Speech.stop();
  }

  async isSpeaking() {
    return await Speech.isSpeakingAsync();
  }
}

export default new VoiceService();