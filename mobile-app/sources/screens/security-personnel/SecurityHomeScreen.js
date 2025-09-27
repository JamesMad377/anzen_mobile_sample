import React, { useState, useEffect } from 'react';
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
import { useAuth } from '../../contexts/AuthContext';

export default function SecurityHomeScreen({ navigation, route }) {
  const [selectedGate, setSelectedGate] = useState(route.params?.selectedGate || null);
  const [trackingMode, setTrackingMode] = useState(route.params?.initialAction || 'entry'); // 'entry' or 'exit'
  const [enteredName, setEnteredName] = useState(route.params?.enteredName || '');
  const [searchQuery, setSearchQuery] = useState('');
  const [dailyStats, setDailyStats] = useState({
    entry: 0,
    exit: 0,
    total: 0,
  });
  const [isScanning, setIsScanning] = useState(false);
  const { logout } = useAuth();

  const gates = [
    { id: 1, name: "Gate 1", address: "Pedro Santos Ave, Bagumbayan Sur" },
    { id: 2, name: "Gate 2", address: "Sta Cruz St, Sta Cruz" },
    { id: 3, name: "Gate 3", address: "Magnolia St, Bagumbayan Sur" },
  ];

  // Simulate daily stats loading
  useEffect(() => {
    // In a real app, this would fetch from an API
    setDailyStats({
      entry: Math.floor(Math.random() * 150) + 50,
      exit: Math.floor(Math.random() * 120) + 40,
      total: Math.floor(Math.random() * 270) + 90,
    });
  }, []);

  // Sync enteredName when coming back from SecurityInfoScreen
  useEffect(() => {
    if (route.params?.enteredName) {
      setEnteredName(route.params.enteredName);
    }
  }, [route.params?.enteredName]);

  const handleGateSelection = (gate) => {
    setSelectedGate(gate);
    Alert.alert('Gate Selected', `You are now monitoring ${gate.name}`);
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      Alert.alert('Error', 'Please enter a search query');
      return;
    }
    
    if (!selectedGate) {
      Alert.alert('Error', 'Please select a gate first');
      return;
    }
    
        // Simulate finding person data in database - randomly select person type for demo
    const personTypes = ['college_student', 'high_school', 'senior_high', 'employee'];
    const randomType = personTypes[Math.floor(Math.random() * personTypes.length)];
    
    let foundPersonData;
    
    switch (randomType) {
      case 'college_student':
        foundPersonData = {
          name: searchQuery,
          id: '202200000',
          type: 'college_student',
          department: 'Department of Computer Science',
          course: 'Bachelor of Science in Computer Science',
          yearLevel: '3rd Year',
          photo: null,
          status: 'active',
          lastEntry: '2024-01-15 08:30:00',
          lastExit: '2024-01-15 17:45:00'
        };
        break;
      case 'high_school':
        foundPersonData = {
          name: searchQuery,
          id: 'HS2024001',
          type: 'high_school',
          department: 'High School Department',
          course: 'High School',
          yearLevel: 'Grade 10',
          photo: null,
          status: 'active',
          lastEntry: '2024-01-15 07:45:00',
          lastExit: '2024-01-15 16:30:00'
        };
        break;
      case 'senior_high':
        foundPersonData = {
          name: searchQuery,
          id: 'SHS2024002',
          type: 'senior_high',
          department: 'Senior High School Department',
          course: 'STEM (Science, Technology, Engineering, Mathematics)',
          yearLevel: 'Grade 12',
          photo: null,
          status: 'active',
          lastEntry: '2024-01-15 08:00:00',
          lastExit: '2024-01-15 17:00:00'
        };
        break;
      case 'employee':
        foundPersonData = {
          name: searchQuery,
          id: 'EMP001',
          type: 'employee',
          department: 'Faculty of Engineering',
          course: 'Professor',
          yearLevel: null,
          photo: null,
          status: 'active',
          lastEntry: '2024-01-15 07:30:00',
          lastExit: '2024-01-15 18:00:00'
        };
        break;
      default:
        foundPersonData = {
          name: searchQuery,
          id: '202200000',
          type: 'college_student',
          department: 'Department of Computer Science',
          course: 'Bachelor of Science in Computer Science',
          yearLevel: '3rd Year',
          photo: null,
          status: 'active',
          lastEntry: '2024-01-15 08:30:00',
          lastExit: '2024-01-15 17:45:00'
        };
    }

    // Navigate to person details screen
    navigation.navigate('PersonDetails', {
      personData: foundPersonData,
      trackingMode: trackingMode
    });
  };

  const handleStartScan = () => {
    if (!selectedGate) {
      Alert.alert('Error', 'Please select a gate first');
      return;
    }
    
    setIsScanning(true);
    // Simulate scanning process
    setTimeout(() => {
      setIsScanning(false);
      // Simulate finding person data in database - randomly select person type for demo
      const personTypes = ['college_student', 'high_school', 'senior_high', 'employee'];
      const randomType = personTypes[Math.floor(Math.random() * personTypes.length)];
      
      let scannedPersonData;
      
      switch (randomType) {
        case 'college_student':
          scannedPersonData = {
            name: 'Joshua P. Sapusao',
            id: '202200000',
            type: 'college_student',
            department: 'Department of Computer Science',
            course: 'Bachelor of Science in Computer Science',
            yearLevel: '3rd Year',
            photo: null,
            status: 'active',
            lastEntry: '2024-01-15 08:30:00',
            lastExit: '2024-01-15 17:45:00'
          };
          break;
        case 'high_school':
          scannedPersonData = {
            name: 'Maria Santos',
            id: 'HS2024001',
            type: 'high_school',
            department: 'High School Department',
            course: 'High School',
            yearLevel: 'Grade 10',
            photo: null,
            status: 'active',
            lastEntry: '2024-01-15 07:45:00',
            lastExit: '2024-01-15 16:30:00'
          };
          break;
        case 'senior_high':
          scannedPersonData = {
            name: 'Carlos Rodriguez',
            id: 'SHS2024002',
            type: 'senior_high',
            department: 'Senior High School Department',
            course: 'STEM (Science, Technology, Engineering, Mathematics)',
            yearLevel: 'Grade 12',
            photo: null,
            status: 'active',
            lastEntry: '2024-01-15 08:00:00',
            lastExit: '2024-01-15 17:00:00'
          };
          break;
        case 'employee':
          scannedPersonData = {
            name: 'Dr. Ana Martinez',
            id: 'EMP001',
            type: 'employee',
            department: 'Faculty of Engineering',
            course: 'Professor',
            yearLevel: null,
            photo: null,
            status: 'active',
            lastEntry: '2024-01-15 07:30:00',
            lastExit: '2024-01-15 18:00:00'
          };
          break;
        default:
          scannedPersonData = {
            name: 'Joshua P. Sapusao',
            id: '202200000',
            type: 'college_student',
            department: 'Department of Computer Science',
            course: 'Bachelor of Science in Computer Science',
            yearLevel: '3rd Year',
            photo: null,
            status: 'active',
            lastEntry: '2024-01-15 08:30:00',
            lastExit: '2024-01-15 17:45:00'
          };
      }

      // Navigate to person details screen
      navigation.navigate('PersonDetails', {
        personData: scannedPersonData,
        trackingMode: trackingMode
      });
    }, 2000);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Anzen</Text>
        <TouchableOpacity style={styles.logoutButton} onPress={async ()=>{
          try { await logout(); } catch (e) { Alert.alert('Error','Failed to logout'); }
        }}>
          <Ionicons name="log-out-outline" size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Greeting above statistics (outside the box) */}
      {!!enteredName && (
        <Text style={styles.greetingTop}>Hi, {enteredName}</Text>
      )}

      {/* Daily Statistics Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today's Statistics</Text>
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{dailyStats.entry}</Text>
            <Text style={styles.statLabel}>Entries</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{dailyStats.exit}</Text>
            <Text style={styles.statLabel}>Exits</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{dailyStats.total}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
        </View>
      </View>

      {/* Search Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Search</Text>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search member..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#999"
          />
          <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
            <Ionicons name="search" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.searchActionButton} onPress={handleSearch}>
          <Text style={styles.searchActionButtonText}>Search</Text>
        </TouchableOpacity>
      </View>

      {/* Scan Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Scan Operations</Text>
        <View style={styles.scanContainer}>
          <TouchableOpacity 
            style={[styles.scanButton, isScanning && styles.scanningButton]}
            onPress={handleStartScan}
            disabled={isScanning}
          >
            <Ionicons 
              name={isScanning ? "radio-button-on" : "wifi"} 
              size={32} 
              color={isScanning ? "#fff" : "#1e40af"} 
            />
          </TouchableOpacity>
          <Text style={styles.scanText}>
            {isScanning ? 'Scanning...' : 'Start Scan'}
          </Text>
        </View>
      </View>

      {/* Gate Selection Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Selected Gate</Text>
        {selectedGate ? (
          <View style={styles.selectedGateCard}>
            <Text style={styles.gateName}>{selectedGate.name}</Text>
            <Text style={styles.gateAddress}>{selectedGate.address}</Text>
            <TouchableOpacity 
              style={styles.changeGateButton}
              onPress={() => setSelectedGate(null)}
            >
              <Text style={styles.changeGateText}>Change Gate</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.gateSelectionContainer}>
            <Text style={styles.noGateText}>No gate selected</Text>
            <View style={styles.gateButtons}>
              {gates.map((gate) => (
                <TouchableOpacity
                  key={gate.id}
                  style={styles.gateButton}
                  onPress={() => handleGateSelection(gate)}
                >
                  <Text style={styles.gateButtonText}>{gate.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </View>

      {/* Tracking Mode Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tracking Mode</Text>
        <View style={styles.trackingModeContainer}>
          <TouchableOpacity
            style={[
              styles.trackingButton,
              trackingMode === 'entry' && styles.trackingButtonActive
            ]}
            onPress={() => setTrackingMode('entry')}
          >
            <Ionicons 
              name="log-in" 
              size={24} 
              color={trackingMode === 'entry' ? '#fff' : '#1e40af'} 
            />
            <Text style={[
              styles.trackingButtonText,
              trackingMode === 'entry' && styles.trackingButtonTextActive
            ]}>
              Entry
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.trackingButton,
              trackingMode === 'exit' && styles.trackingButtonActive
            ]}
            onPress={() => setTrackingMode('exit')}
          >
            <Ionicons 
              name="log-out" 
              size={24} 
              color={trackingMode === 'exit' ? '#fff' : '#1e40af'} 
            />
            <Text style={[
              styles.trackingButtonText,
              trackingMode === 'exit' && styles.trackingButtonTextActive
            ]}>
              Exit
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom Spacing */}
      <View style={styles.bottomSpacing} />
    </ScrollView>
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
    position: 'relative',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  greetingText: {
    color: '#e0e7ff',
    fontSize: 14,
    marginTop: 6,
  },
  greetingStats: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: 10,
  },
  greetingTop: {
    fontSize: 28,
    fontWeight: '900',
    color: '#1e3a8a',
    marginTop: 15,
    marginHorizontal: 15,
    marginBottom: 5,
  },
  menuButton: {
    position: 'absolute',
    left: 20,
    top: 50,
  },
  logoutButton: {
    position: 'absolute',
    right: 20,
    top: 50,
  },
  section: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  selectedGateCard: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '##1e3a8a',
  },
  gateName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 5,
  },
  gateAddress: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  changeGateButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#dc3545',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  changeGateText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  gateSelectionContainer: {
    alignItems: 'center',
  },
  noGateText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 15,
  },
  gateButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  gateButton: {
    backgroundColor: '#1e3a8a',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    margin: 5,
  },
  gateButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  trackingModeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  trackingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#1e40af',
    minWidth: 120,
    justifyContent: 'center',
  },
  trackingButtonActive: {
    backgroundColor: '#1e3a8a',
  },
  trackingButtonText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e3a8a',
  },
  trackingButtonTextActive: {
    color: '#fff',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    marginHorizontal: 5,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textTransform: 'uppercase',
  },
  searchContainer: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  searchInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 15,
    fontSize: 16,
    backgroundColor: '#f8f9fa',
  },
  searchButton: {
    backgroundColor: '#1e3a8a',
    padding: 15,
    borderRadius: 25,
    marginLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchActionButton: {
    backgroundColor: '#1e3a8a',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
  },
  searchActionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  scanContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  scanButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#1e3a8a',
    marginBottom: 15,
  },
  scanningButton: {
    backgroundColor: '#1e3a8a',
    borderColor: '#1e3a8a',
  },
  scanText: {
    fontSize: 16,
    color: '#333',
    fontWeight: 'bold',
  },
  bottomSpacing: {
    height: 30,
  },
});
