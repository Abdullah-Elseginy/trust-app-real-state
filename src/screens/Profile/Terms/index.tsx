import React, { useMemo } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

import { styles } from './styles';
import AppHeader from '../../../components/AppHeader';
import CustomText from '../../../components/CustomText';

const TermsScreen = () => {
  const { t } = useTranslation();

  const sections = useMemo(
    () => [
      {
        title: t('profile.terms.sections.intro.title'),
        body: t('profile.terms.sections.intro.body'),
      },
      {
        title: t('profile.terms.sections.account.title'),
        body: t('profile.terms.sections.account.body'),
      },
      {
        title: t('profile.terms.sections.content.title'),
        body: t('profile.terms.sections.content.body'),
      },
      {
        title: t('profile.terms.sections.safety.title'),
        body: t('profile.terms.sections.safety.body'),
      },
      {
        title: t('profile.terms.sections.updates.title'),
        body: t('profile.terms.sections.updates.body'),
      },
    ],
    [t]
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.backgroundTop} />
      <View style={styles.backgroundBottom} />
      <AppHeader title={t('profile.terms.title')} arrowBack />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <CustomText text={t('profile.terms.subtitle')} textStyle={styles.heroText} />
        </View>

        {sections.map((section) => (
          <View key={section.title} style={styles.sectionCard}>
            <CustomText text={section.title} textStyle={styles.sectionTitle} />
            <CustomText text={section.body} textStyle={styles.sectionBody} />
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default TermsScreen;
