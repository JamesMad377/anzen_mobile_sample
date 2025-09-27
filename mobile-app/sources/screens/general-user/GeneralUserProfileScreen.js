import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../contexts/AuthContext';
import GeneralUserBottomTabBar from '../../components/GenralUserBottomTabBar';

const GeneralUserProfileScreen = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const { logout, user } = useAuth();

  const handleTabPress = (tabId) => {
    setActiveTab(tabId);
    // You can add navigation logic here later
    console.log('Tab pressed:', tabId);
  };

  const handleProfileAction = (action) => {
    if (action === 'Logout') {
      Alert.alert(
        'Logout',
        'Are you sure you want to logout?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Logout',
            style: 'destructive',
            onPress: async () => {
              try {
                await logout();
              } catch (error) {
                Alert.alert('Error', 'Failed to logout. Please try again.');
              }
            },
          },
        ]
      );
      return;
    }
    Alert.alert('Profile Action', `You selected: ${action}`, [{ text: 'OK' }]);
  };

  const renderProfileSection = () => (
    <View style={styles.profileSection}>
      <View style={styles.profileHeader}>
        <View style={styles.profileImage}>
          <Ionicons name="person" size={40} color="#1e3a8a" />
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>John Smith</Text>
          <Text style={styles.profileRole}>General User</Text>
          <Text style={styles.profileId}>ID: 2024-001</Text>
        </View>
      </View>
    </View>
  );

  const renderMenuItem = (icon, title, subtitle, action) => {
    const isDestructive = action === 'Logout';
    const iconColor = isDestructive ? '#F44336' : '#1e3a8a';
    const titleStyle = isDestructive ? [styles.menuTitle, { color: '#F44336' }] : styles.menuTitle;
    return (
      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => handleProfileAction(action)}
      >
        <View style={styles.menuItemLeft}>
          <View style={styles.menuIcon}>
            <Ionicons name={icon} size={24} color={iconColor} />
          </View>
          <View style={styles.menuText}>
            <Text style={titleStyle}>{title}</Text>
            {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
          </View>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#757575" />
      </TouchableOpacity>
    );
  };

  const renderLinkRequestsSection = () => {
    if (user?.role === 'employee') return null;
    // Mock: show a pending request if any
    const mockRequests = [
      { id: 'lr1', from: 'Maria Garcia (Parent)', status: 'Pending', studentId: '2024-001' },
    ];
    return (
      <View style={styles.menuSection}>
        <Text style={styles.sectionTitle}>Parent Link Requests</Text>
        {mockRequests.map((req) => (
          <View key={req.id} style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <View style={styles.menuIcon}>
                <Ionicons name="link-outline" size={24} color="#1e3a8a" />
              </View>
              <View style={styles.menuText}>
                <Text style={styles.menuTitle}>{req.from}</Text>
                <Text style={styles.menuSubtitle}>ID: {req.studentId} • Status: {req.status}</Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity onPress={() => Alert.alert('Approved', 'Link request approved.')} style={{ marginRight: 8 }}>
                <Ionicons name="checkmark-circle" size={22} color="#4CAF50" />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => Alert.alert('Declined', 'Link request declined.') }>
                <Ionicons name="close-circle" size={22} color="#F44336" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.menuButton}>
          <Ionicons name="menu" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Anzen</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Section */}
        {renderProfileSection()}

        {/* Parent Link Requests (hidden for employees) */}
        {renderLinkRequestsSection()}

        {/* Menu Items */}
        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Account Settings</Text>
          
          {renderMenuItem('person-circle', 'Personal Information', 'Update your personal details', 'Personal Info')}
          {renderMenuItem('lock-closed', 'Security Settings', 'Change password and security options', 'Security')}
          {renderMenuItem('notifications', 'Notification Preferences', 'Manage your notification settings', 'Notifications')}
          
          <Text style={styles.sectionTitle}>Academic</Text>
          
          {renderMenuItem('school', 'Academic Records', 'View your grades and transcripts', 'Academic Records')}
          {renderMenuItem('calendar', 'Class Schedule', 'View your current class schedule', 'Class Schedule')}
          {renderMenuItem('document-text', 'Documents', 'Access your academic documents', 'Documents')}
          
          <Text style={styles.sectionTitle}>Support</Text>
          
          {renderMenuItem('help-circle', 'Help & Support', 'Get help and contact support', 'Help & Support')}
          {renderMenuItem('information-circle', 'About', 'App version and information', 'About')}
          {renderMenuItem('log-out', 'Logout', 'Sign out of your account', 'Logout')}
        </View>
      </ScrollView>

      {/* Bottom Tab Navigation */}
      <GeneralUserBottomTabBar activeTab={activeTab} onTabPress={handleTabPress} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#1A237E',
    paddingTop: 50, // Increased to account for front camera
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  menuButton: {
    position: 'absolute',
    left: 20,
    top: 50, // Adjusted for new header height
    zIndex: 1,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 80, // Add bottom padding for tab bar
  },
  profileSection: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  profileRole: {
    fontSize: 16,
    color: '#1e3a8a',
    fontWeight: '600',
    marginBottom: 4,
  },
  profileId: {
    fontSize: 14,
    color: '#666',
  },
  menuSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
    marginTop: 20,
    marginLeft: 4,
  },
  menuItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f8ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuText: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 2,
  },
  menuSubtitle: {
    fontSize: 14,
    color: '#666',
  },
});

export default GeneralUserProfileScreen;
