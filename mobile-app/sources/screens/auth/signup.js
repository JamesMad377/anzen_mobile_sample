import React, { useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function SignupScreen() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    password: '',
    confirmPassword: '',
    relationship: ''
  });
  const [acceptTerms, setAcceptTerms] = useState(false);
  const navigation = useNavigation();

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateForm = () => {
    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      Alert.alert('Error', 'Please enter your first and last name');
      return false;
    }
    if (!formData.email.trim()) {
      Alert.alert('Error', 'Please enter your email address');
      return false;
    }
    if (!formData.phoneNumber.trim()) {
      Alert.alert('Error', 'Please enter your phone number');
      return false;
    }
    if (!formData.password.trim()) {
      Alert.alert('Error', 'Please enter a password');
      return false;
    }
    if (formData.password.length < 8) {
      Alert.alert('Error', 'Password must be at least 8 characters long');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return false;
    }
    if (!formData.relationship.trim()) {
      Alert.alert('Error', 'Please enter your relationship');
      return false;
    }
    if (!acceptTerms) {
      Alert.alert('Error', 'Please accept the terms and conditions');
      return false;
    }
    return true;
  };

  const handleSignup = () => {
    if (validateForm()) {
      // TODO: Implement actual signup logic
      Alert.alert('Success', 'Account created successfully! Please check your email for verification.');
    }
  };

  // Removed Google/ADNU GBOX signup for parent/guardian

  const toggleAcceptTerms = () => {
    setAcceptTerms(!acceptTerms);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Anzen</Text>

      <Image 
        source={require('../../../assets/img/AdNU-Logo.png')} 
        style={styles.logo} 
      />

      <Text style={styles.welcome}>Create Parent/Guardian Account</Text>

      <View style={styles.inputRow}>
        <View style={[styles.input, styles.halfInput]}>
          <TextInput
            placeholder="First Name"
            value={formData.firstName}
            onChangeText={(value) => handleInputChange('firstName', value)}
            style={styles.textInput}
          />
        </View>
        <View style={[styles.input, styles.halfInput]}>
          <TextInput
            placeholder="Last Name"
            value={formData.lastName}
            onChangeText={(value) => handleInputChange('lastName', value)}
            style={styles.textInput}
          />
        </View>
      </View>

      <View style={styles.input}>
        <TextInput
          placeholder="Email Address"
          value={formData.email}
          onChangeText={(value) => handleInputChange('email', value)}
          style={styles.textInput}
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <View style={styles.input}>
        <TextInput
          placeholder="Phone Number"
          value={formData.phoneNumber}
          onChangeText={(value) => handleInputChange('phoneNumber', value)}
          style={styles.textInput}
          keyboardType="phone-pad"
        />
      </View>

      <View style={styles.input}>
        <TextInput
          placeholder="Relationship to Student (e.g., Father, Mother, Guardian)"
          value={formData.relationship}
          onChangeText={(value) => handleInputChange('relationship', value)}
          style={styles.textInput}
        />
      </View>

      

      <View style={styles.input}>
        <TextInput
          placeholder="Password"
          value={formData.password}
          secureTextEntry
          onChangeText={(value) => handleInputChange('password', value)}
          style={styles.textInput}
        />
      </View>

      <View style={styles.input}>
        <TextInput
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          secureTextEntry
          onChangeText={(value) => handleInputChange('confirmPassword', value)}
          style={styles.textInput}
        />
      </View>

      <View style={styles.termsRow}>
        <TouchableOpacity 
          style={[styles.checkbox, acceptTerms && styles.checkboxChecked]} 
          onPress={toggleAcceptTerms}
        >
          {acceptTerms && <Text style={styles.checkmark}>✓</Text>}
        </TouchableOpacity>
        <Text style={styles.termsText}>
          I agree to the{' '}
          <Text style={styles.linkText}>Terms and Conditions</Text>
          {' '}and{' '}
          <Text style={styles.linkText}>Privacy Policy</Text>
        </Text>
      </View>

      <TouchableOpacity style={styles.signupButton} onPress={handleSignup}>
        <Text style={styles.signupText}>Create Account</Text>
      </TouchableOpacity>

      

      <View style={styles.loginPrompt}>
        <Text style={styles.loginText}>Already have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.linkText}>Sign In</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff', 
    padding: 20 
  },
  title: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    marginVertical: 20, 
    color: '#001C64',
    textAlign: 'center'
  },
  logo: { 
    width: 120, 
    height: 120, 
    resizeMode: 'contain', 
    marginVertical: 10,
    alignSelf: 'center'
  },
  welcome: { 
    fontSize: 18, 
    color: '#001C64', 
    marginBottom: 20,
    textAlign: 'center'
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#001C64',
    marginBottom: 15,
    marginTop: 10,
    textAlign: 'left',
    alignSelf: 'flex-start'
  },
  inputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15
  },
  input: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    borderRadius: 8, 
    padding: 12, 
    marginBottom: 15 
  },
  halfInput: {
    width: '48%'
  },
  textInput: {
    fontSize: 16,
    color: '#333'
  },
  termsRow: { 
    flexDirection: 'row', 
    alignItems: 'flex-start', 
    marginBottom: 20,
    paddingHorizontal: 5
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: '#ccc',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    marginTop: 2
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
  termsText: {
    color: '#333',
    flex: 1,
    lineHeight: 20
  },
  linkText: {
    color: '#001C64',
    textDecorationLine: 'underline'
  },
  signupButton: { 
    backgroundColor: '#001C64', 
    padding: 15, 
    borderRadius: 8, 
    width: '100%', 
    alignItems: 'center',
    marginBottom: 10
  },
  signupText: { 
    color: '#fff', 
    fontWeight: 'bold',
    fontSize: 16
  },
  orText: { 
    marginVertical: 10, 
    color: '#888',
    textAlign: 'center'
  },
  googleButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#DB4437', 
    padding: 15, 
    borderRadius: 8,
    width: '100%',
    justifyContent: 'center',
    marginBottom: 20
  },
  googleText: { 
    color: '#fff', 
    fontWeight: 'bold',
    fontSize: 16
  },
  loginPrompt: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30
  },
  loginText: {
    color: '#333'
  }
});
