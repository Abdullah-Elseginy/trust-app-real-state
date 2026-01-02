import { StyleSheet } from 'react-native';
import { COLORS, FONTS, hp, wp } from '../../constants';

export const styles = StyleSheet.create({
  arrowBack: {
    justifyContent: 'center',
    padding: wp(1.5),
    borderRadius: wp(1.5),
    width: wp(10),
    height: wp(1),
  },
  headerContainer: {
    paddingVertical: hp(2),
    borderColor: COLORS.primary,
    borderBottomWidth: hp(0.15),
    backgroundColor: COLORS.white,
    marginBottom: hp(1.5),
    paddingHorizontal: wp(5),
  },
  titleBox: {
    flex: 1,
  },
  title: {
    fontSize: wp(4.5),
    color: COLORS.Text,
    textTransform: 'capitalize',
    fontFamily: FONTS.Medium,
  },
});
