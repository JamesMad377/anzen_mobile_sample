import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import EntryLogsScreen from './EntryLogsScreen';
import ViolationsScreen from './ViolationsScreen';
import EventsScreen from './EventsScreen';
import ProfileScreen from './ProfileScreen';

const Tab = createBottomTabNavigator();

export default function ParentGuardianScreen() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'EntryLogs') { iconName = focused ? 'time' : 'time-outline'; }
          else if (route.name === 'Violations') { iconName = focused ? 'warning' : 'warning-outline'; }
          else if (route.name === 'Events') { iconName = focused ? 'calendar' : 'calendar-outline'; }
          else if (route.name === 'Profile') { iconName = focused ? 'person' : 'person-outline'; }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#1e3a8a',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#e5e7eb',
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
      <Tab.Screen name="EntryLogs" component={EntryLogsScreen} options={{ title: 'Entry Logs', headerTitle: 'Campus Entry/Exit Logs' }} />
      <Tab.Screen name="Violations" component={ViolationsScreen} options={{ title: 'Violations', headerTitle: 'Student Violations' }} />
      <Tab.Screen name="Events" component={EventsScreen} options={{ title: 'Events', headerTitle: 'School Events & Notifications' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profile', headerTitle: 'Parent/Guardian Profile' }} />
    </Tab.Navigator>
  );
}



