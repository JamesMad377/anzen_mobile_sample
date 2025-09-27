import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import GeneralUserHomeScreen from '../screens/general-user/GeneralUserHomeScreen';
import GeneralUserEventScreen from '../screens/general-user/GeneralUserEventScreen';
import GeneralUserNotificationScreen from '../screens/general-user/GeneralUserNotificationScreen';
import GeneralUserViolationsScreen from '../screens/general-user/GeneralUserViolationsScreen';
import GeneralUserProfileScreen from '../screens/general-user/GeneralUserProfileScreen';

const Stack = createNativeStackNavigator();

const GeneralUserNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="GeneralUserHome"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen 
        name="GeneralUserHome" 
        component={GeneralUserHomeScreen}
      />
      <Stack.Screen 
        name="GeneralUserEvents" 
        component={GeneralUserEventScreen}
      />
      <Stack.Screen 
        name="GeneralUserNotifications" 
        component={GeneralUserNotificationScreen}
      />
      <Stack.Screen 
        name="GeneralUserViolations" 
        component={GeneralUserViolationsScreen}
      />
      <Stack.Screen 
        name="GeneralUserProfile" 
        component={GeneralUserProfileScreen}
      />
    </Stack.Navigator>
  );
};

export default GeneralUserNavigator;
