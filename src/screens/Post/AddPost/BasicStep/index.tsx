import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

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
  const { t } = useTranslation();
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
        <CustomText text={t('addPost.basic.sectionTitle')} textStyle={styles.sectionTitle} />
      </View>
      <AppInput
        label={t('addPost.basic.titleLabel')}
        placeholder={t('addPost.basic.titlePlaceholder')}
        value={title}
        onChangeText={value => onChange('title', value)}
      />
      <View style={styles.inputSpacer} />
      <AppInput
        label={t('addPost.basic.descriptionLabel')}
        placeholder={t('addPost.basic.descriptionPlaceholder')}
        multiline
        value={description}
        onChangeText={value => onChange('description', value)}
      />
    </View>
  );
};

export default BasicStep;
