import React, { useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert
} from 'react-native';
import CustomButton from '../components/CustomButton';
import LanguageService from '../services/LanguageService';
import VoiceService from '../services/VoiceService';

const ConfirmationScreen = ({ navigation, route }) => {
  const { selectedPlan, userData, legacyItems } = route.params || {};

  useEffect(() => {
    const thankYouMessage = LanguageService.getCurrentLanguage() === 'hi'
      ? 'बधाई हो! आपका पंजीकरण सफल हो गया है। फार्मसुरक्षा 360 में आपका स्वागत है।'
      : 'Congratulations! Your registration is successful. Welcome to FarmSuraksha 360.';
    
    VoiceService.speak(thankYouMessage);
  }, []);

  const handleWhatsAppShare = () => {
    const message = LanguageService.getCurrentLanguage() === 'hi'
      ? `मैंने फार्मसुरक्षा 360 में ${selectedPlan?.name} के लिए पंजीकरण कराया है। मेरी फसल अब सुरक्षित है! 🌾`
      : `I have registered for ${selectedPlan?.name} in FarmSuraksha 360. My crops are now protected! 🌾`;
    
    const whatsappUrl = `whatsapp://send?text=${encodeURIComponent(message)}`;
    
    Linking.canOpenURL(whatsappUrl)
      .then((supported) => {
        if (supported) {
          return Linking.openURL(whatsappUrl);
        } else {
          Alert.alert(
            LanguageService.getCurrentLanguage() === 'hi' ? 'त्रुटि' : 'Error',
            LanguageService.getCurrentLanguage() === 'hi' 
              ? 'व्हाट्सएप उपलब्ध नहीं है' 
              : 'WhatsApp is not available'
          );
        }
      })
      .catch((err) => console.error('Error opening WhatsApp:', err));
  };

  const handleCallSupport = () => {
    const supportNumber = 'tel:1800-123-4567';
    
    VoiceService.speak(
      LanguageService.getCurrentLanguage() === 'hi'
        ? 'सहायता केंद्र को कॉल कर रहे हैं'
        : 'Calling support center'
    );

    Linking.canOpenURL(supportNumber)
      .then((supported) => {
        if (supported) {
          return Linking.openURL(supportNumber);
        } else {
          Alert.alert(
            LanguageService.getCurrentLanguage() === 'hi' ? 'त्रुटि' : 'Error',
            LanguageService.getCurrentLanguage() === 'hi' 
              ? 'कॉल नहीं कर सकते' 
              : 'Cannot make call'
          );
        }
      })
      .catch((err) => console.error('Error making call:', err));
  };

  const handleStartOver = () => {
    VoiceService.speak(
      LanguageService.getCurrentLanguage() === 'hi'
        ? 'शुरुआत पर वापस जा रहे हैं'
        : 'Going back to start'
    );

    navigation.reset({
      index: 0,
      routes: [{ name: 'Welcome' }],
    });
  };

  const formatUserData = () => {
    if (!userData) return null;
    
    return {
      [LanguageService.translate('name')]: userData.name,
      [LanguageService.translate('age')]: userData.age,
      [LanguageService.translate('landSize')]: `${userData.landSize} ${LanguageService.getCurrentLanguage() === 'hi' ? 'एकड़' : 'acres'}`,
      [LanguageService.translate('income')]: userData.income
    };
  };

  const formattedData = formatUserData();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Success Header */}
        <View style={styles.successHeader}>
          <Text style={styles.successIcon}>✅</Text>
          <Text style={styles.successTitle}>
            {LanguageService.translate('thankYou')}
          </Text>
          <Text style={styles.successSubtitle}>
            {LanguageService.getCurrentLanguage() === 'hi'
              ? 'आपका पंजीकरण सफलतापूर्वक पूरा हो गया है'
              : 'Your registration has been completed successfully'
            }
          </Text>
        </View>

        {/* Registration Summary */}
        <View style={styles.summarySection}>
          <Text style={styles.sectionTitle}>
            {LanguageService.getCurrentLanguage() === 'hi' 
              ? 'पंजीकरण सारांश' 
              : 'Registration Summary'
            }
          </Text>
          
          {/* User Details */}
          <View style={styles.summaryCard}>
            <Text style={styles.cardTitle}>
              {LanguageService.getCurrentLanguage() === 'hi' 
                ? 'व्यक्तिगत जानकारी' 
                : 'Personal Information'
              }
            </Text>
            {formattedData && Object.entries(formattedData).map(([key, value]) => (
              <View key={key} style={styles.infoRow}>
                <Text style={styles.infoLabel}>{key}:</Text>
                <Text style={styles.infoValue}>{value}</Text>
              </View>
            ))}
          </View>

          {/* Selected Plan */}
          <View style={[styles.summaryCard, { borderColor: selectedPlan?.color || '#4CAF50' }]}>
            <Text style={styles.cardTitle}>
              {LanguageService.getCurrentLanguage() === 'hi' 
                ? 'चुनी गई बीमा योजना' 
                : 'Selected Insurance Plan'
              }
            </Text>
            <View style={styles.planSummary}>
              <Text style={styles.planIcon}>{selectedPlan?.icon}</Text>
              <View style={styles.planDetails}>
                <Text style={[styles.planName, { color: selectedPlan?.color }]}>
                  {selectedPlan?.name}
                </Text>
                <Text style={styles.planInfo}>
                  {LanguageService.translate('coverage')}: {selectedPlan?.coverage}
                </Text>
                <Text style={styles.planInfo}>
                  {LanguageService.translate('premium')}: {selectedPlan?.premium}
                </Text>
              </View>
            </View>
          </View>

          {/* Policy Number */}
          <View style={styles.policyCard}>
            <Text style={styles.policyTitle}>
              {LanguageService.getCurrentLanguage() === 'hi' 
                ? 'पॉलिसी नंबर' 
                : 'Policy Number'
              }
            </Text>
            <Text style={styles.policyNumber}>FS360-{Date.now().toString().slice(-8)}</Text>
            <Text style={styles.policyNote}>
              {LanguageService.getCurrentLanguage() === 'hi'
                ? 'कृपया इस नंबर को भविष्य के संदर्भ के लिए सहेज कर रखें'
                : 'Please save this number for future reference'
              }
            </Text>
          </View>
        </View>

        {/* Next Steps */}
        <View style={styles.nextStepsSection}>
          <Text style={styles.sectionTitle}>
            {LanguageService.getCurrentLanguage() === 'hi' 
              ? 'अगले कदम' 
              : 'Next Steps'
            }
          </Text>
          
          <View style={styles.stepCard}>
            <Text style={styles.stepIcon}>📧</Text>
            <Text style={styles.stepText}>
              {LanguageService.getCurrentLanguage() === 'hi'
                ? 'आपको 24 घंटे में पॉलिसी दस्तावेज़ मिल जाएंगे'
                : 'You will receive policy documents within 24 hours'
              }
            </Text>
          </View>

          <View style={styles.stepCard}>
            <Text style={styles.stepIcon}>📱</Text>
            <Text style={styles.stepText}>
              {LanguageService.getCurrentLanguage() === 'hi'
                ? 'SMS के द्वारा अपडेट मिलते रहेंगे'
                : 'You will receive updates via SMS'
              }
            </Text>
          </View>

          <View style={styles.stepCard}>
            <Text style={styles.stepIcon}>🤝</Text>
            <Text style={styles.stepText}>
              {LanguageService.getCurrentLanguage() === 'hi'
                ? 'स्थानीय अधिकारी आपसे संपर्क करेंगे'
                : 'Local officer will contact you'
              }
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.footer}>
        <View style={styles.shareSection}>
          <Text style={styles.shareTitle}>
            {LanguageService.getCurrentLanguage() === 'hi' 
              ? 'अपनी सफलता साझा करें' 
              : 'Share Your Success'
            }
          </Text>
          
          <View style={styles.shareButtons}>
            <CustomButton
              title={LanguageService.translate('shareWhatsApp')}
              onPress={handleWhatsAppShare}
              backgroundColor="#25D366"
              size="medium"
              icon={<Text style={styles.buttonIcon}>📱</Text>}
            />
            
            <CustomButton
              title={LanguageService.translate('callSupport')}
              onPress={handleCallSupport}
              backgroundColor="#2196F3"
              size="medium"
              icon={<Text style={styles.buttonIcon}>📞</Text>}
            />
          </View>
        </View>

        <CustomButton
          title={LanguageService.getCurrentLanguage() === 'hi' ? 'नया पंजीकरण' : 'New Registration'}
          onPress={handleStartOver}
          backgroundColor="#4CAF50"
          icon={<Text style={styles.buttonIcon}>🔄</Text>}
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
  successHeader: {
    alignItems: 'center',
    padding: 32,
    backgroundColor: '#E8F5E8',
  },
  successIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2E7D32',
    textAlign: 'center',
    marginBottom: 8,
  },
  successSubtitle: {
    fontSize: 16,
    color: '#4CAF50',
    textAlign: 'center',
  },
  summarySection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 16,
    textAlign: 'center',
  },
  summaryCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginVertical: 8,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4,
  },
  infoLabel: {
    fontSize: 16,
    color: '#666',
    flex: 1,
  },
  infoValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
    flex: 1,
    textAlign: 'right',
  },
  planSummary: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  planIcon: {
    fontSize: 40,
    marginRight: 16,
  },
  planDetails: {
    flex: 1,
  },
  planName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  planInfo: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  policyCard: {
    backgroundColor: '#FFF3E0',
    borderRadius: 12,
    padding: 20,
    marginVertical: 8,
    borderWidth: 2,
    borderColor: '#FFB74D',
    alignItems: 'center',
  },
  policyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F57C00',
    marginBottom: 8,
  },
  policyNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#E65100',
    letterSpacing: 2,
    marginBottom: 8,
  },
  policyNote: {
    fontSize: 12,
    color: '#F57C00',
    textAlign: 'center',
  },
  nextStepsSection: {
    padding: 20,
  },
  stepCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 6,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
  },
  stepIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  stepText: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  footer: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    padding: 20,
  },
  shareSection: {
    marginBottom: 20,
  },
  shareTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 12,
  },
  shareButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  buttonIcon: {
    fontSize: 16,
  },
});

export default ConfirmationScreen;