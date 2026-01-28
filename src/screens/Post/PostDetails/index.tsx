import React, { useEffect, useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Share,
  Alert,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute } from '@react-navigation/native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withDelay,
  withSequence,
} from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import {
  CaroselComponent,
  CustomText,
  Icon,
  Button,
} from '../../../components';
import AppHeader from '../../../components/AppHeader';
import { COLORS } from '../../../constants/COLORS';
import { hp, wp } from '../../../constants/Dimensions';
import { styles } from './styles';
import FastImg from '../../../components/FastImg';
import {
  generateShareMessage,
  generateSmartLink,
} from '../../../utils/DeepLinking';
import { showToast } from '../../../utils/toast';

interface PostDetailsParams {
  post?: {
    id: string;
    title: string;
    price: string;
    location: string;
    rooms: number;
    size: string;
    description: string;
    images: string[];
    rating: number;
    views: number;
    phone?: string;
    category?: string;
  };
}

const PostDetailsScreen = () => {
  const { t } = useTranslation();
  const route = useRoute();
  const params = route.params as PostDetailsParams;

  // Mock data if no params
  const postData = params?.post || {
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
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
    ],
    rating: 4.8,
    views: 1250,
    phone: '01234567890',
    category: t('property.categories.forRent'),
  };

  const [isSaved, setIsSaved] = useState(false);
  const [currentImageIndex] = useState(0);
  const shareButtonScale = useSharedValue(1);

  // Animation values - persistent
  const headerOpacity = useSharedValue(0);
  const headerTranslateY = useSharedValue(-20);
  const imageOpacity = useSharedValue(1);
  const contentOpacity = useSharedValue(0);
  const contentTranslateY = useSharedValue(30);
  const saveButtonScale = useSharedValue(1);
  const saveButtonRotation = useSharedValue(0);
  const scrollY = useSharedValue(0);

  useEffect(() => {
    headerOpacity.value = withTiming(1, { duration: 600 });
    headerTranslateY.value = withSpring(0, { damping: 15, stiffness: 100 });
    imageOpacity.value = withTiming(1, { duration: 800 });
    contentOpacity.value = withDelay(300, withTiming(1, { duration: 600 }));
    contentTranslateY.value = withDelay(
      300,
      withSpring(0, { damping: 15, stiffness: 100 }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSave = () => {
    setIsSaved(!isSaved);
    saveButtonScale.value = withSpring(0.8, { damping: 10 }, () => {
      saveButtonScale.value = withSpring(1, { damping: 10 });
    });
    saveButtonRotation.value = withSpring(isSaved ? 0 : 360, { damping: 12 });
  };

  const handleCall = async () => {
    if (!postData.phone) {
      showToast({
        title: t('common.error'),
        message: t('post.alerts.unableToCall'),
        variant: 'error',
      });
      return;
    }

    const phoneNumber = postData.phone.replace(/[^0-9]/g, '');
    const phoneUrl = `tel:${phoneNumber}`;

    try {
      await Linking.openURL(phoneUrl);
    } catch {
      showToast({
        title: t('common.error'),
        message: t('post.alerts.unableToCall'),
        variant: 'error',
      });
    }
  };

  const handleShare = async () => {
    try {
      shareButtonScale.value = withSequence(
        withSpring(0.9, { damping: 10 }),
        withSpring(1, { damping: 10 }),
      );

      const shareMessage = generateShareMessage(
        postData.id,
        postData.title,
        postData.price,
        postData.location,
      );

      // Share with smart link (like TikTok/Facebook)
      // The smart link will automatically open app or redirect to app store
      const smartLink = generateSmartLink(postData.id);

      const result = await Share.share({
        message: shareMessage,
        url: smartLink, // This makes it a clickable link
        title: postData.title,
      });

      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          console.log('Shared with', result.activityType);
        } else {
          console.log('Shared successfully');
        }
      } else if (result.action === Share.dismissedAction) {
        console.log('Share dismissed');
      }
    } catch (error: any) {
      Alert.alert(
        t('common.error'),
        error.message || t('post.alerts.unableToShare')
      );
    }
  };

  // Animated styles
  const headerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: headerOpacity.value,
    transform: [{ translateY: headerTranslateY.value }],
  }));

  const imageAnimatedStyle = useAnimatedStyle(() => ({
    opacity: imageOpacity.value,
  }));

  const contentAnimatedStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
    transform: [{ translateY: contentTranslateY.value }],
  }));

  const saveButtonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: saveButtonScale.value },
      { rotate: `${saveButtonRotation.value}deg` },
    ],
  }));

  const shareButtonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: shareButtonScale.value }],
  }));

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Animated.View style={headerAnimatedStyle}>
        <AppHeader title={t('post.detailsTitle')} arrowBack />
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        onScroll={e => {
          scrollY.value = e.nativeEvent.contentOffset.y;
        }}
        scrollEventThrottle={16}
      >
        {/* Image Carousel */}
        <Animated.View style={[styles.imageContainer, imageAnimatedStyle]}>
          <CaroselComponent
            data={postData.images}
            height={hp(35)}
            autoplay={false}
            loop={false}
            scrollAnimationDuration={500}
            renderItem={({ item }: any) => (
              <FastImg source={item} style={styles.image} resizeMode="cover" />
            )}
          />

          {/* Save Button */}
          <Animated.View
            style={[styles.saveButtonContainer, saveButtonAnimatedStyle]}
          >
            <TouchableOpacity
              onPress={handleSave}
              activeOpacity={0.8}
              style={styles.saveButton}
            >
              <Icon
                type="Ionicons"
                name={isSaved ? 'bookmark' : 'bookmark-outline'}
                size={wp(6)}
                color={isSaved ? COLORS.primary : COLORS.primary}
              />
            </TouchableOpacity>
          </Animated.View>

          {/* Image Counter */}
          <View style={styles.imageCounter}>
            <CustomText
              text={`${currentImageIndex + 1} / ${postData.images.length}`}
              textStyle={styles.imageCounterText}
            />
          </View>
        </Animated.View>

        {/* Content */}
        <Animated.View style={[styles.contentContainer, contentAnimatedStyle]}>
          {/* Title & Price */}
          <View style={styles.titleSection}>
            <CustomText text={postData.title} textStyle={styles.title} />
            <CustomText text={postData.price} textStyle={styles.price} />
            <View style={styles.priceSubtext}>
              <CustomText
                text={t('common.perMonth')}
                textStyle={styles.priceSubtextStyle}
              />
            </View>
          </View>

          {/* Location */}
          <View style={styles.locationRow}>
            <Icon
              type="Ionicons"
              name="location-sharp"
              size={wp(5)}
              color={COLORS.primary}
            />
            <CustomText
              text={postData.location}
              textStyle={styles.locationText}
            />
          </View>

          {/* Stats Row */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <View style={styles.statIconContainer}>
                <Icon
                  type="Ionicons"
                  name="bed-outline"
                  size={wp(5)}
                  color={COLORS.primary}
                />
              </View>
              <CustomText
                text={t('post.roomsLabel', { count: postData.rooms })}
                textStyle={styles.statText}
              />
            </View>
            <View style={styles.statItem}>
              <View style={styles.statIconContainer}>
                <Icon
                  type="MaterialCommunityIcons"
                  name="square-outline"
                  size={wp(5)}
                  color={COLORS.primary}
                />
              </View>
              <CustomText text={postData.size} textStyle={styles.statText} />
            </View>
            <View style={styles.statItem}>
              <View style={styles.statIconContainer}>
                <Icon
                  type="Ionicons"
                  name="eye"
                  size={wp(5)}
                  color={COLORS.primary}
                />
              </View>
              <CustomText
                text={t('post.viewsLabel', { count: postData.views })}
                textStyle={styles.statText}
              />
            </View>
            <View style={styles.statItem}>
              <View style={styles.statIconContainer}>
                <Icon
                  type="Ionicons"
                  name="star"
                  size={wp(5)}
                  color={COLORS.yellow}
                />
              </View>
              <CustomText
                text={`${postData.rating}`}
                textStyle={styles.statText}
              />
            </View>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Description */}
          <View style={styles.descriptionSection}>
            <CustomText text={t('post.descriptionTitle')} textStyle={styles.sectionTitle} />
            <CustomText
              text={postData.description}
              textStyle={styles.descriptionText}
            />
          </View>

          {/* Features */}
          <View style={styles.featuresSection}>
            <CustomText text={t('post.featuresTitle')} textStyle={styles.sectionTitle} />
            <View style={styles.featuresGrid}>
              {[
                t('post.features.furnished'),
                t('post.features.parking'),
                t('post.features.elevator'),
                t('post.features.balcony'),
                t('post.features.ac'),
                t('post.features.wifi'),
              ].map((feature, index) => (
                <View key={index} style={styles.featureItem}>
                  <Icon
                    type="Ionicons"
                    name="checkmark-circle"
                    size={wp(5)}
                    color={COLORS.GreenSmothy}
                  />
                  <CustomText text={feature} textStyle={styles.featureText} />
                </View>
              ))}
            </View>
          </View>

          {/* Contact Section */}
          {postData.phone && (
            <View style={styles.contactSection}>
              <CustomText
                text={t('post.contactInfoTitle')}
                textStyle={styles.sectionTitle}
              />
              <View style={styles.contactRow}>
                <Icon
                  type="Ionicons"
                  name="call-outline"
                  size={wp(5)}
                  color={COLORS.primary}
                />
                <CustomText
                  text={postData.phone}
                  textStyle={styles.phoneText}
                />
              </View>
            </View>
          )}
        </Animated.View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <Animated.View style={[styles.bottomBar, contentAnimatedStyle]}>
        <Animated.View style={shareButtonAnimatedStyle}>
          <TouchableOpacity
            style={styles.shareButton}
            onPress={handleShare}
            activeOpacity={0.8}
          >
            <Icon
              type="Ionicons"
              name="share-social"
              size={wp(6)}
              color={COLORS.white}
            />
          </TouchableOpacity>
        </Animated.View>
        <Button
          text={t('post.callNow')}
          onPress={handleCall}
          style={styles.callButton}
          leftIcon={
            <Icon
              type="Ionicons"
              name="call"
              size={wp(5)}
              color={COLORS.white}
            />
          }
        />
      </Animated.View>
    </SafeAreaView>
  );
};

export default PostDetailsScreen;
