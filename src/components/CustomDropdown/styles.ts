import { StyleSheet } from 'react-native';
import { COLORS } from '../../constants/COLORS';
import { FONTS } from '../../constants/Fonts';
import { hp, wp } from '../../constants/Dimensions';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: hp(1),
  },
  label: {
    fontSize: wp(3.5),
    color: COLORS.Text,
    fontFamily: FONTS.Medium,
    marginBottom: hp(0.5),
  },
  
  // Selector Button - Matching AppInput
  selector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: wp(3),
    paddingHorizontal: wp(4),
    height: hp(6.5),
  },
  selectorOpen: {
    borderColor: COLORS.primary,
    borderWidth: 1.5,
  },
  selectorError: {
    borderColor: COLORS.red,
  },
  selectorDisabled: {
    backgroundColor: '#F9F9F9',
    opacity: 0.6,
  },
  selectorContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  selectorText: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.8),
    color: COLORS.Text,
    flex: 1,
  },
  placeholderText: {
    color: COLORS.grayLight,
    fontFamily: FONTS.Regular,
  },
  
  // Error
  errorText: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3),
    color: COLORS.red,
    marginTop: hp(0.5),
  },
  
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: wp(5),
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderRadius: wp(4),
    width: '100%',
    maxHeight: hp(60),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: wp(5),
    paddingVertical: hp(2),
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grayMoreLight,
  },
  modalTitle: {
    fontFamily: FONTS.Bold,
    fontSize: wp(4.5),
    color: COLORS.Text,
    flex: 1,
  },
  closeButton: {
    padding: wp(1),
  },
  
  // Search
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.secondary,
    borderRadius: wp(2.5),
    marginHorizontal: wp(5),
    marginVertical: hp(1.5),
    paddingHorizontal: wp(3),
    paddingVertical: hp(1),
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontFamily: FONTS.Regular,
    fontSize: wp(3.8),
    color: COLORS.Text,
    padding: 0,
  },
  
  // List
  list: {
    maxHeight: hp(40),
  },
  listContent: {
    paddingHorizontal: wp(5),
    paddingBottom: hp(2),
  },
  
  // Dropdown Items
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: hp(1.5),
    paddingHorizontal: wp(3),
    borderRadius: wp(2),
    marginVertical: hp(0.3),
  },
  selectedItem: {
    backgroundColor: COLORS.blueLight,
  },
  itemText: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.8),
    color: COLORS.Text,
    flex: 1,
  },
  selectedItemText: {
    fontFamily: FONTS.SemiBold,
    color: COLORS.primary,
  },
  
  // Empty State
  emptyContainer: {
    paddingVertical: hp(4),
    alignItems: 'center',
  },
  emptyText: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.5),
    color: COLORS.grayLight,
  },
});
