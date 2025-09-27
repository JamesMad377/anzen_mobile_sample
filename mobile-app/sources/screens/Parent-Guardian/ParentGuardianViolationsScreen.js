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
const mockViolations = [
  {
    id: '1',
    studentName: 'John Smith',
    studentId: '2024-001',
    violationType: 'Late Arrival',
    description: 'Arrived 15 minutes after school start time',
    date: '2024-01-15',
    time: '07:45 AM',
    severity: 'Minor',
    location: 'Main Gate',
    reportedBy: 'Officer Garcia',
    status: 'Pending',
    points: 5,
  },
  {
    id: '2',
    studentName: 'Sarah Johnson',
    studentId: '2024-002',
    violationType: 'Dress Code Violation',
    description: 'Wearing non-uniform clothing items',
    date: '2024-01-14',
    time: '08:00 AM',
    severity: 'Moderate',
    location: 'East Gate',
    reportedBy: 'Officer Martinez',
    status: 'Resolved',
    points: 10,
  },
  {
    id: '3',
    studentName: 'Mike Davis',
    studentId: '2024-003',
    violationType: 'Unauthorized Exit',
    description: 'Left campus without permission during school hours',
    date: '2024-01-13',
    time: '02:30 PM',
    severity: 'Major',
    location: 'West Gate',
    reportedBy: 'Officer Rodriguez',
    status: 'Under Review',
    points: 20,
  },
  {
    id: '4',
    studentName: 'Emily Wilson',
    studentId: '2024-004',
    violationType: 'Tardiness',
    description: 'Multiple late arrivals this week',
    date: '2024-01-12',
    time: '07:50 AM',
    severity: 'Minor',
    location: 'Main Gate',
    reportedBy: 'Officer Garcia',
    status: 'Pending',
    points: 5,
  },
];

export default function ViolationsScreen() {
  const [activeTab, setActiveTab] = useState('violations');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [violations, setViolations] = useState(mockViolations);

  const filteredViolations = violations.filter(violation => {
    const matchesSearch = violation.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         violation.studentId.includes(searchQuery) ||
                         violation.violationType.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedFilter === 'all') return matchesSearch;
    if (selectedFilter === 'pending') return matchesSearch && violation.status === 'Pending';
    if (selectedFilter === 'resolved') return matchesSearch && violation.status === 'Resolved';
    if (selectedFilter === 'underReview') return matchesSearch && violation.status === 'Under Review';
    
    return matchesSearch;
  });

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'Minor':
        return '#FF9800';
      case 'Moderate':
        return '#F44336';
      case 'Major':
        return '#D32F2F';
      default:
        return '#757575';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return '#FF9800';
      case 'Resolved':
        return '#4CAF50';
      case 'Under Review':
        return '#2196F3';
      default:
        return '#757575';
    }
  };

  const renderViolationItem = ({ item }) => (
    <TouchableOpacity
      style={styles.violationItem}
      onPress={() => showViolationDetails(item)}
    >
      <View style={styles.violationHeader}>
        <View style={styles.studentInfo}>
          <Text style={styles.studentName}>{item.studentName}</Text>
          <Text style={styles.studentId}>ID: {item.studentId}</Text>
        </View>
        <View style={styles.severityContainer}>
          <View style={[styles.severityBadge, { backgroundColor: getSeverityColor(item.severity) }]}>
            <Text style={styles.severityText}>{item.severity}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
            <Text style={styles.statusText}>{item.status}</Text>
          </View>
        </View>
      </View>
      
      <Text style={styles.violationType}>{item.violationType}</Text>
      <Text style={styles.description}>{item.description}</Text>
      
      <View style={styles.detailsContainer}>
        <View style={styles.detailItem}>
          <Ionicons name="calendar-outline" size={16} color="#757575" />
          <Text style={styles.detailText}>{item.date}</Text>
        </View>
        
        <View style={styles.detailItem}>
          <Ionicons name="time-outline" size={16} color="#757575" />
          <Text style={styles.detailText}>{item.time}</Text>
        </View>
        
        <View style={styles.detailItem}>
          <Ionicons name="location-outline" size={16} color="#757575" />
          <Text style={styles.detailText}>{item.location}</Text>
        </View>
      </View>
      
      <View style={styles.pointsContainer}>
        <Ionicons name="warning-outline" size={16} color="#F44336" />
        <Text style={styles.pointsText}>{item.points} points</Text>
      </View>
    </TouchableOpacity>
  );

  const showViolationDetails = (violation) => {
    Alert.alert(
      'Violation Details',
      `Student: ${violation.studentName}\nID: ${violation.studentId}\n\nViolation: ${violation.violationType}\nDescription: ${violation.description}\n\nDate: ${violation.date}\nTime: ${violation.time}\nLocation: ${violation.location}\nSeverity: ${violation.severity}\nPoints: ${violation.points}\n\nStatus: ${violation.status}\nReported by: ${violation.reportedBy}`,
      [
        { text: 'Close', style: 'default' },
        { text: 'Contact School', style: 'default' },
      ]
    );
  };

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

  const handleTabPress = (tabId) => {
    setActiveTab(tabId);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Anzen</Text>
      </View>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#757575" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search violations..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#757575"
        />
      </View>

      {/* Filter Buttons */}
      <View style={styles.filterContainer}>
        {renderFilterButton('all', 'All', 'list')}
        {renderFilterButton('pending', 'Pending', 'time')}
        {renderFilterButton('resolved', 'Resolved', 'checkmark-circle')}
        {renderFilterButton('underReview', 'Review', 'eye')}
      </View>

      {/* Violations List */}
      <FlatList
        data={filteredViolations}
        renderItem={renderViolationItem}
        keyExtractor={item => item.id}
        style={styles.violationsList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="checkmark-circle-outline" size={64} color="#4CAF50" />
            <Text style={styles.emptyText}>No violations found</Text>
            <Text style={styles.emptySubtext}>Great job! Keep it up!</Text>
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
    alignItems: 'center',
  },
  headerTitle: {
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
    flexWrap: 'wrap',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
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
  violationsList: {
    flex: 1,
    paddingHorizontal: 16,
  },
  violationItem: {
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
  violationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  studentInfo: {
    flex: 1,
  },
  studentName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  studentId: {
    fontSize: 14,
    color: '#666',
  },
  severityContainer: {
    alignItems: 'flex-end',
  },
  severityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 6,
  },
  severityText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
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
  violationType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
    lineHeight: 20,
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  detailText: {
    marginLeft: 6,
    fontSize: 12,
    color: '#666',
  },
  pointsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  pointsText: {
    marginLeft: 6,
    fontSize: 14,
    color: '#F44336',
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
  },
  emptyText: {
    fontSize: 18,
    color: '#4CAF50',
    marginTop: 16,
    fontWeight: '500',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
  },
});
