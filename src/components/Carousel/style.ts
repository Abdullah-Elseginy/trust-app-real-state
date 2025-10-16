import { StyleSheet } from 'react-native';
import { COLORS, hp, wp } from '../../constants';

export const styles = StyleSheet.create({
  //   CarousalBox: {
  // justifyContent: 'center',
  // alignItems: 'center',
  // borderWidth: wp(1),
  // marginRight: wp(1),
  //   },
  //   paginationContainer: {
  //     flexDirection: 'row',
  //     justifyContent: 'center',
  //     marginTop: 10,
  //   },
  //   dot: {
  //     width: 8,
  //     height: 8,
  //     borderRadius: 4,
  //     marginHorizontal: 4,
  //   },
  //   activeDot: {
  //     backgroundColor: COLORS.primary, // Active dot color
  //   },
  //   inactiveDot: {
  //     backgroundColor: COLORS.primaryMoreLight, // Inactive dot color
  //   },
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: hp(1),
  },
  dot: {
    width: wp(3),
    height: hp(1),
    borderRadius: wp(1),
    marginHorizontal: wp(1),
  },
  activeDot: {
    backgroundColor: COLORS.primary,
    width: wp(5),
  },
  inactiveDot: {
    backgroundColor: COLORS.secondary,
  },
});
