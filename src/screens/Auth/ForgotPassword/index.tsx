import React, { useMemo } from 'react';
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
import { useTranslation } from 'react-i18next';

import { styles } from './styles';
import AppHeader from '../../../components/AppHeader';
import AppInput from '../../../components/AppInput';
import Button from '../../../components/Button';
import CustomText from '../../../components/CustomText';
import ScreenNames from '../../../navigations/ScreenNames';


const ForgotPasswordScreen = () => {
  const navigation = useNavigation<any>();
  const { t } = useTranslation();

  const resetSchema = useMemo(
    () =>
      Yup.object().shape({
        emailOrPhone: Yup.string()
          .required(t('validation.emailOrPhoneRequired'))
          .test(
            'email-or-phone',
            t('validation.emailOrPhoneInvalid'),
            (value) =>
              !!value &&
              (/^\S+@\S+\.\S+$/.test(value) ||
                /^[0-9+()\s-]{8,}$/.test(value))
          ),
      }),
    [t]
  );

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
            <CustomText text={t('auth.forgot.title')} textStyle={styles.title} />
            <CustomText text={t('auth.forgot.subtitle')} textStyle={styles.subtitle} />
          </View>

          <Formik
            initialValues={{ emailOrPhone: '' }}
            validationSchema={resetSchema}
            onSubmit={(values, { setSubmitting }) => {
              setSubmitting(true);
              setTimeout(() => {
                setSubmitting(false);
                navigation.navigate(ScreenNames.Otp, {
                  contact: values.emailOrPhone,
                });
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
                  label={t('auth.forgot.emailOrPhoneLabel')}
                  placeholder={t('auth.forgot.emailOrPhonePlaceholder')}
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
                  text={t('auth.forgot.sendResetLink')}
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
            <CustomText text={t('auth.forgot.remembered')} textStyle={styles.backText} />
            <CustomText text={` ${t('auth.forgot.logInLink')}`} textStyle={styles.backAction} />
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ForgotPasswordScreen;
