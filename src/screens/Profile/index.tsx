import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withDelay,
} from 'react-native-reanimated';
import { styles } from './styles';
import { COLORS } from '../../constants/COLORS';
import { wp } from '../../constants/Dimensions';
import ScreenNames from '../../navigations/ScreenNames';
import CustomText from '../../components/CustomText';
import Button from '../../components/Button';
import { Icon } from '../../components';
import AppScreenContainer from '../../components/AppScreenContainer';
import AppHeader from '../../components/AppHeader';
import CustomModal from '../../components/CustomModal';

const ProfileScreen = () => {
  const navigation = useNavigation<any>();
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);

  // Mock User Data
  const user = {
    name: 'Abdullah Elseginy',
    email: 'abdullah@example.com',
    phone: '+20 123 456 7890',
    type: 'Owner',
    image: { uri: 'https://via.placeholder.com/150' },
    stats: {
      posts: 12,
      saved: 8,
      views: 1240,
    },
  };

  // Animation values
  const headerOpacity = useSharedValue(0);
  const headerTranslateY = useSharedValue(-30);
  const profileCardOpacity = useSharedValue(0);
  const profileCardScale = useSharedValue(0.9);
  const statsOpacity = useSharedValue(0);
  const statsTranslateY = useSharedValue(30);
  const section1Opacity = useSharedValue(0);
  const section1TranslateY = useSharedValue(30);
  const section2Opacity = useSharedValue(0);
  const section2TranslateY = useSharedValue(30);
  const section3Opacity = useSharedValue(0);
  const section3TranslateY = useSharedValue(30);

  // Initialize animations
  useEffect(() => {
    headerOpacity.value = withTiming(1, { duration: 600 });
    headerTranslateY.value = withSpring(0, { damping: 15, stiffness: 100 });

    profileCardOpacity.value = withDelay(100, withTiming(1, { duration: 500 }));
    profileCardScale.value = withDelay(
      100,
      withSpring(1, { damping: 12, stiffness: 100 }),
    );

    statsOpacity.value = withDelay(200, withTiming(1, { duration: 500 }));
    statsTranslateY.value = withDelay(
      200,
      withSpring(0, { damping: 15, stiffness: 100 }),
    );

    section1Opacity.value = withDelay(300, withTiming(1, { duration: 500 }));
    section1TranslateY.value = withDelay(
      300,
      withSpring(0, { damping: 15, stiffness: 100 }),
    );

    section2Opacity.value = withDelay(400, withTiming(1, { duration: 500 }));
    section2TranslateY.value = withDelay(
      400,
      withSpring(0, { damping: 15, stiffness: 100 }),
    );

    section3Opacity.value = withDelay(500, withTiming(1, { duration: 500 }));
    section3TranslateY.value = withDelay(
      500,
      withSpring(0, { damping: 15, stiffness: 100 }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Animated styles
  const headerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: headerOpacity.value,
    transform: [{ translateY: headerTranslateY.value }],
  }));

  const profileCardAnimatedStyle = useAnimatedStyle(() => ({
    opacity: profileCardOpacity.value,
    transform: [{ scale: profileCardScale.value }],
  }));

  const statsAnimatedStyle = useAnimatedStyle(() => ({
    opacity: statsOpacity.value,
    transform: [{ translateY: statsTranslateY.value }],
  }));

  const section1AnimatedStyle = useAnimatedStyle(() => ({
    opacity: section1Opacity.value,
    transform: [{ translateY: section1TranslateY.value }],
  }));

  const section2AnimatedStyle = useAnimatedStyle(() => ({
    opacity: section2Opacity.value,
    transform: [{ translateY: section2TranslateY.value }],
  }));

  const section3AnimatedStyle = useAnimatedStyle(() => ({
    opacity: section3Opacity.value,
    transform: [{ translateY: section3TranslateY.value }],
  }));

  const handleLogout = () => {
    setLogoutModalVisible(true);
  };

  const confirmLogout = () => {
    setLogoutModalVisible(false);
    navigation.replace(ScreenNames.AuthStack);
  };

  const ProfileOption = ({
    icon,
    iconType = 'Ionicons',
    title,
    subtitle,
    onPress,
    danger = false,
    badge,
  }: any) => {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));

    const handlePressIn = () => {
      scale.value = withSpring(0.97);
    };

    const handlePressOut = () => {
      scale.value = withSpring(1);
    };

    return (
      <Animated.View style={animatedStyle}>
        <TouchableOpacity
          style={[styles.optionItem, danger && styles.optionItemDanger]}
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          activeOpacity={0.8}
        >
          <View style={styles.optionLeft}>
            <View
              style={[
                styles.optionIconContainer,
                danger && styles.optionIconContainerDanger,
              ]}
            >
              <Icon
                type={iconType}
                name={icon}
                size={wp(5.5)}
                color={danger ? COLORS.red : COLORS.primary}
              />
            </View>
            <View style={styles.optionTextContainer}>
              <CustomText
                text={title}
                textStyle={[
                  styles.optionTitle,
                  danger && styles.optionTitleDanger,
                ]}
              />
              {subtitle && (
                <CustomText text={subtitle} textStyle={styles.optionSubtitle} />
              )}
            </View>
          </View>
          <View style={styles.optionRight}>
            {badge && (
              <View style={styles.badge}>
                <CustomText text={badge} textStyle={styles.badgeText} />
              </View>
            )}
            <Icon
              type="Ionicons"
              name="chevron-forward"
              size={wp(5)}
              color={danger ? COLORS.red : COLORS.gray}
            />
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const StatCard = ({ icon, value, label }: any) => (
    <View style={styles.statCard}>
      <View style={styles.statIconContainer}>
        <Icon type="Ionicons" name={icon} size={wp(6)} color={COLORS.Accent} />
      </View>
      <CustomText text={value} textStyle={styles.statValue} />
      <CustomText text={label} textStyle={styles.statLabel} />
    </View>
  );

  return (
    <AppScreenContainer>
      <Animated.View style={headerAnimatedStyle}>
        <AppHeader title="Profile" arrowBack />
      </Animated.View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Card */}
        <Animated.View style={[styles.profileCard, profileCardAnimatedStyle]}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatarWrapper}>
              <Image source={user.image} style={styles.avatar} />
              <View style={styles.avatarBorder} />
            </View>
            <View style={styles.typeBadge}>
              <Icon
                type="Ionicons"
                name="checkmark-circle"
                size={wp(4)}
                color={COLORS.white}
              />
              <CustomText text={user.type} textStyle={styles.typeText} />
            </View>
          </View>

          <CustomText text={user.name} textStyle={styles.name} />
          <View style={styles.detailsContainer}>
            <View style={styles.detailRow}>
              <Icon
                type="Ionicons"
                name="mail-outline"
                size={wp(4)}
                color={COLORS.gray}
              />
              <CustomText text={user.email} textStyle={styles.detail} />
            </View>
            <View style={styles.detailRow}>
              <Icon
                type="Ionicons"
                name="call-outline"
                size={wp(4)}
                color={COLORS.gray}
              />
              <CustomText text={user.phone} textStyle={styles.detail} />
            </View>
          </View>

          <Button
            text="Edit Profile"
            onPress={() => {}}
            style={styles.editBtn}
            buttonTextStyle={styles.editBtnText}
            secondry
            leftIcon={
              <Icon
                type="Ionicons"
                name="create-outline"
                size={wp(4.5)}
                color={COLORS.primary}
              />
            }
          />
        </Animated.View>

        {/* Stats Row */}
        <Animated.View style={[styles.statsContainer, statsAnimatedStyle]}>
          <StatCard icon="home" value={user.stats.posts} label="Posts" />
          <StatCard icon="bookmark" value={user.stats.saved} label="Saved" />
          <StatCard icon="eye" value={user.stats.views} label="Views" />
        </Animated.View>

        {/* My Activity Section */}
        <Animated.View style={[styles.section, section1AnimatedStyle]}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconContainer}>
              <Icon
                type="Ionicons"
                name="activity"
                size={wp(5)}
                color={COLORS.Accent}
              />
            </View>
            <CustomText text="My Activity" textStyle={styles.sectionTitle} />
          </View>

          <ProfileOption
            icon="home-outline"
            title="My Posts"
            subtitle="Manage your property listings"
            onPress={() => navigation.navigate(ScreenNames.Pending)}
            badge={user.stats.posts}
          />
          <ProfileOption
            icon="bookmark-outline"
            title="Saved Apartments"
            subtitle="View your saved properties"
            onPress={() => navigation.navigate(ScreenNames.Save)}
            badge={user.stats.saved}
          />
          <ProfileOption
            icon="notifications-outline"
            title="Notifications"
            subtitle="Manage your alerts"
            onPress={() => {}}
          />
        </Animated.View>

        {/* Settings Section */}
        <Animated.View style={[styles.section, section2AnimatedStyle]}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconContainer}>
              <Icon
                type="Ionicons"
                name="settings-outline"
                size={wp(5)}
                color={COLORS.Accent}
              />
            </View>
            <CustomText text="Settings" textStyle={styles.sectionTitle} />
          </View>

          <ProfileOption
            icon="shield-checkmark-outline"
            title="Privacy & Security"
            subtitle="Manage your account security"
            onPress={() => {}}
          />
          <ProfileOption
            icon="document-text-outline"
            title="Terms & Conditions"
            subtitle="Read our terms of service"
            onPress={() => {}}
          />
          <ProfileOption
            icon="help-circle-outline"
            title="Help & Support"
            subtitle="Get help with your account"
            onPress={() => {}}
          />
          <ProfileOption
            icon="information-circle-outline"
            title="About"
            subtitle="App version 1.0.0"
            onPress={() => {}}
          />
        </Animated.View>

        {/* Logout Section */}
        <Animated.View style={[styles.section, section3AnimatedStyle]}>
          <ProfileOption
            icon="log-out-outline"
            title="Logout"
            subtitle="Sign out of your account"
            onPress={handleLogout}
            danger
          />
        </Animated.View>
      </ScrollView>

      {/* Logout Confirmation Modal */}
      <CustomModal
        modalVisible={logoutModalVisible}
        setModalVisible={setLogoutModalVisible}
        title="Confirm Logout"
        subtitle="Are you sure you want to logout from your account?"
        closeIcon
        modalContentStyle={styles.logoutModalContent}
      >
        <View style={styles.logoutModalActions}>
          <Button
            text="Cancel"
            onPress={() => setLogoutModalVisible(false)}
            secondry
            style={styles.logoutCancelButton}
            buttonTextStyle={styles.logoutCancelButtonText}
          />
          <Button
            text="Logout"
            onPress={confirmLogout}
            style={styles.logoutConfirmButton}
            buttonTextStyle={styles.logoutConfirmButtonText}
          />
        </View>
      </CustomModal>
    </AppScreenContainer>
  );
};

export default ProfileScreen;
