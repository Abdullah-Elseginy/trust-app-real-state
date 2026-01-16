import React from 'react';
import { View } from 'react-native';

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
        <CustomText text="Pricing & Type" textStyle={styles.sectionTitle} />
      </View>
      <AppInput
        label="Price (EGP)*"
        placeholder="5000"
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
        label="Category*"
        data={categoryOptions}
        value={category}
        onChange={item => onChange('category', item.value)}
        placeholder="Select property type"
      />
    </View>
  );
};

export default PricingStep;
