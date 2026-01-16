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
import ScreenNames from '../../../navigations/ScreenNames';

const LoginSchema = Yup.object().shape({
  email: Yup.string()
    .email('Enter a valid email')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

const LoginScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.backgroundTop} />
      <View style={styles.backgroundBottom} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <CustomText text="Welcome Back" textStyle={styles.title} />
            <CustomText
              text="Sign in to continue exploring listings and saved homes"
              textStyle={styles.subtitle}
            />
          </View>

          <Formik
            initialValues={{ email: '', password: '' }}
            validationSchema={LoginSchema}
            onSubmit={(_, { setSubmitting }) => {
              setSubmitting(true);
              setTimeout(() => {
                setSubmitting(false);
                navigation.replace(ScreenNames.BottomTabs);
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
            }) => (
              <View style={styles.formCard}>
                <View style={styles.fieldGroup}>
                  <AppInput
                    label="Email Address"
                    placeholder="name@example.com"
                    value={values.email}
                    onChangeText={handleChange('email')}
                    keyboardType="email-address"
                  />
                  {submitCount > 0 && errors.email ? (
                    <CustomText
                      text={errors.email}
                      textStyle={styles.errorText}
                    />
                  ) : null}
                </View>

                <View style={styles.fieldGroup}>
                  <AppInput
                    label="Password"
                    placeholder="Your password"
                    value={values.password}
                    onChangeText={handleChange('password')}
                    secureTextEntry
                  />
                  {submitCount > 0 && errors.password ? (
                    <CustomText
                      text={errors.password}
                      textStyle={styles.errorText}
                    />
                  ) : null}
                </View>

                <TouchableOpacity
                  style={styles.forgotPassContainer}
                  onPress={() =>
                    navigation.navigate(ScreenNames.ForgotPassword)
                  }
                >
                  <CustomText
                    text="Forgot Password?"
                    textStyle={styles.forgotPassText}
                  />
                </TouchableOpacity>

                <Button
                  text="Login"
                  onPress={() => handleSubmit()}
                  loading={isSubmitting}
                  style={styles.loginBtn}
                />
              </View>
            )}
          </Formik>

          <View style={styles.footer}>
            <CustomText
              text="Don't have an account? "
              textStyle={styles.footerText}
            />
            <TouchableOpacity
              onPress={() => navigation.navigate(ScreenNames.Signup)}
            >
              <CustomText text="Sign Up" textStyle={styles.signupText} />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;
