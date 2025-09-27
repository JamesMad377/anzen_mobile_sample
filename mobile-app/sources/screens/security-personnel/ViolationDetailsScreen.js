import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ViolationDetailsScreen({ navigation, route }) {
  const [selectedViolations, setSelectedViolations] = useState([]);
  const [remarks, setRemarks] = useState('');
  
  // Mock user data - in real app this would come from the scan
  const userData = route.params?.userData || {
    name: 'Joshua P. Sapusao',
    id: '202200000',
    department: 'Department of XXXX',
    photo: null
  };

  const violationTypes = [
    'No ID',
    'No Uniform',
    'Incomplete Uniform',
    'Dress Code Violation',
    'Bringing Outsider Inside the Campus',
  ];

  const handleViolationToggle = (violation) => {
    if (selectedViolations.includes(violation)) {
      setSelectedViolations(selectedViolations.filter(v => v !== violation));
    } else {
      setSelectedViolations([...selectedViolations, violation]);
    }
  };

  const handleSubmit = () => {
    if (selectedViolations.length === 0) {
      Alert.alert('Error', 'Please select at least one violation type');
      return;
    }

    // In real app, this would submit to backend
    Alert.alert(
      'Success',
      `Violation report submitted for ${userData.name}`,
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack()
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.menuButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.brandName}>Anzen</Text>
        <Text style={styles.pageTitle}>Violation</Text>
      </View>

      <ScrollView style={styles.content}>
        {/* Main Card */}
        <View style={styles.mainCard}>
          {/* Photo Placeholder */}
          <View style={styles.photoContainer}>
            <View style={styles.photoPlaceholder}>
              <Text style={styles.photoText}>Photo</Text>
            </View>
          </View>

          {/* User Details Card */}
          <View style={styles.userDetailsCard}>
            <Text style={styles.userName}>{userData.name}</Text>
            <Text style={styles.userId}>{userData.id}</Text>
            <Text style={styles.userDepartment}>{userData.department}</Text>
          </View>

          {/* Violation Type Buttons */}
          <View style={styles.violationSection}>
            <Text style={styles.sectionLabel}>Select Violation Type(s):</Text>
            <View style={styles.violationButtonsContainer}>
              {violationTypes.map((violation, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.violationButton,
                    selectedViolations.includes(violation) && styles.violationButtonSelected
                  ]}
                  onPress={() => handleViolationToggle(violation)}
                >
                  <Text style={[
                    styles.violationButtonText,
                    selectedViolations.includes(violation) && styles.violationButtonTextSelected
                  ]}>
                    {violation}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Remarks Section */}
          <View style={styles.remarksSection}>
            <Text style={styles.remarksLabel}>Remarks (optional)</Text>
            <TextInput
              style={styles.remarksInput}
              placeholder="Add any notes or details (optional)"
              value={remarks}
              onChangeText={setRemarks}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              placeholderTextColor="#999"
            />
          </View>

          {/* Submit Button */}
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>Submit</Text>
          </TouchableOpacity>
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
  menuButton: {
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
  photoContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  photoPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#e9ecef',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#dee2e6',
  },
  photoText: {
    fontSize: 16,
    color: '#495057',
    fontWeight: '500',
  },
  userDetailsCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  userId: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
  userDepartment: {
    fontSize: 16,
    color: '#666',
  },
  violationSection: {
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  violationButtonsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  violationButton: {
    backgroundColor: '#E8ECFF',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 10,
    minWidth: '48%',
    alignItems: 'center',
  },
  violationButtonSelected: {
    backgroundColor: '#C7D2FE',
  },
  violationButtonText: {
    color: '#1A237E',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  violationButtonTextSelected: {
    fontWeight: '700',
    color: '#1A237E',
  },
  remarksSection: {
    marginBottom: 20,
  },
  remarksLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  remarksInput: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: '#1A237E',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    alignSelf: 'flex-end',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
