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
    paddingTop: hp(2),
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
  subtitleContainer: {
    marginBottom: hp(3),
    marginTop: hp(1),
  },
  subtitle: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.6),
    color: COLORS.blue,
  },
  photoUpload: {
    alignSelf: 'center',
    marginBottom: hp(3),
    alignItems: 'center',
  },
  photoCircle: {
    width: wp(20),
    height: wp(20),
    borderRadius: wp(10),
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(1),
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 5,
  },
  photoText: {
    fontSize: wp(8),
    color: COLORS.Accent,
  },
  uploadLabel: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.4),
    color: COLORS.gray,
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
  errorText: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.2),
    color: COLORS.red,
    marginTop: hp(0.5),
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: hp(2),
  },
  checkbox: {
    width: wp(5),
    height: wp(5),
    borderWidth: 1,
    borderColor: COLORS.primary,
    marginRight: wp(3),
    borderRadius: wp(1),
  },
  checkboxChecked: {
    backgroundColor: COLORS.primary,
  },
  checkboxLabel: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.4),
    color: COLORS.black,
  },
  signupBtn: {
    marginTop: hp(1),
  },
});
