import { StyleSheet } from 'react-native';
import { COLORS } from '../../constants/COLORS';
import { FONTS } from '../../constants/Fonts';
import { hp, wp } from '../../constants/Dimensions';

const CELL_SIZE = wp(12.5);

export const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: wp(6),
    paddingHorizontal: wp(5),
    paddingVertical: hp(3.5),
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 7,
  },
  title: {
    fontFamily: FONTS.ExtraBold,
    fontSize: wp(7),
    color: COLORS.primary,
  },
  subtitle: {
    fontFamily: FONTS.Medium,
    fontSize: wp(3.6),
    color: COLORS.blue,
    marginTop: hp(0.6),
  },
  helperText: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.4),
    color: COLORS.gray,
    marginTop: hp(1.6),
  },
  codeFieldRoot: {
    marginTop: hp(2.4),
    justifyContent: 'space-between',
    width: '100%',
  },
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    borderRadius: wp(3),
    borderWidth: 1,
    borderColor: COLORS.grayLight,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  focusCell: {
    borderColor: COLORS.Accent,
    shadowColor: COLORS.Accent,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 3,
  },
  filledCell: {
    backgroundColor: COLORS.blueLight,
    borderColor: COLORS.primary,
  },
  cellText: {
    fontFamily: FONTS.Bold,
    fontSize: wp(5),
    color: COLORS.primary,
  },
  primaryButton: {
    marginTop: hp(2.6),
    borderRadius: wp(5),
    backgroundColor: COLORS.Accent,
  },
  linkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp(2.2),
  },
  linkText: {
    fontFamily: FONTS.SemiBold,
    fontSize: wp(3.6),
    color: COLORS.Accent,
  },
  linkTextMuted: {
    fontFamily: FONTS.Medium,
    fontSize: wp(3.6),
    color: COLORS.gray,
  },
});
