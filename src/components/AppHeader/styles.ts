import { StyleSheet } from 'react-native';
import { COLORS, FONTS, hp, wp } from '../../constants';

export const styles = StyleSheet.create({
  headerContainer: {
    paddingVertical: hp(2),
    paddingHorizontal: wp(4),
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.blueLight,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  leftSection: {
    minWidth: wp(12),
    alignItems: 'flex-start',
  },
  leftSectionRTL: {
    alignItems: 'flex-end',
  },
  arrowBack: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: wp(2),
    borderRadius: wp(2.5),
    backgroundColor: COLORS.blueLight,
    width: wp(10),
    height: wp(10),
  },
  titleBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: wp(2),
  },
  title: {
    fontSize: wp(5),
    color: COLORS.primary,
    textTransform: 'capitalize',
    fontFamily: FONTS.Bold,
    textAlign: 'center',
  },
  rightSection: {
    minWidth: wp(12),
    alignItems: 'flex-end',
  },
  rightSectionRTL: {
    alignItems: 'flex-start',
  },
  rightIconButton: {
    padding: wp(2),
    borderRadius: wp(2.5),
  },
});
