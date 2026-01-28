import React, { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

import { styles } from './styles';
import AppHeader from '../../../components/AppHeader';
import CustomText from '../../../components/CustomText';
import AppInput from '../../../components/AppInput';
import Button from '../../../components/Button';
import ImageUploader from '../../../components/ImageUploader';
import Icon from '../../../components/Icon';
import { ImageItem } from '../AddPost/types';
import { showToast } from '../../../utils/toast';
import { COLORS } from '../../../constants/COLORS';
import { wp } from '../../../constants/Dimensions';

interface EditPostParams {
  post?: {
    id: string;
    title: string;
    price: string;
    location: string;
    rooms: number;
    size: string;
    description: string;
    images: string[];
    phone?: string;
    category?: string;
  };
}

const EditPostScreen = () => {
  const { t } = useTranslation();
  const route = useRoute();
  const params = route.params as EditPostParams | undefined;

  const postData = useMemo(
    () =>
      params?.post ?? {
        id: '1',
        title: t('post.mock.title'),
        price: t('post.mock.price'),
        location: t('post.mock.location'),
        rooms: 3,
        size: '120 m²',
        description: t('post.mock.description'),
        images: [
          'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
          'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
        ],
        phone: '01234567890',
        category: t('property.categories.forRent'),
      },
    [params, t]
  );

  const [formData, setFormData] = useState({
    title: postData.title,
    description: postData.description,
    price: postData.price,
    rooms: postData.rooms.toString(),
    size: postData.size,
    phone: postData.phone ?? '',
    location: postData.location,
    category: postData.category ?? '',
  });

  const [images, setImages] = useState<ImageItem[]>(() =>
    postData.images.map((uri, index) => ({
      uri,
      id: `${postData.id}-${index}`,
    }))
  );

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    showToast({
      title: t('post.edit.savedTitle'),
      message: t('post.edit.savedMessage'),
      variant: 'success',
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.backgroundTop} />
      <View style={styles.backgroundBottom} />
      <AppHeader title={t('post.edit.title')} arrowBack />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.heroCard}>
            <View style={styles.heroIconWrap}>
              <Icon type="Ionicons" name="create" size={wp(6)} color={COLORS.primary} />
            </View>
            <View style={styles.heroTextWrap}>
              <CustomText text={t('post.edit.subtitle')} textStyle={styles.heroTitle} />
              <CustomText text={t('post.edit.helper')} textStyle={styles.heroSubtitle} />
            </View>
          </View>

          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIcon}>
                <Icon type="Ionicons" name="images" size={wp(5)} color={COLORS.Accent} />
              </View>
              <CustomText text={t('addPost.media.sectionTitle')} textStyle={styles.sectionTitle} />
            </View>
            <ImageUploader images={images} onImagesChange={setImages} maxImages={10} />
          </View>

          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIcon}>
                <Icon type="Ionicons" name="information-circle" size={wp(5)} color={COLORS.Accent} />
              </View>
              <CustomText text={t('addPost.basic.sectionTitle')} textStyle={styles.sectionTitle} />
            </View>
            <AppInput
              label={t('addPost.basic.titleLabel')}
              placeholder={t('addPost.basic.titlePlaceholder')}
              value={formData.title}
              onChangeText={(value) => handleInputChange('title', value)}
              appInputStyle={styles.inputSpacing}
            />
            <AppInput
              label={t('addPost.basic.descriptionLabel')}
              placeholder={t('addPost.basic.descriptionPlaceholder')}
              value={formData.description}
              onChangeText={(value) => handleInputChange('description', value)}
              multiline
              inputstyle={styles.multilineInput}
              containerStyle={styles.multilineContainer}
            />
          </View>

          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIcon}>
                <Icon type="Ionicons" name="cash" size={wp(5)} color={COLORS.Accent} />
              </View>
              <CustomText text={t('addPost.pricing.sectionTitle')} textStyle={styles.sectionTitle} />
            </View>
            <AppInput
              label={t('addPost.pricing.priceLabel')}
              placeholder={t('addPost.pricing.pricePlaceholder')}
              value={formData.price}
              onChangeText={(value) => handleInputChange('price', value)}
              keyboardType="numeric"
              appInputStyle={styles.inputSpacing}
            />
            <AppInput
              label={t('addPost.pricing.categoryLabel')}
              placeholder={t('addPost.pricing.categoryPlaceholder')}
              value={formData.category}
              onChangeText={(value) => handleInputChange('category', value)}
            />
          </View>

          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIcon}>
                <Icon type="Ionicons" name="home" size={wp(5)} color={COLORS.Accent} />
              </View>
              <CustomText text={t('addPost.details.sectionTitle')} textStyle={styles.sectionTitle} />
            </View>
            <AppInput
              label={t('addPost.details.roomsLabel')}
              placeholder={t('addPost.details.roomsPlaceholder')}
              value={formData.rooms}
              onChangeText={(value) => handleInputChange('rooms', value)}
              keyboardType="numeric"
              appInputStyle={styles.inputSpacing}
            />
            <AppInput
              label={t('addPost.details.sizeLabel')}
              placeholder={t('addPost.details.sizePlaceholder')}
              value={formData.size}
              onChangeText={(value) => handleInputChange('size', value)}
            />
          </View>

          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIcon}>
                <Icon type="Ionicons" name="call" size={wp(5)} color={COLORS.Accent} />
              </View>
              <CustomText text={t('addPost.contact.sectionTitle')} textStyle={styles.sectionTitle} />
            </View>
            <AppInput
              label={t('addPost.contact.phoneLabel')}
              placeholder={t('addPost.contact.phonePlaceholder')}
              value={formData.phone}
              onChangeText={(value) => handleInputChange('phone', value)}
              keyboardType="phone-pad"
              appInputStyle={styles.inputSpacing}
            />
            <AppInput
              label={t('addPost.contact.locationLabel')}
              placeholder={t('addPost.contact.locationPlaceholder')}
              value={formData.location}
              onChangeText={(value) => handleInputChange('location', value)}
            />
          </View>

          <Button
            text={t('post.edit.save')}
            onPress={handleSave}
            style={styles.saveButton}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default EditPostScreen;
