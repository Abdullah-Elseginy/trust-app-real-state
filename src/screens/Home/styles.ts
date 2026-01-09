import { StyleSheet } from 'react-native';
import { COLORS } from '../../constants/COLORS';
import { FONTS } from '../../constants/Fonts';
import { hp, wp } from '../../constants/Dimensions';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  headerContainer: {
    // paddingHorizontal: wp(5),
    paddingTop: hp(2),
    marginBottom: hp(1),
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(2.5),
  },
  greetingText: {
    fontFamily: FONTS.Regular,
    fontSize: wp(4),
    color: COLORS.gray,
  },
  userName: {
    fontFamily: FONTS.Bold,
    fontSize: wp(6),
    color: COLORS.primary,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(6),
    backgroundColor: '#ddd',
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  avatarBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: wp(3.5),
    height: wp(3.5),
    borderRadius: wp(1.75),
    backgroundColor: COLORS.GreenSmothy,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: hp(2.5),
  },
  // We use this for overriding CustomInput styles
  compactSearchContainer: {
    flex: 1,
    marginVertical: 0,
    marginRight: wp(3),
  },
  compactSearchInputBox: {
    backgroundColor: COLORS.white,
    height: hp(5.5),
    borderRadius: wp(3),
    borderWidth: 0, // Remove default border
    paddingHorizontal: wp(3),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  searchIcon: {
    marginRight: wp(2),
  },
  filterBtn: {
    width: hp(5.5),
    height: hp(5.5),
    backgroundColor: COLORS.primary,
    borderRadius: wp(3),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  categoriesContainer: {
    marginTop: hp(1),
  },
  chipsContainer: {
    flexDirection: 'row',
    marginBottom: hp(1),
    paddingRight: wp(5),
  },
  chip: {
    paddingHorizontal: wp(5),
    paddingVertical: hp(1.2),
    borderRadius: wp(5),
    backgroundColor: COLORS.white,
    marginRight: wp(2.5),
    borderWidth: 1.5,
    borderColor: COLORS.grayMoreLight,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  activeChip: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  chipText: {
    fontFamily: FONTS.SemiBold,
    color: COLORS.gray,
    fontSize: wp(3.5),
  },
  activeChipText: {
    color: COLORS.white,
    fontFamily: FONTS.Bold,
  },
  listContent: {
    paddingHorizontal: wp(5),
    paddingBottom: hp(15),
    paddingTop: hp(1),
  },

  // Filter Bottom Sheet Styles
  filterScrollContent: {
    padding: wp(5),
    paddingBottom: hp(8),
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(3),
    paddingBottom: hp(2),
    borderBottomWidth: 2,
    borderBottomColor: COLORS.blueLight,
  },
  filterHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(3),
  },
  filterHeaderIconContainer: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(6),
    backgroundColor: COLORS.blueLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterHeaderTitle: {
    fontFamily: FONTS.Bold,
    fontSize: wp(5.5),
    color: COLORS.primary,
  },
  filterResetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2),
    paddingHorizontal: wp(4),
    paddingVertical: hp(1),
    backgroundColor: COLORS.blueLight,
    borderRadius: wp(5),
  },
  filterResetText: {
    fontFamily: FONTS.SemiBold,
    fontSize: wp(3.8),
    color: COLORS.primary,
  },
  filterSection: {
    marginBottom: hp(2.5),
  },
  filterSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2.5),
    marginBottom: hp(1.5),
  },
  filterSectionTitle: {
    fontFamily: FONTS.SemiBold,
    fontSize: wp(4.2),
    color: COLORS.primary,
  },
  filterDisabledInput: {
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
  filterDisabledText: {
    fontFamily: FONTS.Medium,
    fontSize: wp(4),
    color: COLORS.gray,
  },
  filterActionButtons: {
    flexDirection: 'row',
    gap: wp(3),
    marginTop: hp(2),
    paddingTop: hp(2),
    borderTopWidth: 1,
    borderTopColor: COLORS.blueLight,
  },
  filterResetFilterButton: {
    flex: 1,
    paddingVertical: hp(1.8),
    borderRadius: wp(5),
    borderWidth: 2,
    borderColor: COLORS.grayLight,
    backgroundColor: COLORS.white,
  },
  filterResetFilterButtonText: {
    fontFamily: FONTS.SemiBold,
    fontSize: wp(4),
    color: COLORS.gray,
  },
  filterApplyButton: {
    flex: 1,
    paddingVertical: hp(1.8),
    borderRadius: wp(5),
    backgroundColor: COLORS.Accent,
  },
  filterApplyButtonText: {
    fontFamily: FONTS.SemiBold,
    fontSize: wp(4),
    color: COLORS.white,
  },
});

export default styles;
