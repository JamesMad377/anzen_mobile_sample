import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginScreen from './screens/auth/login';
import SignupScreen from './screens/auth/signup';
import GeneralUserNavigator from './navigation/GeneralUserNavigator';
import SecurityNavigator from './navigation/SecurityNavigator';
import ParentGuardianNavigator from './navigation/ParentGuardianNavigator';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    // You can add a loading screen here
    return null;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          // User is not logged in
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Signup" component={SignupScreen} />
          </>
        ) : (
          // User is logged in - show role-specific navigator
          <>
            {user.role === 'general' ? (
              <Stack.Screen name="GeneralUser" component={GeneralUserNavigator} />
            ) : user.role === 'security' ? (
              <Stack.Screen name="Security" component={SecurityNavigator} />
            ) : user.role === 'parent' || user.role === 'guardian' ? (
              <Stack.Screen name="ParentGuardian" component={ParentGuardianNavigator} />
            ) : (
              // Default fallback
              <Stack.Screen name="GeneralUser" component={GeneralUserNavigator} />
            )}
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  );
}
