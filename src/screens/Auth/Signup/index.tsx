import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Dropdown } from 'react-native-element-dropdown';

import { styles } from './styles';
import { COLORS } from '../../../constants/COLORS';
import AppInput from '../../../components/AppInput';
import Button from '../../../components/Button';
import CustomText from '../../../components/CustomText';
import AppHeader from '../../../components/AppHeader'; // Importing AppHeader
import ScreenNames from '../../../navigations/ScreenNames';

// Mock list of governorates (could be moved to constants)
const dataGovernorates = [
  { label: 'Cairo', value: 'Cairo' },
  { label: 'Giza', value: 'Giza' },
  { label: 'Alexandria', value: 'Alexandria' },
  // Add more as needed
];

const dataUserTypes = [
  { label: 'Renter', value: 'Renter' },
  { label: 'Owner', value: 'Owner' },
];

const SignupScreen = () => {
  const navigation = useNavigation<any>();
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    governorate: '',
    city: '',
    userType: '',
    nationalId: '',
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<any>({});
  const [termsAccepted, setTermsAccepted] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    setErrors({ ...errors, [field]: '' });
  };

  const validate = () => {
    let valid = true;
    let newErrors: any = {};

    if (!formData.fullName) { newErrors.fullName = 'Full Name is required'; valid = false; }
    if (!formData.email) { newErrors.email = 'Email is required'; valid = false; }
    else if (!/\S+@\S+\.\S+/.test(formData.email)) { newErrors.email = 'Invalid email'; valid = false; }
    
    if (!formData.phone) { newErrors.phone = 'Phone is required'; valid = false; }
    if (!formData.password) { newErrors.password = 'Password is required'; valid = false; }
    if (formData.password !== formData.confirmPassword) { newErrors.confirmPassword = 'Passwords do not match'; valid = false; }
    
    if (!formData.governorate) { newErrors.governorate = 'Governorate is required'; valid = false; }
    if (!formData.city) { newErrors.city = 'City is required'; valid = false; }
    if (!formData.userType) { newErrors.userType = 'User Type is required'; valid = false; }
    
    if (!termsAccepted) {
      Alert.alert('Error', 'You must accept the terms and conditions');
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSignup = () => {
    if (validate()) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        // Navigate to Login or Home
        navigation.navigate(ScreenNames.Login);
      }, 1500);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
        <AppHeader 
            title="Create Account"
            arrowBack
        />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
            <View style={styles.subtitleContainer}>
                <CustomText text="Sign up to get started" textStyle={styles.subtitle} />
            </View>

          {/* Profile Photo Upload Placeholder */}
          <TouchableOpacity style={styles.photoUpload}>
             <View style={styles.photoCircle}>
                <CustomText text="+" textStyle={styles.photoText} />
             </View>
             <CustomText text="Upload Photo" textStyle={styles.uploadLabel} />
          </TouchableOpacity>

          <View style={styles.form}>
            <AppInput
              label="Full Name"
              placeholder="John Doe"
              value={formData.fullName}
              onChangeText={(t) => handleInputChange('fullName', t)}
            />
            {errors.fullName && <CustomText text={errors.fullName} textStyle={styles.errorText} />}
            
            <AppInput
              label="Email"
              placeholder="email@example.com"
              value={formData.email}
              onChangeText={(t) => handleInputChange('email', t)}
              keyboardType="email-address"
            />
            {errors.email && <CustomText text={errors.email} textStyle={styles.errorText} />}

            <AppInput
              label="Phone Number"
              placeholder="+20 1xxxxxxxxx"
              value={formData.phone}
              onChangeText={(t) => handleInputChange('phone', t)}
              keyboardType="phone-pad"
            />
            {errors.phone && <CustomText text={errors.phone} textStyle={styles.errorText} />}

            {/* Dropdowns for Governorate & UserType */}
            <CustomText text="Governorate" textStyle={styles.label} />
            <Dropdown
              style={[styles.dropdown, errors.governorate && styles.dropdownError]}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              data={dataGovernorates}
              labelField="label"
              valueField="value"
              placeholder="Select Governorate"
              value={formData.governorate}
              onChange={(item) => handleInputChange('governorate', item.value)}
            />
            {errors.governorate && <CustomText text={errors.governorate} textStyle={styles.errorText} />}

            <AppInput
              label="City"
              placeholder="Nasr City"
              value={formData.city}
              onChangeText={(t) => handleInputChange('city', t)}
            />
            {errors.city && <CustomText text={errors.city} textStyle={styles.errorText} />}

            <CustomText text="I am a" textStyle={styles.label} />
            <Dropdown
              style={[styles.dropdown, errors.userType && styles.dropdownError]}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              data={dataUserTypes}
              labelField="label"
              valueField="value"
              placeholder="Select User Type"
              value={formData.userType}
              onChange={(item) => handleInputChange('userType', item.value)}
            />
             {errors.userType && <CustomText text={errors.userType} textStyle={styles.errorText} />}

            <AppInput
              label="National ID (Optional)"
              placeholder="14 digits"
              value={formData.nationalId}
              onChangeText={(t) => handleInputChange('nationalId', t)}
              keyboardType="number-pad"
            />
            {errors.nationalId && <CustomText text={errors.nationalId} textStyle={styles.errorText} />}

            <AppInput
              label="Password"
              placeholder="********"
              value={formData.password}
              onChangeText={(t) => handleInputChange('password', t)}
              secureTextEntry
            />
            {errors.password && <CustomText text={errors.password} textStyle={styles.errorText} />}

            <AppInput
              label="Confirm Password"
              placeholder="********"
              value={formData.confirmPassword}
              onChangeText={(t) => handleInputChange('confirmPassword', t)}
              secureTextEntry
            />
            {errors.confirmPassword && <CustomText text={errors.confirmPassword} textStyle={styles.errorText} />}

            {/* Terms Checkbox */}
            <TouchableOpacity 
              style={styles.checkboxContainer} 
              onPress={() => setTermsAccepted(!termsAccepted)}
            >
              <View style={[styles.checkbox, termsAccepted && styles.checkboxChecked]} />
              <CustomText text="I accept the Terms & Conditions" textStyle={styles.checkboxLabel} />
            </TouchableOpacity>

            <Button
              text="Sign Up"
              onPress={handleSignup}
              loading={loading}
              style={styles.signupBtn}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignupScreen;
