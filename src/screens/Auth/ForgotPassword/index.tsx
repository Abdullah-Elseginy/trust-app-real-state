import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useNavigation } from '@react-navigation/native';

import { styles } from './styles';
import AppHeader from '../../../components/AppHeader';
import AppInput from '../../../components/AppInput';
import Button from '../../../components/Button';
import CustomText from '../../../components/CustomText';
import ScreenNames from '../../../navigations/ScreenNames';

const ResetSchema = Yup.object().shape({
  emailOrPhone: Yup.string()
    .required('Email or phone number is required')
    .test(
      'email-or-phone',
      'Enter a valid email or phone number',
      (value) =>
        !!value &&
        (/^\S+@\S+\.\S+$/.test(value) || /^[0-9+()\s-]{8,}$/.test(value))
    ),
});

const ForgotPasswordScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.backgroundTop} />
      <View style={styles.backgroundBottom} />
      {/* <AppHeader title="Reset Password" arrowBack /> */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <CustomText
              text="Let's get you back in"
              textStyle={styles.title}
            />
            <CustomText
              text="Enter the email or phone linked to your account and we'll send a reset link."
              textStyle={styles.subtitle}
            />
          </View>

          <Formik
            initialValues={{ emailOrPhone: '' }}
            validationSchema={ResetSchema}
            onSubmit={(_, { setSubmitting }) => {
              setSubmitting(true);
              setTimeout(() => {
                setSubmitting(false);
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
                <AppInput
                  label="Email or Phone"
                  placeholder="name@email.com or +20 1xx xxx xxxx"
                  value={values.emailOrPhone}
                  onChangeText={handleChange('emailOrPhone')}
                />
                {submitCount > 0 && errors.emailOrPhone ? (
                  <CustomText
                    text={errors.emailOrPhone}
                    textStyle={styles.errorText}
                  />
                ) : null}

                <Button
                  text="Send Reset Link"
                  onPress={() => handleSubmit()}
                  loading={isSubmitting}
                  style={styles.submitBtn}
                />
              </View>
            )}
          </Formik>

          <TouchableOpacity
            style={styles.backToLogin}
            onPress={() => navigation.navigate(ScreenNames.Login)}
          >
            <CustomText text="Remembered your password?" textStyle={styles.backText} />
            <CustomText text=" Log in" textStyle={styles.backAction} />
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ForgotPasswordScreen;
