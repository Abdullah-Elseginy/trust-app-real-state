import { StyleSheet } from 'react-native';
import { COLORS } from '../../constants/COLORS';
import { FONTS } from '../../constants/Fonts';
import { hp, wp } from '../../constants/Dimensions';

export const styles = StyleSheet.create({
  container: {
    marginBottom: hp(2),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(1.5),
  },
  label: {
    fontFamily: FONTS.SemiBold,
    fontSize: wp(4),
    color: COLORS.Text,
  },
  counter: {
    fontFamily: FONTS.Medium,
    fontSize: wp(3.5),
    color: COLORS.primary,
    backgroundColor: COLORS.blueLight,
    paddingHorizontal: wp(3),
    paddingVertical: hp(0.5),
    borderRadius: wp(3),
  },
  
  // Scroll Content
  scrollContent: {
    paddingVertical: hp(1),
    gap: wp(3),
  },
  
  // Add Button
  addButton: {
    width: wp(30),
    height: wp(30),
    borderRadius: wp(3),
    overflow: 'hidden',
  },
  addButtonContent: {
    flex: 1,
    backgroundColor: COLORS.blueLight,
    borderWidth: 2,
    borderColor: COLORS.primary,
    borderStyle: 'dashed',
    borderRadius: wp(3),
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
  },
  addButtonDisabled: {
    backgroundColor: COLORS.grayMoreLight,
    borderColor: COLORS.grayLight,
  },
  addButtonText: {
    fontFamily: FONTS.Medium,
    fontSize: wp(3),
    color: COLORS.primary,
  },
  addButtonTextDisabled: {
    color: COLORS.grayLight,
  },
  
  // Image Card
  imageCard: {
    width: wp(30),
    height: wp(30),
    borderRadius: wp(3),
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: COLORS.grayMoreLight,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  
  // Image Badge
  imageBadge: {
    position: 'absolute',
    top: wp(2),
    left: wp(2),
    backgroundColor: COLORS.primary,
    width: wp(6),
    height: wp(6),
    borderRadius: wp(3),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  imageBadgeText: {
    fontFamily: FONTS.Bold,
    fontSize: wp(3),
    color: COLORS.white,
  },
  
  // Remove Button
  removeButton: {
    position: 'absolute',
    top: wp(2),
    right: wp(2),
    backgroundColor: COLORS.red,
    borderRadius: wp(6),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  
  // Empty State
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: hp(4),
    gap: hp(1),
  },
  emptyText: {
    fontFamily: FONTS.Medium,
    fontSize: wp(3.5),
    color: COLORS.gray,
  },
  emptySubtext: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3),
    color: COLORS.grayLight,
  },
  
  // Modal Styles
  modalContent: {
    padding: wp(6),
    borderRadius: wp(6),
  },
  modalOptions: {
    gap: hp(2),
    marginTop: hp(1),
  },
  modalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: wp(4),
    backgroundColor: COLORS.blueLight,
    borderRadius: wp(4),
    borderWidth: 1,
    borderColor: COLORS.grayMoreLight,
  },
  modalOptionIcon: {
    width: wp(14),
    height: wp(14),
    borderRadius: wp(7),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(4),
  },
  modalOptionTextContainer: {
    flex: 1,
  },
  modalOptionText: {
    fontFamily: FONTS.SemiBold,
    fontSize: wp(4.2),
    color: COLORS.primary,
    marginBottom: hp(0.3),
  },
  modalOptionSubtext: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.2),
    color: COLORS.gray,
  },
});
