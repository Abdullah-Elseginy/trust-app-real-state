import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { styles } from '../styles';
import AppInput from '../../../../components/AppInput';
import CustomText from '../../../../components/CustomText';

type Props = {
  fullName: string;
  email: string;
  phone: string;
  errors: Record<string, string | undefined>;
  touched: Record<string, boolean | undefined>;
  profilePhoto: string | null;
  onChange: (field: string) => (value: string) => void;
  onPickPhoto: () => void;
};

const ProfileStep = ({
  fullName,
  email,
  phone,
  errors,
  touched,
  profilePhoto,
  onChange,
  onPickPhoto,
}: Props) => {
  const { t } = useTranslation();
  return (
    <>
      <TouchableOpacity
        style={styles.photoUpload}
        onPress={onPickPhoto}
        activeOpacity={0.8}
      >
        <View style={styles.photoCircle}>
          {profilePhoto ? (
            <Image source={{ uri: profilePhoto }} style={styles.photoPreview} />
          ) : (
            <CustomText text="+" textStyle={styles.photoText} />
          )}
        </View>
        <CustomText
          text={
            profilePhoto
              ? t('auth.signup.changePhoto')
              : t('auth.signup.uploadPhoto')
          }
          textStyle={styles.uploadLabel}
        />
      </TouchableOpacity>

      <View style={styles.fieldGroup}>
        <AppInput
          label={t('auth.signup.fullNameLabel')}
          placeholder={t('auth.signup.fullNamePlaceholder')}
          value={fullName}
          onChangeText={onChange('fullName')}
        />
        {touched.fullName && errors.fullName ? (
          <CustomText text={errors.fullName} textStyle={styles.errorText} />
        ) : null}
      </View>

      <View style={styles.fieldGroup}>
        <AppInput
          label={t('auth.signup.emailLabel')}
          placeholder={t('auth.signup.emailPlaceholder')}
          value={email}
          onChangeText={onChange('email')}
          keyboardType="email-address"
        />
        {touched.email && errors.email ? (
          <CustomText text={errors.email} textStyle={styles.errorText} />
        ) : null}
      </View>

      <View style={styles.fieldGroup}>
        <AppInput
          label={t('auth.signup.phoneLabel')}
          placeholder={t('auth.signup.phonePlaceholder')}
          value={phone}
          onChangeText={onChange('phone')}
          keyboardType="phone-pad"
        />
        {touched.phone && errors.phone ? (
          <CustomText text={errors.phone} textStyle={styles.errorText} />
        ) : null}
      </View>
    </>
  );
};

export default ProfileStep;
