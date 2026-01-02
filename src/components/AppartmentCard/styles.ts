import { StyleSheet } from 'react-native';
import { COLORS, FONTS, hp, wp } from '../../constants';

export const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: COLORS.white,
    borderRadius: wp(5),
    marginBottom: hp(2.5),
    overflow: 'hidden',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
    width: wp(90),
    alignSelf: 'center',
  },
  image: {
    width: '100%',
    height: hp(28),
  },
  contentContainer: {
    padding: wp(4),
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: hp(1),
  },
  nameText: {
    fontFamily: FONTS.Bold,
    fontSize: wp(4.8),
    color: COLORS.primary,
    flex: 1,
    marginRight: wp(2),
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.yellowlight,
    paddingHorizontal: wp(2),
    paddingVertical: wp(1),
    borderRadius: wp(2),
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(1.5),
  },
  locationText: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.5),
    color: COLORS.gray,
    marginLeft: wp(1),
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: hp(1),
    paddingTop: hp(1.5),
    borderTopWidth: 1,
    borderTopColor: COLORS.grayMoreLight,
  },
  priceText: {
    fontFamily: FONTS.Bold,
    fontSize: wp(5),
    color: COLORS.primary,
  },
  perMonthText: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.5),
    color: COLORS.gray,
  },
  statsRow: {
    flexDirection: 'row',
    gap: wp(3),
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1),
  },
  statText: {
    fontFamily: FONTS.Medium,
    fontSize: wp(3.2),
    color: COLORS.gray,
  },
  floatingSaveBtn: {
    position: 'absolute',
    top: hp(2),
    right: wp(4),
    backgroundColor: COLORS.white,
    padding: wp(2),
    borderRadius: wp(50),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 10,
  },
});
