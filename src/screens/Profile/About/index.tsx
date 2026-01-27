import React, { useMemo } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

import { styles } from './styles';
import AppHeader from '../../../components/AppHeader';
import CustomText from '../../../components/CustomText';
import { COLORS } from '../../../constants/COLORS';
import Icon from '../../../components/Icon';
import { wp } from '../../../constants/Dimensions';

const AboutScreen = () => {
  const { t } = useTranslation();

  const infoRows = useMemo(
    () => [
      { label: t('profile.about.info.versionLabel'), value: t('profile.about.info.versionValue') },
      { label: t('profile.about.info.buildLabel'), value: t('profile.about.info.buildValue') },
      { label: t('profile.about.info.companyLabel'), value: t('profile.about.info.companyValue') },
    ],
    [t]
  );

  const values = useMemo(
    () => [
      { icon: 'checkmark-circle', text: t('profile.about.values.trust') },
      { icon: 'flash', text: t('profile.about.values.speed') },
      { icon: 'heart', text: t('profile.about.values.support') },
    ],
    [t]
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.backgroundTop} />
      <View style={styles.backgroundBottom} />
      <AppHeader title={t('profile.about.title')} arrowBack />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <CustomText text={t('common.appName')} textStyle={styles.brandTitle} />
          <CustomText text={t('profile.about.subtitle')} textStyle={styles.heroText} />
        </View>

        <View style={styles.infoCard}>
          {infoRows.map((row) => (
            <View key={row.label} style={styles.infoRow}>
              <CustomText text={row.label} textStyle={styles.infoLabel} />
              <CustomText text={row.value} textStyle={styles.infoValue} />
            </View>
          ))}
        </View>

        <View style={styles.valuesCard}>
          <CustomText text={t('profile.about.valuesTitle')} textStyle={styles.sectionTitle} />
          {values.map((item) => (
            <View key={item.text} style={styles.valueRow}>
              <View style={styles.valueIcon}>
                <Icon type="Ionicons" name={item.icon} size={wp(4.8)} color={COLORS.Accent} />
              </View>
              <CustomText text={item.text} textStyle={styles.valueText} />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AboutScreen;
