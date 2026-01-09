import React, { useState, useMemo, useEffect } from 'react';
import {
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withDelay,
  withSequence,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';

import { styles } from './styles';
import AppInput from '../../../components/AppInput';
import Button from '../../../components/Button';
import CustomText from '../../../components/CustomText';
import AppHeader from '../../../components/AppHeader';
import { CustomDropdown, ImageUploader } from '../../../components';
import { Icon } from '../../../components';
import { COLORS } from '../../../constants/COLORS';
import { hp, wp } from '../../../constants/Dimensions';
import AppScreenContainer from '../../../components/AppScreenContainer';

interface ImageItem {
  uri: string;
  id: string;
}

const AddPostScreen = ({ navigation }: any) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    rooms: '',
    size: '',
    category: '',
    phone: '',
    location: '',
  });

  const [images, setImages] = useState<ImageItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  // Animation values - persistent
  const headerOpacity = useSharedValue(0);
  const headerTranslateY = useSharedValue(-30);
  const progressCardOpacity = useSharedValue(0);
  const progressCardScale = useSharedValue(0.9);
  const progressBarWidth = useSharedValue(0);
  const section1Opacity = useSharedValue(0);
  const section1TranslateY = useSharedValue(50);
  const section2Opacity = useSharedValue(0);
  const section2TranslateY = useSharedValue(50);
  const section3Opacity = useSharedValue(0);
  const section3TranslateY = useSharedValue(50);
  const section4Opacity = useSharedValue(0);
  const section4TranslateY = useSharedValue(50);
  const submitButtonOpacity = useSharedValue(0);
  const submitButtonScale = useSharedValue(0.9);

  // Initialize animations on mount - only once
  useEffect(() => {
    // Only animate if values are at initial state (not already animated)
    if (headerOpacity.value === 0) {
      headerOpacity.value = withTiming(1, { duration: 600 });
      headerTranslateY.value = withSpring(0, { damping: 15, stiffness: 100 });
    }

    if (progressCardOpacity.value === 0) {
      progressCardOpacity.value = withDelay(
        100,
        withTiming(1, { duration: 500 }),
      );
      progressCardScale.value = withDelay(
        100,
        withSpring(1, { damping: 12, stiffness: 100 }),
      );
    }

    if (section1Opacity.value === 0) {
      section1Opacity.value = withDelay(200, withTiming(1, { duration: 600 }));
      section1TranslateY.value = withDelay(
        200,
        withSpring(0, { damping: 15, stiffness: 100 }),
      );
    }

    if (section2Opacity.value === 0) {
      section2Opacity.value = withDelay(300, withTiming(1, { duration: 600 }));
      section2TranslateY.value = withDelay(
        300,
        withSpring(0, { damping: 15, stiffness: 100 }),
      );
    }

    if (section3Opacity.value === 0) {
      section3Opacity.value = withDelay(400, withTiming(1, { duration: 600 }));
      section3TranslateY.value = withDelay(
        400,
        withSpring(0, { damping: 15, stiffness: 100 }),
      );
    }

    if (section4Opacity.value === 0) {
      section4Opacity.value = withDelay(500, withTiming(1, { duration: 600 }));
      section4TranslateY.value = withDelay(
        500,
        withSpring(0, { damping: 15, stiffness: 100 }),
      );
    }

    if (submitButtonOpacity.value === 0) {
      submitButtonOpacity.value = withDelay(
        600,
        withTiming(1, { duration: 600 }),
      );
      submitButtonScale.value = withDelay(
        600,
        withSpring(1, { damping: 12, stiffness: 100 }),
      );
    }
  }, []); // Empty dependency array - only run once

  // Update progress bar width when formProgress changes
  useEffect(() => {
    progressBarWidth.value = withSpring(formProgress, {
      damping: 15,
      stiffness: 100,
    });
  }, [formProgress]);

  // Animated styles
  const headerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: headerOpacity.value,
    transform: [{ translateY: headerTranslateY.value }],
  }));

  const progressCardAnimatedStyle = useAnimatedStyle(() => ({
    opacity: progressCardOpacity.value,
    transform: [{ scale: progressCardScale.value }],
  }));

  const progressBarAnimatedStyle = useAnimatedStyle(() => {
    const width = interpolate(
      progressBarWidth.value,
      [0, 100],
      [0, 100],
      Extrapolate.CLAMP,
    );
    return {
      width: `${width}%`,
    };
  });

  const section1AnimatedStyle = useAnimatedStyle(() => ({
    opacity: section1Opacity.value,
    transform: [{ translateY: section1TranslateY.value }],
  }));

  const section2AnimatedStyle = useAnimatedStyle(() => ({
    opacity: section2Opacity.value,
    transform: [{ translateY: section2TranslateY.value }],
  }));

  const section3AnimatedStyle = useAnimatedStyle(() => ({
    opacity: section3Opacity.value,
    transform: [{ translateY: section3TranslateY.value }],
  }));

  const section4AnimatedStyle = useAnimatedStyle(() => ({
    opacity: section4Opacity.value,
    transform: [{ translateY: section4TranslateY.value }],
  }));

  const submitButtonAnimatedStyle = useAnimatedStyle(() => ({
    opacity: submitButtonOpacity.value,
    transform: [{ scale: submitButtonScale.value }],
  }));

  const categoryData = [
    {
      label: 'For Rent',
      value: 'rent',
      icon: 'home-city',
      iconType: 'MaterialCommunityIcons',
    },
    {
      label: 'Daily Rent',
      value: 'daily',
      icon: 'calendar-today',
      iconType: 'MaterialCommunityIcons',
    },
    {
      label: 'Monthly Rent',
      value: 'monthly',
      icon: 'calendar-month',
      iconType: 'MaterialCommunityIcons',
    },
    {
      label: 'For Sale',
      value: 'sale',
      icon: 'currency-usd',
      iconType: 'MaterialCommunityIcons',
    },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  // Calculate form completion percentage - more accurate calculation
  const formProgress = useMemo(() => {
    const requiredFields = ['title', 'price', 'category'];
    const optionalFields = [
      'description',
      'rooms',
      'size',
      'phone',
      'location',
    ];

    // Count required fields
    const requiredFilled = requiredFields.filter(
      field => formData[field as keyof typeof formData]?.trim() !== '',
    ).length;

    // Count optional fields
    const optionalFilled = optionalFields.filter(
      field => formData[field as keyof typeof formData]?.trim() !== '',
    ).length;

    // Images are required
    const hasImages = images.length > 0;

    // Calculate: (required fields + images) are 70% of progress, optional are 30%
    const requiredProgress =
      ((requiredFilled + (hasImages ? 1 : 0)) / (requiredFields.length + 1)) *
      70;
    const optionalProgress = (optionalFilled / optionalFields.length) * 30;

    return Math.round(requiredProgress + optionalProgress);
  }, [formData, images]);

  const validate = () => {
    if (!formData.title || !formData.price || !formData.category) {
      Alert.alert(
        'Missing Fields',
        'Please fill in Title, Price, and Category.',
      );
      return false;
    }
    if (images.length === 0) {
      Alert.alert(
        'No Photos',
        'Please add at least one photo of your property.',
      );
      return false;
    }
    return true;
  };

  const handleSubmit = () => {
    if (validate()) {
      setLoading(true);
      submitButtonScale.value = withSequence(
        withSpring(0.95, { damping: 10 }),
        withSpring(1, { damping: 10 }),
      );
      setTimeout(() => {
        setLoading(false);
        Alert.alert('Success', 'Post submitted for approval!', [
          { text: 'OK', onPress: () => navigation.goBack() },
        ]);
      }, 1500);
    }
  };

  return (
    <AppScreenContainer>
      <Animated.View style={headerAnimatedStyle}>
        <AppHeader title="Create New Post" />
      </Animated.View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Modern Progress Card */}
          <Animated.View
            style={[styles.progressCard, progressCardAnimatedStyle]}
          >
            <View style={styles.progressHeader}>
              <View style={styles.progressTitleContainer}>
                <Icon
                  type="Ionicons"
                  name="checkmark-circle"
                  size={wp(5)}
                  color={COLORS.Accent}
                />
                <CustomText
                  text="Form Progress"
                  textStyle={styles.progressTitle}
                />
              </View>
              <View style={styles.progressPercentContainer}>
                <CustomText
                  text={`${formProgress}%`}
                  textStyle={styles.progressPercent}
                />
              </View>
            </View>
            <View style={styles.progressBarBg}>
              <Animated.View
                style={[styles.progressBarFill, progressBarAnimatedStyle]}
              />
            </View>
            <View style={styles.progressFooter}>
              <Icon
                type="Ionicons"
                name={
                  formProgress === 100 ? 'checkmark-circle' : 'time-outline'
                }
                size={wp(4)}
                color={formProgress === 100 ? COLORS.GreenSmothy : COLORS.gray}
              />
              <CustomText
                text={
                  formProgress === 100
                    ? 'Ready to submit!'
                    : 'Complete all fields to continue'
                }
                textStyle={[
                  styles.progressSubtext,
                  formProgress === 100 && styles.progressSubtextSuccess,
                ]}
              />
            </View>
          </Animated.View>

          {/* Image Upload Section - Modern Design */}
          <Animated.View style={[styles.section, section1AnimatedStyle]}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIconContainer}>
                <Icon
                  type="Ionicons"
                  name="images"
                  size={wp(5)}
                  color={COLORS.Accent}
                />
              </View>
              <CustomText
                text="Property Photos"
                textStyle={styles.sectionTitle}
              />
            </View>
            <ImageUploader
              images={images}
              onImagesChange={setImages}
              maxImages={10}
            />
            {images.length === 0 && (
              <View style={styles.hintContainer}>
                <Icon
                  type="Ionicons"
                  name="information-circle-outline"
                  size={wp(4)}
                  color={COLORS.gray}
                />
                <CustomText
                  text="Add at least one photo to showcase your property"
                  textStyle={styles.hintText}
                />
              </View>
            )}
          </Animated.View>

          {/* Basic Info Section */}
          <Animated.View style={[styles.section, section1AnimatedStyle]}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIconContainer}>
                <Icon
                  type="Ionicons"
                  name="document-text"
                  size={wp(5)}
                  color={COLORS.Accent}
                />
              </View>
              <CustomText
                text="Basic Information"
                textStyle={styles.sectionTitle}
              />
            </View>

            <AppInput
              label="Apartment Title*"
              placeholder="e.g. Sunny 2BR in Maadi"
              value={formData.title}
              onChangeText={t => handleInputChange('title', t)}
            />

            <View style={styles.inputSpacer} />

            <AppInput
              label="Description"
              placeholder="Describe your property in detail..."
              multiline
              numberOfLines={4}
              value={formData.description}
              onChangeText={t => handleInputChange('description', t)}
            />
          </Animated.View>

          {/* Pricing & Category */}
          <Animated.View style={[styles.section, section2AnimatedStyle]}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIconContainer}>
                <Icon
                  type="Ionicons"
                  name="cash"
                  size={wp(5)}
                  color={COLORS.Accent}
                />
              </View>
              <CustomText
                text="Pricing & Type"
                textStyle={styles.sectionTitle}
              />
            </View>

            <AppInput
              label="Price (EGP)*"
              placeholder="5000"
              keyboardType="numeric"
              value={formData.price}
              onChangeText={t => handleInputChange('price', t)}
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
              data={categoryData}
              value={formData.category}
              onChange={item => handleInputChange('category', item.value)}
              placeholder="Select property type"
            />
          </Animated.View>

          {/* Property Details */}
          <Animated.View style={[styles.section, section3AnimatedStyle]}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIconContainer}>
                <Icon
                  type="Ionicons"
                  name="home"
                  size={wp(5)}
                  color={COLORS.Accent}
                />
              </View>
              <CustomText
                text="Property Details"
                textStyle={styles.sectionTitle}
              />
            </View>

            <View style={styles.row}>
              <View style={styles.halfInput}>
                <View style={styles.inputLabelRow}>
                  <Icon
                    type="Ionicons"
                    name="bed"
                    size={wp(4)}
                    color={COLORS.Accent}
                  />
                  <CustomText text="Rooms" textStyle={styles.inputLabel} />
                </View>
                <AppInput
                  placeholder="3"
                  keyboardType="numeric"
                  value={formData.rooms}
                  onChangeText={t => handleInputChange('rooms', t)}
                />
              </View>
              <View style={styles.halfInput}>
                <View style={styles.inputLabelRow}>
                  <Icon
                    type="Ionicons"
                    name="resize"
                    size={wp(4)}
                    color={COLORS.Accent}
                  />
                  <CustomText text="Size (m²)" textStyle={styles.inputLabel} />
                </View>
                <AppInput
                  placeholder="120"
                  keyboardType="numeric"
                  value={formData.size}
                  onChangeText={t => handleInputChange('size', t)}
                />
              </View>
            </View>
          </Animated.View>

          {/* Contact & Location */}
          <Animated.View style={[styles.section, section4AnimatedStyle]}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIconContainer}>
                <Icon
                  type="Ionicons"
                  name="call"
                  size={wp(5)}
                  color={COLORS.Accent}
                />
              </View>
              <CustomText
                text="Contact & Location"
                textStyle={styles.sectionTitle}
              />
            </View>

            <AppInput
              label="Phone Number"
              placeholder="01xxxxxxxxx"
              keyboardType="phone-pad"
              value={formData.phone}
              onChangeText={t => handleInputChange('phone', t)}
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
              label="Location"
              placeholder="Address or Google Maps link"
              value={formData.location}
              onChangeText={t => handleInputChange('location', t)}
              leftIcon={
                <Icon
                  type="Ionicons"
                  name="location"
                  size={wp(4)}
                  color={COLORS.gray}
                />
              }
            />
          </Animated.View>

          {/* Submit Button */}
          <Animated.View style={submitButtonAnimatedStyle}>
            <Button
              text={loading ? 'Submitting...' : 'Submit Post'}
              onPress={handleSubmit}
              loading={loading}
              style={styles.submitBtn}
              leftIcon={
                !loading && (
                  <Icon
                    type="Ionicons"
                    name="checkmark-circle"
                    size={wp(5)}
                    color={COLORS.white}
                  />
                )
              }
            />
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </AppScreenContainer>
  );
};

export default AddPostScreen;
