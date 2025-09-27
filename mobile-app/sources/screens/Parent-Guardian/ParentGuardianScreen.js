import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import ParentGuardianHomeScreen from './ParentGuardianHomeScreen';
import ParentGuardianViolationsScreen from './ParentGuardianViolationsScreen';
import ParentGuardianProfileScreen from './ParentGuardianProfileScreen';
import ParentGuardianNotificationScreen from './ParentGuardianNotificationScreen';

const Tab = createBottomTabNavigator();

export default function ParentGuardianScreen() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Home') { iconName = focused ? 'home' : 'home-outline'; }
          else if (route.name === 'Violations') { iconName = focused ? 'warning' : 'warning-outline'; }
          else if (route.name === 'Notifications') { iconName = focused ? 'notifications' : 'notifications-outline'; }
          else if (route.name === 'Profile') { iconName = focused ? 'person' : 'person-outline'; }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        headerStyle: {
          backgroundColor: '#1e3a8a',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={ParentGuardianHomeScreen}
        options={{ 
          title: 'Home',
          headerTitle: 'Entry/Exit Tracker'
        }} 
      />
      <Tab.Screen 
        name="Violations" 
        component={ParentGuardianViolationsScreen}
        options={{ 
          title: 'Violations',
          headerTitle: 'Student Violations'
        }}
      />
      <Tab.Screen 
        name="Notifications" 
        component={ParentGuardianNotificationScreen}
        options={{ 
          title: 'Notifications',
          headerTitle: 'Notifications'
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ParentGuardianProfileScreen}
        options={{ 
          title: 'Profile',
          headerTitle: 'Parent/Guardian Profile'
        }}
      />
    </Tab.Navigator>
  );
}
