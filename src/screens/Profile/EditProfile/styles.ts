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
  avatarCard: {
    backgroundColor: COLORS.white,
    borderRadius: wp(6),
    padding: wp(5),
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.blueLight,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 8,
    marginBottom: hp(2.5),
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: hp(1.4),
  },
  avatar: {
    width: wp(26),
    height: wp(26),
    borderRadius: wp(13),
    borderWidth: 3,
    borderColor: COLORS.white,
    backgroundColor: COLORS.grayMoreLight,
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: wp(8),
    height: wp(8),
    borderRadius: wp(4),
    backgroundColor: COLORS.Accent,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  subtitle: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.5),
    color: COLORS.gray,
    textAlign: 'center',
    marginBottom: hp(1.2),
  },
  changePhotoBtn: {
    paddingHorizontal: wp(5),
    paddingVertical: hp(1),
    borderRadius: wp(5),
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  changePhotoText: {
    fontFamily: FONTS.SemiBold,
    fontSize: wp(3.6),
    color: COLORS.primary,
  },
  formCard: {
    backgroundColor: COLORS.white,
    borderRadius: wp(6),
    padding: wp(5),
    borderWidth: 1,
    borderColor: COLORS.grayMoreLight,
  },
  sectionTitle: {
    fontFamily: FONTS.Bold,
    fontSize: wp(4.6),
    color: COLORS.primary,
    marginBottom: hp(1.4),
  },
  bioInput: {
    height: hp(12),
    textAlignVertical: 'top',
  },
  bioContainer: {
    alignItems: 'flex-start',
  },
  saveButton: {
    marginTop: hp(1.5),
    borderRadius: wp(5),
    backgroundColor: COLORS.Accent,
  },
});
