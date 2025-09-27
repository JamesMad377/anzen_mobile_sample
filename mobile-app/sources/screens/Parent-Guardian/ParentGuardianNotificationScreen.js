import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ParentGuardianBottomTabBar from '../../components/ParentGuardianBottomTabBar';

// Mock notifications - replace with API data when available
// Only includes student violations and entry/exit tracker events
const mockNotifications = [
  {
    id: 'n1',
    title: 'Violation: Dress Code',
    message: 'John Smith was flagged for a dress code violation.',
    type: 'Violation', // Violation | Entry | Exit
    date: '2024-01-18 05:30 PM',
    isRead: false,
  },
  {
    id: 'n2',
    title: 'Entry Recorded',
    message: 'Jane Smith entered the campus at Main Gate.',
    type: 'Entry',
    date: '2024-01-18 07:12 AM',
    isRead: true,
  },
  {
    id: 'n3',
    title: 'Exit Recorded',
    message: 'Jane Smith exited the campus at South Gate.',
    type: 'Exit',
    date: '2024-01-17 05:01 PM',
    isRead: false,
  },
  {
    id: 'n4',
    title: 'Violation: Tardy',
    message: 'John Smith was marked tardy for first period.',
    type: 'Violation',
    date: '2024-01-17 08:10 AM',
    isRead: true,
  },
];

export default function ParentGuardianNotificationScreen() {
  const [activeTab, setActiveTab] = useState('notifications');
  const [notifications, setNotifications] = useState(mockNotifications);
  const [selectedFilter, setSelectedFilter] = useState('all'); // all | unread | violations | entry | exit

  const filteredNotifications = useMemo(() => {
    return notifications.filter(n => {
      if (selectedFilter === 'all') return true;
      if (selectedFilter === 'unread') return !n.isRead;
      if (selectedFilter === 'violations') return n.type === 'Violation';
      if (selectedFilter === 'entry') return n.type === 'Entry';
      if (selectedFilter === 'exit') return n.type === 'Exit';
      return true;
    });
  }, [notifications, selectedFilter]);

  const getTypeIcon = (type) => {
    if (type === 'Violation') return 'warning';
    if (type === 'Entry') return 'log-in';
    if (type === 'Exit') return 'log-out';
    return 'notifications-outline';
  };

  const toggleRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: !n.isRead } : n));
  };

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const markAllAsRead = () => {
    if (!notifications.some(n => !n.isRead)) return;
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const clearAll = () => {
    Alert.alert(
      'Clear All Notifications',
      'This will remove all notifications. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: () => setNotifications([]) },
      ],
    );
  };

  const renderFilterButton = (value, label, icon) => (
    <TouchableOpacity
      style={[styles.filterButton, selectedFilter === value && styles.filterButtonActive]}
      onPress={() => setSelectedFilter(value)}
    >
      <Ionicons name={icon} size={16} color={selectedFilter === value ? '#fff' : '#1e3a8a'} />
      <Text style={[styles.filterButtonText, selectedFilter === value && styles.filterButtonTextActive]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  const renderItem = ({ item }) => (
    <View style={[styles.itemContainer, !item.isRead && styles.unreadItem]}> 
      <View style={styles.itemHeader}>
        <View style={styles.itemHeaderLeft}>
          <Ionicons name={getTypeIcon(item.type)} size={20} color={'#1e88e5'} />
          <Text style={styles.itemTitle} numberOfLines={1}>{item.title}</Text>
        </View>
      </View>

      <Text style={styles.itemMessage} numberOfLines={3}>{item.message}</Text>

      <View style={styles.itemFooter}>
        <View style={styles.footerLeft}>
          <Ionicons name="time-outline" size={14} color="#757575" />
          <Text style={styles.itemDate}>{item.date}</Text>
          {!item.isRead && <View style={styles.unreadDot} />}
        </View>
        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionBtn} onPress={() => toggleRead(item.id)}>
            <Ionicons name={item.isRead ? 'mail-unread-outline' : 'mail-open-outline'} size={18} color="#1e3a8a" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn} onPress={() => deleteNotification(item.id)}>
            <Ionicons name="trash-outline" size={18} color="#F44336" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const handleTabPress = (tabId) => {
    setActiveTab(tabId);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Anzen</Text>
      </View>
      <View style={styles.headerActions}>
        <TouchableOpacity style={styles.headerBtn} onPress={markAllAsRead}>
          <Ionicons name="checkmark-done-outline" size={18} color="#1e3a8a" />
          <Text style={styles.headerBtnText}>Mark all as read</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerBtn} onPress={clearAll}>
          <Ionicons name="trash-outline" size={18} color="#F44336" />
          <Text style={[styles.headerBtnText, { color: '#F44336' }]}>Clear all</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filtersRow}>
        {renderFilterButton('all', 'All', 'list')}
        {renderFilterButton('unread', 'Unread', 'mail-unread')}
        {renderFilterButton('violations', 'Violations', 'warning')}
        {renderFilterButton('entry', 'Entry', 'log-in')}
        {renderFilterButton('exit', 'Exit', 'log-out')}
      </View>

      <FlatList
        data={filteredNotifications}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={filteredNotifications.length === 0 ? styles.emptyList : styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="notifications-off-outline" size={64} color="#757575" />
            <Text style={styles.emptyText}>You're all caught up</Text>
            <Text style={styles.emptySubtext}>No notifications to show</Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
      />
      {/* Bottom Tab Navigation */}
      <ParentGuardianBottomTabBar activeTab={activeTab} onTabPress={handleTabPress} />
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
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  headerActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 16,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerBtnText: {
    marginLeft: 6,
    fontSize: 14,
    color: '#1e3a8a',
    fontWeight: '500',
  },
  filtersRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 8,
    flexWrap: 'wrap',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#1e3a8a',
  },
  filterButtonActive: {
    backgroundColor: '#1e3a8a',
  },
  filterButtonText: {
    marginLeft: 6,
    fontSize: 14,
    color: '#1e3a8a',
    fontWeight: '500',
  },
  filterButtonTextActive: {
    color: '#fff',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemContainer: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  unreadItem: {
    backgroundColor: '#f0f9ff',
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  // itemHeaderRight removed (no priority badge)
  itemTitle: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  itemMessage: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
    lineHeight: 20,
  },
  itemFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  footerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemDate: {
    marginLeft: 6,
    fontSize: 12,
    color: '#757575',
  },
  unreadDot: {
    marginLeft: 8,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1e3a8a',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionBtn: {
    padding: 6,
    marginLeft: 6,
  },
});


