import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function PersonDetailsScreen({ navigation, route }) {
  const [hasViolations, setHasViolations] = useState(false);
  
  // Mock scanned person data - in real app this would come from the database scan
  const personData = route.params?.personData || {
    name: 'Joshua P. Sapusao',
    id: '202200000',
    type: 'college_student', // college_student, high_school, senior_high, employee
    department: 'Department of Computer Science',
    course: 'Bachelor of Science in Computer Science',
    yearLevel: '3rd Year',
    photo: null, // In real app, this would be the actual photo URL
    status: 'active',
    lastEntry: '2024-01-15 08:30:00',
    lastExit: '2024-01-15 17:45:00'
  };

  const getPersonTypeLabel = (type) => {
    switch (type) {
      case 'college_student':
        return 'College Student';
      case 'high_school':
        return 'High School Student';
      case 'senior_high':
        return 'Senior High School Student';
      case 'employee':
        return 'Employee';
      default:
        return 'Unknown';
    }
  };

  const getPersonTypeColor = (type) => {
    switch (type) {
      case 'college_student':
        return '#2563eb';
      case 'high_school':
        return '#dc2626';
      case 'senior_high':
        return '#ea580c';
      case 'employee':
        return '#059669';
      default:
        return '#6b7280';
    }
  };

  const getPersonTypeIcon = (type) => {
    switch (type) {
      case 'college_student':
        return 'school';
      case 'high_school':
        return 'school';
      case 'senior_high':
        return 'school';
      case 'employee':
        return 'briefcase';
      default:
        return 'person';
    }
  };

  const handleNoViolations = () => {
    Alert.alert(
      'Success',
      `${personData.name} cleared with no violations`,
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack()
        }
      ]
    );
  };

  const handleHasViolations = () => {
    setHasViolations(true);
    // Navigate to violation details screen
    navigation.navigate('ViolationDetails', {
      userData: {
        name: personData.name,
        id: personData.id,
        department: personData.department,
        photo: personData.photo
      }
    });
  };

  const handleManualEntry = () => {
    Alert.alert(
      'Manual Entry',
      `Record ${personData.name}'s ${route.params?.trackingMode || 'entry'}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Record Entry',
          onPress: () => {
            Alert.alert('Success', `${personData.name}'s entry recorded successfully`);
            navigation.goBack();
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.brandName}>Anzen</Text>
        <Text style={styles.pageTitle}>Person Found</Text>
      </View>

      <ScrollView style={styles.content}>
        {/* Main Card */}
        <View style={styles.mainCard}>
          {/* Photo Section */}
          <View style={styles.photoSection}>
            {personData.photo ? (
              <Image source={{ uri: personData.photo }} style={styles.personPhoto} />
            ) : (
              <View style={styles.photoPlaceholder}>
                <Ionicons name="person" size={60} color="#9ca3af" />
              </View>
            )}
            
            {/* Person Type Badge */}
            <View style={[
              styles.typeBadge,
              { backgroundColor: getPersonTypeColor(personData.type) }
            ]}>
              <Ionicons 
                name={getPersonTypeIcon(personData.type)} 
                size={16} 
                color="#fff" 
                style={styles.typeIcon}
              />
              <Text style={styles.typeText}>
                {getPersonTypeLabel(personData.type)}
              </Text>
            </View>
          </View>

          {/* Personal Information */}
          <View style={styles.infoSection}>
            <Text style={styles.sectionTitle}>Personal Information</Text>
            
            <View style={styles.infoRow}>
              <Ionicons name="person" size={20} color="#6b7280" />
              <Text style={styles.infoLabel}>Name:</Text>
              <Text style={styles.infoValue}>{personData.name}</Text>
            </View>

            <View style={styles.infoRow}>
              <Ionicons name="card" size={20} color="#6b7280" />
              <Text style={styles.infoLabel}>ID Number:</Text>
              <Text style={styles.infoValue}>{personData.id}</Text>
            </View>

            <View style={styles.infoRow}>
              <Ionicons name="business" size={20} color="#6b7280" />
              <Text style={styles.infoLabel}>Department:</Text>
              <Text style={styles.infoValue}>{personData.department}</Text>
            </View>

            {/* Conditional fields based on person type */}
            {personData.type === 'college_student' && (
              <>
                <View style={styles.infoRow}>
                  <Ionicons name="library" size={20} color="#6b7280" />
                  <Text style={styles.infoLabel}>Course:</Text>
                  <Text style={styles.infoValue}>{personData.course}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Ionicons name="calendar" size={20} color="#6b7280" />
                  <Text style={styles.infoLabel}>Year Level:</Text>
                  <Text style={styles.infoValue}>{personData.yearLevel}</Text>
                </View>
              </>
            )}

            {personData.type === 'high_school' && (
              <>
                <View style={styles.infoRow}>
                  <Ionicons name="library" size={20} color="#6b7280" />
                  <Text style={styles.infoLabel}>Grade Level:</Text>
                  <Text style={styles.infoValue}>{personData.yearLevel}</Text>
                </View>
              </>
            )}

            {personData.type === 'senior_high' && (
              <>
                <View style={styles.infoRow}>
                  <Ionicons name="library" size={20} color="#6b7280" />
                  <Text style={styles.infoLabel}>Strand:</Text>
                  <Text style={styles.infoValue}>{personData.course}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Ionicons name="calendar" size={20} color="#6b7280" />
                  <Text style={styles.infoLabel}>Grade Level:</Text>
                  <Text style={styles.infoValue}>{personData.yearLevel}</Text>
                </View>
              </>
            )}

            {personData.type === 'employee' && (
              <>
                <View style={styles.infoRow}>
                  <Ionicons name="briefcase" size={20} color="#6b7280" />
                  <Text style={styles.infoLabel}>Position:</Text>
                  <Text style={styles.infoValue}>{personData.course}</Text>
                </View>
              </>
            )}
          </View>

          {/* Status Information */}
          <View style={styles.statusSection}>
            <Text style={styles.sectionTitle}>Status Information</Text>
            
            <View style={styles.statusRow}>
              <View style={[
                styles.statusIndicator,
                { backgroundColor: personData.status === 'active' ? '#10b981' : '#ef4444' }
              ]} />
              <Text style={styles.statusLabel}>Status:</Text>
              <Text style={[
                styles.statusValue,
                { color: personData.status === 'active' ? '#059669' : '#dc2626' }
              ]}>
                {personData.status === 'active' ? 'Enrolled' : 'Unenrolled'}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Ionicons name="time" size={20} color="#6b7280" />
              <Text style={styles.infoLabel}>Last Entry:</Text>
              <Text style={styles.infoValue}>{personData.lastEntry}</Text>
            </View>

            <View style={styles.infoRow}>
              <Ionicons name="time" size={20} color="#6b7280" />
              <Text style={styles.infoLabel}>Last Exit:</Text>
              <Text style={styles.infoValue}>{personData.lastExit}</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionSection}>
            <Text style={styles.sectionTitle}>Actions</Text>
            
            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={[styles.actionButton, styles.recordButton]}
                onPress={handleManualEntry}
              >
                <Ionicons name="add-circle" size={20} color="#fff" />
                <Text style={styles.actionButtonText}>Record Entry/Exit</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.actionButton, styles.violationButton]}
                onPress={handleHasViolations}
              >
                <Ionicons name="warning" size={20} color="#fff" />
                <Text style={styles.actionButtonText}>Report Violation</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#1A237E',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    left: 20,
    top: 50,
    padding: 5,
  },
  brandName: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  pageTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  mainCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 20,
  },
  photoSection: {
    alignItems: 'center',
    marginBottom: 25,
    position: 'relative',
  },
  personPhoto: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  photoPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#e5e7eb',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  typeIcon: {
    marginRight: 6,
  },
  typeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  infoSection: {
    marginBottom: 25,
  },
  statusSection: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 15,
    borderBottomWidth: 2,
    borderBottomColor: '#e5e7eb',
    paddingBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 10,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 10,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginLeft: 10,
    marginRight: 10,
    minWidth: 80,
  },
  statusLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginLeft: 10,
    marginRight: 10,
    minWidth: 80,
  },
  infoValue: {
    fontSize: 16,
    color: '#1f2937',
    flex: 1,
    fontWeight: '500',
  },
  statusValue: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  actionSection: {
    marginBottom: 20,
  },
  actionButtons: {
    flexDirection: 'column',
    marginBottom: 15,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    width: '100%',
    marginBottom: 12,
  },
  recordButton: {
    backgroundColor: '#1A237E',
  },
  violationButton: {
    backgroundColor: '#dc2626',
  },
  clearButton: {
    backgroundColor: '#059669',
    width: '100%',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
    flexShrink: 1,
    textAlign: 'center',
  },
});
