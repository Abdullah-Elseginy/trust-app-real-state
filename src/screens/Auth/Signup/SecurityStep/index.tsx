import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { styles } from '../styles';
import AppInput from '../../../../components/AppInput';
import CustomText from '../../../../components/CustomText';

type Props = {
  userType: string;
  nationalId: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
  errors: Record<string, string | undefined>;
  touched: Record<string, boolean | undefined>;
  onChange: (field: string) => (value: string) => void;
  onToggleTerms: () => void;
};

const SecurityStep = ({
  userType,
  nationalId,
  password,
  confirmPassword,
  terms,
  errors,
  touched,
  onChange,
  onToggleTerms,
}: Props) => {
  const { t } = useTranslation();
  return (
    <>
      {userType === 'Owner' && (
        <View style={styles.fieldGroup}>
          <AppInput
            label={t('auth.signup.nationalIdLabel')}
            placeholder={t('auth.signup.nationalIdPlaceholder')}
            value={nationalId}
            onChangeText={onChange('nationalId')}
            keyboardType="number-pad"
          />
          {touched.nationalId && errors.nationalId ? (
            <CustomText text={errors.nationalId} textStyle={styles.errorText} />
          ) : null}
        </View>
      )}

      <View style={styles.fieldGroup}>
        <AppInput
          label={t('auth.signup.passwordLabel')}
          placeholder={t('auth.signup.passwordPlaceholder')}
          value={password}
          onChangeText={onChange('password')}
          secureTextEntry
        />
        {touched.password && errors.password ? (
          <CustomText text={errors.password} textStyle={styles.errorText} />
        ) : null}
      </View>

      <View style={styles.fieldGroup}>
        <AppInput
          label={t('auth.signup.confirmPasswordLabel')}
          placeholder={t('auth.signup.confirmPasswordPlaceholder')}
          value={confirmPassword}
          onChangeText={onChange('confirmPassword')}
          secureTextEntry
        />
        {touched.confirmPassword && errors.confirmPassword ? (
          <CustomText
            text={errors.confirmPassword}
            textStyle={styles.errorText}
          />
        ) : null}
      </View>

      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={onToggleTerms}
        activeOpacity={0.8}
      >
        <View style={[styles.checkbox, terms && styles.checkboxChecked]} />
        <CustomText
          text={t('auth.signup.termsLabel')}
          textStyle={styles.checkboxLabel}
        />
      </TouchableOpacity>
      {touched.terms && errors.terms ? (
        <CustomText text={errors.terms} textStyle={styles.errorText} />
      ) : null}
    </>
  );
};

export default SecurityStep;
