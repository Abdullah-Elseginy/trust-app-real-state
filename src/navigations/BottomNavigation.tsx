import React, { useEffect } from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withSequence,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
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

const TAB_BAR_PADDING = wp(4);
const TAB_BAR_WIDTH = SCREEN_WIDTH - TAB_BAR_PADDING * 2;
const TAB_COUNT = 5;
const TAB_WIDTH = TAB_BAR_WIDTH / TAB_COUNT;

/* ---------------- Tab Item ---------------- */
const TabItem = ({
  route,
  isFocused,
  tabScale,
  iconScale,
  tabOpacity,
  onPress,
}: any) => {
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

  const iconSize = wp(6.5);
  const active = COLORS.Accent;
  const inactive = COLORS.grayLight;

  const icons: any = {
    Home: ['home', 'home-outline', 'MaterialCommunityIcons'],
    Pending: ['timer-sand-complete', 'timer-sand', 'MaterialCommunityIcons'],
    Save: ['bookmark', 'bookmark-outline', 'Ionicons'],
    Profile: ['user', 'user-o', 'FontAwesome'],
  };

  const [activeIcon, inactiveIcon, type] = icons[route.name];

  return (
    <TouchableOpacity style={styles.tabButton} onPress={onPress} activeOpacity={1}>
      <Animated.View style={[styles.tabContent, tabStyle]}>
        <Animated.View style={iconStyle}>
          <Icon
            type={type}
            name={isFocused ? activeIcon : inactiveIcon}
            size={iconSize}
            color={isFocused ? active : inactive}
          />
        </Animated.View>

        <Animated.Text style={[styles.label, labelStyle]}>
          {route.name}
        </Animated.Text>
      </Animated.View>
    </TouchableOpacity>
  );
};

/* ---------------- Add Button ---------------- */
const AddPostButton = ({ rotation, scale, opacity, onPress }: any) => {
  const style = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }, { scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <TouchableOpacity onPress={onPress} style={styles.centerTab} activeOpacity={1}>
      <Animated.View style={[styles.addButtonContainer, style]}>
        <Icon type="Ionicons" name="add" size={wp(8)} color={COLORS.white} />
      </Animated.View>
    </TouchableOpacity>
  );
};

/* ---------------- Custom Tab Bar ---------------- */
const CustomTabBar = ({ state, navigation }: any) => {
  const insets = useSafeAreaInsets();

  const plusRotation = useSharedValue(0);
  const plusScale = useSharedValue(1);
  const plusOpacity = useSharedValue(1);

  const indicatorX = useSharedValue(state.index * TAB_WIDTH);

  const tabs = [...Array(TAB_COUNT)].map(() => ({
    scale: useSharedValue(1),
    opacity: useSharedValue(0.6),
    iconScale: useSharedValue(1),
  }));

  /* 🔵 Indicator movement */
  useEffect(() => {
    indicatorX.value = withSpring(state.index * TAB_WIDTH, {
      damping: 14,
      stiffness: 120,
    });

    tabs.forEach((tab, i) => {
      tab.opacity.value = withTiming(i === state.index ? 1 : 0.6);
      tab.iconScale.value = withSpring(i === state.index ? 1.15 : 1);
    });

    /* 🔴 RESET PLUS ROTATION WHEN LEAVING ADD POST */
    if (state.routes[state.index].name !== ScreenNames.AddPost) {
      plusRotation.value = withSpring(0);
    }
  }, [state.index]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: indicatorX.value }],
  }));

  return (
    <View style={[styles.tabContainer, { paddingBottom: Math.max(insets.bottom, 10) }]}>
      <View style={styles.tabBar}>
        {state.routes[state.index].name !== ScreenNames.AddPost && (
          <Animated.View style={[styles.indicator, indicatorStyle]} />
        )}

        {state.routes.map((route: any, index: number) => {
          const onPress = () => {
            if (route.name === ScreenNames.AddPost) {
              plusRotation.value = withSpring(45);
            }
            navigation.navigate(route.name);
          };

          if (route.name === ScreenNames.AddPost) {
            return (
              <AddPostButton
                key={route.key}
                rotation={plusRotation}
                scale={plusScale}
                opacity={plusOpacity}
                onPress={onPress}
              />
            );
          }

          return (
            <TabItem
              key={route.key}
              route={route}
              isFocused={state.index === index}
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
    paddingHorizontal: wp(4),
  },
  tabBar: {
    flexDirection: 'row',
    height: hp(9),
    backgroundColor: COLORS.white,
    borderRadius: wp(8),
    alignItems: 'center',
    borderWidth: wp(0.1),
    borderColor: COLORS.Accent,
  },
  indicator: {
    position: 'absolute',
    width: TAB_WIDTH,
    height: hp(6.5),
    backgroundColor: COLORS.blueLight,
    borderRadius: wp(7),
    left: 0,
    top: hp(1.2),
  },
  tabButton: { flex: 1, alignItems: 'center' },
  tabContent: { alignItems: 'center' },
  centerTab: { marginTop: -hp(3.5) },
  addButtonContainer: {
    width: wp(16),
    height: wp(16),
    borderRadius: wp(8),
    backgroundColor: COLORS.Accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontSize: wp(2.6),
    fontFamily: FONTS.Medium,
  },
});
