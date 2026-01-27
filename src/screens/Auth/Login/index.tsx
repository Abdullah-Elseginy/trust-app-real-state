import React, { useMemo } from 'react';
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
import { useTranslation } from 'react-i18next';

import { styles } from './styles';
import AppInput from '../../../components/AppInput';
import Button from '../../../components/Button';
import CustomText from '../../../components/CustomText';
import ScreenNames from '../../../navigations/ScreenNames';

const LoginScreen = () => {
  const navigation = useNavigation<any>();
  const { t } = useTranslation();

  const loginSchema = useMemo(
    () =>
      Yup.object().shape({
        email: Yup.string()
          .email(t('validation.emailInvalid'))
          .required(t('validation.emailRequired')),
        password: Yup.string()
          .min(6, t('validation.passwordMin'))
          .required(t('validation.passwordRequired')),
      }),
    [t]
  );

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
            <CustomText text={t('auth.login.title')} textStyle={styles.title} />
            <CustomText
              text={t('auth.login.subtitle')}
              textStyle={styles.subtitle}
            />
          </View>

          <Formik
            initialValues={{ email: '', password: '' }}
            validationSchema={loginSchema}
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
                    label={t('auth.login.emailLabel')}
                    placeholder={t('auth.login.emailPlaceholder')}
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
                    label={t('auth.login.passwordLabel')}
                    placeholder={t('auth.login.passwordPlaceholder')}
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
                    text={t('auth.login.forgotPassword')}
                    textStyle={styles.forgotPassText}
                  />
                </TouchableOpacity>

                <Button
                  text={t('auth.login.loginButton')}
                  onPress={() => handleSubmit()}
                  loading={isSubmitting}
                  style={styles.loginBtn}
                />
              </View>
            )}
          </Formik>

          <View style={styles.footer}>
            <CustomText
              text={`${t('auth.login.noAccount')} `}
              textStyle={styles.footerText}
            />
            <TouchableOpacity
              onPress={() => navigation.navigate(ScreenNames.Signup)}
            >
              <CustomText text={t('auth.login.signUpLink')} textStyle={styles.signupText} />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;
