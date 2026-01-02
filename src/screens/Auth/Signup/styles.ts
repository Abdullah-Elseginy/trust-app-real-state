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
    paddingBottom: hp(5),
  },
  // Header styles are removed as we use AppHeader, 
  // but we might need spacing for subtitle if not in header
  subtitleContainer: {
    marginBottom: hp(3),
    marginTop: -hp(1), // Adjust spacing after header
  },
  subtitle: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.8),
    color: COLORS.gray,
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
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(1),
  },
  photoText: {
    fontSize: wp(8),
    color: COLORS.primary,
  },
  uploadLabel: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.5),
    color: COLORS.gray,
  },
  form: {
    width: '100%',
  },
  label: {
    fontFamily: FONTS.Medium,
    fontSize: wp(4),
    color: COLORS.black,
    marginBottom: hp(0.5),
    marginTop: hp(1),
  },
  dropdown: {
    height: hp(6.5),
    borderColor: '#E8E8E8',
    borderWidth: 1,
    borderRadius: wp(3),
    backgroundColor: '#F9F9F9',
    paddingHorizontal: wp(3),
  },
  dropdownError: {
    borderColor: 'red',
  },
  placeholderStyle: {
    fontSize: wp(4),
    color: COLORS.gray,
    fontFamily: FONTS.Regular,
  },
  selectedTextStyle: {
    fontSize: wp(4),
    color: COLORS.black,
    fontFamily: FONTS.Regular,
  },
  errorText: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3),
    color: 'red',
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
    fontSize: wp(3.5),
    color: COLORS.black,
  },
  signupBtn: {
    marginTop: hp(1),
  },
});
