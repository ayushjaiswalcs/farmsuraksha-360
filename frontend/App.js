import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import WelcomeScreen from './src/screens/WelcomeScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import PlanSelectionScreen from './src/screens/PlanSelectionScreen';
import LegacyKitScreen from './src/screens/LegacyKitScreen';
import ConfirmationScreen from './src/screens/ConfirmationScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Welcome"
        screenOptions={{
          headerStyle: { backgroundColor: '#2E7D32' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' }
        }}
      >
        <Stack.Screen 
          name="Welcome" 
          component={WelcomeScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Onboarding" 
          component={OnboardingScreen}
          options={{ title: 'Registration' }}
        />
        <Stack.Screen 
          name="PlanSelection" 
          component={PlanSelectionScreen}
          options={{ title: 'Select Plan' }}
        />
        <Stack.Screen 
          name="LegacyKit" 
          component={LegacyKitScreen}
          options={{ title: 'Legacy Kit' }}
        />
        <Stack.Screen 
          name="Confirmation" 
          component={ConfirmationScreen}
          options={{ title: 'Confirmation' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}