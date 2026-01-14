import React from 'react';
import {
  View,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Formik } from 'formik';
import * as Yup from 'yup';

import { styles } from './styles';
import AppInput from '../../../components/AppInput';
import Button from '../../../components/Button';
import CustomText from '../../../components/CustomText';
import AppHeader from '../../../components/AppHeader'; // Importing AppHeader
import CustomDropdown from '../../../components/CustomDropdown';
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

const SignupSchema = Yup.object().shape({
  fullName: Yup.string()
    .min(3, 'Full name must be at least 3 characters')
    .required('Full name is required'),
  email: Yup.string().email('Enter a valid email').required('Email is required'),
  phone: Yup.string()
    .min(8, 'Phone number is too short')
    .required('Phone number is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords do not match')
    .required('Confirm your password'),
  governorate: Yup.string().required('Governorate is required'),
  city: Yup.string().required('City is required'),
  userType: Yup.string().required('Account type is required'),
  nationalId: Yup.string().test(
    'national-id',
    'National ID must be 14 digits',
    (value) => !value || /^\d{14}$/.test(value)
  ),
  terms: Yup.boolean().oneOf([true], 'Accept the terms to continue'),
});

const SignupScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={styles.container}>
        <View style={styles.backgroundTop} />
        <View style={styles.backgroundBottom} />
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
                <CustomText text="Start listing, saving, and booking tours." textStyle={styles.subtitle} />
            </View>

          {/* Profile Photo Upload Placeholder */}
          <TouchableOpacity style={styles.photoUpload}>
             <View style={styles.photoCircle}>
                <CustomText text="+" textStyle={styles.photoText} />
             </View>
             <CustomText text="Upload Photo" textStyle={styles.uploadLabel} />
          </TouchableOpacity>

          <Formik
            initialValues={{
              fullName: '',
              email: '',
              phone: '',
              password: '',
              confirmPassword: '',
              governorate: '',
              city: '',
              userType: '',
              nationalId: '',
              terms: false,
            }}
            validationSchema={SignupSchema}
            onSubmit={(_, { setSubmitting }) => {
              setSubmitting(true);
              setTimeout(() => {
                setSubmitting(false);
                navigation.navigate(ScreenNames.Login);
              }, 1500);
            }}
          >
            {({
              values,
              errors,
              handleChange,
              handleSubmit,
              isSubmitting,
              submitCount,
              setFieldValue,
            }) => (
              <View style={styles.formCard}>
                <View style={styles.fieldGroup}>
                  <AppInput
                    label="Full Name"
                    placeholder="John Doe"
                    value={values.fullName}
                    onChangeText={handleChange('fullName')}
                  />
                  {submitCount > 0 && errors.fullName ? (
                    <CustomText text={errors.fullName} textStyle={styles.errorText} />
                  ) : null}
                </View>
                
                <View style={styles.fieldGroup}>
                  <AppInput
                    label="Email Address"
                    placeholder="email@example.com"
                    value={values.email}
                    onChangeText={handleChange('email')}
                    keyboardType="email-address"
                  />
                  {submitCount > 0 && errors.email ? (
                    <CustomText text={errors.email} textStyle={styles.errorText} />
                  ) : null}
                </View>

                <View style={styles.fieldGroup}>
                  <AppInput
                    label="Phone Number"
                    placeholder="+20 1xxxxxxxxx"
                    value={values.phone}
                    onChangeText={handleChange('phone')}
                    keyboardType="phone-pad"
                  />
                  {submitCount > 0 && errors.phone ? (
                    <CustomText text={errors.phone} textStyle={styles.errorText} />
                  ) : null}
                </View>

                <View style={styles.fieldGroup}>
                  <CustomDropdown
                    label="Governorate"
                    data={dataGovernorates}
                    placeholder="Select governorate"
                    value={values.governorate}
                    searchable
                    onChange={(item) => setFieldValue('governorate', item.value)}
                    error={submitCount > 0 ? errors.governorate : undefined}
                  />
                </View>

                <View style={styles.fieldGroup}>
                  <AppInput
                    label="City"
                    placeholder="Nasr City"
                    value={values.city}
                    onChangeText={handleChange('city')}
                  />
                  {submitCount > 0 && errors.city ? (
                    <CustomText text={errors.city} textStyle={styles.errorText} />
                  ) : null}
                </View>

                <View style={styles.fieldGroup}>
                  <CustomDropdown
                    label="I am a"
                    data={dataUserTypes}
                    placeholder="Select account type"
                    value={values.userType}
                    onChange={(item) => setFieldValue('userType', item.value)}
                    error={submitCount > 0 ? errors.userType : undefined}
                  />
                </View>

                <View style={styles.fieldGroup}>
                  <AppInput
                    label="National ID (Optional)"
                    placeholder="14 digits"
                    value={values.nationalId}
                    onChangeText={handleChange('nationalId')}
                    keyboardType="number-pad"
                  />
                  {submitCount > 0 && errors.nationalId ? (
                    <CustomText text={errors.nationalId} textStyle={styles.errorText} />
                  ) : null}
                </View>

                <View style={styles.fieldGroup}>
                  <AppInput
                    label="Password"
                    placeholder="Create a password"
                    value={values.password}
                    onChangeText={handleChange('password')}
                    secureTextEntry
                  />
                  {submitCount > 0 && errors.password ? (
                    <CustomText text={errors.password} textStyle={styles.errorText} />
                  ) : null}
                </View>

                <View style={styles.fieldGroup}>
                  <AppInput
                    label="Confirm Password"
                    placeholder="Re-enter your password"
                    value={values.confirmPassword}
                    onChangeText={handleChange('confirmPassword')}
                    secureTextEntry
                  />
                  {submitCount > 0 && errors.confirmPassword ? (
                    <CustomText text={errors.confirmPassword} textStyle={styles.errorText} />
                  ) : null}
                </View>

                <TouchableOpacity 
                  style={styles.checkboxContainer} 
                  onPress={() => setFieldValue('terms', !values.terms)}
                >
                  <View style={[styles.checkbox, values.terms && styles.checkboxChecked]} />
                  <CustomText text="I accept the Terms & Conditions" textStyle={styles.checkboxLabel} />
                </TouchableOpacity>
                {submitCount > 0 && errors.terms ? (
                  <CustomText text={errors.terms} textStyle={styles.errorText} />
                ) : null}

                <Button
                  text="Create Account"
                  onPress={() => handleSubmit()}
                  loading={isSubmitting}
                  style={styles.signupBtn}
                />
              </View>
            )}
          </Formik>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignupScreen;
