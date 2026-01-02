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
    paddingBottom: hp(10),
    paddingHorizontal: wp(5),
  },
  
  // Progress Card
  progressCard: {
    backgroundColor: COLORS.white,
    borderRadius: wp(4),
    padding: wp(4),
    marginTop: hp(2),
    marginBottom: hp(2),
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(1.5),
  },
  progressTitle: {
    fontFamily: FONTS.Bold,
    fontSize: wp(4),
    color: COLORS.Text,
  },
  progressPercent: {
    fontFamily: FONTS.Bold,
    fontSize: wp(5),
    color: COLORS.primary,
  },
  progressBarBg: {
    width: '100%',
    height: hp(0.8),
    backgroundColor: COLORS.grayMoreLight,
    borderRadius: wp(2),
    overflow: 'hidden',
    marginBottom: hp(1),
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: wp(2),
  },
  progressSubtext: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.2),
    color: COLORS.gray,
    textAlign: 'center',
  },
  
  // Sections
  section: {
    backgroundColor: COLORS.white,
    borderRadius: wp(4),
    padding: wp(4),
    marginBottom: hp(2),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontFamily: FONTS.Bold,
    fontSize: wp(4.5),
    color: COLORS.Text,
    marginBottom: hp(2),
  },
  
  // Row Layout
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  
  // Submit Button
  submitBtn: {
    marginTop: hp(2),
    marginBottom: hp(3),
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
});
