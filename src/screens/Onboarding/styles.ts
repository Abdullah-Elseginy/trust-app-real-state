import { StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../../constants/COLORS';
import { FONTS } from '../../constants/Fonts';
import { hp, wp } from '../../constants/Dimensions';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingTop: hp(1),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: wp(6),
  },
  brandText: {
    fontFamily: FONTS.Bold,
    fontSize: wp(5),
    color: COLORS.primary,
    letterSpacing: 1.5,
  },
  skipText: {
    fontFamily: FONTS.Medium,
    fontSize: wp(3.6),
    color: COLORS.gray,
  },
  slide: {
    width,
    alignItems: 'center',
    paddingHorizontal: wp(6),
    paddingTop: hp(3),
  },
  stepBadge: {
    fontFamily: FONTS.Medium,
    fontSize: wp(3.2),
    color: COLORS.Accent,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: hp(1.8),
  },
  imageCard: {
    width: wp(78),
    height: wp(78),
    borderRadius: wp(12),
    backgroundColor: COLORS.blueLight,
    overflow: 'hidden',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18,
    shadowRadius: 22,
    elevation: 8,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  title: {
    fontFamily: FONTS.Bold,
    fontSize: wp(6.4),
    color: COLORS.primary,
    textAlign: 'center',
    marginTop: hp(4),
  },
  subtitle: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.8),
    color: COLORS.gray,
    textAlign: 'center',
    marginTop: hp(1.2),
    lineHeight: wp(5.4),
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp(2.4),
    gap: wp(2),
  },
  dot: {
    height: wp(2.2),
    borderRadius: wp(1.1),
    backgroundColor: COLORS.Accent,
  },
  footer: {
    paddingBottom: hp(3),
    paddingTop: hp(2),
    paddingHorizontal: wp(6),
  },
  actionsRow: {
    flexDirection: 'row',
    gap: wp(3),
    marginTop: hp(2.4),
  },
  primaryButton: {
    backgroundColor: COLORS.Accent,
    borderRadius: wp(5),
    flex: 1,
  },
  secondaryButton: {
    borderRadius: wp(5),
    borderWidth: 1,
    borderColor: COLORS.grayMoreLight,
    flex: 1,
  },
  secondaryButtonDisabled: {
    borderColor: COLORS.grayMoreLight,
  },
  secondaryButtonText: {
    color: COLORS.primary,
  },
  disabledText: {
    color: COLORS.gray,
  },
});
