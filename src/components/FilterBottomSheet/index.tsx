import React, { useMemo, useState } from 'react';
import { View, ScrollView, TouchableOpacity } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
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

const FilterBottomSheet: React.FC<FilterBottomSheetProps> = ({
  onApply,
  onReset,
}) => {
  const { t } = useTranslation();
  const [filters, setFilters] = useState<FilterData>({
    country: 'egypt',
    governate: '',
    city: '',
    region: '',
    keywords: '',
  });

  const [availableCities, setAvailableCities] = useState<
    Array<{ label: string; value: string }>
  >([]);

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
    const cities = citiesMap[item.value] || citiesMap.default;
    setAvailableCities(cities);
  };

  const handleApply = () => {
    onApply(filters);
  };

  const handleReset = () => {
    const resetFilters: FilterData = {
      country: 'egypt',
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
                text={t('filters.title')}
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
                <CustomText text={t('common.reset')} textStyle={styles.resetText} />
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
              <CustomText text={t('common.country')} textStyle={styles.sectionTitle} />
            </View>
            <View style={styles.disabledInput}>
              <CustomText text={t('common.egypt')} textStyle={styles.disabledText} />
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
              <CustomText text={t('common.governorate')} textStyle={styles.sectionTitle} />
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
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Icon
                type="Ionicons"
                name="business-outline"
                size={wp(5)}
                color={COLORS.Accent}
              />
              <CustomText text={t('common.city')} textStyle={styles.sectionTitle} />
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
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Icon
                type="Ionicons"
                name="map-outline"
                size={wp(5)}
                color={COLORS.Accent}
              />
              <CustomText text={t('common.regionType')} textStyle={styles.sectionTitle} />
            </View>
            <CustomDropdown
              data={regions}
              value={filters.region}
              onChange={item => setFilters({ ...filters, region: item.value })}
              placeholder={t('filters.selectRegionType')}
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
              <CustomText text={t('common.keywords')} textStyle={styles.sectionTitle} />
            </View>
            <AppInput
              placeholder={t('filters.keywordsPlaceholder')}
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
              text={t('common.resetFilters')}
              onPress={handleReset}
              secondry
              style={styles.resetFilterButton}
              buttonTextStyle={styles.resetFilterButtonText}
            />
            <Button
              text={t('common.applyFilters')}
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
