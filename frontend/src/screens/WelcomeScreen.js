import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  TouchableOpacity,
  Image,
  Alert
} from 'react-native';
import CustomButton from '../components/CustomButton';
import LanguageService from '../services/LanguageService';
import VoiceService from '../services/VoiceService';

const WelcomeScreen = ({ navigation }) => {
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Speak welcome message when component mounts
    const welcomeMessage = selectedLanguage === 'hi' 
      ? 'फार्मसुरक्षा 360 में आपका स्वागत है'
      : 'Welcome to FarmSuraksha 360';
    
    VoiceService.speak(welcomeMessage);
  }, []);

  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language);
    LanguageService.setLanguage(language);
    VoiceService.setLanguage(language);
    
    const message = language === 'hi' 
      ? 'हिंदी भाषा चुनी गई'
      : 'English language selected';
    
    VoiceService.speak(message);
  };

  const handleVoiceStart = () => {
    const message = selectedLanguage === 'hi'
      ? 'आवाज़ के साथ शुरू करने के लिए तैयार'
      : 'Ready to start with voice guidance';
    
    VoiceService.speak(message);
    
    setTimeout(() => {
      navigation.navigate('Onboarding');
    }, 2000);
  };

  const handleGetStarted = () => {
    setIsLoading(true);
    
    const message = selectedLanguage === 'hi'
      ? 'पंजीकरण शुरू कर रहे हैं'
      : 'Starting registration process';
    
    VoiceService.speak(message);
    
    setTimeout(() => {
      navigation.navigate('Onboarding');
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <View style={styles.logoPlaceholder}>
            <Text style={styles.logoText}>🌾</Text>
          </View>
        </View>
        <Text style={styles.title}>
          {selectedLanguage === 'hi' 
            ? 'फार्मसुरक्षा 360' 
            : 'FarmSuraksha 360'
          }
        </Text>
        <Text style={styles.subtitle}>
          {selectedLanguage === 'hi'
            ? 'किसानों के लिए सुरक्षा'
            : 'Protection for Farmers'
          }
        </Text>
      </View>

      <View style={styles.languageSection}>
        <Text style={styles.languageTitle}>
          {LanguageService.translate('selectLanguage')}
        </Text>
        
        <View style={styles.languageButtons}>
          <TouchableOpacity
            style={[
              styles.languageButton,
              selectedLanguage === 'hi' && styles.selectedLanguage
            ]}
            onPress={() => handleLanguageSelect('hi')}
          >
            <Text style={[
              styles.languageButtonText,
              selectedLanguage === 'hi' && styles.selectedLanguageText
            ]}>
              हिंदी
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.languageButton,
              selectedLanguage === 'en' && styles.selectedLanguage
            ]}
            onPress={() => handleLanguageSelect('en')}
          >
            <Text style={[
              styles.languageButtonText,
              selectedLanguage === 'en' && styles.selectedLanguageText
            ]}>
              English
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.actionSection}>
        <CustomButton
          title={LanguageService.translate('voiceStart')}
          onPress={handleVoiceStart}
          backgroundColor="#FF6B35"
          icon={<Text style={styles.buttonIcon}>🎤</Text>}
        />
        
        <CustomButton
          title={LanguageService.translate('getStarted')}
          onPress={handleGetStarted}
          backgroundColor="#4CAF50"
          icon={<Text style={styles.buttonIcon}>▶️</Text>}
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          {selectedLanguage === 'hi'
            ? 'सरल • सुरक्षित • विश्वसनीय'
            : 'Simple • Secure • Reliable'
          }
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: '#2E7D32',
  },
  logoContainer: {
    marginBottom: 20,
  },
  logoPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#E8F5E8',
    textAlign: 'center',
  },
  languageSection: {
    padding: 24,
    alignItems: 'center',
  },
  languageTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 20,
  },
  languageButtons: {
    flexDirection: 'row',
    gap: 16,
  },
  languageButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#4CAF50',
    backgroundColor: '#fff',
    minWidth: 120,
  },
  selectedLanguage: {
    backgroundColor: '#4CAF50',
  },
  languageButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
    textAlign: 'center',
  },
  selectedLanguageText: {
    color: '#fff',
  },
  actionSection: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 16,
  },
  buttonIcon: {
    fontSize: 20,
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});

export default WelcomeScreen;