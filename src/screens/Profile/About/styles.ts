import { StyleSheet } from 'react-native';
import { COLORS } from '../../../constants/COLORS';
import { FONTS } from '../../../constants/Fonts';
import { hp, wp } from '../../../constants/Dimensions';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.blueLight,
  },
  backgroundTop: {
    position: 'absolute',
    top: -hp(6),
    right: -wp(18),
    width: wp(52),
    height: wp(52),
    borderRadius: wp(26),
    backgroundColor: COLORS.primaryMoreLight,
  },
  backgroundBottom: {
    position: 'absolute',
    bottom: -hp(10),
    left: -wp(24),
    width: wp(70),
    height: wp(70),
    borderRadius: wp(35),
    backgroundColor: COLORS.bluesmothy,
  },
  scroll: {
    padding: wp(5),
    paddingBottom: hp(10),
  },
  heroCard: {
    backgroundColor: COLORS.white,
    borderRadius: wp(6),
    padding: wp(5),
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 8,
    borderWidth: 1,
    borderColor: COLORS.blueLight,
    marginBottom: hp(2.5),
  },
  brandTitle: {
    fontFamily: FONTS.ExtraBold,
    fontSize: wp(7),
    color: COLORS.primary,
    marginBottom: hp(0.6),
  },
  heroText: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.6),
    color: COLORS.gray,
    lineHeight: wp(5.2),
  },
  infoCard: {
    backgroundColor: COLORS.white,
    borderRadius: wp(6),
    padding: wp(5),
    borderWidth: 1,
    borderColor: COLORS.grayMoreLight,
    marginBottom: hp(2),
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: hp(0.8),
  },
  infoLabel: {
    fontFamily: FONTS.Medium,
    fontSize: wp(3.6),
    color: COLORS.gray,
  },
  infoValue: {
    fontFamily: FONTS.SemiBold,
    fontSize: wp(3.8),
    color: COLORS.primary,
  },
  valuesCard: {
    backgroundColor: COLORS.white,
    borderRadius: wp(6),
    padding: wp(5),
    borderWidth: 1,
    borderColor: COLORS.grayMoreLight,
  },
  sectionTitle: {
    fontFamily: FONTS.Bold,
    fontSize: wp(4.4),
    color: COLORS.primary,
    marginBottom: hp(1.4),
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2.5),
    marginBottom: hp(1),
  },
  valueIcon: {
    width: wp(9.5),
    height: wp(9.5),
    borderRadius: wp(4.75),
    backgroundColor: COLORS.blueLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  valueText: {
    fontFamily: FONTS.Medium,
    fontSize: wp(3.6),
    color: COLORS.gray,
  },
});
