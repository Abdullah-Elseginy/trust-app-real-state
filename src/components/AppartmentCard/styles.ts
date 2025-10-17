import { StyleSheet } from 'react-native';
import { COLORS, FONTS, hp, wp } from '../../constants';

export const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: COLORS.white,
    borderRadius: wp(3),
    marginBottom: hp(2),
    overflow: 'hidden',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 1,
    width: wp(90),
    alignSelf: 'center',
    borderBottomWidth: hp(0.3),
    borderColor: COLORS.primary,
  },
  image: {
    width: '100%',
    height: hp(20),
  },
  infoBox: {
    paddingHorizontal: wp(3.5),
    marginTop: hp(1),
  },
  nameText: {
    fontFamily: FONTS.SemiBold,
    fontSize: wp(4.5),
    color: COLORS.primary,
  },
  locationText: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.7),
    marginTop: hp(0.5),
  },
  priceText: {
    fontFamily: FONTS.Medium,
    fontSize: wp(4),
    marginTop: hp(0.5),
  },
  locationBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(0.5),
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  SavebuttomStyle: {
    width: wp(20),
    height: hp(4),
    backgroundColor: COLORS.white,
    borderWidth: wp(0.2),
    borderColor: COLORS.primary,
  },
  btntxtStyle: {
    textTransform: 'none',
    color: COLORS.primary,
  },
});
