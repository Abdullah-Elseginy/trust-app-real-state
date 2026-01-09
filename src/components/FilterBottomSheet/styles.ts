import { StyleSheet } from 'react-native';
import { COLORS } from '../../constants/COLORS';
import { FONTS } from '../../constants/Fonts';
import { hp, wp } from '../../constants/Dimensions';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollContent: {
    padding: wp(5),
    paddingBottom: hp(8),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(3),
    paddingBottom: hp(2),
    borderBottomWidth: 2,
    borderBottomColor: COLORS.blueLight,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(3),
  },
  headerIconContainer: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(6),
    backgroundColor: COLORS.blueLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontFamily: FONTS.Bold,
    fontSize: wp(5.5),
    color: COLORS.primary,
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2),
    paddingHorizontal: wp(4),
    paddingVertical: hp(1),
    backgroundColor: COLORS.blueLight,
    borderRadius: wp(5),
  },
  resetText: {
    fontFamily: FONTS.SemiBold,
    fontSize: wp(3.8),
    color: COLORS.primary,
  },
  section: {
    marginBottom: hp(2.5),
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2.5),
    marginBottom: hp(1.5),
  },
  sectionTitle: {
    fontFamily: FONTS.SemiBold,
    fontSize: wp(4.2),
    color: COLORS.primary,
  },
  disabledInput: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.grayMoreLight,
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.8),
    borderRadius: wp(3),
    borderWidth: 1,
    borderColor: COLORS.grayLight,
  },
  disabledText: {
    fontFamily: FONTS.Medium,
    fontSize: wp(4),
    color: COLORS.gray,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: wp(3),
    marginTop: hp(2),
    paddingTop: hp(2),
    borderTopWidth: 1,
    borderTopColor: COLORS.blueLight,
  },
  resetFilterButton: {
    flex: 1,
    paddingVertical: hp(1.8),
    borderRadius: wp(5),
    borderWidth: 2,
    borderColor: COLORS.grayLight,
    backgroundColor: COLORS.white,
  },
  resetFilterButtonText: {
    fontFamily: FONTS.SemiBold,
    fontSize: wp(4),
    color: COLORS.gray,
  },
  applyButton: {
    flex: 1,
    paddingVertical: hp(1.8),
    borderRadius: wp(5),
    backgroundColor: COLORS.Accent,
  },
  applyButtonText: {
    fontFamily: FONTS.SemiBold,
    fontSize: wp(4),
    color: COLORS.white,
  },
});

