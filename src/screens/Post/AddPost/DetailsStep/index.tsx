import React from 'react';
import { View } from 'react-native';

import { styles } from '../styles';
import { AppInput, CustomText, Icon } from '../../../../components';
import { COLORS } from '../../../../constants/COLORS';
import { wp } from '../../../../constants/Dimensions';

type Props = {
  rooms: string;
  size: string;
  onChange: (field: 'rooms' | 'size', value: string) => void;
};

const DetailsStep = ({ rooms, size, onChange }: Props) => {
  return (
    <View style={styles.stepCard}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionIconContainer}>
          <Icon
            type="Ionicons"
            name="home-outline"
            size={wp(5)}
            color={COLORS.Accent}
          />
        </View>
        <CustomText text="Property Details" textStyle={styles.sectionTitle} />
      </View>
      <View style={styles.row}>
        <View style={styles.halfInput}>
          <View style={styles.inputLabelRow}>
            <Icon
              type="Ionicons"
              name="bed-outline"
              size={wp(4)}
              color={COLORS.Accent}
            />
            <CustomText text="Rooms" textStyle={styles.inputLabel} />
          </View>
          <AppInput
            placeholder="3"
            keyboardType="numeric"
            value={rooms}
            onChangeText={value => onChange('rooms', value)}
          />
        </View>
        <View style={styles.halfInput}>
          <View style={styles.inputLabelRow}>
            <Icon
              type="Ionicons"
              name="resize-outline"
              size={wp(4)}
              color={COLORS.Accent}
            />
            <CustomText text="Size (m2)" textStyle={styles.inputLabel} />
          </View>
          <AppInput
            placeholder="120"
            keyboardType="numeric"
            value={size}
            onChangeText={value => onChange('size', value)}
          />
        </View>
      </View>
    </View>
  );
};

export default DetailsStep;
