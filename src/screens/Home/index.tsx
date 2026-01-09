import React, { useState, useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  FlatList,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withDelay,
} from 'react-native-reanimated';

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
} from '../../components';

// Mock Data
const MOCK_APARTMENTS = [
  {
    id: '1',
    title: 'Luxury Apartment in Cairo',
    price: '15,000 EGP',
    location: 'Maadi, Cairo',
    rooms: 3,
    rating: 4.8,
    image: {
      uri: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
    },
  },
  {
    id: '2',
    title: 'Modern Studio',
    price: '8,000 EGP',
    location: 'Nasr City, Cairo',
    rooms: 1,
    rating: 4.5,
    image: {
      uri: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
    },
  },
  {
    id: '3',
    title: 'Sea View Villa',
    price: '25,000 EGP',
    location: 'Alexandria',
    rooms: 5,
    rating: 4.9,
    image: {
      uri: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
    },
  },
];

const CATEGORIES = ['All', 'Rent', 'Daily', 'Monthly'];

// Filter data
const GOVERNATES = [
  { label: 'Cairo', value: 'cairo' },
  { label: 'Alexandria', value: 'alexandria' },
  { label: 'Giza', value: 'giza' },
  { label: 'Shubra El Kheima', value: 'shubra' },
  { label: 'Port Said', value: 'port-said' },
  { label: 'Suez', value: 'suez' },
  { label: 'Luxor', value: 'luxor' },
  { label: 'Aswan', value: 'aswan' },
  { label: 'Mansoura', value: 'mansoura' },
  { label: 'Tanta', value: 'tanta' },
  { label: 'Ismailia', value: 'ismailia' },
  { label: 'Damietta', value: 'damietta' },
];

const CITIES: { [key: string]: Array<{ label: string; value: string }> } = {
  cairo: [
    { label: 'Maadi', value: 'maadi' },
    { label: 'Zamalek', value: 'zamalek' },
    { label: 'Nasr City', value: 'nasr-city' },
    { label: 'New Cairo', value: 'new-cairo' },
    { label: 'Heliopolis', value: 'heliopolis' },
    { label: '6th October', value: '6th-october' },
    { label: 'Dokki', value: 'dokki' },
    { label: 'Garden City', value: 'garden-city' },
  ],
  alexandria: [
    { label: 'Sidi Bishr', value: 'sidi-bishr' },
    { label: 'Stanley', value: 'stanley' },
    { label: 'Gleem', value: 'gleem' },
    { label: 'Smouha', value: 'smouha' },
    { label: 'Miami', value: 'miami' },
  ],
  giza: [
    { label: 'Mohandessin', value: 'mohandessin' },
    { label: 'Agouza', value: 'agouza' },
    { label: 'Haram', value: 'haram' },
    { label: 'Faisal', value: 'faisal' },
  ],
  default: [
    { label: 'City Center', value: 'center' },
    { label: 'Downtown', value: 'downtown' },
  ],
};

const REGIONS = [
  { label: 'Urban', value: 'urban' },
  { label: 'Suburban', value: 'suburban' },
  { label: 'Countryside', value: 'countryside' },
  { label: 'Coastal', value: 'coastal' },
];

const HomeScreen = () => {
  const navigation = useNavigation<any>();
  const [activeCategory, setActiveCategory] = useState(0);
  const [filterOpen, setFilterOpen] = useState(false);

  // Filter state
  const [filters, setFilters] = useState({
    country: 'Egypt',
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
    const cities = CITIES[item.value] || CITIES.default;
    setAvailableCities(cities);
  };

  const handleApplyFilters = () => {
    console.log('Applied filters:', filters);
    setFilterOpen(false);
    // Apply filters logic here
  };

  const handleResetFilters = () => {
    const resetFilters = {
      country: 'Egypt',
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
          <CustomText text="Welcome back," textStyle={styles.greetingText} />
          <CustomText text="Abdullah" textStyle={styles.userName} />
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate(ScreenNames.Profile)}
          activeOpacity={0.8}
        >
          <Animated.View style={styles.avatarContainer}>
            <Image
              source={{ uri: 'https://via.placeholder.com/150' }}
              style={styles.avatar}
            />
            <View style={styles.avatarBadge} />
          </Animated.View>
        </TouchableOpacity>
      </View>

      {/* Small Modern Search & Filter */}
      <Animated.View style={[styles.searchRow, searchAnimatedStyle]}>
        <AppInput
          appInputStyle={styles.compactSearchContainer}
          containerStyle={styles.compactSearchInputBox}
          placeholder="Search location..."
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
          data={CATEGORIES}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsContainer}
          keyExtractor={item => item}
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
        data={MOCK_APARTMENTS}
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
                    description:
                      'Beautiful modern apartment with stunning views. Fully furnished with high-end amenities. Located in a prime area with easy access to shopping centers and transportation.',
                    images: [item.image.uri],
                    rating: item.rating,
                    views: Math.floor(item.rating * 250),
                    phone: '01234567890',
                    category: 'For Rent',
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
                  text="Filter Properties"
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
                  <CustomText text="Reset" textStyle={styles.filterResetText} />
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
                  text="Country"
                  textStyle={styles.filterSectionTitle}
                />
              </View>
              <View style={styles.filterDisabledInput}>
                <CustomText
                  text="Egypt"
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
                  text="Governate"
                  textStyle={styles.filterSectionTitle}
                />
              </View>
              <CustomDropdown
                data={GOVERNATES}
                value={filters.governate}
                onChange={handleGovernateChange}
                placeholder="Select Governate"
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
                <CustomText text="City" textStyle={styles.filterSectionTitle} />
              </View>
              <CustomDropdown
                data={availableCities}
                value={filters.city}
                onChange={item => setFilters({ ...filters, city: item.value })}
                placeholder={
                  filters.governate ? 'Select City' : 'Select Governate first'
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
                  text="Region Type"
                  textStyle={styles.filterSectionTitle}
                />
              </View>
              <CustomDropdown
                data={REGIONS}
                value={filters.region}
                onChange={item =>
                  setFilters({ ...filters, region: item.value })
                }
                placeholder="Select Region Type"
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
                  text="Keywords"
                  textStyle={styles.filterSectionTitle}
                />
              </View>
              <AppInput
                placeholder="e.g. beach, pool, furnished..."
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
                text="Reset Filters"
                onPress={handleResetFilters}
                secondry
                style={styles.filterResetFilterButton}
                buttonTextStyle={styles.filterResetFilterButtonText}
              />
              <Button
                text="Apply Filters"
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
  item: string;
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
          text={item}
          textStyle={[styles.chipText, isActive && styles.activeChipText]}
        />
      </Animated.View>
    </TouchableOpacity>
  );
};

export default HomeScreen;
