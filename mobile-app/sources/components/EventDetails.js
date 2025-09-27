import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const EventDetails = ({ event, onClose }) => {
  const [attendanceTab, setAttendanceTab] = useState('all');

  const handleScanAttendance = () => {
    Alert.alert(
      'Scan Attendance',
      'Scanning for attendance...\n\nThis would open the camera to scan student ID cards or QR codes for automatic attendance tracking.',
      [{ text: 'OK' }]
    );
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'present':
        return '#4CAF50';
      case 'late':
        return '#FF9800';
      case 'absent':
        return '#F44336';
      case 'excuse':
        return '#9C27B0';
      default:
        return '#757575';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'present':
        return 'checkmark-circle';
      case 'late':
        return 'time';
      case 'absent':
        return 'close-circle';
      case 'excuse':
        return 'medical';
      default:
        return 'help-circle';
    }
  };

  const filterMembersByStatus = (members, status) => {
    if (status === 'all') return members;
    return members.filter(member => member.status === status);
  };

  const getAttendanceCounts = (members) => {
    const counts = { present: 0, late: 0, absent: 0, excuse: 0 };
    members.forEach(member => {
      counts[member.status]++;
    });
    return counts;
  };

  if (!event) return null;

  const attendanceCounts = getAttendanceCounts(event.members);
  const filteredMembers = filterMembersByStatus(event.members, attendanceTab);

  return (
    <View style={styles.eventDetailsModal}>
      <View style={styles.modalHeader}>
                 <TouchableOpacity 
           style={styles.closeButton}
           onPress={onClose}
         >
           <Ionicons name="close" size={24} color="#fff" />
         </TouchableOpacity>
        <Text style={styles.modalTitle}>Event Details</Text>
      </View>

      <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.eventSummary}>
          <Text style={styles.eventTitleLarge}>{event.title}</Text>
          <Text style={styles.eventDescriptionLarge}>{event.description}</Text>
          
          <View style={styles.summaryGrid}>
            <View style={styles.summaryItem}>
              <Ionicons name="calendar" size={18} color="#1e3a8a" />
              <Text style={styles.summaryLabel}>Date</Text>
              <Text style={styles.summaryValue}>{event.date}</Text>
            </View>
            <View style={styles.summaryItem}>
              <Ionicons name="time" size={18} color="#1e3a8a" />
              <Text style={styles.summaryLabel}>Time</Text>
              <Text style={styles.summaryValue}>{event.time}</Text>
            </View>
            <View style={styles.summaryItem}>
              <Ionicons name="location" size={18} color="#1e3a8a" />
              <Text style={styles.summaryLabel}>Location</Text>
              <Text style={styles.summaryValue}>{event.location}</Text>
            </View>
            <View style={styles.summaryItem}>
              <Ionicons name="person" size={18} color="#1e3a8a" />
              <Text style={styles.summaryLabel}>Instructor</Text>
              <Text style={styles.summaryValue}>{event.instructor}</Text>
            </View>
          </View>

          <View style={styles.scheduleInfo}>
            <View style={[
              styles.scheduleBadgeLarge,
              { backgroundColor: event.schedule === 'recurring' ? '#4CAF50' : '#FF9800' }
            ]}>
              <Ionicons 
                name={event.schedule === 'recurring' ? 'repeat' : 'calendar'} 
                size={14} 
                color="#fff" 
              />
              <Text style={styles.scheduleTextLarge}>
                {event.schedule === 'recurring' ? 'Recurring Event' : 'One-time Event'}
              </Text>
            </View>
            <Text style={styles.scheduleDetails}>{event.scheduleDetails}</Text>
          </View>
        </View>

        <View style={styles.attendanceSection}>
          <View style={styles.attendanceHeader}>
            <Text style={styles.attendanceTitle}>Attendance Tracking</Text>
            <TouchableOpacity 
              style={styles.scanButton}
              onPress={handleScanAttendance}
            >
              <Ionicons name="scan" size={20} color="#fff" />
              <Text style={styles.scanButtonText}>Scan ID</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.attendanceStats}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{attendanceCounts.present}</Text>
              <Text style={styles.statLabel}>Present</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{attendanceCounts.late}</Text>
              <Text style={styles.statLabel}>Late</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{attendanceCounts.absent}</Text>
              <Text style={styles.statLabel}>Absent</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{attendanceCounts.excuse}</Text>
              <Text style={styles.statLabel}>Excuse</Text>
            </View>
          </View>

          <View style={styles.attendanceTabs}>
            {[
              { key: 'all', label: 'All', count: event.members.length },
              { key: 'present', label: 'Present', count: attendanceCounts.present },
              { key: 'late', label: 'Late', count: attendanceCounts.late },
              { key: 'absent', label: 'Absent', count: attendanceCounts.absent },
              { key: 'excuse', label: 'Excuse', count: attendanceCounts.excuse },
            ].map(tab => (
              <TouchableOpacity
                key={tab.key}
                style={[
                  styles.attendanceTab,
                  attendanceTab === tab.key && styles.activeAttendanceTab
                ]}
                onPress={() => setAttendanceTab(tab.key)}
              >
                <Text style={[
                  styles.attendanceTabText,
                  attendanceTab === tab.key && styles.activeAttendanceTabText
                ]}>
                  {tab.label}
                </Text>
                <View style={[
                  styles.attendanceTabCount,
                  attendanceTab === tab.key && styles.activeAttendanceTabCount
                ]}>
                  <Text style={[
                    styles.attendanceTabCountText,
                    attendanceTab === tab.key && styles.activeAttendanceTabCountText
                  ]}>
                    {tab.count}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.membersList}>
            {filteredMembers.map(member => (
              <View key={member.id} style={styles.memberItem}>
                <View style={styles.memberInfo}>
                  <Text style={styles.memberName}>{member.name}</Text>
                  {member.time && (
                    <Text style={styles.memberTime}>
                      Arrived: {member.time}
                    </Text>
                  )}
                  {member.excuse && (
                    <Text style={styles.memberExcuse}>
                      Excuse: {member.excuse}
                    </Text>
                  )}
                </View>
                <View style={[
                  styles.memberStatus,
                  { backgroundColor: getStatusColor(member.status) }
                ]}>
                  <Ionicons 
                    name={getStatusIcon(member.status)} 
                    size={16} 
                    color="#fff" 
                  />
                  <Text style={styles.memberStatusText}>
                    {member.status.charAt(0).toUpperCase() + member.status.slice(1)}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  eventDetailsModal: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#fff',
    zIndex: 1000,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    backgroundColor: '#1A237E',
  },
  closeButton: {
    padding: 8,
  },
  modalTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginRight: 40,
  },
  scrollContent: {
    flex: 1,
  },
  eventSummary: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  eventTitleLarge: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 6,
  },
  eventDescriptionLarge: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    lineHeight: 20,
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  summaryItem: {
    width: '50%',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 11,
    color: '#999',
    marginTop: 3,
    marginBottom: 2,
  },
  summaryValue: {
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
    textAlign: 'center',
  },
  scheduleInfo: {
    alignItems: 'center',
  },
  scheduleBadgeLarge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 18,
    marginBottom: 6,
  },
  scheduleTextLarge: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  scheduleDetails: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  attendanceSection: {
    padding: 20,
  },
  attendanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  attendanceTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  scanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e3a8a',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  scanButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  attendanceStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
    paddingVertical: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e3a8a',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  attendanceTabs: {
    flexDirection: 'row',
    marginBottom: 20,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 4,
  },
  attendanceTab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 8,
  },
  activeAttendanceTab: {
    backgroundColor: '#fff',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  attendanceTabText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  activeAttendanceTabText: {
    color: '#1e3a8a',
    fontWeight: '600',
  },
  attendanceTabCount: {
    backgroundColor: '#e0e0e0',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginTop: 4,
  },
  activeAttendanceTabCount: {
    backgroundColor: '#1e3a8a',
  },
  attendanceTabCountText: {
    fontSize: 10,
    color: '#666',
    fontWeight: '600',
  },
  activeAttendanceTabCountText: {
    color: '#fff',
  },
  membersList: {
    paddingBottom: 20,
  },
  memberItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  memberInfo: {
    flex: 1,
    marginRight: 12,
  },
  memberName: {
    fontSize: 13,
    fontWeight: '500',
    color: '#333',
    marginBottom: 2,
  },
  memberTime: {
    fontSize: 11,
    color: '#666',
  },
  memberExcuse: {
    fontSize: 11,
    color: '#9C27B0',
    fontStyle: 'italic',
  },
  memberStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  memberStatusText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
    marginLeft: 4,
  },
});

export default EventDetails;
