import { StyleSheet } from 'react-native';
import { COLORS } from '../../constants/COLORS';
import { FONTS } from '../../constants/Fonts';
import { hp, wp } from '../../constants/Dimensions';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.blueLight,
  },
  scroll: {
    padding: wp(5),
    paddingBottom: hp(12),
  },
  profileCard: {
    backgroundColor: COLORS.white,
    borderRadius: wp(5),
    padding: wp(5),
    alignItems: 'center',
    marginBottom: hp(3),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 5,
  },
  avatarContainer: {
    marginBottom: hp(2),
    position: 'relative',
  },
  avatar: {
    width: wp(25),
    height: wp(25),
    borderRadius: wp(12.5),
    backgroundColor: COLORS.secondary,
  },
  typeBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: COLORS.primary,
    paddingHorizontal: wp(2),
    paddingVertical: hp(0.5),
    borderRadius: wp(2),
  },
  typeText: {
    color: COLORS.white,
    fontFamily: FONTS.Bold,
    fontSize: wp(3),
  },
  name: {
    fontFamily: FONTS.Bold,
    fontSize: wp(5),
    color: COLORS.black,
    marginBottom: hp(0.5),
  },
  detail: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.5),
    color: COLORS.gray,
    marginBottom: hp(0.3),
  },
  editBtn: {
    marginTop: hp(2),
    paddingHorizontal: wp(6),
    paddingVertical: hp(1),
    borderRadius: wp(5),
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  editBtnText: {
    fontFamily: FONTS.Medium,
    color: COLORS.primary,
    fontSize: wp(3.5),
  },
  section: {
    marginBottom: hp(3),
  },
  sectionTitle: {
    fontFamily: FONTS.Bold,
    fontSize: wp(4.5),
    color: COLORS.primary,
    marginBottom: hp(1.5),
    marginLeft: wp(1),
  },
  optionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: wp(4),
    marginBottom: hp(1.5),
    borderRadius: wp(3),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionTitle: {
    fontFamily: FONTS.Medium,
    fontSize: wp(4),
    color: COLORS.black,
  },
});
