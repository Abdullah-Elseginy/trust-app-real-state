import { StyleSheet } from 'react-native';
import { COLORS } from '../../constants/COLORS';
import { FONTS } from '../../constants/Fonts';
import { hp, wp } from '../../constants/Dimensions';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  headerContainer: {
    paddingHorizontal: wp(5),
    paddingTop: hp(2),
    marginBottom: hp(1),
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(2.5),
  },
  greetingText: {
    fontFamily: FONTS.Regular,
    fontSize: wp(4),
    color: COLORS.gray,
  },
  userName: {
    fontFamily: FONTS.Bold,
    fontSize: wp(6),
    color: COLORS.primary,
  },
  avatar: {
      width: wp(10),
      height: wp(10),
      borderRadius: wp(5),
      backgroundColor: '#ddd',
  },
  searchRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: hp(2.5),
  },
  // We use this for overriding CustomInput styles
  compactSearchContainer: {
     flex: 1, 
     marginVertical: 0,
     marginRight: wp(3),
  },
  compactSearchInputBox: {
      backgroundColor: COLORS.white,
      height: hp(5.5),
      borderRadius: wp(3),
      borderWidth: 0, // Remove default border
      paddingHorizontal: wp(3),
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 5,
      elevation: 3,
  },
  searchIcon: {
      marginRight: wp(2),
  },
  filterBtn: {
      width: hp(5.5),
      height: hp(5.5),
      backgroundColor: COLORS.primary,
      borderRadius: wp(3),
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: COLORS.primary,
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.3,
      shadowRadius: 5,
      elevation: 5,
  },
  chipsContainer: {
    flexDirection: 'row',
    marginBottom: hp(1),
  },
  chip: {
    paddingHorizontal: wp(4.5),
    paddingVertical: hp(0.8),
    borderRadius: wp(4),
    backgroundColor: COLORS.white,
    marginRight: wp(2.5),
    borderWidth: 1,
    borderColor: '#eee',
  },
  activeChip: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontFamily: FONTS.Medium,
    color: COLORS.gray,
    fontSize: wp(3.2),
  },
  activeChipText: {
    color: COLORS.white,
  },
  listContent: {
    paddingHorizontal: wp(5),
    paddingBottom: hp(15), 
  },
});

export default styles;
