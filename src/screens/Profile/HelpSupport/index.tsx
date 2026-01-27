import React, { useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

import { styles } from './styles';
import AppHeader from '../../../components/AppHeader';
import CustomText from '../../../components/CustomText';
import AppInput from '../../../components/AppInput';
import Button from '../../../components/Button';
import Icon from '../../../components/Icon';
import { COLORS } from '../../../constants/COLORS';
import { wp } from '../../../constants/Dimensions';

const HelpSupportScreen = () => {
  const { t } = useTranslation();
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const contactCards = useMemo(
    () => [
      {
        icon: 'chatbubble-ellipses',
        title: t('profile.help.cards.chat.title'),
        subtitle: t('profile.help.cards.chat.subtitle'),
        action: t('profile.help.cards.chat.action'),
      },
      {
        icon: 'mail',
        title: t('profile.help.cards.email.title'),
        subtitle: t('profile.help.cards.email.subtitle'),
        action: t('profile.help.cards.email.action'),
      },
      {
        icon: 'call',
        title: t('profile.help.cards.call.title'),
        subtitle: t('profile.help.cards.call.subtitle'),
        action: t('profile.help.cards.call.action'),
      },
    ],
    [t]
  );

  const faqs = useMemo(
    () => [
      {
        question: t('profile.help.faqs.account.question'),
        answer: t('profile.help.faqs.account.answer'),
      },
      {
        question: t('profile.help.faqs.listing.question'),
        answer: t('profile.help.faqs.listing.answer'),
      },
      {
        question: t('profile.help.faqs.support.question'),
        answer: t('profile.help.faqs.support.answer'),
      },
    ],
    [t]
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.backgroundTop} />
      <View style={styles.backgroundBottom} />
      <AppHeader title={t('profile.help.title')} arrowBack />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <CustomText text={t('profile.help.subtitle')} textStyle={styles.heroText} />
        </View>

        <View style={styles.contactRow}>
          {contactCards.map((card) => (
            <View key={card.title} style={styles.contactCard}>
              <View style={styles.contactIcon}>
                <Icon type="Ionicons" name={card.icon} size={wp(5.5)} color={COLORS.Accent} />
              </View>
              <CustomText text={card.title} textStyle={styles.contactTitle} />
              <CustomText text={card.subtitle} textStyle={styles.contactSubtitle} />
              <CustomText text={card.action} textStyle={styles.contactAction} />
            </View>
          ))}
        </View>

        <View style={styles.faqCard}>
          <CustomText text={t('profile.help.faqTitle')} textStyle={styles.sectionTitle} />
          {faqs.map((item) => (
            <View key={item.question} style={styles.faqItem}>
              <CustomText text={item.question} textStyle={styles.faqQuestion} />
              <CustomText text={item.answer} textStyle={styles.faqAnswer} />
            </View>
          ))}
        </View>

        <View style={styles.formCard}>
          <CustomText text={t('profile.help.form.title')} textStyle={styles.sectionTitle} />
          <CustomText text={t('profile.help.form.subtitle')} textStyle={styles.formSubtitle} />
          <AppInput
            label={t('profile.help.form.subjectLabel')}
            placeholder={t('profile.help.form.subjectPlaceholder')}
            value={subject}
            onChangeText={setSubject}
          />
          <AppInput
            label={t('profile.help.form.messageLabel')}
            placeholder={t('profile.help.form.messagePlaceholder')}
            value={message}
            onChangeText={setMessage}
            multiline
            inputstyle={styles.messageInput}
            containerStyle={styles.messageContainer}
          />
          <Button text={t('profile.help.form.send')} onPress={() => {}} style={styles.sendButton} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HelpSupportScreen;
