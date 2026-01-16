import React from 'react';
import { View } from 'react-native';

import { styles } from '../styles';
import { AppInput, CustomText, Icon } from '../../../../components';
import { COLORS } from '../../../../constants/COLORS';
import { wp } from '../../../../constants/Dimensions';

type Props = {
  title: string;
  description: string;
  onChange: (field: 'title' | 'description', value: string) => void;
};

const BasicStep = ({ title, description, onChange }: Props) => {
  return (
    <View style={styles.stepCard}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionIconContainer}>
          <Icon
            type="Ionicons"
            name="document-text-outline"
            size={wp(5)}
            color={COLORS.Accent}
          />
        </View>
        <CustomText text="Basic Information" textStyle={styles.sectionTitle} />
      </View>
      <AppInput
        label="Apartment Title*"
        placeholder="e.g. Sunny 2BR in Maadi"
        value={title}
        onChangeText={value => onChange('title', value)}
      />
      <View style={styles.inputSpacer} />
      <AppInput
        label="Description"
        placeholder="Describe your property..."
        multiline
        value={description}
        onChangeText={value => onChange('description', value)}
      />
    </View>
  );
};

export default BasicStep;
