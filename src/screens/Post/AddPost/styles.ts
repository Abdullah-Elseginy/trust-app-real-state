import { StyleSheet } from 'react-native';
import { COLORS } from '../../../constants/COLORS';
import { FONTS } from '../../../constants/Fonts';
import { hp, wp } from '../../../constants/Dimensions';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.secondary,
  },
  scrollContainer: {
    paddingBottom: hp(15),
    paddingHorizontal: wp(4),
    paddingTop: hp(1),
  },
  
  // Progress Card - Modern Design
  progressCard: {
    backgroundColor: COLORS.white,
    borderRadius: wp(6),
    padding: wp(5.5),
    marginTop: hp(2),
    marginBottom: hp(2.5),
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
    borderWidth: 1.5,
    borderColor: COLORS.blueLight,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(2),
  },
  progressTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2),
  },
  progressTitle: {
    fontFamily: FONTS.Bold,
    fontSize: wp(4.5),
    color: COLORS.primary,
  },
  progressPercentContainer: {
    backgroundColor: COLORS.blueLight,
    paddingHorizontal: wp(4),
    paddingVertical: hp(0.8),
    borderRadius: wp(5),
  },
  progressPercent: {
    fontFamily: FONTS.Bold,
    fontSize: wp(5.5),
    color: COLORS.Accent,
  },
  progressBarBg: {
    width: '100%',
    height: hp(1.2),
    backgroundColor: COLORS.grayMoreLight,
    borderRadius: wp(3),
    overflow: 'hidden',
    marginBottom: hp(1.5),
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.Accent,
    borderRadius: wp(3),
    shadowColor: COLORS.Accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 4,
  },
  progressFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: wp(2),
  },
  progressSubtext: {
    fontFamily: FONTS.Medium,
    fontSize: wp(3.5),
    color: COLORS.gray,
    textAlign: 'center',
  },
  progressSubtextSuccess: {
    color: COLORS.GreenSmothy,
    fontFamily: FONTS.SemiBold,
  },
  
  // Sections - Modern Card Design
  section: {
    backgroundColor: COLORS.white,
    borderRadius: wp(6),
    padding: wp(5.5),
    marginBottom: hp(2.5),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 1,
    borderColor: COLORS.grayMoreLight,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(2.5),
    paddingBottom: hp(1.5),
    borderBottomWidth: 1.5,
    borderBottomColor: COLORS.blueLight,
  },
  sectionIconContainer: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(5),
    backgroundColor: COLORS.blueLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(3),
  },
  sectionTitle: {
    fontFamily: FONTS.Bold,
    fontSize: wp(5),
    color: COLORS.primary,
    flex: 1,
  },
  
  // Input Spacing
  inputSpacer: {
    height: hp(2),
  },
  
  // Row Layout
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: wp(3),
  },
  halfInput: {
    flex: 1,
  },
  inputLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1.5),
    marginBottom: hp(1),
  },
  inputLabel: {
    fontFamily: FONTS.SemiBold,
    fontSize: wp(3.5),
    color: COLORS.primary,
  },
  
  // Hint Container
  hintContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.yellowlight,
    padding: wp(3.5),
    borderRadius: wp(3),
    marginTop: hp(1.5),
    gap: wp(2),
  },
  hintText: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.2),
    color: COLORS.gray,
    flex: 1,
  },
  
  // Submit Button
  submitBtn: {
    marginTop: hp(3),
    marginBottom: hp(3),
    backgroundColor: COLORS.Accent,
    borderRadius: wp(6),
    paddingVertical: hp(2),
    shadowColor: COLORS.Accent,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
});
