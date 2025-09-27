import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GeneralUserBottomTabBar from '../../components/GenralUserBottomTabBar';
import EventDetails from '../../components/EventDetails';

// Mock data for events
const mockEvents = [
  {
    id: '1',
    title: 'Mathematics Class',
    description: 'Advanced Calculus - Differential Equations',
    date: '2024-01-16',
    time: '8:00 AM - 9:30 AM',
    location: 'Room 201, Main Building',
    schedule: 'recurring',
    scheduleDetails: 'Every Monday, Wednesday, Friday',
    instructor: 'Dr. Sarah Johnson',
    members: [
      { id: '1', name: 'John Smith', status: 'present', time: '7:55 AM' },
      { id: '2', name: 'Emily Davis', status: 'late', time: '8:10 AM' },
      { id: '3', name: 'Michael Brown', status: 'absent', time: null },
      { id: '4', name: 'Lisa Wilson', status: 'excuse', time: null, excuse: 'Medical appointment' },
      { id: '5', name: 'David Lee', status: 'present', time: '7:58 AM' },
      { id: '6', name: 'Sarah Chen', status: 'present', time: '8:02 AM' },
      { id: '7', name: 'James Miller', status: 'late', time: '8:15 AM' },
      { id: '8', name: 'Amanda Taylor', status: 'present', time: '7:57 AM' },
    ],
  },
  {
    id: '2',
    title: 'Physics Lab Session',
    description: 'Quantum Mechanics Laboratory',
    date: '2024-01-17',
    time: '2:00 PM - 5:00 PM',
    location: 'Lab 105, Science Building',
    schedule: 'one-time',
    scheduleDetails: 'One-time special session',
    instructor: 'Prof. Robert Wilson',
    members: [
      { id: '1', name: 'John Smith', status: 'present', time: '1:55 PM' },
      { id: '2', name: 'Emily Davis', status: 'present', time: '2:00 PM' },
      { id: '3', name: 'Michael Brown', status: 'absent', time: null },
      { id: '4', name: 'Lisa Wilson', status: 'present', time: '1:58 PM' },
      { id: '5', name: 'David Lee', status: 'late', time: '2:05 PM' },
      { id: '6', name: 'Sarah Chen', status: 'present', time: '2:01 PM' },
    ],
  },
  {
    id: '3',
    title: 'English Literature Seminar',
    description: 'Shakespeare and Modern Interpretations',
    date: '2024-01-18',
    time: '10:00 AM - 11:30 AM',
    location: 'Auditorium A',
    schedule: 'recurring',
    scheduleDetails: 'Every Tuesday and Thursday',
    instructor: 'Dr. Elizabeth Parker',
    members: [
      { id: '1', name: 'John Smith', status: 'present', time: '9:58 AM' },
      { id: '2', name: 'Emily Davis', status: 'present', time: '10:00 AM' },
      { id: '3', name: 'Michael Brown', status: 'present', time: '9:55 AM' },
      { id: '4', name: 'Lisa Wilson', status: 'excuse', time: null, excuse: 'Family emergency' },
      { id: '5', name: 'David Lee', status: 'present', time: '10:02 AM' },
      { id: '6', name: 'Sarah Chen', status: 'late', time: '10:08 AM' },
    ],
  },
];

const GeneralUserEventScreen = () => {
  const [activeTab, setActiveTab] = useState('events');
  const [events] = useState(mockEvents);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const handleTabPress = (tabId) => {
    setActiveTab(tabId);
    // You can add navigation logic here later
    console.log('Tab pressed:', tabId);
  };

  const handleEventPress = (event) => {
    setSelectedEvent(event);
  };

  const renderEventCard = (event) => (
    <TouchableOpacity
      key={event.id}
      style={styles.eventCard}
      onPress={() => handleEventPress(event)}
    >
      <View style={styles.cardHeader}>
        <View style={styles.eventInfo}>
          <Text style={styles.eventTitle} numberOfLines={2}>
            {event.title}
          </Text>
          <Text style={styles.eventDescription} numberOfLines={2}>
            {event.description}
          </Text>
        </View>
        <View style={styles.scheduleBadge}>
          <View style={[
            styles.scheduleIndicator,
            { backgroundColor: event.schedule === 'recurring' ? '#4CAF50' : '#FF9800' }
          ]}>
            <Ionicons 
              name={event.schedule === 'recurring' ? 'repeat' : 'calendar'} 
              size={12} 
              color="#fff" 
            />
            <Text style={styles.scheduleText}>
              {event.schedule === 'recurring' ? 'Recurring' : 'One-time'}
            </Text>
          </View>
        </View>
      </View>
      
      <View style={styles.eventDetails}>
        <View style={styles.detailRow}>
          <Ionicons name="calendar" size={16} color="#666" />
          <Text style={styles.detailText}>{event.date}</Text>
          <Ionicons name="time" size={16} color="#666" style={styles.detailIcon} />
          <Text style={styles.detailText}>{event.time}</Text>
        </View>
        
        <View style={styles.detailRow}>
          <Ionicons name="location" size={16} color="#666" />
          <Text style={styles.detailText}>{event.location}</Text>
        </View>
        
        <View style={styles.detailRow}>
          <Ionicons name="person" size={16} color="#666" />
          <Text style={styles.detailText}>Instructor: {event.instructor}</Text>
        </View>
        
        <View style={styles.detailRow}>
          <Ionicons name="information-circle" size={16} color="#666" />
          <Text style={styles.detailText}>{event.scheduleDetails}</Text>
        </View>
      </View>
      
      <View style={styles.cardFooter}>
        <Text style={styles.memberCount}>
          {event.members.length} Members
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
        {/* Events List */}
        <View style={styles.eventsContainer}>
          {events.map(renderEventCard)}
        </View>
      </ScrollView>

      {/* Event Details Modal */}
      <EventDetails 
        event={selectedEvent} 
        onClose={() => setSelectedEvent(null)} 
      />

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
  eventsContainer: {
    paddingBottom: 20,
  },
  eventCard: {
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
  eventInfo: {
    flex: 1,
    marginRight: 12,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
    lineHeight: 22,
  },
  eventDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
  scheduleBadge: {
    alignItems: 'flex-end',
  },
  scheduleIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  scheduleText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
    marginLeft: 4,
  },
  eventDetails: {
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
  memberCount: {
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

export default GeneralUserEventScreen;
