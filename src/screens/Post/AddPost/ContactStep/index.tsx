import React from 'react';
import { View } from 'react-native';

import { styles } from '../styles';
import { AppInput, CustomText, Icon } from '../../../../components';
import { COLORS } from '../../../../constants/COLORS';
import { wp } from '../../../../constants/Dimensions';

type Props = {
  phone: string;
  location: string;
  onChange: (field: 'phone' | 'location', value: string) => void;
};

const ContactStep = ({ phone, location, onChange }: Props) => {
  return (
    <View style={styles.stepCard}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionIconContainer}>
          <Icon
            type="Ionicons"
            name="call-outline"
            size={wp(5)}
            color={COLORS.Accent}
          />
        </View>
        <CustomText text="Contact & Location" textStyle={styles.sectionTitle} />
      </View>
      <AppInput
        label="Phone Number*"
        placeholder="01xxxxxxxxx"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={value => onChange('phone', value)}
        leftIcon={
          <Icon
            type="Ionicons"
            name="call-outline"
            size={wp(4)}
            color={COLORS.gray}
          />
        }
      />
      <View style={styles.inputSpacer} />
      <AppInput
        label="Location*"
        placeholder="Address or Google Maps link"
        value={location}
        onChangeText={value => onChange('location', value)}
        leftIcon={
          <Icon
            type="Ionicons"
            name="location-outline"
            size={wp(4)}
            color={COLORS.gray}
          />
        }
      />
    </View>
  );
};

export default ContactStep;
