import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { styles } from '../styles';
import { CustomText, Icon, ImageUploader } from '../../../../components';
import { COLORS } from '../../../../constants/COLORS';
import { wp } from '../../../../constants/Dimensions';
import { ImageItem } from '../types';

type Props = {
  images: ImageItem[];
  onImagesChange: (images: ImageItem[]) => void;
};

const MediaStep = ({ images, onImagesChange }: Props) => {
  const { t } = useTranslation();
  return (
    <View style={styles.stepCard}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionIconContainer}>
          <Icon
            type="Ionicons"
            name="images-outline"
            size={wp(5)}
            color={COLORS.Accent}
          />
        </View>
        <CustomText text={t('addPost.media.sectionTitle')} textStyle={styles.sectionTitle} />
      </View>
      <ImageUploader images={images} onImagesChange={onImagesChange} maxImages={10} />
      {images.length === 0 && (
        <View style={styles.hintContainer}>
          <Icon
            type="Ionicons"
            name="information-circle-outline"
            size={wp(4)}
            color={COLORS.gray}
          />
          <CustomText
            text={t('addPost.media.hint')}
            textStyle={styles.hintText}
          />
        </View>
      )}
    </View>
  );
};

export default MediaStep;
