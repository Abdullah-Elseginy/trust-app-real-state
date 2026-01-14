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
    paddingTop: hp(4),
    paddingBottom: hp(4),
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
    bottom: -hp(10),
    left: -wp(25),
    width: wp(70),
    height: wp(70),
    borderRadius: wp(35),
    backgroundColor: COLORS.bluesmothy,
  },
  header: {
    marginBottom: hp(3),
  },
  title: {
    fontFamily: FONTS.ExtraBold,
    fontSize: wp(8.5),
    color: COLORS.primary,
    marginBottom: hp(0.8),
  },
  subtitle: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.8),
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
  fieldGroup: {
    marginBottom: hp(1.4),
  },
  forgotPassContainer: {
    alignSelf: 'flex-end',
    marginTop: hp(0.2),
    marginBottom: hp(2),
  },
  forgotPassText: {
    fontFamily: FONTS.Medium,
    color: COLORS.Accent,
    fontSize: wp(3.4),
  },
  loginBtn: {
    marginTop: hp(2),
  },
  errorText: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.2),
    color: COLORS.red,
    marginTop: hp(0.4),
    marginBottom: hp(0.6),
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: hp(3),
    marginBottom: hp(2),
  },
  footerText: {
    fontFamily: FONTS.Regular,
    color: COLORS.gray,
    fontSize: wp(3.6),
  },
  signupText: {
    fontFamily: FONTS.Bold,
    color: COLORS.primary,
    fontSize: wp(3.6),
  },
});
