import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ParentGuardianHomeScreen from '../screens/Parent-Guardian/ParentGuardianHomeScreen';
import ParentGuardianNotificationScreen from '../screens/Parent-Guardian/ParentGuardianNotificationScreen';
import ParentGuardianProfileScreen from '../screens/Parent-Guardian/ParentGuardianProfileScreen';
import ParentGuardianViolationsScreen from '../screens/Parent-Guardian/ParentGuardianViolationsScreen';

const Stack = createNativeStackNavigator();

const ParentGuardianNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="ParentGuardianHome"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen 
        name="ParentGuardianHome" 
        component={ParentGuardianHomeScreen}
      />
      <Stack.Screen 
        name="ParentGuardianNotifications" 
        component={ParentGuardianNotificationScreen}
      />
      <Stack.Screen 
        name="ParentGuardianProfile" 
        component={ParentGuardianProfileScreen}
      />
      <Stack.Screen 
        name="ParentGuardianViolations" 
        component={ParentGuardianViolationsScreen}
      />
    </Stack.Navigator>
  );
};

export default ParentGuardianNavigator;
