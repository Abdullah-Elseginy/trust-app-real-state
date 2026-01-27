import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { styles } from '../styles';
import { AppInput, CustomDropdown, CustomText, Icon } from '../../../../components';
import { COLORS } from '../../../../constants/COLORS';
import { wp } from '../../../../constants/Dimensions';

type CategoryItem = {
  label: string;
  value: string;
  icon: string;
  iconType: string;
};

type Props = {
  price: string;
  category: string;
  categoryOptions: CategoryItem[];
  onChange: (field: 'price' | 'category', value: string) => void;
};

const PricingStep = ({ price, category, categoryOptions, onChange }: Props) => {
  const { t } = useTranslation();
  return (
    <View style={styles.stepCard}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionIconContainer}>
          <Icon
            type="Ionicons"
            name="cash-outline"
            size={wp(5)}
            color={COLORS.Accent}
          />
        </View>
        <CustomText text={t('addPost.pricing.sectionTitle')} textStyle={styles.sectionTitle} />
      </View>
      <AppInput
        label={t('addPost.pricing.priceLabel')}
        placeholder={t('addPost.pricing.pricePlaceholder')}
        keyboardType="numeric"
        value={price}
        onChangeText={value => onChange('price', value)}
        leftIcon={
          <Icon
            type="Ionicons"
            name="pricetag"
            size={wp(4)}
            color={COLORS.gray}
          />
        }
      />
      <View style={styles.inputSpacer} />
      <CustomDropdown
        label={t('addPost.pricing.categoryLabel')}
        data={categoryOptions}
        value={category}
        onChange={item => onChange('category', item.value)}
        placeholder={t('addPost.pricing.categoryPlaceholder')}
      />
    </View>
  );
};

export default PricingStep;
