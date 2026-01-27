import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

import { styles } from './styles';
import ScreenNames from '../../../navigations/ScreenNames';
import { OtpVerification } from '../../../components';

const OtpScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { t } = useTranslation();
  const [submitting, setSubmitting] = useState(false);
  const contact = route.params?.contact as string | undefined;

  const handleVerify = (code: string) => {
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      navigation.replace(ScreenNames.Login);
    }, 1200);
  };

  const handleResend = () => {
    // Hook your resend logic here.
  };

  const subtitle = contact
    ? t('auth.otp.subtitleWithContact', { contact })
    : t('auth.otp.subtitle');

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
          <OtpVerification
            title={t('auth.otp.title')}
            subtitle={subtitle}
            helperText={t('auth.otp.helper')}
            primaryLabel={t('auth.otp.verifyButton')}
            resendLabel={t('auth.otp.resend')}
            changeContactLabel={t('auth.otp.changeContact')}
            onSubmit={handleVerify}
            onResend={handleResend}
            onChangeContact={() => navigation.goBack()}
            loading={submitting}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default OtpScreen;
