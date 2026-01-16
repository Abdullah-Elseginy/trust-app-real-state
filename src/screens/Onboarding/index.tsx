import React, { useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  StatusBar,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import { styles } from './styles';
import { Button, CustomText } from '../../components';
import { Im1, Im2, Im3 } from '../../assets';
import ScreenNames from '../../navigations/ScreenNames';
import { COLORS } from '../../constants';

const { width: CARD_WIDTH } = Dimensions.get('window');

const slides = [
  {
    key: 'discover',
    title: 'Discover places that fit you',
    subtitle: 'Explore verified apartments with clear pricing and real photos.',
    image: Im1,
  },
  {
    key: 'save',
    title: 'Save, compare, and decide',
    subtitle: 'Shortlist the best options and share them with family.',
    image: Im2,
  },
  {
    key: 'list',
    title: 'List in minutes',
    subtitle: 'Owners can publish listings fast and reach real renters.',
    image: Im3,
  },
];

const OnboardingScreen = () => {
  const navigation = useNavigation<any>();
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    if (activeIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: activeIndex + 1 });
      return;
    }
    navigation.replace(ScreenNames.AuthStack);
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

      <View style={styles.headerRow}>
        <CustomText text="TRUST" textStyle={styles.brandText} />
        <TouchableOpacity onPress={handleSkip} activeOpacity={0.7}>
          <CustomText text="Skip" textStyle={styles.skipText} />
        </TouchableOpacity>
      </View>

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
          const scale = scrollX.interpolate({
            inputRange,
            outputRange: [0.92, 1, 0.92],
            extrapolate: 'clamp',
          });
          const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.6, 1, 0.6],
            extrapolate: 'clamp',
          });

          return (
            <Animated.View style={[styles.slide, { opacity }]}>
              <CustomText
                text={`Step ${index + 1} of ${slides.length}`}
                textStyle={styles.stepBadge}
              />
              <Animated.View style={[styles.imageCard, { transform: [{ scale }] }]}>
                <Image source={item.image} style={styles.image} resizeMode="cover" />
              </Animated.View>
              <CustomText text={item.title} textStyle={styles.title} />
              <CustomText text={item.subtitle} textStyle={styles.subtitle} />
            </Animated.View>
          );
        }}
      />

      <View style={styles.footer}>
        <View style={styles.pagination}>
          {slides.map((_, index) => {
            const inputRange = [
              (index - 1) * CARD_WIDTH,
              index * CARD_WIDTH,
              (index + 1) * CARD_WIDTH,
            ];
            const dotWidth = scrollX.interpolate({
              inputRange,
              outputRange: [8, 24, 8],
              extrapolate: 'clamp',
            });

            return (
              <Animated.View key={`dot-${index}`} style={[styles.dot, { width: dotWidth }]} />
            );
          })}
        </View>

        <View style={styles.actionsRow}>
          <Button
            text="Back"
            onPress={() => flatListRef.current?.scrollToIndex({ index: activeIndex - 1 })}
            secondry
            isDisapled={activeIndex === 0}
            disabledBGColor="transparent"
            disabledColor={COLORS.gray}
            style={[styles.secondaryButton, activeIndex === 0 && styles.secondaryButtonDisabled]}
            buttonTextStyle={styles.secondaryButtonText}
          />
          <Button
            text={activeIndex === slides.length - 1 ? 'Get Started' : 'Next'}
            onPress={handleNext}
            style={styles.primaryButton}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default OnboardingScreen;
