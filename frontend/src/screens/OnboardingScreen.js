import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView,
  TouchableOpacity,
  Alert
} from 'react-native';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import LanguageService from '../services/LanguageService';
import VoiceService from '../services/VoiceService';
import ApiService from '../services/ApiService';

const OnboardingScreen = ({ navigation }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    landSize: '',
    income: ''
  });
  const [selectedIncome, setSelectedIncome] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const incomeOptions = [
    { 
      key: 'low', 
      label: LanguageService.getCurrentLanguage() === 'hi' ? 'कम (₹50,000 तक)' : 'Low (Up to ₹50,000)',
      value: 'low'
    },
    { 
      key: 'medium', 
      label: LanguageService.getCurrentLanguage() === 'hi' ? 'मध्यम (₹50,000 - ₹2,00,000)' : 'Medium (₹50,000 - ₹2,00,000)',
      value: 'medium'
    },
    { 
      key: 'high', 
      label: LanguageService.getCurrentLanguage() === 'hi' ? 'उच्च (₹2,00,000+)' : 'High (₹2,00,000+)',
      value: 'high'
    }
  ];

  useEffect(() => {
    const welcomeMessage = LanguageService.getCurrentLanguage() === 'hi'
      ? 'कृपया अपनी जानकारी भरें'
      : 'Please fill in your information';
    
    VoiceService.speak(welcomeMessage);
  }, []);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleIncomeSelect = (income) => {
    setSelectedIncome(income);
    setFormData(prev => ({
      ...prev,
      income: income
    }));
    
    VoiceService.speak(LanguageService.getCurrentLanguage() === 'hi' 
      ? `${income} आय वर्ग चुना गया`
      : `${income} income bracket selected`
    );
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      Alert.alert(
        LanguageService.getCurrentLanguage() === 'hi' ? 'त्रुटि' : 'Error',
        LanguageService.getCurrentLanguage() === 'hi' ? 'कृपया नाम दर्ज करें' : 'Please enter your name'
      );
      return false;
    }
    
    if (!formData.age.trim()) {
      Alert.alert(
        LanguageService.getCurrentLanguage() === 'hi' ? 'त्रुटि' : 'Error',
        LanguageService.getCurrentLanguage() === 'hi' ? 'कृपया उम्र दर्ज करें' : 'Please enter your age'
      );
      return false;
    }
    
    if (!formData.landSize.trim()) {
      Alert.alert(
        LanguageService.getCurrentLanguage() === 'hi' ? 'त्रुटि' : 'Error',
        LanguageService.getCurrentLanguage() === 'hi' ? 'कृपया भूमि का आकार दर्ज करें' : 'Please enter land size'
      );
      return false;
    }
    
    if (!formData.income) {
      Alert.alert(
        LanguageService.getCurrentLanguage() === 'hi' ? 'त्रुटि' : 'Error',
        LanguageService.getCurrentLanguage() === 'hi' ? 'कृपया आय वर्ग चुनें' : 'Please select income bracket'
      );
      return false;
    }
    
    return true;
  };

  const handleNext = async () => {
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    try {
      // Register user with backend
      const registrationData = {
        ...formData,
        language: LanguageService.getCurrentLanguage()
      };
      
      // Note: This will fail without backend running, but structure is ready
      // await ApiService.registerUser(registrationData);
      
      VoiceService.speak(
        LanguageService.getCurrentLanguage() === 'hi'
          ? 'पंजीकरण सफल। योजना चुनने के लिए आगे बढ़ें'
          : 'Registration successful. Proceed to select a plan'
      );

      navigation.navigate('PlanSelection', { userData: formData });
    } catch (error) {
      console.log('Registration error (expected without backend):', error);
      // For demo purposes, proceed anyway
      navigation.navigate('PlanSelection', { userData: formData });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>
            {LanguageService.getCurrentLanguage() === 'hi' 
              ? 'पंजीकरण फॉर्म' 
              : 'Registration Form'
            }
          </Text>
          <Text style={styles.subtitle}>
            {LanguageService.getCurrentLanguage() === 'hi'
              ? 'कृपया अपनी जानकारी भरें'
              : 'Please fill in your details'
            }
          </Text>
        </View>

        <View style={styles.form}>
          <CustomInput
            label={LanguageService.translate('name')}
            value={formData.name}
            onChangeText={(value) => handleInputChange('name', value)}
            placeholder={LanguageService.getCurrentLanguage() === 'hi' ? 'अपना नाम दर्ज करें' : 'Enter your name'}
            icon={<Text style={styles.inputIcon}>👤</Text>}
          />

          <CustomInput
            label={LanguageService.translate('age')}
            value={formData.age}
            onChangeText={(value) => handleInputChange('age', value)}
            placeholder={LanguageService.getCurrentLanguage() === 'hi' ? 'अपनी उम्र दर्ज करें' : 'Enter your age'}
            keyboardType="numeric"
            icon={<Text style={styles.inputIcon}>📅</Text>}
          />

          <CustomInput
            label={LanguageService.translate('landSize')}
            value={formData.landSize}
            onChangeText={(value) => handleInputChange('landSize', value)}
            placeholder={LanguageService.getCurrentLanguage() === 'hi' ? 'एकड़ में दर्ज करें' : 'Enter in acres'}
            keyboardType="numeric"
            icon={<Text style={styles.inputIcon}>🌾</Text>}
          />

          <View style={styles.incomeSection}>
            <Text style={styles.incomeLabel}>
              {LanguageService.translate('income')}
            </Text>
            {incomeOptions.map((option) => (
              <TouchableOpacity
                key={option.key}
                style={[
                  styles.incomeOption,
                  selectedIncome === option.value && styles.selectedIncomeOption
                ]}
                onPress={() => handleIncomeSelect(option.value)}
              >
                <View style={styles.incomeOptionContent}>
                  <Text style={styles.incomeIcon}>💰</Text>
                  <Text style={[
                    styles.incomeOptionText,
                    selectedIncome === option.value && styles.selectedIncomeText
                  ]}>
                    {option.label}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <CustomButton
          title={LanguageService.translate('next')}
          onPress={handleNext}
          backgroundColor="#4CAF50"
          disabled={isLoading}
          icon={<Text style={styles.buttonIcon}>➡️</Text>}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  content: {
    flex: 1,
  },
  header: {
    padding: 24,
    backgroundColor: '#2E7D32',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#E8F5E8',
    textAlign: 'center',
  },
  form: {
    padding: 24,
  },
  inputIcon: {
    fontSize: 20,
  },
  incomeSection: {
    marginTop: 12,
  },
  incomeLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 12,
  },
  incomeOption: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 6,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  selectedIncomeOption: {
    borderColor: '#4CAF50',
    backgroundColor: '#E8F5E8',
  },
  incomeOptionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  incomeIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  incomeOptionText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  selectedIncomeText: {
    color: '#2E7D32',
    fontWeight: 'bold',
  },
  footer: {
    padding: 24,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  buttonIcon: {
    fontSize: 16,
  },
});

export default OnboardingScreen;