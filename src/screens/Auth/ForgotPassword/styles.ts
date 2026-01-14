import { StyleSheet } from 'react-native';
import { COLORS } from '../../../constants/COLORS';
import { FONTS } from '../../../constants/Fonts';
import { hp, wp } from '../../../constants/Dimensions';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.blueLight,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: wp(5),
    paddingBottom: hp(5),
  },
  backgroundTop: {
    position: 'absolute',
    top: -hp(6),
    right: -wp(18),
    width: wp(55),
    height: wp(55),
    borderRadius: wp(27.5),
    backgroundColor: COLORS.primaryMoreLight,
  },
  backgroundBottom: {
    position: 'absolute',
    bottom: -hp(12),
    left: -wp(28),
    width: wp(75),
    height: wp(75),
    borderRadius: wp(37.5),
    backgroundColor: COLORS.bluesmothy,
  },
  header: {
    marginTop: hp(2),
    marginBottom: hp(3),
  },
  title: {
    fontFamily: FONTS.ExtraBold,
    fontSize: wp(7.6),
    color: COLORS.primary,
    marginBottom: hp(0.8),
  },
  subtitle: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.6),
    color: COLORS.blue,
  },
  formCard: {
    backgroundColor: COLORS.white,
    borderRadius: wp(5),
    paddingHorizontal: wp(4.5),
    paddingVertical: hp(3),
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 6,
  },
  errorText: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.2),
    color: COLORS.red,
    marginTop: hp(0.4),
    marginBottom: hp(0.6),
  },
  submitBtn: {
    marginTop: hp(2),
  },
  backToLogin: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: hp(3),
  },
  backText: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.6),
    color: COLORS.gray,
  },
  backAction: {
    fontFamily: FONTS.Bold,
    fontSize: wp(3.6),
    color: COLORS.primary,
  },
});
