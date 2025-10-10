import { StyleSheet } from 'react-native';
import { COLORS, FONTS, hp, wp } from '../../constants';

export const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: COLORS.white,
    borderRadius: wp(3),
    marginBottom: hp(2),
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
    width: wp(90),
    alignSelf: 'center',
  },
  image: {
    width: '100%',
    height: hp(25),
  },
  infoBox: {
    padding: wp(3.5),
  },
  nameText: {
    fontFamily: FONTS.SemiBold,
    fontSize: wp(4.5),
    color: COLORS.primary,
  },
  locationText: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.7),
    color: COLORS.grayLight,
    marginTop: hp(0.5),
  },
  priceText: {
    fontFamily: FONTS.Medium,
    fontSize: wp(4),
    color: COLORS.primaryMoreLight,
    marginTop: hp(0.8),
  },
});
