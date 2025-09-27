import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ParentGuardianBottomTabBar from '../../components/ParentGuardianBottomTabBar';

// Mock data - in real app, this would come from API
const mockEntryLogs = [
  {
    id: '1',
    studentName: 'John Smith',
    studentId: '2024-001',
    gate: 'Main Gate',
    entryTime: '2024-01-15 07:30:00',
    exitTime: '2024-01-15 16:45:00',
    status: 'Present',
    scannedBy: 'Officer Garcia',
  },
  {
    id: '2',
    studentName: 'Sarah Johnson',
    studentId: '2024-002',
    gate: 'East Gate',
    entryTime: '2024-01-15 07:15:00',
    exitTime: null,
    status: 'In Campus',
    scannedBy: 'Officer Martinez',
  },
  {
    id: '3',
    studentName: 'Mike Davis',
    studentId: '2024-003',
    gate: 'Main Gate',
    entryTime: '2024-01-15 08:00:00',
    exitTime: '2024-01-15 15:30:00',
    status: 'Present',
    scannedBy: 'Officer Garcia',
  },
  {
    id: '4',
    studentName: 'Emily Wilson',
    studentId: '2024-004',
    gate: 'West Gate',
    entryTime: '2024-01-15 07:45:00',
    exitTime: null,
    status: 'In Campus',
    scannedBy: 'Officer Rodriguez',
  },
];

// Mock announcements from admin
const mockAnnouncements = [
  {
    id: '1',
    title: 'Important: Parent-Teacher Conference',
    message: 'Annual parent-teacher conference scheduled for next week. Please check your email for details.',
    priority: 'High',
    date: '2024-01-16',
    isRead: false,
  },
  {
    id: '2',
    title: 'School Holiday Notice',
    message: 'School will be closed on Friday, January 19th for staff development day.',
    priority: 'Medium',
    date: '2024-01-15',
    isRead: true,
  },
];

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [entryLogs, setEntryLogs] = useState(mockEntryLogs);

  const filteredLogs = entryLogs.filter(log => {
    const matchesSearch = log.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.studentId.includes(searchQuery);
    
    if (selectedFilter === 'all') return matchesSearch;
    if (selectedFilter === 'present') return matchesSearch && log.status === 'Present';
    if (selectedFilter === 'inCampus') return matchesSearch && log.status === 'In Campus';
    
    return matchesSearch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Present':
        return '#4CAF50';
      case 'In Campus':
        return '#1e3a8a';
      default:
        return '#757575';
    }
  };

  const renderLogItem = ({ item }) => (
    <TouchableOpacity
      style={styles.logItem}
      onPress={() => Alert.alert('Log Details', `Student: ${item.studentName}\nEntry: ${item.entryTime}\nExit: ${item.exitTime || 'Still in campus'}\nGate: ${item.gate}\nScanned by: ${item.scannedBy}`)}
    >
      <View style={styles.logHeader}>
        <Text style={styles.studentName}>{item.studentName}</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>
      
      <Text style={styles.studentId}>ID: {item.studentId}</Text>
      
      <View style={styles.timeContainer}>
        <View style={styles.timeItem}>
          <Ionicons name="enter-outline" size={16} color="#4CAF50" />
          <Text style={styles.timeText}>Entry: {item.entryTime}</Text>
        </View>
        
        {item.exitTime && (
          <View style={styles.timeItem}>
            <Ionicons name="exit-outline" size={16} color="#F44336" />
            <Text style={styles.timeText}>Exit: {item.exitTime}</Text>
          </View>
        )}
      </View>
      
      <View style={styles.gateInfo}>
        <Ionicons name="location-outline" size={16} color="#757575" />
        <Text style={styles.gateText}>{item.gate}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderFilterButton = (filter, label, icon) => (
    <TouchableOpacity
      style={[
        styles.filterButton,
        selectedFilter === filter && styles.filterButtonActive
      ]}
      onPress={() => setSelectedFilter(filter)}
    >
      <Ionicons 
        name={icon} 
        size={16} 
        color={selectedFilter === filter ? '#fff' : '#1e3a8a'} 
      />
      <Text style={[
        styles.filterButtonText,
        selectedFilter === filter && styles.filterButtonTextActive
      ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  const renderAnnouncementBox = () => (
    <View style={styles.announcementContainer}>
      <View style={styles.announcementHeader}>
        <Ionicons name="megaphone" size={20} color="#1e3a8a" />
        <Text style={styles.announcementTitle}>Announcements from Admin</Text>
        <TouchableOpacity style={styles.viewAllButton}>
          <Text style={styles.viewAllText}>View All</Text>
          <Ionicons name="chevron-forward" size={16} color="#1e3a8a" />
        </TouchableOpacity>
      </View>
      
      {mockAnnouncements.slice(0, 2).map((announcement) => (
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
                { backgroundColor: announcement.priority === 'High' ? '#F44336' : '#FF9800' }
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
      ))}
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
          <Ionicons name="menu" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Anzen</Text>
      </View>
      {/* Announcement Box */}
      {renderAnnouncementBox()}
      
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#757575" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by student name or ID..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#757575"
        />
      </View>

      {/* Filter Buttons */}
      <View style={styles.filterContainer}>
        {renderFilterButton('all', 'All', 'list')}
        {renderFilterButton('present', 'Present', 'checkmark-circle')}
        {renderFilterButton('inCampus', 'In Campus', 'time')}
      </View>

      {/* Logs List */}
      <FlatList
        data={filteredLogs}
        renderItem={renderLogItem}
        keyExtractor={item => item.id}
        style={styles.logsList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="document-outline" size={64} color="#757575" />
            <Text style={styles.emptyText}>No entry logs found</Text>
            <Text style={styles.emptySubtext}>Try adjusting your search or filters</Text>
          </View>
        }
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    height: 48,
    fontSize: 16,
    color: '#333',
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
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
  logsList: {
    flex: 1,
    paddingHorizontal: 16,
  },
  logItem: {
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
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  studentName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  studentId: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  timeContainer: {
    marginBottom: 12,
  },
  timeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  timeText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#333',
  },
  gateInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gateText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#666',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
  },
  emptyText: {
    fontSize: 18,
    color: '#757575',
    marginTop: 16,
    fontWeight: '500',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
  },
  announcementContainer: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    margin: 12,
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
    marginBottom: 8,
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
    backgroundColor: '#f0f9eb', // Light green background for unread
  },
  announcementContent: {
    paddingRight: 8,
  },
  announcementTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 3,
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
    backgroundColor: '#F44336', // Red for unread
  },
});
