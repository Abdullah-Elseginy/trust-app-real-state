import React, { useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  FlatList,
  I18nManager,
  StatusBar,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

import { styles } from './styles';
import { Button, CustomText, FastImg } from '../../components';
import { Im1, Im2, Im3 } from '../../assets';
import ScreenNames from '../../navigations/ScreenNames';
import { COLORS } from '../../constants';

const { width: CARD_WIDTH } = Dimensions.get('window');

const slides = [
  { key: 'discover', image: Im1 },
  { key: 'save', image: Im2 },
  { key: 'list', image: Im3 },
];

const OnboardingScreen = () => {
  const navigation = useNavigation<any>();
  const { t } = useTranslation();
  const flatListRef = useRef<FlatList>(null);

  const scrollX = useRef(new Animated.Value(0)).current;
  const [activeIndex, setActiveIndex] = useState(0);
  const isRTL = I18nManager.isRTL;
  const effectiveScrollX = isRTL ? Animated.multiply(scrollX, -1) : scrollX;

  const handleNext = () => {
    if (activeIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: activeIndex + 1,
        animated: true,
      });
      return;
    }
    navigation.replace(ScreenNames.AuthStack);
  };

  const handleBack = () => {
    if (activeIndex > 0) {
      flatListRef.current?.scrollToIndex({
        index: activeIndex - 1,
        animated: true,
      });
    }
  };

  const handleSkip = () => {
    navigation.replace(ScreenNames.AuthStack);
  };

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems?.length) {
      setActiveIndex(viewableItems[0].index ?? 0);
    }
  }).current;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.headerRow}>
        <CustomText text={t('common.appName')} textStyle={styles.brandText} />
        <TouchableOpacity onPress={handleSkip} activeOpacity={0.7}>
          <CustomText text={t('common.skip')} textStyle={styles.skipText} />
        </TouchableOpacity>
      </View>

      {/* Slides */}
      <Animated.FlatList
        ref={flatListRef}
        data={slides}
        keyExtractor={item => item.key}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        renderItem={({ item, index }) => {
          const inputRange = [
            (index - 1) * CARD_WIDTH,
            index * CARD_WIDTH,
            (index + 1) * CARD_WIDTH,
          ];

          const scale = effectiveScrollX.interpolate({
            inputRange,
            outputRange: [0.96, 1, 0.96],
            extrapolate: 'clamp',
          });

          const opacity = index === activeIndex ? 1 : 0.65;

          return (
            <Animated.View style={[styles.slide, { opacity }]}>
              <CustomText
                text={t('onboarding.step', {
                  current: index + 1,
                  total: slides.length,
                })}
                textStyle={styles.stepBadge}
              />

              <Animated.View
                style={[
                  styles.imageCard,
                  { transform: [{ scale }] },
                ]}
              >
                <FastImg source={item.image} style={styles.image} resizeMode="cover" />
              </Animated.View>

              <CustomText
                text={t(`onboarding.slides.${item.key}.title`)}
                textStyle={styles.title}
              />
              <CustomText
                text={t(`onboarding.slides.${item.key}.subtitle`)}
                textStyle={styles.subtitle}
              />
            </Animated.View>
          );
        }}
      />

      {/* Footer */}
      <View style={styles.footer}>
        {/* Pagination */}
        <View style={styles.pagination}>
          {slides.map((_, index) => (
            <View
              key={`dot-${index}`}
              style={[
                styles.dot,
                {
                  width: index === activeIndex ? 24 : 8,
                  opacity: index === activeIndex ? 1 : 0.4,
                },
              ]}
            />
          ))}
        </View>

        {/* Actions */}
        <View style={styles.actionsRow}>
          <Button
            text={t('common.back')}
            onPress={handleBack}
            secondry
            isDisapled={activeIndex === 0}
            disabledBGColor="transparent"
            disabledColor={COLORS.gray}
            style={[
              styles.secondaryButton,
              activeIndex === 0 && styles.secondaryButtonDisabled,
            ]}
            buttonTextStyle={styles.secondaryButtonText}
          />

          <Button
            text={
              activeIndex === slides.length - 1
                ? t('onboarding.getStarted')
                : t('common.next')
            }
            onPress={handleNext}
            style={styles.primaryButton}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default OnboardingScreen;
