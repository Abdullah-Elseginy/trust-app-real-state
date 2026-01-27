import React, { useEffect } from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import FastImg from '../FastImg';
import { CaroselComponent, CustomText, Icon } from '../index';
import { styles } from './styles';
import { hp, wp } from '../../constants';
import { COLORS } from '../../constants/COLORS';

interface AppartCardProps {
  name: string;
  location: string;
  price: string;
  images: string[];
  viewsnumber: string;
  interestsnumber: string;
  onPress?: () => void;
  onSave?: () => void;
}

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

const AppartCard = ({
  name,
  location,
  price,
  images,
  viewsnumber,
  interestsnumber,
  onPress,
  onSave
}: AppartCardProps) => {
  const { t } = useTranslation();
  // Persistent animation values - won't disappear after animation
  const cardScale = useSharedValue(1);
  const saveButtonScale = useSharedValue(1);
  const saveButtonRotation = useSharedValue(0);
  const imageOpacity = useSharedValue(1);
  const contentOpacity = useSharedValue(1);
  const [isSaved, setIsSaved] = React.useState(false);

  // Initialize card with visible state (persistent)
  useEffect(() => {
    // Set initial values to visible state immediately
    imageOpacity.value = 1;
    contentOpacity.value = 1;
  }, []);

  const handlePressIn = () => {
    cardScale.value = withSpring(0.98, { damping: 15, stiffness: 300 });
  };

  const handlePressOut = () => {
    cardScale.value = withSpring(1, { damping: 15, stiffness: 300 });
  };

  const handleSavePress = () => {
    setIsSaved(!isSaved);
    saveButtonScale.value = withSpring(0.8, { damping: 10 }, () => {
      saveButtonScale.value = withSpring(1, { damping: 10 });
    });
    saveButtonRotation.value = withSpring(isSaved ? 0 : 360, { damping: 12 });
  };

  // Animated styles - these persist and don't disappear
  const cardAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cardScale.value }],
  }));

  const saveButtonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: saveButtonScale.value },
      { rotate: `${saveButtonRotation.value}deg` },
    ],
  }));

  const imageAnimatedStyle = useAnimatedStyle(() => ({
    opacity: imageOpacity.value,
  }));

  const contentAnimatedStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
  }));

  return (
    <AnimatedTouchableOpacity
      activeOpacity={1}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.cardContainer, cardAnimatedStyle]}
    >
      {/* Floating Save Button with Animation */}
      <Animated.View style={[styles.floatingSaveBtn, saveButtonAnimatedStyle]}>
        <TouchableOpacity
          onPress={handleSavePress}
          activeOpacity={0.8}
          style={styles.saveButtonInner}
        >
          <Icon
            type="Ionicons"
            name={isSaved ? "bookmark" : "bookmark-outline"}
            size={wp(5.5)}
            color={isSaved ? COLORS.primary : COLORS.primary}
          />
        </TouchableOpacity>
      </Animated.View>

      {/* Image Carousel with Gradient Overlay */}
      <Animated.View style={[styles.imageContainer, imageAnimatedStyle]}>
        <CaroselComponent
          data={images}
          height={hp(30)}
          autoplay={false}
          loop={false}
          scrollAnimationDuration={800}
          renderItem={({ item }: any) => (
            <FastImg source={item} style={styles.image} resizeMode="cover" />
          )}
        />
        <View style={styles.imageGradient} />
      </Animated.View>

      {/* Content with persistent opacity */}
      <Animated.View style={[styles.contentContainer, contentAnimatedStyle]}>
        {/* Title Row */}
        <View style={styles.headerRow}>
          <CustomText text={name} textStyle={styles.nameText} numberOfLines={2} />
        </View>

        {/* Location Row */}
        <View style={styles.locationRow}>
          <Icon type="Ionicons" name="location-sharp" size={wp(4.2)} color={COLORS.primary} />
          <CustomText text={location} textStyle={styles.locationText} numberOfLines={1} />
        </View>

        {/* Footer: Price & Stats */}
        <View style={styles.footerRow}>
          <View style={styles.priceContainer}>
            <CustomText text={price} textStyle={styles.priceText} />
            <Text style={styles.perMonthText}>{t('common.perMonth')}</Text>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Icon type="Ionicons" name="eye" size={wp(4.5)} color={COLORS.gray} />
              <Text style={styles.statText}>{viewsnumber}</Text>
            </View>
            <View style={styles.statItem}>
              <Icon type="Ionicons" name="star" size={wp(4.5)} color={COLORS.yellow} />
              <Text style={styles.statText}>{interestsnumber}</Text>
            </View>
          </View>
        </View>
      </Animated.View>
    </AnimatedTouchableOpacity>
  );
};

export default React.memo(AppartCard);
