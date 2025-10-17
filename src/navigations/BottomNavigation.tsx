/* eslint-disable react/no-unstable-nested-components */
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ScreenNames from './ScreenNames';
import { Platform, StyleSheet, View } from 'react-native';
import { FONTS } from '../constants/Fonts';
import {
  HomeActive,
  HomeUnActive,
  ProfileActive,
  ProfileUnActive,
  Save,
  SaveUnActive,
} from '../assets';
import { hp, wp } from '../constants/Dimensions';
import { COLORS } from '../constants/COLORS';
import { HomeScreen, Profile } from '../screens';
import { CustomText } from '../components';
import SavesScreen from '../screens/SavesScreen';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  return (
    // <View style={styles.container}>
    <Tab.Navigator
      initialRouteName={ScreenNames.Home}
      screenOptions={({ route }) => ({
        tabBarHideOnKeyboard: true,
        tabBarLabel: ({ focused }) => {
          return (
            <View>
              <CustomText
                text={route.name}
                textStyle={[
                  styles.tabBarName,
                  {
                    color: focused ? COLORS.primary : COLORS.primaryLight,
                    fontFamily: focused ? FONTS.SemiBold : FONTS.Regular,
                  },
                ]}
              />
            </View>
          );
        },
        tabBarIcon: ({ focused }: any) => {
          let Icon;
          if (route.name === ScreenNames.Home) {
            Icon = focused ? (
              <HomeActive width={wp(9)} height={hp(5)} />
            ) : (
              <HomeUnActive width={wp(7)} height={hp(3.5)} />
            );
          }
          if (route.name === ScreenNames.Save) {
            Icon = focused ? (
              <Save width={wp(9)} height={hp(5)} />
            ) : (
              <SaveUnActive width={wp(7)} height={hp(3.5)} />
            );
          }

          if (route.name === ScreenNames.Profile) {
            Icon = focused ? (
              <ProfileActive width={wp(9)} height={hp(5)} />
            ) : (
              <ProfileUnActive width={wp(7)} height={hp(3.5)} />
            );
          }

          return Icon;
        },
        headerShown: false,
        tabBarStyle: [styles.tapStyles],
      })}
    >
      <Tab.Screen name={ScreenNames.Home} component={HomeScreen} />
      <Tab.Screen name={ScreenNames.Save} component={SavesScreen} />
      <Tab.Screen name={ScreenNames.Profile} component={Profile} />
    </Tab.Navigator>
    // </View>
  );
};

export default BottomTabNavigator;

const styles = StyleSheet.create({
  tapStyles: {
    justifyContent: 'center',
    alignItems: 'center',
    height: Platform.OS === 'ios' ? hp(12.5) : hp(10),
    width: wp('95%'),
    borderWidth: 1,
    backgroundColor: COLORS.white,
    borderTopWidth: hp(0.15),
    borderTopColor: COLORS.primary,
    paddingTop: Platform.OS === 'ios' ? hp(2) : hp(1.5),
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 2.22,
    alignSelf: 'center',
    borderRadius: wp(5),
    margin: wp(3),
    position: 'absolute',
    shadowColor: 'transparent',
    bottom: wp(3), // spacing from bottom
    left: wp(2.5),
    right: wp(2.5),
  },
  tabBarName: {
    fontSize: wp(3.5),
    // paddingTop: hp(1.5),
    marginBottom: Platform.OS === 'ios' ? hp(0.8) : hp(0.3),
    textAlign: 'center',
    alignSelf: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: Platform.OS === 'ios' ? hp(3) : hp(2),
  },
});
