import { StyleSheet } from 'react-native';
import { COLORS } from '../../../constants/COLORS';
import { FONTS } from '../../../constants/Fonts';
import { hp, wp } from '../../../constants/Dimensions';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: wp(5),
    justifyContent: 'center',
  },
  header: {
    marginBottom: hp(5),
    marginTop: hp(2),
  },
  title: {
    fontFamily: FONTS.Bold,
    fontSize: wp(8),
    color: COLORS.primary,
    marginBottom: hp(1),
  },
  subtitle: {
    fontFamily: FONTS.Regular,
    fontSize: wp(4),
    color: COLORS.gray,
  },
  form: {
    width: '100%',
  },
  forgotPassContainer: {
    alignSelf: 'flex-end',
    marginBottom: hp(3),
  },
  forgotPassText: {
    fontFamily: FONTS.Medium,
    color: COLORS.primary,
    fontSize: wp(3.5),
  },
  loginBtn: {
    marginTop: hp(2),
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: hp(3),
    marginBottom: hp(5),
  },
  footerText: {
    fontFamily: FONTS.Regular,
    color: COLORS.gray,
    fontSize: wp(3.8),
  },
  signupText: {
    fontFamily: FONTS.Bold,
    color: COLORS.primary,
    fontSize: wp(3.8),
  },
});
