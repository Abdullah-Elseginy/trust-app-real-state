import React, { useState } from 'react';
import { View, ScrollView, TouchableOpacity } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import CustomText from '../CustomText';
import CustomDropdown from '../CustomDropdown';
import AppInput from '../AppInput';
import Button from '../Button';
import Icon from '../Icon';
import { COLORS } from '../../constants/COLORS';
import { wp } from '../../constants/Dimensions';
import { styles } from './styles';

interface FilterData {
  country: string;
  governate: string;
  city: string;
  region: string;
  keywords: string;
}

interface FilterBottomSheetProps {
  onApply: (filters: FilterData) => void;
  onReset: () => void;
}

// Mock data for Egypt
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

const FilterBottomSheet: React.FC<FilterBottomSheetProps> = ({
  onApply,
  onReset,
}) => {
  const [filters, setFilters] = useState<FilterData>({
    country: 'Egypt',
    governate: '',
    city: '',
    region: '',
    keywords: '',
  });

  const [availableCities, setAvailableCities] = useState<
    Array<{ label: string; value: string }>
  >([]);

  // Animation values
  const containerOpacity = useSharedValue(0);
  const containerScale = useSharedValue(0.95);

  React.useEffect(() => {
    containerOpacity.value = withTiming(1, { duration: 300 });
    containerScale.value = withSpring(1, { damping: 12, stiffness: 100 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: containerOpacity.value,
    transform: [{ scale: containerScale.value }],
  }));

  const handleGovernateChange = (item: { label: string; value: string }) => {
    setFilters({ ...filters, governate: item.value, city: '' });
    const cities = CITIES[item.value] || CITIES.default;
    setAvailableCities(cities);
  };

  const handleApply = () => {
    onApply(filters);
  };

  const handleReset = () => {
    const resetFilters: FilterData = {
      country: 'Egypt',
      governate: '',
      city: '',
      region: '',
      keywords: '',
    };
    setFilters(resetFilters);
    setAvailableCities([]);
    onReset();
  };

  return (
    <View style={styles.wrapper}>
      <Animated.View style={animatedStyle}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <View style={styles.headerIconContainer}>
                <Icon
                  type="Ionicons"
                  name="filter"
                  size={wp(6)}
                  color={COLORS.Accent}
                />
              </View>
              <CustomText
                text="Filter Properties"
                textStyle={styles.headerTitle}
              />
            </View>
            <TouchableOpacity onPress={handleReset} activeOpacity={0.7}>
              <View style={styles.resetButton}>
                <Icon
                  type="Ionicons"
                  name="refresh-outline"
                  size={wp(5)}
                  color={COLORS.primary}
                />
                <CustomText text="Reset" textStyle={styles.resetText} />
              </View>
            </TouchableOpacity>
          </View>

          {/* Country - Disabled */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Icon
                type="Ionicons"
                name="flag-outline"
                size={wp(5)}
                color={COLORS.Accent}
              />
              <CustomText text="Country" textStyle={styles.sectionTitle} />
            </View>
            <View style={styles.disabledInput}>
              <CustomText text="Egypt" textStyle={styles.disabledText} />
              <Icon
                type="Ionicons"
                name="lock-closed"
                size={wp(4)}
                color={COLORS.gray}
              />
            </View>
          </View>

          {/* Governate */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Icon
                type="Ionicons"
                name="location-outline"
                size={wp(5)}
                color={COLORS.Accent}
              />
              <CustomText text="Governate" textStyle={styles.sectionTitle} />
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
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Icon
                type="Ionicons"
                name="business-outline"
                size={wp(5)}
                color={COLORS.Accent}
              />
              <CustomText text="City" textStyle={styles.sectionTitle} />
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
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Icon
                type="Ionicons"
                name="map-outline"
                size={wp(5)}
                color={COLORS.Accent}
              />
              <CustomText text="Region Type" textStyle={styles.sectionTitle} />
            </View>
            <CustomDropdown
              data={REGIONS}
              value={filters.region}
              onChange={item => setFilters({ ...filters, region: item.value })}
              placeholder="Select Region Type"
            />
          </View>

          {/* Keywords */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Icon
                type="Ionicons"
                name="search-outline"
                size={wp(5)}
                color={COLORS.Accent}
              />
              <CustomText text="Keywords" textStyle={styles.sectionTitle} />
            </View>
            <AppInput
              placeholder="e.g. beach, pool, furnished..."
              value={filters.keywords}
              onChangeText={text => setFilters({ ...filters, keywords: text })}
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
          <View style={styles.actionButtons}>
            <Button
              text="Reset Filters"
              onPress={handleReset}
              secondry
              style={styles.resetFilterButton}
              buttonTextStyle={styles.resetFilterButtonText}
            />
            <Button
              text="Apply Filters"
              onPress={handleApply}
              style={styles.applyButton}
              buttonTextStyle={styles.applyButtonText}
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
    </View>
  );
};

export default FilterBottomSheet;
