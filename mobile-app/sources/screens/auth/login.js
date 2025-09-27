import React, { useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../contexts/AuthContext';

export default function LoginScreen() {
  const [userType, setUserType] = useState('general');
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const { login } = useAuth();
  const navigation = useNavigation();

  const handleSignIn = async () => {
    if (!userId.trim() || !password.trim()) {
      Alert.alert('Error', `Please enter both ${getUserIdLabel()} and Password`);
      return;
    }

    try {
      // Create user data object based on user type
      const userData = {
        id: userId,
        role: userType,
        name: `User ${userId}`, // You can replace this with actual user data from API
        email: `${userId}@adnu.edu.ph`, // You can replace this with actual user data from API
        remember: remember,
      };

      const result = await login(userData);
      
      if (result.success) {
        Alert.alert('Success', `Welcome ${userData.name}!`);
      } else {
        Alert.alert('Error', 'Login failed. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'An error occurred during login.');
      console.error('Login error:', error);
    }
  };

  const getUserIdLabel = () => {
    switch (userType) {
      case 'general':
        return 'General User ID';
      case 'security':
        return 'Security ID';
      case 'parent':
        return 'Parent/Guardian ID';
      default:
        return 'ID';
    }
  };

  const getUserIdPlaceholder = () => {
    switch (userType) {
      case 'general':
        return 'General User ID';
      case 'security':
        return 'Security ID';
      case 'parent':
        return 'Parent/Guardian ID';
      default:
        return 'ID';
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      // TODO: Implement actual Google/ADNU GBOX sign in
      // For now, simulate a successful Google sign-in
      const userData = {
        id: 'gbox_user_123',
        role: userType,
        name: 'Google User',
        email: 'user@adnu.edu.ph',
        remember: true,
        authProvider: 'google',
      };

      const result = await login(userData);
      
      if (result.success) {
        Alert.alert('Success', `Welcome ${userData.name}!`);
      } else {
        Alert.alert('Error', 'Google sign-in failed. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'An error occurred during Google sign-in.');
      console.error('Google sign-in error:', error);
    }
  };

  const toggleRemember = () => {
    setRemember(!remember);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Anzen</Text>

      <Image 
        source={require('../../../assets/img/AdNU-Logo.png')} 
        style={styles.logo} 
      />

      <Text style={styles.welcome}>Welcome to Anzen</Text>

      <View style={styles.userTypeContainer}>
        <Text style={styles.userTypeLabel}>Select User Type:</Text>
        <View style={styles.userTypeButtons}>
          <TouchableOpacity 
            style={[styles.userTypeButton, userType === 'general' && styles.userTypeButtonActive]} 
            onPress={() => setUserType('general')}
          >
            <Text style={[styles.userTypeButtonText, userType === 'general' && styles.userTypeButtonTextActive]}>General User</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.userTypeButton, userType === 'security' && styles.userTypeButtonActive]} 
            onPress={() => setUserType('security')}
          >
            <Text style={[styles.userTypeButtonText, userType === 'security' && styles.userTypeButtonTextActive]}>Security</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.userTypeButton, userType === 'parent' && styles.userTypeButtonActive]} 
            onPress={() => setUserType('parent')}
          >
            <Text style={[styles.userTypeButtonText, userType === 'parent' && styles.userTypeButtonTextActive]}>Parent/Guardian</Text>
          </TouchableOpacity>
        </View>
      </View>

      {userType === 'general' ? (
        <View style={styles.gboxInfo}>
          <Text style={styles.gboxInfoText}>
            General Users can sign in using their ADNU GBOX account
          </Text>
          <TouchableOpacity style={styles.gboxButton} onPress={handleGoogleSignIn}>
            <Text style={styles.gboxButtonText}>Sign in with ADNU GBOX</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <View style={styles.input}>
            <TextInput
              placeholder={getUserIdPlaceholder()}
              value={userId}
              onChangeText={setUserId}
              style={styles.textInput}
            />
          </View>

          <View style={styles.input}>
            <TextInput
              placeholder="Password"
              value={password}
              secureTextEntry
              onChangeText={setPassword}
              style={styles.textInput}
            />
          </View>

          <View style={styles.rememberRow}>
            <TouchableOpacity 
              style={[styles.checkbox, remember && styles.checkboxChecked]} 
              onPress={toggleRemember}
            >
              {remember && <Text style={styles.checkmark}>✓</Text>}
            </TouchableOpacity>
            <Text style={styles.rememberText}>Remember me</Text>
          </View>

          <TouchableOpacity style={styles.signInButton} onPress={handleSignIn}>
            <Text style={styles.signInText}>Sign In</Text>
          </TouchableOpacity>

          {userType === 'parent' && (
            <TouchableOpacity style={styles.secondaryButton} onPress={() => navigation.navigate('Signup')}>
              <Text style={styles.secondaryText}>Create Parent/Guardian account</Text>
            </TouchableOpacity>
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    alignItems: 'center', 
    backgroundColor: '#fff', 
    padding: 20 
  },
  title: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    marginVertical: 20, 
    color: '#001C64' 
  },
  logo: { 
    width: 150, 
    height: 150, 
    resizeMode: 'contain', 
    marginVertical: 10 
  },
  welcome: { 
    fontSize: 18, 
    color: '#001C64', 
    marginBottom: 20 
  },
  userTypeContainer: {
    width: '100%',
    marginBottom: 20
  },
  userTypeLabel: {
    fontSize: 16,
    color: '#001C64',
    marginBottom: 10,
    fontWeight: '500'
  },
  userTypeButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10
  },
  userTypeButton: {
    flex: 1,
    padding: 12,
    borderWidth: 2,
    borderColor: '#ccc',
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#fff'
  },
  userTypeButtonActive: {
    borderColor: '#001C64',
    backgroundColor: '#001C64'
  },
  userTypeButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666'
  },
  userTypeButtonTextActive: {
    color: '#fff'
  },
  gboxInfo: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 20
  },
  gboxInfoText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22
  },
  gboxButton: {
    backgroundColor: '#001C64',
    padding: 15,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center'
  },
  gboxButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  },
  input: { 
    width: '100%', 
    borderWidth: 1, 
    borderColor: '#ccc', 
    borderRadius: 8, 
    padding: 10, 
    marginBottom: 15 
  },
  textInput: {
    fontSize: 16,
    color: '#333'
  },
  rememberRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 15,
    alignSelf: 'flex-start'
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: '#ccc',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8
  },
  checkboxChecked: {
    backgroundColor: '#001C64',
    borderColor: '#001C64'
  },
  checkmark: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold'
  },
  rememberText: {
    color: '#333'
  },
  signInButton: { 
    backgroundColor: '#001C64', 
    padding: 15, 
    borderRadius: 8, 
    width: '100%', 
    alignItems: 'center',
    marginBottom: 10
  },
  signInText: { 
    color: '#fff', 
    fontWeight: 'bold',
    fontSize: 16
  },
  orText: { 
    marginVertical: 10, 
    color: '#888' 
  },
  googleButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#DB4437', 
    padding: 15, 
    borderRadius: 8,
    width: '100%',
    justifyContent: 'center'
  },
  googleText: { 
    color: '#fff', 
    fontWeight: 'bold',
    fontSize: 16
  }
});
