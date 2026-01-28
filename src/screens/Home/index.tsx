import React, { useMemo, useState, useEffect, useRef } from 'react';
import {
  View,
  TouchableOpacity,
  FlatList,
  ScrollView,
} from 'react-native';
import { useNavigation, useScrollToTop } from '@react-navigation/native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withDelay,
} from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';

import styles from './styles';
import { COLORS } from '../../constants/COLORS';
import { wp, hp } from '../../constants/Dimensions';
import AppartmentCard from '../../components/AppartmentCard';
import CustomBottomSheet from '../../components/CustomBottomSheet';
import ScreenNames from '../../navigations/ScreenNames';
import CustomText from '../../components/CustomText';
import AppInput from '../../components/AppInput';
import {
  AppScreenContainer,
  Icon,
  CustomDropdown,
  Button,
  FastImg,
} from '../../components';
import { BusinessMan } from '../../assets';

const HomeScreen = () => {
  const navigation = useNavigation<any>();
  const { t } = useTranslation();
  const listRef = useRef<FlatList<any>>(null);

  useScrollToTop(listRef);
  const categories = useMemo(
    () => [
      { key: 'all', label: t('home.categories.all') },
      { key: 'rent', label: t('home.categories.rent') },
      { key: 'daily', label: t('home.categories.daily') },
      { key: 'monthly', label: t('home.categories.monthly') },
    ],
    [t]
  );
  const governorates = useMemo(
    () => [
      { label: t('locations.governorates.cairo'), value: 'cairo' },
      { label: t('locations.governorates.alexandria'), value: 'alexandria' },
      { label: t('locations.governorates.giza'), value: 'giza' },
      { label: t('locations.governorates.shubraElKheima'), value: 'shubra' },
      { label: t('locations.governorates.portSaid'), value: 'port-said' },
      { label: t('locations.governorates.suez'), value: 'suez' },
      { label: t('locations.governorates.luxor'), value: 'luxor' },
      { label: t('locations.governorates.aswan'), value: 'aswan' },
      { label: t('locations.governorates.mansoura'), value: 'mansoura' },
      { label: t('locations.governorates.tanta'), value: 'tanta' },
      { label: t('locations.governorates.ismailia'), value: 'ismailia' },
      { label: t('locations.governorates.damietta'), value: 'damietta' },
    ],
    [t]
  );
  const citiesMap = useMemo(
    () => ({
      cairo: [
        { label: t('locations.cities.maadi'), value: 'maadi' },
        { label: t('locations.cities.zamalek'), value: 'zamalek' },
        { label: t('locations.cities.nasrCity'), value: 'nasr-city' },
        { label: t('locations.cities.newCairo'), value: 'new-cairo' },
        { label: t('locations.cities.heliopolis'), value: 'heliopolis' },
        { label: t('locations.cities.sixthOctober'), value: '6th-october' },
        { label: t('locations.cities.dokki'), value: 'dokki' },
        { label: t('locations.cities.gardenCity'), value: 'garden-city' },
      ],
      alexandria: [
        { label: t('locations.cities.sidiBishr'), value: 'sidi-bishr' },
        { label: t('locations.cities.stanley'), value: 'stanley' },
        { label: t('locations.cities.gleem'), value: 'gleem' },
        { label: t('locations.cities.smouha'), value: 'smouha' },
        { label: t('locations.cities.miami'), value: 'miami' },
      ],
      giza: [
        { label: t('locations.cities.mohandessin'), value: 'mohandessin' },
        { label: t('locations.cities.agouza'), value: 'agouza' },
        { label: t('locations.cities.haram'), value: 'haram' },
        { label: t('locations.cities.faisal'), value: 'faisal' },
      ],
      default: [
        { label: t('locations.cities.cityCenter'), value: 'center' },
        { label: t('locations.cities.downtown'), value: 'downtown' },
      ],
    }),
    [t]
  );
  const regions = useMemo(
    () => [
      { label: t('locations.regions.urban'), value: 'urban' },
      { label: t('locations.regions.suburban'), value: 'suburban' },
      { label: t('locations.regions.countryside'), value: 'countryside' },
      { label: t('locations.regions.coastal'), value: 'coastal' },
    ],
    [t]
  );
  const mockApartments = useMemo(
    () => [
      {
        id: '1',
        title: t('home.mockApartments.luxuryCairo.title'),
        price: t('home.mockApartments.luxuryCairo.price'),
        location: t('home.mockApartments.luxuryCairo.location'),
        description: t('home.mockApartments.luxuryCairo.description'),
        rooms: 3,
        rating: 4.8,
        image: {
          uri: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
        },
      },
      {
        id: '2',
        title: t('home.mockApartments.modernStudio.title'),
        price: t('home.mockApartments.modernStudio.price'),
        location: t('home.mockApartments.modernStudio.location'),
        description: t('home.mockApartments.modernStudio.description'),
        rooms: 1,
        rating: 4.5,
        image: {
          uri: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
        },
      },
      {
        id: '3',
        title: t('home.mockApartments.seaViewVilla.title'),
        price: t('home.mockApartments.seaViewVilla.price'),
        location: t('home.mockApartments.seaViewVilla.location'),
        description: t('home.mockApartments.seaViewVilla.description'),
        rooms: 5,
        rating: 4.9,
        image: {
          uri: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
        },
      },
    ],
    [t]
  );
  const [activeCategory, setActiveCategory] = useState(0);
  const [filterOpen, setFilterOpen] = useState(false);

  // Filter state
  const [filters, setFilters] = useState({
    country: 'egypt',
    governate: '',
    city: '',
    region: '',
    keywords: '',
  });
  const [availableCities, setAvailableCities] = useState<
    Array<{ label: string; value: string }>
  >([]);

  // Animation values for header
  const headerOpacity = useSharedValue(0);
  const headerTranslateY = useSharedValue(-20);
  const searchOpacity = useSharedValue(0);
  const searchScale = useSharedValue(0.9);

  // Filter animation values
  const filterOpacity = useSharedValue(0);
  const filterScale = useSharedValue(0.95);

  // Initialize animations on mount
  useEffect(() => {
    headerOpacity.value = withTiming(1, { duration: 600 });
    headerTranslateY.value = withSpring(0, { damping: 15, stiffness: 100 });
    searchOpacity.value = withDelay(200, withTiming(1, { duration: 500 }));
    searchScale.value = withDelay(
      200,
      withSpring(1, { damping: 12, stiffness: 100 }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Animate filter when opened
  useEffect(() => {
    if (filterOpen) {
      filterOpacity.value = withTiming(1, { duration: 300 });
      filterScale.value = withSpring(1, { damping: 12, stiffness: 100 });
    } else {
      filterOpacity.value = 0;
      filterScale.value = 0.95;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterOpen]);

  // Animated styles for header
  const headerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: headerOpacity.value,
    transform: [{ translateY: headerTranslateY.value }],
  }));

  const searchAnimatedStyle = useAnimatedStyle(() => ({
    opacity: searchOpacity.value,
    transform: [{ scale: searchScale.value }],
  }));

  const filterAnimatedStyle = useAnimatedStyle(() => ({
    opacity: filterOpacity.value,
    transform: [{ scale: filterScale.value }],
  }));

  // Filter handlers
  const handleGovernateChange = (item: { label: string; value: string }) => {
    setFilters({ ...filters, governate: item.value, city: '' });
    const cities = citiesMap[item.value] || citiesMap.default;
    setAvailableCities(cities);
  };

  const handleApplyFilters = () => {
    console.log('Applied filters:', filters);
    setFilterOpen(false);
    // Apply filters logic here
  };

  const handleResetFilters = () => {
    const resetFilters = {
      country: 'egypt',
      governate: '',
      city: '',
      region: '',
      keywords: '',
    };
    setFilters(resetFilters);
    setAvailableCities([]);
    console.log('Filters reset');
  };

  // Header Component
  const renderHeader = () => (
    <Animated.View style={[styles.headerContainer, headerAnimatedStyle]}>
      <View style={styles.topRow}>
        <View>
          <CustomText text={t('home.welcomeBack')} textStyle={styles.greetingText} />
          <CustomText text="Abdullah" textStyle={styles.userName} />
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate(ScreenNames.Profile)}
          activeOpacity={0.8}
        >
          <Animated.View style={styles.avatarContainer}>
            <FastImg source={BusinessMan} style={styles.avatar} resizeMode="cover" />
            <View style={styles.avatarBadge} />
          </Animated.View>
        </TouchableOpacity>
      </View>

      {/* Small Modern Search & Filter */}
      <Animated.View style={[styles.searchRow, searchAnimatedStyle]}>
        <AppInput
          appInputStyle={styles.compactSearchContainer}
          containerStyle={styles.compactSearchInputBox}
          placeholder={t('home.searchPlaceholder')}
          placeholderTextColor={COLORS.gray}
          leftIcon={<Icon name="search-web" type="MaterialCommunityIcons" />}
        />

        {/* Filter Button */}
        <TouchableOpacity
          style={styles.filterBtn}
          onPress={() => setFilterOpen(true)}
          activeOpacity={0.8}
        >
          <Icon
            name="tune"
            type="MaterialIcons"
            size={wp(5.5)}
            color={COLORS.white}
          />
        </TouchableOpacity>
      </Animated.View>

      {/* Categories */}
      <View style={styles.categoriesContainer}>
        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsContainer}
          keyExtractor={item => item.key}
          renderItem={({ item, index }) => {
            const isActive = activeCategory === index;
            return (
              <CategoryChip
                item={item}
                index={index}
                isActive={isActive}
                onPress={() => setActiveCategory(index)}
              />
            );
          }}
        />
      </View>
    </Animated.View>
  );

  return (
    <AppScreenContainer>
      <Animated.FlatList
        ref={listRef}
        data={mockApartments}
        keyExtractor={item => item.id}
        ListHeaderComponent={renderHeader()}
        renderItem={({ item, index }) => (
          <AnimatedCardWrapper index={index}>
            <AppartmentCard
              name={item.title}
              price={item.price}
              location={item.location}
              images={[item.image.uri]}
              viewsnumber={item.rating.toString()}
              interestsnumber={item.rooms.toString()}
              onPress={() => {
                navigation.navigate(ScreenNames.PostDetails, {
                  post: {
                    id: item.id,
                    title: item.title,
                    price: item.price,
                    location: item.location,
                    rooms: item.rooms,
                    size: '120 m²',
                    description: item.description,
                    images: [item.image.uri],
                    rating: item.rating,
                    views: Math.floor(item.rating * 250),
                    phone: '01234567890',
                    category: t('property.categories.forRent'),
                  },
                });
              }}
            />
          </AnimatedCardWrapper>
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      <CustomBottomSheet
        isOpen={filterOpen}
        onClose={() => setFilterOpen(false)}
        height={hp(85)}
      >
        <Animated.View style={filterAnimatedStyle}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.filterScrollContent}
          >
            {/* Header */}
            <View style={styles.filterHeader}>
              <View style={styles.filterHeaderLeft}>
                <View style={styles.filterHeaderIconContainer}>
                  <Icon
                    type="Ionicons"
                    name="filter"
                    size={wp(6)}
                    color={COLORS.Accent}
                  />
                </View>
                <CustomText
                  text={t('filters.title')}
                  textStyle={styles.filterHeaderTitle}
                />
              </View>
              <TouchableOpacity
                onPress={handleResetFilters}
                activeOpacity={0.7}
              >
                <View style={styles.filterResetButton}>
                  <Icon
                    type="Ionicons"
                    name="refresh-outline"
                    size={wp(5)}
                    color={COLORS.primary}
                  />
                  <CustomText text={t('common.reset')} textStyle={styles.filterResetText} />
                </View>
              </TouchableOpacity>
            </View>

            {/* Country - Disabled */}
            <View style={styles.filterSection}>
              <View style={styles.filterSectionHeader}>
                <Icon
                  type="Ionicons"
                  name="flag-outline"
                  size={wp(5)}
                  color={COLORS.Accent}
                />
                <CustomText
                  text={t('common.country')}
                  textStyle={styles.filterSectionTitle}
                />
              </View>
              <View style={styles.filterDisabledInput}>
                <CustomText
                  text={t('common.egypt')}
                  textStyle={styles.filterDisabledText}
                />
                <Icon
                  type="Ionicons"
                  name="lock-closed"
                  size={wp(4)}
                  color={COLORS.gray}
                />
              </View>
            </View>

            {/* Governate */}
            <View style={styles.filterSection}>
              <View style={styles.filterSectionHeader}>
                <Icon
                  type="Ionicons"
                  name="location-outline"
                  size={wp(5)}
                  color={COLORS.Accent}
                />
                <CustomText
                  text={t('common.governorate')}
                  textStyle={styles.filterSectionTitle}
                />
              </View>
              <CustomDropdown
                data={governorates}
                value={filters.governate}
                onChange={handleGovernateChange}
                placeholder={t('filters.selectGovernorate')}
                searchable
              />
            </View>

            {/* City */}
            <View style={styles.filterSection}>
              <View style={styles.filterSectionHeader}>
                <Icon
                  type="Ionicons"
                  name="business-outline"
                  size={wp(5)}
                  color={COLORS.Accent}
                />
                <CustomText text={t('common.city')} textStyle={styles.filterSectionTitle} />
              </View>
              <CustomDropdown
                data={availableCities}
                value={filters.city}
                onChange={item => setFilters({ ...filters, city: item.value })}
                placeholder={
                  filters.governate
                    ? t('filters.selectCity')
                    : t('filters.selectGovernorateFirst')
                }
                disabled={!filters.governate}
                searchable
              />
            </View>

            {/* Region/Countryside */}
            <View style={styles.filterSection}>
              <View style={styles.filterSectionHeader}>
                <Icon
                  type="Ionicons"
                  name="map-outline"
                  size={wp(5)}
                  color={COLORS.Accent}
                />
                <CustomText
                  text={t('common.regionType')}
                  textStyle={styles.filterSectionTitle}
                />
              </View>
              <CustomDropdown
                data={regions}
                value={filters.region}
                onChange={item =>
                  setFilters({ ...filters, region: item.value })
                }
                placeholder={t('filters.selectRegionType')}
              />
            </View>

            {/* Keywords */}
            <View style={styles.filterSection}>
              <View style={styles.filterSectionHeader}>
                <Icon
                  type="Ionicons"
                  name="search-outline"
                  size={wp(5)}
                  color={COLORS.Accent}
                />
                <CustomText
                  text={t('common.keywords')}
                  textStyle={styles.filterSectionTitle}
                />
              </View>
              <AppInput
                placeholder={t('filters.keywordsPlaceholder')}
                value={filters.keywords}
                onChangeText={text =>
                  setFilters({ ...filters, keywords: text })
                }
                leftIcon={
                  <Icon
                    type="Ionicons"
                    name="search"
                    size={wp(4)}
                    color={COLORS.gray}
                  />
                }
              />
            </View>

            {/* Action Buttons */}
            <View style={styles.filterActionButtons}>
              <Button
                text={t('common.resetFilters')}
                onPress={handleResetFilters}
                secondry
                style={styles.filterResetFilterButton}
                buttonTextStyle={styles.filterResetFilterButtonText}
              />
              <Button
                text={t('common.applyFilters')}
                onPress={handleApplyFilters}
                style={styles.filterApplyButton}
                buttonTextStyle={styles.filterApplyButtonText}
                leftIcon={
                  <Icon
                    type="Ionicons"
                    name="checkmark-circle"
                    size={wp(5)}
                    color={COLORS.white}
                  />
                }
              />
            </View>
          </ScrollView>
        </Animated.View>
      </CustomBottomSheet>
    </AppScreenContainer>
  );
};

// Animated Card Wrapper Component - Fixes disappearing animation issue
const AnimatedCardWrapper = ({
  children,
  index,
}: {
  children: React.ReactNode;
  index: number;
}) => {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(50);
  const scale = useSharedValue(0.9);

  useEffect(() => {
    // Staggered animation - each card appears with delay
    const delay = index * 100;
    opacity.value = withDelay(delay, withTiming(1, { duration: 600 }));
    translateY.value = withDelay(
      delay,
      withSpring(0, { damping: 15, stiffness: 100 }),
    );
    scale.value = withDelay(
      delay,
      withSpring(1, { damping: 12, stiffness: 100 }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
  }));

  return <Animated.View style={animatedStyle}>{children}</Animated.View>;
};

// Animated Category Chip Component
const CategoryChip = ({
  item,
  index,
  isActive,
  onPress,
}: {
  item: { key: string; label: string };
  index: number;
  isActive: boolean;
  onPress: () => void;
}) => {
  const scale = useSharedValue(1);
  const chipOpacity = useSharedValue(0);
  const chipTranslateX = useSharedValue(-20);

  useEffect(() => {
    const delay = 300 + index * 50;
    chipOpacity.value = withDelay(delay, withTiming(1, { duration: 400 }));
    chipTranslateX.value = withDelay(
      delay,
      withSpring(0, { damping: 12, stiffness: 100 }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePressIn = () => {
    scale.value = withSpring(0.95, { damping: 10, stiffness: 200 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 10, stiffness: 200 });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: chipOpacity.value,
    transform: [{ translateX: chipTranslateX.value }, { scale: scale.value }],
  }));

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={1}
    >
      <Animated.View
        style={[styles.chip, isActive && styles.activeChip, animatedStyle]}
      >
        <CustomText
          text={item.label}
          textStyle={[styles.chipText, isActive && styles.activeChipText]}
        />
      </Animated.View>
    </TouchableOpacity>
  );
};

export default HomeScreen;
