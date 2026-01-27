import React, { useMemo } from 'react';
import {
  I18nManager,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

import { styles } from './styles';
import { COLORS } from '../../../constants/COLORS';
import { wp } from '../../../constants/Dimensions';
import AppHeader from '../../../components/AppHeader';
import CustomText from '../../../components/CustomText';
import Icon from '../../../components/Icon';

const PrivacySecurityScreen = () => {
  const { t } = useTranslation();
  const isRTL = I18nManager.isRTL;

  const actions = useMemo(
    () => [
      {
        icon: 'lock-closed',
        title: t('profile.privacy.actions.password.title'),
        subtitle: t('profile.privacy.actions.password.subtitle'),
      },
      {
        icon: 'shield-checkmark',
        title: t('profile.privacy.actions.twoFactor.title'),
        subtitle: t('profile.privacy.actions.twoFactor.subtitle'),
      },
      {
        icon: 'notifications',
        title: t('profile.privacy.actions.alerts.title'),
        subtitle: t('profile.privacy.actions.alerts.subtitle'),
      },
      {
        icon: 'phone-portrait',
        title: t('profile.privacy.actions.devices.title'),
        subtitle: t('profile.privacy.actions.devices.subtitle'),
      },
      {
        icon: 'key',
        title: t('profile.privacy.actions.permissions.title'),
        subtitle: t('profile.privacy.actions.permissions.subtitle'),
      },
      {
        icon: 'download',
        title: t('profile.privacy.actions.data.title'),
        subtitle: t('profile.privacy.actions.data.subtitle'),
      },
    ],
    [t]
  );

  const tips = useMemo(
    () => [
      t('profile.privacy.tips.item1'),
      t('profile.privacy.tips.item2'),
      t('profile.privacy.tips.item3'),
    ],
    [t]
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.backgroundTop} />
      <View style={styles.backgroundBottom} />
      <AppHeader title={t('profile.privacy.title')} arrowBack />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <View style={styles.heroIcon}>
            <Icon type="Ionicons" name="shield-checkmark" size={wp(6)} color={COLORS.Accent} />
          </View>
          <View style={styles.heroText}>
            <CustomText text={t('profile.privacy.status.title')} textStyle={styles.heroTitle} />
            <CustomText text={t('profile.privacy.status.description')} textStyle={styles.heroSubtitle} />
          </View>
          <View style={styles.heroBadge}>
            <CustomText text={t('profile.privacy.status.badge')} textStyle={styles.heroBadgeText} />
          </View>
        </View>

        <CustomText text={t('profile.privacy.actionsTitle')} textStyle={styles.sectionTitle} />
        {actions.map((item) => (
          <TouchableOpacity key={item.title} style={styles.actionCard} activeOpacity={0.8}>
            <View style={styles.actionIcon}>
              <Icon type="Ionicons" name={item.icon} size={wp(5.5)} color={COLORS.primary} />
            </View>
            <View style={styles.actionText}>
              <CustomText text={item.title} textStyle={styles.actionTitle} />
              <CustomText text={item.subtitle} textStyle={styles.actionSubtitle} />
            </View>
            <Icon
              type="Ionicons"
              name={isRTL ? 'chevron-back' : 'chevron-forward'}
              size={wp(5)}
              color={COLORS.gray}
            />
          </TouchableOpacity>
        ))}

        <View style={styles.tipCard}>
          <CustomText text={t('profile.privacy.tips.title')} textStyle={styles.tipTitle} />
          {tips.map((tip) => (
            <View key={tip} style={styles.tipRow}>
              <View style={styles.tipDot} />
              <CustomText text={tip} textStyle={styles.tipText} />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PrivacySecurityScreen;
