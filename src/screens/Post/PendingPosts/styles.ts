import { StyleSheet } from 'react-native';
import { COLORS } from '../../../constants/COLORS';
import { FONTS } from '../../../constants/Fonts';
import { hp, wp } from '../../../constants/Dimensions';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.secondary,
  },
  list: {
    padding: wp(4),
    paddingBottom: hp(10),
  },
  
  // Card Styles
  cardWrapper: {
    marginBottom: hp(2),
    position: 'relative',
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: wp(4),
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
    overflow: 'hidden',
  },
  
  
  // Image Container
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: hp(22),
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  
  // Status Badge
  statusBadge: {
    position: 'absolute',
    top: hp(1.5),
    right: wp(3),
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: wp(3),
    paddingVertical: hp(0.7),
    borderRadius: wp(5),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  statusText: {
    fontFamily: FONTS.SemiBold,
    fontSize: wp(3),
  },
  
  // Content Section
  content: {
    padding: wp(4),
  },
  title: {
    fontFamily: FONTS.Bold,
    fontSize: wp(4.5),
    color: COLORS.Text,
    marginBottom: hp(1.5),
    lineHeight: wp(5.5),
  },
  
  // Details Rows
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: hp(0.8),
  },
  location: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.5),
    color: COLORS.gray,
  },
  price: {
    fontFamily: FONTS.SemiBold,
    fontSize: wp(4),
    color: COLORS.primary,
  },
  date: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.2),
    color: COLORS.grayLight,
  },
  
  // Action Buttons
  actionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp(2),
    paddingTop: hp(2),
    borderTopWidth: 1,
    borderTopColor: COLORS.grayMoreLight,
    gap: wp(2),
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: hp(1.2),
    backgroundColor: COLORS.secondary,
    borderRadius: wp(2),
  },
  actionText: {
    fontFamily: FONTS.Medium,
    fontSize: wp(3.3),
    color: COLORS.primary,
  },
  
  // Empty State
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp(10),
  },
  emptyTitle: {
    fontFamily: FONTS.Bold,
    fontSize: wp(5.5),
    color: COLORS.Text,
    marginTop: hp(3),
    marginBottom: hp(1),
  },
  emptySubtitle: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.8),
    color: COLORS.gray,
    textAlign: 'center',
    marginBottom: hp(4),
    lineHeight: wp(5.5),
  },
  emptyButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: wp(8),
    paddingVertical: hp(1.8),
    borderRadius: wp(3),
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  emptyButtonText: {
    fontFamily: FONTS.SemiBold,
    fontSize: wp(4),
    color: COLORS.white,
  },
  deleteModalContent: {
    padding: wp(5),
    borderRadius: wp(4),
  },
  deleteModalActions: {
    flexDirection: 'row',
    gap: wp(3),
    marginTop: hp(2),
  },
  deleteModalCancel: {
    flex: 1,
    paddingVertical: hp(1.5),
    borderRadius: wp(3),
    borderWidth: 2,
    borderColor: COLORS.grayLight,
    backgroundColor: COLORS.white,
  },
  deleteModalCancelText: {
    fontFamily: FONTS.SemiBold,
    color: COLORS.gray,
    fontSize: wp(3.8),
  },
  deleteModalConfirm: {
    flex: 1,
    paddingVertical: hp(1.5),
    borderRadius: wp(3),
    backgroundColor: COLORS.red,
  },
  deleteModalConfirmText: {
    fontFamily: FONTS.SemiBold,
    color: COLORS.white,
    fontSize: wp(3.8),
  },
});

