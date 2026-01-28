import React, { useEffect } from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions, I18nManager } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import {
  HomeScreen,
  PendingPostsScreen,
  AddPostScreen,
  SavesScreen,
  Profile,
} from '../screens';
import ScreenNames from './ScreenNames';
import { COLORS, FONTS, hp, wp } from '../constants';
import { Icon } from '../components';

const Tab = createBottomTabNavigator();
const { width: SCREEN_WIDTH } = Dimensions.get('window');

const TAB_BAR_PADDING = 0;
const TAB_BAR_WIDTH = SCREEN_WIDTH;
const TAB_COUNT = 5;
const TAB_WIDTH = TAB_BAR_WIDTH / TAB_COUNT;
const INDICATOR_SIZE = wp(10);
const INDICATOR_OFFSET = (TAB_WIDTH - INDICATOR_SIZE) / 2;

/* ---------------- Tab Item ---------------- */
const TabItem = ({
  route,
  isFocused,
  tabScale,
  iconScale,
  tabOpacity,
  onPress,
}: any) => {
  const { t } = useTranslation();
  const tabStyle = useAnimatedStyle(() => ({
    transform: [{ scale: tabScale.value }],
  }));

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: iconScale.value }],
    opacity: tabOpacity.value,
  }));

  const labelStyle = useAnimatedStyle(() => ({
    opacity: tabOpacity.value,
  }));

  const iconSize = wp(6.2);
  const active = COLORS.Accent;
  const inactive = COLORS.gray;

  const icons: any = {
    Home: ['home', 'home-outline', 'Ionicons'],
    Pending: ['time', 'time-outline', 'Ionicons'],
    Save: ['bookmark', 'bookmark-outline', 'Ionicons'],
    Profile: ['person', 'person-outline', 'Ionicons'],
    AddPost: ['add', 'add', 'Ionicons'],
  };

  const [activeIcon, inactiveIcon, type] = icons[route.name];
  const labelMap: Record<string, string> = {
    [ScreenNames.Home]: t('tabs.home'),
    [ScreenNames.Pending]: t('tabs.pending'),
    [ScreenNames.AddPost]: t('tabs.addPost'),
    [ScreenNames.Save]: t('tabs.save'),
    [ScreenNames.Profile]: t('tabs.profile'),
  };
  const tabLabel = labelMap[route.name] || route.name;

  return (
    <TouchableOpacity style={styles.tabButton} onPress={onPress} activeOpacity={1}>
      <Animated.View style={[styles.tabContent, tabStyle]}>
        <Animated.View style={[styles.iconWrap, iconStyle]}>
          <Icon
            type={type}
            name={isFocused ? activeIcon : inactiveIcon}
            size={iconSize}
            color={isFocused ? active : inactive}
          />
        </Animated.View>

        <Animated.Text
          style={[
            styles.label,
            { color: isFocused ? COLORS.Accent : COLORS.gray },
            labelStyle,
          ]}
        >
          {tabLabel}
        </Animated.Text>
      </Animated.View>
    </TouchableOpacity>
  );
};

/* ---------------- Custom Tab Bar ---------------- */
const CustomTabBar = ({ state, navigation }: any) => {
  const insets = useSafeAreaInsets();
  const isRTL = I18nManager.isRTL;

  const getIndicatorX = (index: number) => {
    const visualIndex = isRTL ? TAB_COUNT - 1 - index : index;
    const offset = visualIndex * TAB_WIDTH + INDICATOR_OFFSET;
    return isRTL ? -offset : offset;
  };

  const indicatorX = useSharedValue(getIndicatorX(state.index));

  const tab0 = {
    scale: useSharedValue(1),
    opacity: useSharedValue(0.6),
    iconScale: useSharedValue(1),
  };
  const tab1 = {
    scale: useSharedValue(1),
    opacity: useSharedValue(0.6),
    iconScale: useSharedValue(1),
  };
  const tab2 = {
    scale: useSharedValue(1),
    opacity: useSharedValue(0.6),
    iconScale: useSharedValue(1),
  };
  const tab3 = {
    scale: useSharedValue(1),
    opacity: useSharedValue(0.6),
    iconScale: useSharedValue(1),
  };
  const tab4 = {
    scale: useSharedValue(1),
    opacity: useSharedValue(0.6),
    iconScale: useSharedValue(1),
  };

  const tabs = [tab0, tab1, tab2, tab3, tab4];

  /* 🔵 Indicator movement */
  useEffect(() => {
    indicatorX.value = withSpring(getIndicatorX(state.index), {
      damping: 14,
      stiffness: 120,
    });

    tabs.forEach((tab, i) => {
      tab.opacity.value = withTiming(i === state.index ? 1 : 0.4);
      tab.iconScale.value = withSpring(i === state.index ? 1.08 : 1);
    });

    /* 🔴 RESET PLUS ROTATION WHEN LEAVING ADD POST */
  }, [state.index, isRTL]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: indicatorX.value }],
  }));

  return (
    <View style={styles.tabContainer}>
      <View
        style={[
          styles.tabBar,
          {
            paddingBottom: Math.max(insets.bottom, 8),
            height: hp(8.8) + Math.max(insets.bottom, 8),
            flexDirection: isRTL ? 'row-reverse' : 'row',
          },
        ]}
      >
        {!isRTL && (
          <Animated.View
            style={[
              styles.indicator,
              { left: 0 },
              indicatorStyle,
            ]}
          />
        )}

        {state.routes.map((route: any, index: number) => {
          const isFocused = state.index === index;
          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TabItem
              key={route.key}
              route={route}
              isFocused={isFocused}
              tabScale={tabs[index].scale}
              tabOpacity={tabs[index].opacity}
              iconScale={tabs[index].iconScale}
              onPress={onPress}
            />
          );
        })}
      </View>
    </View>
  );
};

/* ---------------- Navigator ---------------- */
const BottomTabsNavigator = () => (
  <Tab.Navigator tabBar={props => <CustomTabBar {...props} />} screenOptions={{ headerShown: false }}>
    <Tab.Screen name={ScreenNames.Home} component={HomeScreen} />
    <Tab.Screen name={ScreenNames.Pending} component={PendingPostsScreen} />
    <Tab.Screen name={ScreenNames.AddPost} component={AddPostScreen} />
    <Tab.Screen name={ScreenNames.Save} component={SavesScreen} />
    <Tab.Screen name={ScreenNames.Profile} component={Profile} />
  </Tab.Navigator>
);

export default BottomTabsNavigator;

/* ---------------- Styles ---------------- */
const styles = StyleSheet.create({
  tabContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: TAB_BAR_PADDING,
  },
  tabBar: {
    flexDirection: 'row',
    height: hp(8.8),
    backgroundColor: COLORS.white,
    borderRadius: 0,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.grayMoreLight,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 10,
  },
  indicator: {
    position: 'absolute',
    width: INDICATOR_SIZE,
    height: INDICATOR_SIZE,
    backgroundColor: COLORS.blueLight,
    borderRadius: INDICATOR_SIZE / 2,
    top: hp(0.82),
  },
  tabButton: { flex: 1, alignItems: 'center' },
  tabContent: { alignItems: 'center' },
  iconWrap: {
    width: INDICATOR_SIZE,
    height: INDICATOR_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: wp(2.6),
    fontFamily: FONTS.Black,
    marginTop: hp(0.2),
  },
});
