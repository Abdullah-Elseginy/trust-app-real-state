import { StyleSheet } from 'react-native';
import { COLORS, hp, wp } from '../../constants';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: wp(4),
    justifyContent: 'center',
  },
  MainCardBox: {
    padding: wp(4),
    borderWidth: hp(0.15),
    borderRadius: wp(3),
    backgroundColor: COLORS.primary,
    marginBottom: hp(2),
  },
  HomeContainer: {
    flex: 1,
    paddingHorizontal: wp(4),
    backgroundColor: COLORS.white,
    // paddingBottom: hp(15),
  },
});
export default styles;
