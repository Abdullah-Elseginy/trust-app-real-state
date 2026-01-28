import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

import { styles } from './styles';
import AppHeader from '../../../components/AppHeader';
import CustomText from '../../../components/CustomText';
import AppInput from '../../../components/AppInput';
import Button from '../../../components/Button';
import FastImg from '../../../components/FastImg';
import Icon from '../../../components/Icon';
import { BusinessMan } from '../../../assets';
import { COLORS } from '../../../constants/COLORS';
import { wp } from '../../../constants/Dimensions';

const EditProfileScreen = () => {
  const { t } = useTranslation();
  const [name, setName] = useState('Abdullah Elseginy');
  const [email, setEmail] = useState('abdullah@example.com');
  const [phone, setPhone] = useState('+20 123 456 7890');
  const [location, setLocation] = useState(t('common.egypt'));
  const [bio, setBio] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.backgroundTop} />
      <View style={styles.backgroundBottom} />
      <AppHeader title={t('profile.edit.title')} arrowBack />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.avatarCard}>
            <View style={styles.avatarWrapper}>
              <FastImg source={BusinessMan} style={styles.avatar} resizeMode="cover" />
              <TouchableOpacity style={styles.cameraBadge} activeOpacity={0.8}>
                <Icon type="Ionicons" name="camera" size={wp(4)} color={COLORS.white} />
              </TouchableOpacity>
            </View>
            <CustomText text={t('profile.edit.subtitle')} textStyle={styles.subtitle} />
            <TouchableOpacity style={styles.changePhotoBtn} activeOpacity={0.8}>
              <CustomText text={t('profile.edit.actions.changePhoto')} textStyle={styles.changePhotoText} />
            </TouchableOpacity>
          </View>

          <View style={styles.formCard}>
            <CustomText text={t('profile.edit.sectionTitle')} textStyle={styles.sectionTitle} />
            <AppInput
              label={t('profile.edit.fields.fullName')}
              placeholder={t('profile.edit.fields.fullName')}
              value={name}
              onChangeText={setName}
              appInputStyle={styles.inputSpacing}
            />
            <AppInput
              label={t('profile.edit.fields.email')}
              placeholder={t('profile.edit.fields.email')}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              appInputStyle={styles.inputSpacing}
            />
            <AppInput
              label={t('profile.edit.fields.phone')}
              placeholder={t('profile.edit.fields.phone')}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              appInputStyle={styles.inputSpacing}
            />
            <AppInput
              label={t('profile.edit.fields.location')}
              placeholder={t('profile.edit.fields.location')}
              value={location}
              onChangeText={setLocation}
              appInputStyle={styles.inputSpacing}
            />
            <AppInput
              label={t('profile.edit.fields.bio')}
              placeholder={t('profile.edit.fields.bioPlaceholder')}
              value={bio}
              onChangeText={setBio}
              multiline
              inputstyle={styles.bioInput}
              containerStyle={styles.bioContainer}
              appInputStyle={styles.inputSpacing}
            />

            <Button text={t('profile.edit.actions.save')} onPress={() => {}} style={styles.saveButton} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default EditProfileScreen;
