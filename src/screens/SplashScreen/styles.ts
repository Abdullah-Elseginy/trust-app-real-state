import { StyleSheet } from 'react-native';
import { COLORS, FONTS, wp } from '../../constants';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  textContainer: {
    position: 'absolute',
    top: '40%', // يخلي النص في منتصف الشاشة
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  text: {
    color: COLORS.white,
    fontSize: wp(8),
    fontWeight: '700',
    textAlign: 'center',
    fontFamily: FONTS.ExtraLight,
    textTransform: 'uppercase',
  },
});
export default styles;
