import React, { useEffect, useRef } from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, Platform, Animated, Easing } from 'react-native';
import ScreenNames from './ScreenNames';
import { COLORS } from '../constants/COLORS';
import { FONTS } from '../constants/Fonts';
import { hp, wp } from '../constants/Dimensions';
import {
  HomeActive,
  HomeUnActive,
  ProfileActive,
  ProfileUnActive,
  Save,
  SaveUnActive,
} from '../assets';
import { HomeScreen, Profile, AddPostScreen, PendingPostsScreen, SavesScreen } from '../screens';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '../components';

const Tab = createMaterialTopTabNavigator();
const { width } = Dimensions.get('window');
const TAB_WIDTH = width / 5;

const CustomTabBar = ({ state, descriptors, navigation, position }: any) => {
  const insets = useSafeAreaInsets();
  const inputRange = state.routes.map((_: any, i: number) => i);
  const outputRange = state.routes.map((_: any, i: number) => i * TAB_WIDTH);

  const translateX = position.interpolate({
    inputRange,
    outputRange,
  });

  // Animation for Plus Button
  const plusRotation = useRef(new Animated.Value(0)).current;

  const rotatePlus = () => {
    plusRotation.setValue(0);
    Animated.timing(plusRotation, {
      toValue: 1,
      duration: 300,
      easing: Easing.ease,
      useNativeDriver: true,
    }).start();
  };

  const spin = plusRotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '45deg']
  });

  return (
    <View style={[styles.tabBarContainer, { paddingBottom: insets.bottom }]}>
      <View style={styles.tabBar}>
        {/* Animated Background Indicator */}
        <Animated.View
          style={[
            state.routes[state.index].name === ScreenNames.AddPost ? styles.plusIndicator : styles.animatedIndicator,
            {
              transform: [{ translateX }],
              left: TAB_WIDTH * 0.15, // Center the indicator (15% offset if width is 70%)
            },
          ]}
        />

        {state.routes.map((route: any, index: number) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (route.name === ScreenNames.AddPost) {
              rotatePlus();
            }

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          // Custom Icon Logic
          const renderIcon = () => {
            const iconSize = wp(6);
            const activeColor = COLORS.primary;
            const inactiveColor = COLORS.grayLight;

            if (route.name === ScreenNames.Home) {
              return <Icon type="MaterialCommunityIcons" name={isFocused ? "home" : "home-outline"} size={iconSize} color={isFocused ? activeColor : inactiveColor} />;
            } else if (route.name === ScreenNames.Pending) {
              return <Icon type="MaterialCommunityIcons" name={isFocused ? "timer-sand-complete" : "timer-sand"} size={iconSize} color={isFocused ? activeColor : inactiveColor} />;
            } else if (route.name === ScreenNames.AddPost) {
              return (
                <View style={styles.centerIconContainer}>
                  <Animated.View style={{ transform: [{ rotate: isFocused ? spin : '0deg' }] }}>
                    <Icon type="Ionicons" name="add" size={wp(8)} color={COLORS.white} />
                  </Animated.View>
                </View>
              );
            } else if (route.name === ScreenNames.Save) {
              return <Icon type="Ionicons" name={isFocused ? "bookmark" : "bookmark-outline"} size={iconSize} color={isFocused ? activeColor : inactiveColor} />;
            } else if (route.name === ScreenNames.Profile) {
              return <Icon type="FontAwesome" name={isFocused ? "user" : "user-o"} size={iconSize} color={isFocused ? activeColor : inactiveColor} />;
            }
            return null;
          };

          return (
            <TouchableOpacity
              key={index}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              style={[
                styles.tabItem,
                route.name === ScreenNames.AddPost && styles.centerTabItem
              ]}
              activeOpacity={0.8}
            >
              <View style={[
                Platform.OS === 'ios' && route.name === ScreenNames.AddPost ? { marginTop: -hp(4) } : {}
              ]}>
                {renderIcon()}
              </View>

              {route.name !== ScreenNames.AddPost && (
                <Text style={[
                  styles.label,
                  { opacity: isFocused ? 1 : 0.5, transform: [{ scale: isFocused ? 1.1 : 1 }] }
                ]}>
                  {/* Simplified Labels */}
                  {route.name === ScreenNames.Home && "Home"}
                  {route.name === ScreenNames.Pending && "Pending"}
                  {route.name === ScreenNames.Save && "Saved"}
                  {route.name === ScreenNames.Profile && "Profile"}
                </Text>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      tabBarPosition="bottom"
      initialRouteName={ScreenNames.Home}
      screenOptions={{
        swipeEnabled: true,
        animationEnabled: true,
        lazy: true,
        swipeVelocityImpact: 0.8,
        swipeEdgeWidth: 88,
        swipeEnabledDistance: 120,
      }}
    >
      <Tab.Screen name={ScreenNames.Home} component={HomeScreen} />
      <Tab.Screen name={ScreenNames.Pending} component={PendingPostsScreen} />
      <Tab.Screen name={ScreenNames.AddPost} component={AddPostScreen} />
      <Tab.Screen name={ScreenNames.Save} component={SavesScreen} />
      <Tab.Screen name={ScreenNames.Profile} component={Profile} />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;

const styles = StyleSheet.create({
  tabBarContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    alignItems: 'center',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: 'transparent',
    height: hp(8),
    width: '100%',
    alignItems: 'center',
  },
  tabItem: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  centerTabItem: {
    justifyContent: 'flex-start', // Push button up
    top: -hp(2.5),
  },
  centerIconContainer: {
    width: wp(13),
    height: wp(13),
    borderRadius: wp(6.5),
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 5,
    elevation: 8,
    borderWidth: 4,
    borderColor: COLORS.white,
  },
  animatedIndicator: {
    position: 'absolute',
    height: hp(5.5),
    width: TAB_WIDTH * 0.7, // 70% width
    top: hp(1.25),
    backgroundColor: COLORS.blueLight,
    borderRadius: wp(6.5),
    zIndex: 1,

  },
  plusIndicator: {
    position: 'absolute',
    height: 0,
    width: 0,
    opacity: 0,
  },
  label: {
    fontSize: wp(2.8),
    fontFamily: FONTS.Medium,
    color: COLORS.primary,
    marginTop: hp(0.5),
  },
});
