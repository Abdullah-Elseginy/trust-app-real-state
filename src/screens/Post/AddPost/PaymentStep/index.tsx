import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { styles } from '../styles';
import { CustomText, Icon } from '../../../../components';
import { COLORS } from '../../../../constants/COLORS';
import { wp } from '../../../../constants/Dimensions';

type PaymentOption = {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  iconType: string;
};

type Props = {
  title: string;
  category: string;
  categoryLabel?: string;
  price: string;
  imagesCount: number;
  paymentOptions: PaymentOption[];
  paymentMethod: string;
  onSelectPayment: (methodId: string) => void;
};

const PaymentStep = ({
  title,
  category,
  categoryLabel,
  price,
  imagesCount,
  paymentOptions,
  paymentMethod,
  onSelectPayment,
}: Props) => {
  const { t } = useTranslation();
  return (
    <View style={styles.stepCard}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionIconContainer}>
          <Icon
            type="Ionicons"
            name="card-outline"
            size={wp(5)}
            color={COLORS.Accent}
          />
        </View>
        <CustomText text={t('addPost.payment.sectionTitle')} textStyle={styles.sectionTitle} />
      </View>

      <View style={styles.summaryCard}>
        <View style={styles.summaryRow}>
          <CustomText text={t('addPost.payment.summary.listing')} textStyle={styles.summaryLabel} />
          <CustomText
            text={title || t('addPost.payment.summary.untitled')}
            textStyle={styles.summaryValue}
          />
        </View>
        <View style={styles.summaryRow}>
          <CustomText text={t('addPost.payment.summary.category')} textStyle={styles.summaryLabel} />
          <CustomText
            text={
              categoryLabel ||
              category ||
              t('addPost.payment.summary.emptyValue')
            }
            textStyle={styles.summaryValue}
          />
        </View>
        <View style={styles.summaryRow}>
          <CustomText text={t('addPost.payment.summary.price')} textStyle={styles.summaryLabel} />
          <CustomText
            text={
              price ? `${price} EGP` : t('addPost.payment.summary.emptyValue')
            }
            textStyle={styles.summaryValue}
          />
        </View>
        <View style={styles.summaryRow}>
          <CustomText text={t('addPost.payment.summary.photos')} textStyle={styles.summaryLabel} />
          <CustomText text={`${imagesCount}`} textStyle={styles.summaryValue} />
        </View>
      </View>

      {paymentOptions.map(option => {
        const selected = paymentMethod === option.id;
        return (
          <TouchableOpacity
            key={option.id}
            style={[styles.paymentOption, selected && styles.paymentOptionSelected]}
            onPress={() => onSelectPayment(option.id)}
            activeOpacity={0.8}
          >
            <View style={styles.paymentRadio}>
              {selected && <View style={styles.paymentRadioDot} />}
            </View>
            <View style={styles.paymentIcon}>
              <Icon
                type={option.iconType}
                name={option.icon}
                size={wp(6)}
                color={COLORS.Accent}
              />
            </View>
            <View style={styles.paymentText}>
              <CustomText text={option.title} textStyle={styles.paymentTitle} />
              <CustomText text={option.subtitle} textStyle={styles.paymentSubtitle} />
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default PaymentStep;
