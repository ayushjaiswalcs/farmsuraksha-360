const translations = {
  en: {
    welcome: 'Welcome to FarmSuraksha 360',
    selectLanguage: 'Select Language',
    hindi: 'हिंदी',
    english: 'English',
    getStarted: 'Get Started',
    voiceStart: 'Touch to Start with Voice',
    name: 'Name',
    age: 'Age',
    landSize: 'Land Size (acres)',
    income: 'Income Bracket',
    next: 'Next',
    back: 'Back',
    selectPlan: 'Select Insurance Plan',
    basicPlan: 'Basic Plan',
    advancedPlan: 'Advanced Plan',
    premiumPlan: 'Premium Plan',
    viewLegacyKit: 'View Legacy Kit',
    confirm: 'Confirm',
    confirmation: 'Confirmation',
    thankYou: 'Thank you for enrolling!',
    shareWhatsApp: 'Share on WhatsApp',
    callSupport: 'Call Support',
    planDetails: 'Plan Details',
    coverage: 'Coverage',
    premium: 'Premium',
    benefits: 'Benefits'
  },
  hi: {
    welcome: 'फार्मसुरक्षा 360 में आपका स्वागत है',
    selectLanguage: 'भाषा चुनें',
    hindi: 'हिंदी',
    english: 'English',
    getStarted: 'शुरू करें',
    voiceStart: 'आवाज़ के साथ शुरू करने के लिए स्पर्श करें',
    name: 'नाम',
    age: 'उम्र',
    landSize: 'भूमि का आकार (एकड़)',
    income: 'आय वर्ग',
    next: 'आगे',
    back: 'पीछे',
    selectPlan: 'बीमा योजना चुनें',
    basicPlan: 'बेसिक प्लान',
    advancedPlan: 'एडवांस प्लान',
    premiumPlan: 'प्रीमियम प्लान',
    viewLegacyKit: 'लेगेसी किट देखें',
    confirm: 'पुष्टि करें',
    confirmation: 'पुष्टि',
    thankYou: 'नामांकन के लिए धन्यवाद!',
    shareWhatsApp: 'व्हाट्सएप पर साझा करें',
    callSupport: 'सहायता को कॉल करें',
    planDetails: 'योजना विवरण',
    coverage: 'कवरेज',
    premium: 'प्रीमियम',
    benefits: 'लाभ'
  }
};

class LanguageService {
  constructor() {
    this.currentLanguage = 'en';
  }

  setLanguage(language) {
    this.currentLanguage = language;
  }

  getCurrentLanguage() {
    return this.currentLanguage;
  }

  translate(key) {
    return translations[this.currentLanguage][key] || key;
  }

  getAllTranslations() {
    return translations[this.currentLanguage];
  }
}

export default new LanguageService();