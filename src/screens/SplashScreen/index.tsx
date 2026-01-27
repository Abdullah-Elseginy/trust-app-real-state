import React, { useEffect } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LottieView from 'lottie-react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParamListBase } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

import { SplashBackground } from '../../assets';
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/Dimensions';
import { CustomText } from '../../components';
import ScreenNames from '../../navigations/ScreenNames';
import styles from './styles';

type Props = {
  navigation: NativeStackNavigationProp<ParamListBase>;
};

const SplashScreen = ({ navigation }: Props) => {
  const { t } = useTranslation();
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace(ScreenNames.Onboarding);
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      <SplashBackground
        style={StyleSheet.absoluteFillObject}
        width={SCREEN_WIDTH + (StatusBar.currentHeight || 0)}
        height={SCREEN_HEIGHT + (StatusBar.currentHeight || 0)}
        preserveAspectRatio="none"
      />
      <View style={styles.overlay} />

      <View style={styles.content}>
        <View style={styles.heroWrapper}>
          <LottieView
            source={require('../../assets/lottie/home-pulse.json')}
            autoPlay
            loop
            style={styles.heroLottie}
          />
          <View style={styles.floatingLeft}>
            <LottieView
              source={require('../../assets/lottie/home-pulse.json')}
              autoPlay
              loop
              style={styles.miniLottie}
            />
          </View>
          <View style={styles.floatingRight}>
            <LottieView
              source={require('../../assets/lottie/home-pulse.json')}
              autoPlay
              loop
              style={styles.miniLottie}
            />
          </View>
        </View>

      <View style={styles.taglineCard}>
        <CustomText text={t('common.appName')} textStyle={styles.text} />
        <CustomText
          text={t('splash.tagline')}
          textStyle={styles.subtitle}
        />
      </View>
      </View>

      <View style={styles.bottomHint}>
        <CustomText text={t('splash.hint')} textStyle={styles.hintText} />
      </View>
    </SafeAreaView>
  );
};

export default React.memo(SplashScreen);
