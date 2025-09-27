import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../contexts/AuthContext';

const GeneralUserBottomTabBar = ({ activeTab, onTabPress }) => {
  const navigation = useNavigation();
  const { user } = useAuth();

  const tabs = [
    { id: 'home', label: 'Home', icon: 'home', screen: 'GeneralUserHome' },
    { id: 'events', label: 'Events', icon: 'calendar', screen: 'GeneralUserEvents' },
    ...(user?.role === 'employee' ? [] : [{ id: 'violations', label: 'Violations', icon: 'warning', screen: 'GeneralUserViolations' }]),
    { id: 'notifications', label: 'Notifications', icon: 'notifications', screen: 'GeneralUserNotifications' },
    { id: 'profile', label: 'Profile', icon: 'person', screen: 'GeneralUserProfile' },
  ];

  const handleTabPress = (tabId, screenName) => {
    onTabPress(tabId);
    // Navigate to the corresponding screen
    navigation.navigate(screenName);
  };

  return (
    <View style={styles.bottomTab}>
      {tabs.map((tab) => (
        <TouchableOpacity 
          key={tab.id}
          style={[styles.tabItem, activeTab === tab.id && styles.activeTabItem]}
          onPress={() => handleTabPress(tab.id, tab.screen)}
        >
          <Ionicons 
            name={tab.icon} 
            size={24} 
            color={activeTab === tab.id ? '#1e3a8a' : '#757575'} 
          />
          <Text style={[styles.tabText, activeTab === tab.id && styles.activeTabText]}>
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  bottomTab: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingBottom: 20,
    paddingTop: 10,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  activeTabItem: {
    // Active tab styling
  },
  tabText: {
    fontSize: 10,
    color: '#757575',
    marginTop: 4,
    fontWeight: '500',
  },
  activeTabText: {
    color: '#1e3a8a',
    fontWeight: '600',
  },
});

export default GeneralUserBottomTabBar;
