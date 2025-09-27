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

// Mock data for violations
const mockViolations = [
  {
    id: '1',
    type: 'Dress Code Violation',
    description: 'Shorts too short according to campus dress code guidelines',
    date: '2024-01-16',
    time: '8:05 AM',
    location: 'Main Gate',
    status: 'pending',
    severity: 'minor',
    remarks: 'Student was wearing shorts that were above the knee limit. First offense.',
    recordedBy: 'Officer Garcia',
  },
  {
    id: '2',
    type: 'Late Entry',
    description: 'Arrived at campus 15 minutes after the designated entry time',
    date: '2024-01-15',
    time: '8:15 AM',
    location: 'East Gate',
    status: 'resolved',
    severity: 'minor',
    remarks: 'Student had valid reason for late arrival. Warning issued.',
    recordedBy: 'Officer Martinez',
  },
  {
    id: '3',
    type: 'ID Card Not Displayed',
    description: 'Student ID card was not visible during security check',
    date: '2024-01-14',
    time: '2:30 PM',
    location: 'Library Entrance',
    status: 'pending',
    severity: 'minor',
    remarks: 'ID card was in bag but not displayed. Reminder given.',
    recordedBy: 'Officer Rodriguez',
  },
  {
    id: '4',
    type: 'Unauthorized Area Access',
    description: 'Attempted to access restricted faculty parking area',
    date: '2024-01-13',
    time: '4:45 PM',
    location: 'Faculty Parking Lot',
    status: 'resolved',
    severity: 'moderate',
    remarks: 'Student was looking for lost item. Area access explained.',
    recordedBy: 'Officer Johnson',
  },
  {
    id: '5',
    type: 'Dress Code Violation',
    description: 'Inappropriate footwear - flip flops not allowed',
    date: '2024-01-12',
    time: '9:20 AM',
    location: 'Main Building',
    status: 'pending',
    severity: 'minor',
    remarks: 'Student changed footwear after reminder. No further action needed.',
    recordedBy: 'Officer Williams',
  },
  {
    id: '6',
    type: 'Littering',
    description: 'Disposed of food wrapper in non-designated area',
    date: '2024-01-11',
    time: '12:15 PM',
    location: 'Cafeteria',
    status: 'resolved',
    severity: 'minor',
    remarks: 'Student cleaned up after reminder. Educational session completed.',
    recordedBy: 'Officer Davis',
  },
];

const GeneralUserViolationsScreen = () => {
  const [activeTab, setActiveTab] = useState('violations');
  const [violations] = useState(mockViolations);

  const handleTabPress = (tabId) => {
    setActiveTab(tabId);
    // You can add navigation logic here later
    console.log('Tab pressed:', tabId);
  };

  const handleViolationPress = (violation) => {
    Alert.alert(
      violation.type,
      `Description: ${violation.description}\n\nDate: ${violation.date}\nTime: ${violation.time}\nLocation: ${violation.location}\nSeverity: ${violation.severity}\nStatus: ${violation.status}\n\nRemarks: ${violation.remarks}\n\nRecorded by: ${violation.recordedBy}`,
      [{ text: 'OK' }]
    );
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return '#FF9800';
      case 'resolved':
        return '#4CAF50';
      case 'under_review':
        return '#2196F3';
      default:
        return '#757575';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'minor':
        return '#4CAF50';
      case 'moderate':
        return '#FF9800';
      case 'major':
        return '#F44336';
      default:
        return '#757575';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return 'time';
      case 'resolved':
        return 'checkmark-circle';
      case 'under_review':
        return 'eye';
      default:
        return 'help-circle';
    }
  };

  const renderViolationCard = (violation) => (
    <TouchableOpacity
      key={violation.id}
      style={styles.violationCard}
      onPress={() => handleViolationPress(violation)}
    >
      <View style={styles.cardHeader}>
        <View style={styles.headerLeft}>
          <Text style={styles.violationType} numberOfLines={2}>
            {violation.type}
          </Text>
          <Text style={styles.violationDescription} numberOfLines={2}>
            {violation.description}
          </Text>
        </View>
        <View style={styles.headerRight}>
          <View style={[
            styles.statusBadge,
            { backgroundColor: getStatusColor(violation.status) }
          ]}>
            <Ionicons 
              name={getStatusIcon(violation.status)} 
              size={12} 
              color="#fff" 
            />
            <Text style={styles.statusText}>
              {violation.status.charAt(0).toUpperCase() + violation.status.slice(1)}
            </Text>
          </View>
          <View style={[
            styles.severityBadge,
            { backgroundColor: getSeverityColor(violation.severity) }
          ]}>
            <Text style={styles.severityText}>
              {violation.severity.charAt(0).toUpperCase() + violation.severity.slice(1)}
            </Text>
          </View>
        </View>
      </View>
      
      <View style={styles.cardDetails}>
        <View style={styles.detailRow}>
          <Ionicons name="calendar" size={16} color="#666" />
          <Text style={styles.detailText}>{violation.date}</Text>
          <Ionicons name="time" size={16} color="#666" style={styles.detailIcon} />
          <Text style={styles.detailText}>{violation.time}</Text>
        </View>
        
        <View style={styles.detailRow}>
          <Ionicons name="location" size={16} color="#666" />
          <Text style={styles.detailText}>{violation.location}</Text>
        </View>
      </View>
      
      <View style={styles.cardFooter}>
        <Text style={styles.recordedByText}>
          Recorded by: {violation.recordedBy}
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
        {/* Violations List */}
        <View style={styles.violationsContainer}>
          {violations.map(renderViolationCard)}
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
  violationsContainer: {
    paddingBottom: 20,
  },
  violationCard: {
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
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  headerLeft: {
    flex: 1,
    marginRight: 12,
  },
  violationType: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
    lineHeight: 20,
  },
  violationDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
  headerRight: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 6,
  },
  statusText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
    marginLeft: 4,
  },
  severityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  severityText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  cardDetails: {
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 6,
    marginRight: 16,
  },
  detailIcon: {
    marginLeft: 16,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  recordedByText: {
    fontSize: 12,
    color: '#999',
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

export default GeneralUserViolationsScreen;
