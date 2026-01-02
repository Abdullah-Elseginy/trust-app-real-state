import React, { useEffect, useRef } from 'react';
import { Animated, StatusBar, View, StyleSheet } from 'react-native';
import { SplashBackground } from '../../assets';
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/Dimensions';
import { CustomText } from '../../components';
import styles from './styles';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParamListBase } from '@react-navigation/native';
import ScreenNames from '../../navigations/ScreenNames';

type Props = {
  navigation: NativeStackNavigationProp<ParamListBase>;
};
const SplashScreen = ({ navigation }: Props) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // 👇 تشغيل أنيميشن النبض المستمر
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.5,
          duration: 3500,
          useNativeDriver: true,
        }),
        // Animated.timing(scaleAnim, {
        //   toValue: 1,
        //   duration: 3000,
        //   useNativeDriver: true,
        // }),
      ]),
    ).start();

    // 👇 الانتقال بعد 3 ثواني
    const timer = setTimeout(() => {
      navigation.replace(ScreenNames.BottomTabs);
    }, 3000);

    // تنظيف التايمر لو المستخدم خرج من الشاشة قبل انتهاء الوقت
    return () => clearTimeout(timer);
  }, [navigation, scaleAnim]);

  return (
    <View style={styles.container}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      {/* 👇 الخلفية */}
      <SplashBackground
        style={StyleSheet.absoluteFillObject}
        width={SCREEN_WIDTH + (StatusBar.currentHeight || 0)}
        height={SCREEN_HEIGHT + (StatusBar.currentHeight || 0)}
        preserveAspectRatio="none"
      />

      {/* 👇 النص مع أنيميشن النبض */}
      <Animated.View
        style={[styles.textContainer, { transform: [{ scale: scaleAnim }] }]}
      >
        <CustomText text="trust" textStyle={styles.text} />
      </Animated.View>
    </View>
  );
};

export default React.memo(SplashScreen);
