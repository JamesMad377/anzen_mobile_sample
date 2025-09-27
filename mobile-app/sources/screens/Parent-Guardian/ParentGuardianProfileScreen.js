import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
  Modal,
  TextInput,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ParentGuardianBottomTabBar from '../../components/ParentGuardianBottomTabBar';
import { useAuth } from '../../contexts/AuthContext';

export default function ProfileScreen() {
  // Using menu rows for settings to match General User layout
  const [activeTab, setActiveTab] = useState('profile');
  const { logout } = useAuth();
  const [showAddChildModal, setShowAddChildModal] = useState(false);
  const [searchStudentId, setSearchStudentId] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [linkRequests, setLinkRequests] = useState([]);

  // Mock data - in real app, this would come from API
  const parentInfo = {
    name: 'Maria Garcia',
    email: 'maria.garcia@email.com',
    phone: '+1 (555) 123-4567',
    relationship: 'Mother',
    address: '123 Main Street, City, State 12345',
    emergencyContact: '+1 (555) 987-6543',
    children: [
      { name: 'John Smith', grade: '10th Grade', studentId: '2024-001' },
      { name: 'Sarah Johnson', grade: '8th Grade', studentId: '2024-002' },
    ],
  };

  const handleLogout = () => {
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
          }
        },
      ]
    );
  };

  const handleContactSchool = () => {
    Alert.alert(
      'Contact School',
      'Phone: (555) 123-4567\nEmail: admin@school.edu\nOffice Hours: 8:00 AM - 4:00 PM',
      [{ text: 'OK', style: 'default' }]
    );
  };

  const renderProfileHeader = () => (
    <View style={styles.profileHeader}>
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={48} color="#fff" />
        </View>
        <TouchableOpacity style={styles.editAvatarButton}>
          <Ionicons name="camera" size={20} color="#1e3a8a" />
        </TouchableOpacity>
      </View>

      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', alignItems: 'baseline', flexWrap: 'wrap' }}>
          <Text style={styles.parentName}>{parentInfo.name}</Text>
          <Text style={styles.relationshipInline}>{parentInfo.relationship}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.editProfileButton}>
        <Ionicons name="create-outline" size={16} color="#1e3a8a" />
        <Text style={styles.editProfileText}>Edit Profile</Text>
      </TouchableOpacity>
    </View>
  );

  const renderChildrenSection = () => (
    <View style={styles.menuSection}>
      <View style={styles.childrenBox}>
        <View style={styles.childrenHeader}>
          <Text style={styles.childrenTitle}>My Children</Text>
          <TouchableOpacity style={styles.addChildButton} onPress={() => setShowAddChildModal(true)}>
            <Ionicons name="add-circle-outline" size={20} color="#1e3a8a" />
            <Text style={styles.addChildText}>Add Child</Text>
          </TouchableOpacity>
        </View>

        {parentInfo.children.map((child, index) => (
          <View key={index}>
            <View style={styles.childRow}>
              <View style={styles.menuItemLeft}>
                <View style={styles.menuText}>
                  <Text style={styles.menuTitle}>{child.name}</Text>
                  <Text style={styles.menuSubtitle}>{child.grade} • ID: {child.studentId}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#757575" />
            </View>
            {index < parentInfo.children.length - 1 && <View style={styles.childDividerNoIcon} />}
          </View>
        ))}
      </View>
    </View>
  );

  const renderLinkRequestsSection = () => (
    linkRequests.length === 0 ? null : (
      <View style={styles.menuSection}>
        <Text style={styles.sectionHeading}>Parent Link Requests</Text>
        {linkRequests.map((req, idx) => (
          <View key={idx} style={styles.requestCard}>
            <View style={styles.requestLeft}>
              <View style={styles.menuIcon}>
                <View style={styles.menuIconInner}>
                  <Ionicons name="link" size={14} color="#fff" />
                </View>
              </View>
              <View>
                <Text style={styles.menuTitle}>ID: {req.studentId}</Text>
                <Text style={styles.menuSubtitle}>Status: {req.status}</Text>
              </View>
            </View>
            <View style={styles.requestActions}>
              <TouchableOpacity onPress={() => Alert.alert('Approved', 'Link request approved.')}>
                <Ionicons name="checkmark-circle" size={22} color="#4CAF50" />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => Alert.alert('Declined', 'Link request declined.') } style={{ marginLeft: 10 }}>
                <Ionicons name="close-circle" size={22} color="#F44336" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
    )
  );

  const renderContactSection = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Ionicons name="call" size={24} color="#1e3a8a" />
        <Text style={styles.sectionTitle}>Contact Information</Text>
      </View>
      
      <View style={styles.contactItem}>
        <Ionicons name="mail-outline" size={20} color="#666" />
        <Text style={styles.contactText}>{parentInfo.email}</Text>
        <TouchableOpacity style={styles.copyButton}>
          <Ionicons name="copy-outline" size={16} color="#007AFF" />
        </TouchableOpacity>
      </View>
      
      <View style={styles.contactItem}>
        <Ionicons name="call-outline" size={20} color="#666" />
        <Text style={styles.contactText}>{parentInfo.phone}</Text>
        <TouchableOpacity style={styles.copyButton}>
          <Ionicons name="copy-outline" size={16} color="#007AFF" />
        </TouchableOpacity>
      </View>
      
      <View style={styles.contactItem}>
        <Ionicons name="location-outline" size={20} color="#666" />
        <Text style={styles.contactText}>{parentInfo.address}</Text>
        <TouchableOpacity style={styles.copyButton}>
          <Ionicons name="copy-outline" size={16} color="#007AFF" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderNotificationsSection = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Ionicons name="notifications" size={24} color="#1e3a8a" />
        <Text style={styles.sectionTitle}>Notifications</Text>
      </View>
      
      <View style={styles.settingItem}>
        <View style={styles.settingInfo}>
          <Text style={styles.settingLabel}>Push Notifications</Text>
          <Text style={styles.settingDescription}>Receive alerts for important updates</Text>
        </View>
        <Switch
          value={notificationsEnabled}
          onValueChange={setNotificationsEnabled}
          trackColor={{ false: '#e0e0e0', true: '#1e3a8a' }}
          thumbColor={notificationsEnabled ? '#fff' : '#f4f3f4'}
        />
      </View>
      
      <View style={styles.settingItem}>
        <View style={styles.settingInfo}>
          <Text style={styles.settingLabel}>Email Notifications</Text>
          <Text style={styles.settingDescription}>Receive updates via email</Text>
        </View>
        <Switch
          value={emailNotifications}
          onValueChange={setEmailNotifications}
          trackColor={{ false: '#e0e0e0', true: '#1e3a8a' }}
          thumbColor={emailNotifications ? '#fff' : '#f4f3f4'}
        />
      </View>
      
      
    </View>
  );

  const renderActionsSection = () => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Ionicons name="settings" size={24} color="#1e3a8a" />
        <Text style={styles.sectionTitle}>Actions</Text>
      </View>
      
      <TouchableOpacity style={styles.actionItem} onPress={handleContactSchool}>
        <Ionicons name="call-outline" size={20} color="#1e3a8a" />
        <Text style={styles.actionText}>Contact School</Text>
        <Ionicons name="chevron-forward" size={20} color="#007AFF" />
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.actionItem}>
        <Ionicons name="help-circle-outline" size={20} color="#1e3a8a" />
        <Text style={styles.actionText}>Help & Support</Text>
        <Ionicons name="chevron-forward" size={20} color="#007AFF" />
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.actionItem}>
        <Ionicons name="document-text-outline" size={20} color="#1e3a8a" />
        <Text style={styles.actionText}>Terms & Privacy</Text>
        <Ionicons name="chevron-forward" size={20} color="#007AFF" />
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.actionItem}>
        <Ionicons name="information-circle-outline" size={20} color="#1e3a8a" />
        <Text style={styles.actionText}>About App</Text>
        <Ionicons name="chevron-forward" size={20} color="#007AFF" />
      </TouchableOpacity>
    </View>
  );

  const handleTabPress = (tabId) => {
    setActiveTab(tabId);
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
        {renderProfileHeader()}
        {renderChildrenSection()}
        {renderLinkRequestsSection()}
        {/* Account Settings */}
        <View style={styles.menuSection}>
          <Text style={styles.sectionHeading}>Account Settings</Text>
          <View style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <View style={styles.menuIcon}>
                <View style={styles.menuIconInner}>
                  <Ionicons name="notifications" size={14} color="#fff" />
                </View>
              </View>
              <View style={styles.menuText}>
                <Text style={styles.menuTitle}>Notification Preferences</Text>
                <Text style={styles.menuSubtitle}>Manage your notification settings</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#757575" />
          </View>

          <TouchableOpacity style={styles.menuItem} onPress={handleContactSchool}>
            <View style={styles.menuItemLeft}>
              <View style={styles.menuIcon}>
                <View style={styles.menuIconInner}>
                  <Ionicons name="call" size={14} color="#fff" />
                </View>
              </View>
              <View style={styles.menuText}>
                <Text style={styles.menuTitle}>Contact School</Text>
                <Text style={styles.menuSubtitle}>Reach administration for assistance</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#757575" />
          </TouchableOpacity>

          <View style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <View style={styles.menuIcon}>
                <View style={styles.menuIconInner}>
                  <Ionicons name="help" size={14} color="#fff" />
                </View>
              </View>
              <View style={styles.menuText}>
                <Text style={styles.menuTitle}>Help & Support</Text>
                <Text style={styles.menuSubtitle}>Get help and contact support</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#757575" />
          </View>

          <View style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <View style={styles.menuIcon}>
                <View style={styles.menuIconInner}>
                  <Ionicons name="information" size={14} color="#fff" />
                </View>
              </View>
              <View style={styles.menuText}>
                <Text style={styles.menuTitle}>Terms & Privacy</Text>
                <Text style={styles.menuSubtitle}>App policies and information</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#757575" />
          </View>

          <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
            <View style={styles.menuItemLeft}>
              <View style={styles.menuIcon}>
                <View style={[styles.menuIconInner, styles.menuIconInnerDanger]}>
                  <Ionicons name="log-out" size={14} color="#fff" />
                </View>
              </View>
              <View style={styles.menuText}>
                <Text style={[styles.menuTitle, { color: '#F44336' }]}>Logout</Text>
                <Text style={styles.menuSubtitle}>Sign out of your account</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>
        
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Bottom Tab Navigation */}
      <ParentGuardianBottomTabBar activeTab={activeTab} onTabPress={handleTabPress} />

      {/* Add Child Modal */}
      <Modal
        visible={showAddChildModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowAddChildModal(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add Child</Text>
            <Text style={styles.modalSubtitle}>Search by Student ID</Text>
            <View style={styles.inputRowBare}>
              <Ionicons name="id-card-outline" size={20} color="#757575" />
              <TextInput
                placeholder="Enter Student ID"
                value={searchStudentId}
                onChangeText={setSearchStudentId}
                style={styles.modalTextInput}
                autoCapitalize="none"
              />
            </View>
            <View style={styles.modalButtonsRow}>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalSecondary]}
                onPress={() => setShowAddChildModal(false)}
              >
                <Text style={styles.modalSecondaryText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalPrimary]}
                onPress={() => {
                  // Mock search
                  if (!searchStudentId.trim()) {
                    Alert.alert('Error', 'Please enter a student ID');
                    return;
                  }
                  if (searchStudentId.trim() === '2024-001') {
                    setSearchResult({ name: 'John Smith', studentId: '2024-001', grade: '10th Grade' });
                  } else {
                    setSearchResult(null);
                    Alert.alert('Not Found', 'No student found with that ID');
                  }
                }}
              >
                <Text style={styles.modalPrimaryText}>Search</Text>
              </TouchableOpacity>
            </View>

            {searchResult && (
              <View style={styles.searchResultCard}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.searchResultTitle}>{searchResult.name}</Text>
                  <Text style={styles.searchResultSubtitle}>ID: {searchResult.studentId} • {searchResult.grade}</Text>
                </View>
                <TouchableOpacity
                  style={styles.linkButton}
                  onPress={() => {
                    setLinkRequests(prev => ([...prev, { studentId: searchResult.studentId, status: 'Pending' }]));
                    setShowAddChildModal(false);
                    setSearchStudentId('');
                    setSearchResult(null);
                    Alert.alert('Request Sent', 'Link request has been sent for approval.');
                  }}
                >
                  <Ionicons name="send-outline" size={18} color="#fff" />
                  <Text style={styles.linkButtonText}>Send Link Request</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#1A237E',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  menuButton: {
    position: 'absolute',
    left: 20,
    top: 50,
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
    paddingBottom: 80,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 20,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#1e3a8a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#fff',
    borderRadius: 15,
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  parentName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  relationship: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },
  editProfileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f8ff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#1e3a8a',
  },
  editProfileText: {
    marginLeft: 6,
    fontSize: 14,
    color: '#1e3a8a',
    fontWeight: '500',
  },
  section: {
    backgroundColor: '#fff',
    marginBottom: 16,
    padding: 16,
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginHorizontal: 12,
    marginBottom: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  addChildButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f8ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1e3a8a',
  },
  addChildText: {
    marginLeft: 6,
    color: '#1e3a8a',
    fontWeight: '500',
    fontSize: 12,
  },
  childrenBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginHorizontal: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  childrenHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
    marginBottom: 6,
  },
  childrenTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
  },
  childRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  childDivider: {
    height: 1,
    backgroundColor: '#eee',
    marginLeft: 52,
  },
  childDividerNoIcon: {
    height: 1,
    backgroundColor: '#eee',
    marginLeft: 0,
  },
  menuIconSmall: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f0f8ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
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
  menuIconInner: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#1e3a8a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIconInnerDanger: {
    backgroundColor: '#F44336',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginLeft: 12,
  },
  childItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  childInfo: {
    flex: 1,
  },
  childName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 4,
  },
  childDetails: {
    fontSize: 14,
    color: '#666',
  },
  viewChildButton: {
    padding: 8,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  contactText: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    marginLeft: 12,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  copyButton: {
    padding: 8,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 14,
    color: '#666',
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  actionText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F44336',
  },
  logoutText: {
    marginLeft: 8,
    fontSize: 16,
    color: '#F44336',
    fontWeight: '600',
  },
  bottomSpacing: {
    height: 20,
  },
  requestItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  requestTitle: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  requestSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  requestCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  requestLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  requestActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  modalSubtitle: {
    marginTop: 4,
    color: '#666',
    marginBottom: 12,
  },
  inputRowBare: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  modalTextInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: '#333',
  },
  modalButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
  },
  modalButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    marginLeft: 8,
  },
  modalSecondary: {
    backgroundColor: '#eee',
  },
  modalPrimary: {
    backgroundColor: '#1e3a8a',
  },
  modalSecondaryText: {
    color: '#333',
  },
  modalPrimaryText: {
    color: '#fff',
    fontWeight: '600',
  },
  searchResultCard: {
    marginTop: 16,
    padding: 12,
    backgroundColor: '#f8f9ff',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchResultTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  searchResultSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e3a8a',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  linkButtonText: {
    color: '#fff',
    marginLeft: 6,
    fontWeight: '600',
  },
});
