import {
  View,
  StyleProp,
  TextStyle,
  ViewStyle,
  TouchableOpacity,
  I18nManager,
} from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { styles } from './styles';
import CustomText from '../CustomText';
import { generalStyles, wp } from '../../constants';
import Icon from '../Icon';
import { COLORS } from '../../constants/COLORS';

type Props = {
  title?: string;
  titleStyle?: StyleProp<TextStyle>;
  arrowBack?: boolean;
  styleHeader?: StyleProp<ViewStyle>;
  rightIcon?: React.ReactNode;
  onRightIconPress?: () => void;
  onLeftIconPress?: () => void;
  leftIcon?: React.ReactNode;
  stylebtnRight?: StyleProp<ViewStyle>;
  arrowBackColor?: string;
};

const AppHeader = ({
  title,
  titleStyle,
  arrowBack,
  styleHeader,
  rightIcon,
  onRightIconPress,
  onLeftIconPress,
  leftIcon,
  stylebtnRight,
  arrowBackColor,
}: Props) => {
  const navigation = useNavigation();
  const isRTL = I18nManager.isRTL;

  // Animation values
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(-10);
  const scale = useSharedValue(0.95);

  React.useEffect(() => {
    opacity.value = withTiming(1, { duration: 400 });
    translateY.value = withSpring(0, { damping: 15, stiffness: 100 });
    scale.value = withSpring(1, { damping: 12, stiffness: 100 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
  }));

  const handleBackPress = () => {
    if (onLeftIconPress) {
      onLeftIconPress();
    } else {
      navigation.goBack();
    }
  };

  return (
    <Animated.View
      style={[
        styles.headerContainer,
        generalStyles.rowCenter,
        styleHeader,
        animatedStyle,
      ]}
    >
      {isRTL ? (
        <>
          {/* Right Section */}
          <View style={[styles.rightSection, styles.rightSectionRTL]}>
            {rightIcon && (
              <TouchableOpacity
                style={[styles.rightIconButton, stylebtnRight]}
                onPress={onRightIconPress}
                activeOpacity={0.7}
              >
                {rightIcon}
              </TouchableOpacity>
            )}
          </View>

          {/* Title Section */}
          <View style={styles.titleBox}>
            {title && (
              <CustomText
                text={title}
                textStyle={[styles.title, titleStyle]}
                numberOfLines={1}
              />
            )}
          </View>

          {/* Left Section */}
          <View style={[styles.leftSection, styles.leftSectionRTL]}>
            {arrowBack && (
              <TouchableOpacity
                style={[
                  styles.arrowBack,
                  arrowBackColor && { backgroundColor: arrowBackColor },
                ]}
                onPress={handleBackPress}
                activeOpacity={0.7}
              >
                <Icon
                  type="Ionicons"
                  name="arrow-forward"
                  size={wp(5.5)}
                  color={COLORS.primary}
                />
              </TouchableOpacity>
            )}
            {leftIcon && (
              <TouchableOpacity onPress={onLeftIconPress} activeOpacity={0.7}>
                {leftIcon}
              </TouchableOpacity>
            )}
          </View>
        </>
      ) : (
        <>
          {/* Left Section */}
          <View style={styles.leftSection}>
            {arrowBack && (
              <TouchableOpacity
                style={[
                  styles.arrowBack,
                  arrowBackColor && { backgroundColor: arrowBackColor },
                ]}
                onPress={handleBackPress}
                activeOpacity={0.7}
              >
                <Icon
                  type="Ionicons"
                  name="arrow-back"
                  size={wp(5.5)}
                  color={COLORS.primary}
                />
              </TouchableOpacity>
            )}
            {leftIcon && (
              <TouchableOpacity onPress={onLeftIconPress} activeOpacity={0.7}>
                {leftIcon}
              </TouchableOpacity>
            )}
          </View>

          {/* Title Section */}
          <View style={styles.titleBox}>
            {title && (
              <CustomText
                text={title}
                textStyle={[styles.title, titleStyle]}
                numberOfLines={1}
              />
            )}
          </View>

          {/* Right Section */}
          <View style={styles.rightSection}>
            {rightIcon && (
              <TouchableOpacity
                style={[styles.rightIconButton, stylebtnRight]}
                onPress={onRightIconPress}
                activeOpacity={0.7}
              >
                {rightIcon}
              </TouchableOpacity>
            )}
          </View>
        </>
      )}
    </Animated.View>
  );
};

export default AppHeader;
