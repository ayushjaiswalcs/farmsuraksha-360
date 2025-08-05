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
import CustomButton from '../components/CustomButton';
import LanguageService from '../services/LanguageService';
import VoiceService from '../services/VoiceService';
import ApiService from '../services/ApiService';

const PlanSelectionScreen = ({ navigation, route }) => {
  const { userData } = route.params || {};
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [plans, setPlans] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const defaultPlans = [
    {
      id: 'basic',
      name: LanguageService.getCurrentLanguage() === 'hi' ? 'बेसिक प्लान' : 'Basic Plan',
      coverage: LanguageService.getCurrentLanguage() === 'hi' ? '₹50,000' : '₹50,000',
      premium: LanguageService.getCurrentLanguage() === 'hi' ? '₹2,000/वर्ष' : '₹2,000/year',
      benefits: LanguageService.getCurrentLanguage() === 'hi' 
        ? ['प्राकृतिक आपदा कवरेज', 'फसल नुकसान', 'बेसिक सहायता']
        : ['Natural disaster coverage', 'Crop loss protection', 'Basic support'],
      color: '#4CAF50',
      icon: '🌱'
    },
    {
      id: 'advanced',
      name: LanguageService.getCurrentLanguage() === 'hi' ? 'एडवांस प्लान' : 'Advanced Plan',
      coverage: LanguageService.getCurrentLanguage() === 'hi' ? '₹1,50,000' : '₹1,50,000',
      premium: LanguageService.getCurrentLanguage() === 'hi' ? '₹5,000/वर्ष' : '₹5,000/year',
      benefits: LanguageService.getCurrentLanguage() === 'hi'
        ? ['प्राकृतिक आपदा कवरेज', 'फसल नुकसान', 'उपकरण सुरक्षा', '24/7 सहायता']
        : ['Natural disaster coverage', 'Crop loss protection', 'Equipment protection', '24/7 support'],
      color: '#FF9800',
      icon: '🌾'
    },
    {
      id: 'premium',
      name: LanguageService.getCurrentLanguage() === 'hi' ? 'प्रीमियम प्लान' : 'Premium Plan',
      coverage: LanguageService.getCurrentLanguage() === 'hi' ? '₹3,00,000' : '₹3,00,000',
      premium: LanguageService.getCurrentLanguage() === 'hi' ? '₹8,000/वर्ष' : '₹8,000/year',
      benefits: LanguageService.getCurrentLanguage() === 'hi'
        ? ['संपूर्ण कवरेज', 'परिवार सुरक्षा', 'प्राथमिकता सहायता', 'वित्तीय सलाह']
        : ['Comprehensive coverage', 'Family protection', 'Priority support', 'Financial advice'],
      color: '#9C27B0',
      icon: '👑'
    }
  ];

  useEffect(() => {
    loadPlans();
    
    const welcomeMessage = LanguageService.getCurrentLanguage() === 'hi'
      ? 'अपने लिए सबसे अच्छी योजना चुनें'
      : 'Choose the best plan for you';
    
    VoiceService.speak(welcomeMessage);
  }, []);

  const loadPlans = async () => {
    try {
      // Try to fetch from API, fallback to default plans
      // const fetchedPlans = await ApiService.getPlans();
      // setPlans(fetchedPlans);
      
      // For demo, use default plans
      setPlans(defaultPlans);
    } catch (error) {
      console.log('Failed to fetch plans from API, using defaults');
      setPlans(defaultPlans);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
    
    VoiceService.speak(
      LanguageService.getCurrentLanguage() === 'hi'
        ? `${plan.name} चुना गया`
        : `${plan.name} selected`
    );
  };

  const handleNext = async () => {
    if (!selectedPlan) {
      Alert.alert(
        LanguageService.getCurrentLanguage() === 'hi' ? 'त्रुटि' : 'Error',
        LanguageService.getCurrentLanguage() === 'hi' ? 'कृपया एक योजना चुनें' : 'Please select a plan'
      );
      return;
    }

    setIsLoading(true);
    
    try {
      const planData = {
        userId: userData?.id || 'demo-user',
        planId: selectedPlan.id,
        userData: userData
      };
      
      // Note: This will fail without backend running
      // await ApiService.selectPlan(planData);
      
      VoiceService.speak(
        LanguageService.getCurrentLanguage() === 'hi'
          ? 'योजना चुनी गई। लेगेसी किट देखें'
          : 'Plan selected. View legacy kit'
      );

      navigation.navigate('LegacyKit', { 
        selectedPlan: selectedPlan,
        userData: userData 
      });
    } catch (error) {
      console.log('Plan selection error (expected without backend):', error);
      // For demo purposes, proceed anyway
      navigation.navigate('LegacyKit', { 
        selectedPlan: selectedPlan,
        userData: userData 
      });
    } finally {
      setIsLoading(false);
    }
  };

  const renderPlanCard = (plan) => (
    <TouchableOpacity
      key={plan.id}
      style={[
        styles.planCard,
        { borderColor: plan.color },
        selectedPlan?.id === plan.id && { 
          backgroundColor: `${plan.color}20`,
          borderWidth: 3 
        }
      ]}
      onPress={() => handlePlanSelect(plan)}
    >
      <View style={styles.planHeader}>
        <Text style={styles.planIcon}>{plan.icon}</Text>
        <View style={styles.planTitleContainer}>
          <Text style={[styles.planName, { color: plan.color }]}>
            {plan.name}
          </Text>
          <Text style={styles.planCoverage}>
            {LanguageService.translate('coverage')}: {plan.coverage}
          </Text>
        </View>
      </View>

      <View style={styles.planContent}>
        <Text style={[styles.planPremium, { color: plan.color }]}>
          {plan.premium}
        </Text>
        
        <View style={styles.benefitsContainer}>
          <Text style={styles.benefitsTitle}>
            {LanguageService.translate('benefits')}:
          </Text>
          {plan.benefits.map((benefit, index) => (
            <Text key={index} style={styles.benefitItem}>
              ✓ {benefit}
            </Text>
          ))}
        </View>
      </View>

      {selectedPlan?.id === plan.id && (
        <View style={[styles.selectedIndicator, { backgroundColor: plan.color }]}>
          <Text style={styles.selectedText}>
            {LanguageService.getCurrentLanguage() === 'hi' ? 'चुना गया' : 'Selected'}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );

  if (isLoading && plans.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>
            {LanguageService.getCurrentLanguage() === 'hi' 
              ? 'योजनाएं लोड हो रही हैं...' 
              : 'Loading plans...'
            }
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>
            {LanguageService.translate('selectPlan')}
          </Text>
          <Text style={styles.subtitle}>
            {LanguageService.getCurrentLanguage() === 'hi'
              ? 'अपनी आवश्यकताओं के अनुसार सबसे अच्छी योजना चुनें'
              : 'Choose the best plan according to your needs'
            }
          </Text>
        </View>

        <View style={styles.plansContainer}>
          {plans.map(renderPlanCard)}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <CustomButton
          title={LanguageService.translate('next')}
          onPress={handleNext}
          backgroundColor={selectedPlan ? selectedPlan.color : '#cccccc'}
          disabled={!selectedPlan || isLoading}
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
  },
  plansContainer: {
    padding: 16,
  },
  planCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginVertical: 8,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    position: 'relative',
  },
  planHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  planIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  planTitleContainer: {
    flex: 1,
  },
  planName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  planCoverage: {
    fontSize: 14,
    color: '#666',
  },
  planContent: {
    marginTop: 8,
  },
  planPremium: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  benefitsContainer: {
    marginTop: 8,
  },
  benefitsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  benefitItem: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
    paddingLeft: 8,
  },
  selectedIndicator: {
    position: 'absolute',
    top: 12,
    right: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  selectedText: {
    color: '#fff',
    fontSize: 12,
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

export default PlanSelectionScreen;