import { StyleSheet } from 'react-native';
import { COLORS } from '../../../constants/COLORS';
import { hp, wp } from '../../../constants/Dimensions';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.blueLight,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: wp(5),
    paddingBottom: hp(4),
  },
  backgroundTop: {
    position: 'absolute',
    top: -hp(8),
    right: -wp(22),
    width: wp(62),
    height: wp(62),
    borderRadius: wp(31),
    backgroundColor: COLORS.primaryMoreLight,
  },
  backgroundBottom: {
    position: 'absolute',
    bottom: -hp(14),
    left: -wp(30),
    width: wp(80),
    height: wp(80),
    borderRadius: wp(40),
    backgroundColor: COLORS.bluesmothy,
  },
});
