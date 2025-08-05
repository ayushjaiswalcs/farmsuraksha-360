import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView,
  TouchableOpacity,
  Image
} from 'react-native';
import CustomButton from '../components/CustomButton';
import LanguageService from '../services/LanguageService';
import VoiceService from '../services/VoiceService';
import ApiService from '../services/ApiService';

const LegacyKitScreen = ({ navigation, route }) => {
  const { selectedPlan, userData } = route.params || {};
  const [legacyItems, setLegacyItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentAudio, setCurrentAudio] = useState(null);

  const defaultLegacyItems = [
    {
      id: 1,
      type: 'document',
      title: LanguageService.getCurrentLanguage() === 'hi' 
        ? 'बीमा प्रमाणपत्र' 
        : 'Insurance Certificate',
      description: LanguageService.getCurrentLanguage() === 'hi'
        ? 'आपका बीमा प्रमाणपत्र और नीति दस्तावेज'
        : 'Your insurance certificate and policy document',
      icon: '📄',
      audioText: LanguageService.getCurrentLanguage() === 'hi'
        ? 'यह आपका आधिकारिक बीमा प्रमाणपत्र है जो आपकी फसल की सुरक्षा करता है'
        : 'This is your official insurance certificate that protects your crops'
    },
    {
      id: 2,
      type: 'story',
      title: LanguageService.getCurrentLanguage() === 'hi'
        ? 'सफल किसान की कहानी'
        : 'Success Story',
      description: LanguageService.getCurrentLanguage() === 'hi'
        ? 'राम किसान जी की सफलता की कहानी'
        : 'Success story of farmer Ram Kishan',
      icon: '🎭',
      audioText: LanguageService.getCurrentLanguage() === 'hi'
        ? 'राम किसान जी ने बताया कि कैसे फार्मसुरक्षा ने उनकी फसल को बचाया'
        : 'Ram Kishan shares how FarmSuraksha saved his crops from disaster'
    },
    {
      id: 3,
      type: 'guide',
      title: LanguageService.getCurrentLanguage() === 'hi'
        ? 'क्लेम प्रक्रिया गाइड'
        : 'Claim Process Guide',
      description: LanguageService.getCurrentLanguage() === 'hi'
        ? 'क्लेम कैसे करें - आसान चरण'
        : 'How to claim - easy steps',
      icon: '📋',
      audioText: LanguageService.getCurrentLanguage() === 'hi'
        ? 'क्लेम करने के लिए पहले अपने स्थानीय अधिकारी से संपर्क करें'
        : 'To make a claim, first contact your local officer'
    },
    {
      id: 4,
      type: 'contact',
      title: LanguageService.getCurrentLanguage() === 'hi'
        ? 'सहायता संपर्क'
        : 'Support Contacts',
      description: LanguageService.getCurrentLanguage() === 'hi'
        ? '24/7 हेल्पलाइन और स्थानीय कार्यालय'
        : '24/7 helpline and local office',
      icon: '📞',
      audioText: LanguageService.getCurrentLanguage() === 'hi'
        ? 'किसी भी सहायता के लिए हमारी हेल्पलाइन पर कॉल करें'
        : 'Call our helpline for any assistance'
    }
  ];

  useEffect(() => {
    loadLegacyKit();
    
    const welcomeMessage = LanguageService.getCurrentLanguage() === 'hi'
      ? 'यहाँ आपकी विरासत किट है। आवाज़ सुनने के लिए किसी आइटम को दबाएं'
      : 'Here is your legacy kit. Tap any item to hear audio';
    
    VoiceService.speak(welcomeMessage);
  }, []);

  const loadLegacyKit = async () => {
    try {
      // Try to fetch from API
      // const legacyData = await ApiService.getLegacyKitPreview();
      // setLegacyItems(legacyData.items);
      
      // For demo, use default items
      setLegacyItems(defaultLegacyItems);
    } catch (error) {
      console.log('Failed to fetch legacy kit from API, using defaults');
      setLegacyItems(defaultLegacyItems);
    } finally {
      setIsLoading(false);
    }
  };

  const handleItemPress = (item) => {
    // Stop current audio if playing
    VoiceService.stop();
    
    // Play the item's audio
    VoiceService.speak(item.audioText);
    setCurrentAudio(item.id);
    
    // Reset current audio after a delay
    setTimeout(() => {
      setCurrentAudio(null);
    }, 5000);
  };

  const handleNext = () => {
    VoiceService.speak(
      LanguageService.getCurrentLanguage() === 'hi'
        ? 'पुष्टि पेज पर जा रहे हैं'
        : 'Proceeding to confirmation'
    );

    navigation.navigate('Confirmation', {
      selectedPlan: selectedPlan,
      userData: userData,
      legacyItems: legacyItems
    });
  };

  const renderLegacyItem = (item) => (
    <TouchableOpacity
      key={item.id}
      style={[
        styles.itemCard,
        currentAudio === item.id && styles.activeItem
      ]}
      onPress={() => handleItemPress(item)}
    >
      <View style={styles.itemHeader}>
        <Text style={styles.itemIcon}>{item.icon}</Text>
        <View style={styles.itemContent}>
          <Text style={styles.itemTitle}>{item.title}</Text>
          <Text style={styles.itemDescription}>{item.description}</Text>
        </View>
        <View style={styles.audioIndicator}>
          <Text style={styles.audioIcon}>
            {currentAudio === item.id ? '🔊' : '🎵'}
          </Text>
        </View>
      </View>
      
      {item.type === 'document' && (
        <View style={styles.documentPreview}>
          <View style={styles.documentPlaceholder}>
            <Text style={styles.documentText}>📄</Text>
            <Text style={styles.documentLabel}>
              {LanguageService.getCurrentLanguage() === 'hi' 
                ? 'दस्तावेज़ देखें' 
                : 'View Document'
              }
            </Text>
          </View>
        </View>
      )}
      
      {item.type === 'story' && (
        <View style={styles.storyPreview}>
          <View style={styles.storyImagePlaceholder}>
            <Text style={styles.storyEmoji}>👨‍🌾</Text>
          </View>
          <Text style={styles.storyQuote}>
            {LanguageService.getCurrentLanguage() === 'hi'
              ? '"फार्मसुरक्षा ने मेरी मदद की है"'
              : '"FarmSuraksha has helped me immensely"'
            }
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>
            {LanguageService.getCurrentLanguage() === 'hi' 
              ? 'लेगेसी किट लोड हो रही है...' 
              : 'Loading legacy kit...'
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
            {LanguageService.getCurrentLanguage() === 'hi' 
              ? 'आपकी विरासत किट' 
              : 'Your Legacy Kit'
            }
          </Text>
          <Text style={styles.subtitle}>
            {LanguageService.getCurrentLanguage() === 'hi'
              ? 'महत्वपूर्ण दस्तावेज़ और जानकारी'
              : 'Important documents and information'
            }
          </Text>
        </View>

        <View style={styles.planSummary}>
          <Text style={styles.planSummaryTitle}>
            {LanguageService.getCurrentLanguage() === 'hi' 
              ? 'चुनी गई योजना:' 
              : 'Selected Plan:'
            }
          </Text>
          <Text style={[styles.planSummaryName, { color: selectedPlan?.color || '#4CAF50' }]}>
            {selectedPlan?.name} {selectedPlan?.icon}
          </Text>
        </View>

        <View style={styles.itemsContainer}>
          <Text style={styles.sectionTitle}>
            {LanguageService.getCurrentLanguage() === 'hi'
              ? 'किट आइटम (आवाज़ के लिए दबाएं)'
              : 'Kit Items (Tap for audio)'
            }
          </Text>
          {legacyItems.map(renderLegacyItem)}
        </View>

        <View style={styles.audioInstructions}>
          <Text style={styles.instructionsIcon}>🎧</Text>
          <Text style={styles.instructionsText}>
            {LanguageService.getCurrentLanguage() === 'hi'
              ? 'किसी भी आइटम को दबाकर उसकी जानकारी सुनें'
              : 'Tap any item to hear its information'
            }
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <CustomButton
          title={LanguageService.translate('confirm')}
          onPress={handleNext}
          backgroundColor={selectedPlan?.color || '#4CAF50'}
          icon={<Text style={styles.buttonIcon}>✓</Text>}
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
  planSummary: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  planSummaryTitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  planSummaryName: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  itemsContainer: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 16,
    textAlign: 'center',
  },
  itemCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  activeItem: {
    borderColor: '#4CAF50',
    backgroundColor: '#E8F5E8',
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  itemContent: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  itemDescription: {
    fontSize: 14,
    color: '#666',
  },
  audioIndicator: {
    alignItems: 'center',
  },
  audioIcon: {
    fontSize: 24,
  },
  documentPreview: {
    marginTop: 12,
    alignItems: 'center',
  },
  documentPlaceholder: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  documentText: {
    fontSize: 40,
    marginBottom: 8,
  },
  documentLabel: {
    fontSize: 14,
    color: '#666',
  },
  storyPreview: {
    marginTop: 12,
    alignItems: 'center',
  },
  storyImagePlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  storyEmoji: {
    fontSize: 32,
  },
  storyQuote: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#666',
    textAlign: 'center',
  },
  audioInstructions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    margin: 16,
    backgroundColor: '#FFF3E0',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FFB74D',
  },
  instructionsIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  instructionsText: {
    fontSize: 14,
    color: '#F57C00',
    textAlign: 'center',
    flex: 1,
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

export default LegacyKitScreen;