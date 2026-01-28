import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS, hp, wp } from '../../constants';
import Icon from '../Icon';

type ToastVariant = 'info' | 'success' | 'error' | 'warning';

type ToastProps = {
  text1?: string;
  text2?: string;
  props?: {
    variant?: ToastVariant;
  };
};

const getVariantConfig = (variant: ToastVariant) => {
  switch (variant) {
    case 'success':
      return {
        accent: '#16A34A',
        background: '#ECFDF3',
        text: '#0B3B1D',
        icon: 'checkmark-circle',
      };
    case 'warning':
      return {
        accent: '#F59E0B',
        background: '#FFFBEB',
        text: '#5C3B06',
        icon: 'warning',
      };
    case 'error':
      return {
        accent: '#EF4444',
        background: '#FFF1F2',
        text: '#7F1D1D',
        icon: 'close-circle',
      };
    case 'info':
    default:
      return {
        accent: COLORS.primary,
        background: '#EEF4FF',
        text: COLORS.Text,
        icon: 'information-circle',
      };
  }
};

const ModernToast = ({ text1, text2, props }: ToastProps) => {
  const variant = props?.variant ?? 'info';
  const config = getVariantConfig(variant);

  return (
    <View
      style={[
        styles.container,
        { borderLeftColor: config.accent, backgroundColor: config.background },
      ]}
    >
      <View style={[styles.iconWrap, { backgroundColor: config.accent + '1A' }]}>
        <Icon type="Ionicons" name={config.icon} size={wp(5)} color={config.accent} />
      </View>
      <View style={styles.textWrap}>
        {text1 ? (
          <Text style={[styles.title, { color: config.text }]} numberOfLines={2}>
            {text1}
          </Text>
        ) : null}
        {text2 ? (
          <Text style={[styles.message, { color: config.text }]} numberOfLines={3}>
            {text2}
          </Text>
        ) : null}
      </View>
    </View>
  );
};

export const toastConfig = {
  modern: (props: ToastProps) => <ModernToast {...props} />,
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: wp(4),
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.4),
    borderRadius: wp(4),
    borderLeftWidth: wp(1),
    shadowColor: COLORS.black,
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  iconWrap: {
    width: wp(9.5),
    height: wp(9.5),
    borderRadius: wp(4.75),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: wp(3),
  },
  textWrap: {
    flex: 1,
  },
  title: {
    fontSize: wp(3.8),
    fontFamily: FONTS.SemiBold,
  },
  message: {
    marginTop: hp(0.3),
    fontSize: wp(3.2),
    fontFamily: FONTS.Regular,
    opacity: 0.85,
  },
});
