import { StyleSheet } from 'react-native';
import { COLORS } from '../../../constants/COLORS';
import { FONTS } from '../../../constants/Fonts';
import { hp, wp } from '../../../constants/Dimensions';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },
  backgroundTop: {
    position: 'absolute',
    top: -hp(8),
    right: -wp(20),
    width: wp(60),
    height: wp(60),
    borderRadius: wp(30),
    backgroundColor: COLORS.primaryMoreLight,
  },
  backgroundBottom: {
    position: 'absolute',
    bottom: -hp(12),
    left: -wp(22),
    width: wp(72),
    height: wp(72),
    borderRadius: wp(36),
    backgroundColor: COLORS.bluesmothy,
  },
  scroll: {
    padding: wp(5),
    paddingBottom: hp(12),
  },
  heroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: wp(7),
    padding: wp(4.5),
    borderWidth: 1,
    borderColor: '#E6EEF8',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 6,
    marginBottom: hp(2.2),
  },
  heroIconWrap: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(6),
    backgroundColor: '#EDF3FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: wp(3.5),
  },
  heroTextWrap: {
    flex: 1,
  },
  heroTitle: {
    fontFamily: FONTS.SemiBold,
    fontSize: wp(4.2),
    color: COLORS.primary,
  },
  heroSubtitle: {
    marginTop: hp(0.4),
    fontFamily: FONTS.Regular,
    fontSize: wp(3.2),
    color: COLORS.gray,
  },
  sectionCard: {
    backgroundColor: COLORS.white,
    borderRadius: wp(7),
    padding: wp(4.5),
    borderWidth: 1,
    borderColor: '#E6EEF8',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 5,
    marginBottom: hp(2.2),
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(1.6),
  },
  sectionIcon: {
    width: wp(9),
    height: wp(9),
    borderRadius: wp(4.5),
    backgroundColor: COLORS.blueLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: wp(3),
  },
  sectionTitle: {
    fontFamily: FONTS.SemiBold,
    fontSize: wp(4),
    color: COLORS.primary,
  },
  inputSpacing: {
    marginBottom: hp(1.6),
  },
  multilineInput: {
    height: hp(12),
    textAlignVertical: 'top',
  },
  multilineContainer: {
    alignItems: 'flex-start',
  },
  saveButton: {
    borderRadius: wp(5.5),
    backgroundColor: COLORS.Accent,
    marginTop: hp(0.6),
  },
});
