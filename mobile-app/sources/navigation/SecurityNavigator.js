import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SecurityHomeScreen from '../screens/security-personnel/SecurityHomeScreen';
import GateSelectionScreen from '../screens/security-personnel/GateSelectionScreen';
import SecurityActionScreen from '../screens/security-personnel/SecurityActionScreen';
import ViolationDetailsScreen from '../screens/security-personnel/ViolationDetailsScreen';
import PersonDetailsScreen from '../screens/security-personnel/PersonDetailsScreen';
import SecurityInfoScreen from '../screens/security-personnel/SecurityInfoScreen';

const Stack = createNativeStackNavigator();

const SecurityNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="GateSelection"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen 
        name="SecurityHome" 
        component={SecurityHomeScreen}
      />
      <Stack.Screen 
        name="GateSelection" 
        component={GateSelectionScreen}
        options={{ title: 'Select Gate' }}
      />
      <Stack.Screen 
        name="SecurityAction" 
        component={SecurityActionScreen}
        options={{ title: 'Security Actions' }}
      />
      <Stack.Screen 
        name="SecurityInfo" 
        component={SecurityInfoScreen}
        options={{ title: 'Security Info' }}
      />
      <Stack.Screen 
        name="ViolationDetails" 
        component={ViolationDetailsScreen}
      />
      <Stack.Screen 
        name="PersonDetails" 
        component={PersonDetailsScreen}
      />
    </Stack.Navigator>
  );
};

export default SecurityNavigator;
