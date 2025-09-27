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

// Mock data for announcements
const mockAnnouncements = [
  {
    id: '1',
    title: 'Important: Campus Safety Guidelines',
    message: 'Please review the updated campus safety guidelines. All students must follow proper dress code and behavior standards.',
    priority: 'High',
    date: '2024-01-16',
    isRead: false,
  },
  {
    id: '2',
    title: 'No Classes',
    message: 'Classes are cancelled today due to maintenance work. Please check your email for updates.',
    priority: 'Medium',
    date: '2024-01-15',
    isRead: true,
  },
];

const GeneralUserHomeScreen = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [announcements] = useState(mockAnnouncements);
  const { user, logout } = useAuth();

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return '#F44336';
      case 'Medium':
        return '#FF9800';
      default:
        return '#4CAF50';
    }
  };

  const renderAnnouncementBox = () => (
    <View style={styles.announcementContainer}>
      <View style={styles.announcementHeader}>
        <Ionicons name="megaphone" size={20} color="#1e3a8a" />
        <Text style={styles.announcementTitle}>Announcements</Text>
        <TouchableOpacity style={styles.viewAllButton}>
          <Text style={styles.viewAllText}>View All</Text>
          <Ionicons name="chevron-forward" size={16} color="#1e3a8a" />
        </TouchableOpacity>
      </View>
      
      {announcements.length > 0 ? (
        announcements.slice(0, 2).map((announcement) => (
          <TouchableOpacity
            key={announcement.id}
            style={[
              styles.announcementItem,
              !announcement.isRead && styles.unreadAnnouncement
            ]}
            onPress={() => Alert.alert(announcement.title, announcement.message)}
          >
            <View style={styles.announcementContent}>
              <View style={styles.announcementTopRow}>
                <Text style={styles.announcementItemTitle} numberOfLines={1}>
                  {announcement.title}
                </Text>
                <View style={[
                  styles.priorityBadge,
                  { backgroundColor: getPriorityColor(announcement.priority) }
                ]}>
                  <Text style={styles.priorityText}>{announcement.priority}</Text>
                </View>
              </View>
              <Text style={styles.announcementMessage} numberOfLines={2}>
                {announcement.message}
              </Text>
              <View style={styles.announcementFooter}>
                <Text style={styles.announcementDate}>{announcement.date}</Text>
                {!announcement.isRead && <View style={styles.unreadDot} />}
              </View>
            </View>
          </TouchableOpacity>
        ))
      ) : (
        <View style={styles.noAnnouncementContainer}>
          <Ionicons name="megaphone-outline" size={24} color="#757575" />
          <Text style={styles.noAnnouncementText}>No new announcement</Text>
        </View>
      )}
    </View>
  );

  const handleTabPress = (tabId) => {
    setActiveTab(tabId);
    // You can add navigation logic here later
    console.log('Tab pressed:', tabId);
  };

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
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
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.menuButton}>
          <Ionicons name="menu" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Anzen</Text>
        {user?.role !== 'general' && (
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={24} color="white" />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Announcements Section */}
        {renderAnnouncementBox()}

        {/* Time Logs Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Time Logs</Text>
          <TouchableOpacity 
            style={styles.card}
            onPress={() => Alert.alert('Time Logs', 'View detailed time log information')}
          >
            <View style={styles.cardContent}>
              <View style={styles.cardTextContainer}>
                <View style={styles.timeLogRow}>
                  <Text style={styles.timeLogLabel}>Tap In:</Text>
                  <Text style={styles.timeLogValue}>07:45 AM</Text>
                </View>
                <View style={styles.timeLogRow}>
                  <Text style={styles.timeLogLabel}>Tap Out:</Text>
                  <Text style={styles.timeLogValue}>03:35 PM</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#1e3a8a" />
            </View>
          </TouchableOpacity>
        </View>

        {/* Violations Records Section (hidden only for employees) */}
        {user?.role !== 'employee' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Violations Records</Text>
            <TouchableOpacity 
              style={styles.card}
              onPress={() => Alert.alert('Violation Details', 'View detailed violation information')}
            >
              <View style={styles.cardContent}>
                <View style={styles.cardTextContainer}>
                  <Text style={styles.violationType}>Dress Code Violation</Text>
                  <Text style={styles.violationDetails}>Remarks: shorts too short</Text>
                  <Text style={styles.violationDate}>04/21/25</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#1e3a8a" />
              </View>
            </TouchableOpacity>
          </View>
        )}

        {/* Notifications Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          <TouchableOpacity 
            style={styles.card}
            onPress={() => Alert.alert('Notification Details', 'View detailed notification information')}
          >
            <View style={styles.cardContent}>
              <View style={styles.cardTextContainer}>
                <Text style={styles.notificationText}>
                  Dress code violation recorded today at 8:05 AM.
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#1e3a8a" />
            </View>
          </TouchableOpacity>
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
  logoutButton: {
    position: 'absolute',
    right: 20,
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
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
    marginLeft: 4,
  },
  announcementContainer: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  announcementHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  announcementTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    marginLeft: 8,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewAllText: {
    fontSize: 12,
    color: '#1e3a8a',
    fontWeight: '500',
  },
  announcementItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  unreadAnnouncement: {
    backgroundColor: '#f0f9eb',
  },
  announcementContent: {
    paddingRight: 8,
  },
  announcementTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  announcementItemTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    marginRight: 8,
  },
  priorityBadge: {
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 10,
  },
  priorityText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  announcementMessage: {
    fontSize: 12,
    color: '#666',
    marginBottom: 6,
  },
  announcementFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  announcementDate: {
    fontSize: 10,
    color: '#999',
  },
  unreadDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#F44336',
  },
  noAnnouncementContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  noAnnouncementText: {
    fontSize: 14,
    color: '#757575',
    marginTop: 8,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardTextContainer: {
    flex: 1,
    marginRight: 12,
  },
  timeLogRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  timeLogLabel: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  timeLogValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
  },
  violationType: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  violationDetails: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  violationDate: {
    fontSize: 14,
    color: '#666',
  },
  notificationText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
});

export default GeneralUserHomeScreen;
