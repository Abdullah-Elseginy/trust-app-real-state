import { StyleSheet } from 'react-native';
import { COLORS } from '../../../constants/COLORS';
import { FONTS } from '../../../constants/Fonts';
import { hp, wp } from '../../../constants/Dimensions';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.blueLight,
  },
  backgroundTop: {
    position: 'absolute',
    top: -hp(6),
    right: -wp(18),
    width: wp(52),
    height: wp(52),
    borderRadius: wp(26),
    backgroundColor: COLORS.primaryMoreLight,
  },
  backgroundBottom: {
    position: 'absolute',
    bottom: -hp(10),
    left: -wp(24),
    width: wp(70),
    height: wp(70),
    borderRadius: wp(35),
    backgroundColor: COLORS.bluesmothy,
  },
  scroll: {
    padding: wp(5),
    paddingBottom: hp(10),
  },
  heroCard: {
    backgroundColor: COLORS.white,
    borderRadius: wp(6),
    padding: wp(5),
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 8,
    borderWidth: 1,
    borderColor: COLORS.blueLight,
    marginBottom: hp(2.5),
  },
  heroText: {
    fontFamily: FONTS.Medium,
    fontSize: wp(3.8),
    color: COLORS.gray,
    lineHeight: wp(5.4),
  },
  sectionCard: {
    backgroundColor: COLORS.white,
    borderRadius: wp(6),
    padding: wp(5),
    marginBottom: hp(1.6),
    borderWidth: 1,
    borderColor: COLORS.grayMoreLight,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
  },
  sectionTitle: {
    fontFamily: FONTS.Bold,
    fontSize: wp(4.4),
    color: COLORS.primary,
    marginBottom: hp(1),
  },
  sectionBody: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.5),
    color: COLORS.gray,
    lineHeight: wp(5.2),
  },
});
