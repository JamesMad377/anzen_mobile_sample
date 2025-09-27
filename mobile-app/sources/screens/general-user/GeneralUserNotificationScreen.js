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
import GeneralUserBottomTabBar from '../../components/GenralUserBottomTabBar';

// Mock data for notifications
const mockNotifications = [
  {
    id: '1',
    title: 'Dress Code Violation Recorded',
    message: 'A dress code violation has been recorded for today at 8:05 AM. Please review the campus dress code guidelines.',
    type: 'violation',
    priority: 'high',
    date: '2024-01-16',
    time: '8:05 AM',
    isRead: false,
  },
  {
    id: '2',
    title: 'Class Schedule Update',
    message: 'Your Mathematics class has been rescheduled to tomorrow at 9:00 AM due to teacher availability.',
    type: 'schedule',
    priority: 'medium',
    date: '2024-01-16',
    time: '10:30 AM',
    isRead: false,
  },
  {
    id: '3',
    title: 'Campus Safety Reminder',
    message: 'Please remember to wear your ID card at all times while on campus. Security personnel will be conducting random checks.',
    type: 'reminder',
    priority: 'low',
    date: '2024-01-15',
    time: '2:15 PM',
    isRead: true,
  },
  {
    id: '4',
    title: 'Library Book Due',
    message: 'Your library book "Advanced Physics" is due for return on Friday. Please return it to avoid late fees.',
    type: 'reminder',
    priority: 'medium',
    date: '2024-01-15',
    time: '11:45 AM',
    isRead: true,
  },
  {
    id: '5',
    title: 'Exam Results Available',
    message: 'Your Physics midterm exam results are now available. Please check your student portal for detailed feedback.',
    type: 'academic',
    priority: 'high',
    date: '2024-01-14',
    time: '4:20 PM',
    isRead: false,
  },
  {
    id: '6',
    title: 'Campus Event Tomorrow',
    message: 'Join us tomorrow for the annual Science Fair in the main auditorium. All students are encouraged to attend.',
    type: 'event',
    priority: 'low',
    date: '2024-01-14',
    time: '3:00 PM',
    isRead: true,
  },
];

const GeneralUserNotificationScreen = () => {
  const [activeTab, setActiveTab] = useState('notifications');
  const [notifications] = useState(mockNotifications);

  const handleTabPress = (tabId) => {
    setActiveTab(tabId);
    // You can add navigation logic here later
    console.log('Tab pressed:', tabId);
  };

  const handleNotificationPress = (notification) => {
    Alert.alert(
      notification.title,
      notification.message,
      [{ text: 'OK' }]
    );
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'violation':
        return 'warning';
      case 'schedule':
        return 'calendar';
      case 'reminder':
        return 'information-circle';
      case 'academic':
        return 'school';
      case 'event':
        return 'megaphone';
      default:
        return 'notifications';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'violation':
        return '#F44336';
      case 'schedule':
        return '#2196F3';
      case 'reminder':
        return '#FF9800';
      case 'academic':
        return '#4CAF50';
      case 'event':
        return '#9C27B0';
      default:
        return '#757575';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#F44336';
      case 'medium':
        return '#FF9800';
      case 'low':
        return '#4CAF50';
      default:
        return '#757575';
    }
  };

  const renderNotificationCard = (notification) => (
    <TouchableOpacity
      key={notification.id}
      style={[
        styles.notificationCard,
        !notification.isRead && styles.unreadNotification
      ]}
      onPress={() => handleNotificationPress(notification)}
    >
      <View style={styles.cardHeader}>
        <View style={styles.iconContainer}>
          <Ionicons 
            name={getTypeIcon(notification.type)} 
            size={24} 
            color={getTypeColor(notification.type)} 
          />
        </View>
        <View style={styles.headerContent}>
          <Text style={styles.notificationTitle} numberOfLines={2}>
            {notification.title}
          </Text>
          <View style={styles.metaInfo}>
            <Text style={styles.dateText}>{notification.date}</Text>
            <Text style={styles.timeText}>{notification.time}</Text>
          </View>
        </View>
        <View style={styles.priorityContainer}>
          <View style={[
            styles.priorityBadge,
            { backgroundColor: getPriorityColor(notification.priority) }
          ]}>
            <Text style={styles.priorityText}>
              {notification.priority.toUpperCase()}
            </Text>
          </View>
          {!notification.isRead && <View style={styles.unreadDot} />}
        </View>
      </View>
      
      <Text style={styles.notificationMessage} numberOfLines={3}>
        {notification.message}
      </Text>
      
      <View style={styles.cardFooter}>
        <Text style={styles.typeText}>
          {notification.type.charAt(0).toUpperCase() + notification.type.slice(1)}
        </Text>
        <TouchableOpacity style={styles.viewButton}>
          <Text style={styles.viewButtonText}>View Details</Text>
          <Ionicons name="chevron-forward" size={16} color="#1e3a8a" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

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
        {/* Notifications List */}
        <View style={styles.notificationsContainer}>
          {notifications.map(renderNotificationCard)}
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
  notificationsContainer: {
    paddingBottom: 20,
  },
  notificationCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  unreadNotification: {
    backgroundColor: '#f8f9ff',
    borderLeftWidth: 4,
    borderLeftColor: '#1e3a8a',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  iconContainer: {
    marginRight: 12,
    marginTop: 2,
  },
  headerContent: {
    flex: 1,
    marginRight: 12,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 6,
    lineHeight: 20,
  },
  metaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 12,
    color: '#666',
    marginRight: 12,
  },
  timeText: {
    fontSize: 12,
    color: '#666',
  },
  priorityContainer: {
    alignItems: 'center',
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 6,
  },
  priorityText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#1e3a8a',
  },
  notificationMessage: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  typeText: {
    fontSize: 12,
    color: '#999',
    textTransform: 'capitalize',
  },
  viewButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewButtonText: {
    fontSize: 12,
    color: '#1e3a8a',
    fontWeight: '500',
    marginRight: 4,
  },
});

export default GeneralUserNotificationScreen;
