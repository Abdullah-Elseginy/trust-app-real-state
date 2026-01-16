import React from 'react';
import { TouchableOpacity, View } from 'react-native';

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
  price: string;
  imagesCount: number;
  paymentOptions: PaymentOption[];
  paymentMethod: string;
  onSelectPayment: (methodId: string) => void;
};

const PaymentStep = ({
  title,
  category,
  price,
  imagesCount,
  paymentOptions,
  paymentMethod,
  onSelectPayment,
}: Props) => {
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
        <CustomText text="Payment & Publish" textStyle={styles.sectionTitle} />
      </View>

      <View style={styles.summaryCard}>
        <View style={styles.summaryRow}>
          <CustomText text="Listing" textStyle={styles.summaryLabel} />
          <CustomText text={title || 'Untitled'} textStyle={styles.summaryValue} />
        </View>
        <View style={styles.summaryRow}>
          <CustomText text="Category" textStyle={styles.summaryLabel} />
          <CustomText text={category || '-'} textStyle={styles.summaryValue} />
        </View>
        <View style={styles.summaryRow}>
          <CustomText text="Price" textStyle={styles.summaryLabel} />
          <CustomText
            text={price ? `${price} EGP` : '-'}
            textStyle={styles.summaryValue}
          />
        </View>
        <View style={styles.summaryRow}>
          <CustomText text="Photos" textStyle={styles.summaryLabel} />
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
