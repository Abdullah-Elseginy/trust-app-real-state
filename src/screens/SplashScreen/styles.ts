import { StyleSheet } from 'react-native';
import { COLORS, FONTS, wp } from '../../constants';
import { hp } from '../../constants/Dimensions';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp(8),
  },
  heroWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: hp(3),
  },
  heroLottie: {
    width: wp(48),
    height: wp(48),
  },
  floatingLeft: {
    position: 'absolute',
    left: -wp(8),
    top: wp(6),
  },
  floatingRight: {
    position: 'absolute',
    right: -wp(8),
    bottom: wp(4),
  },
  miniLottie: {
    width: wp(16),
    height: wp(16),
    opacity: 0.85,
  },
  taglineCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    paddingVertical: hp(2),
    paddingHorizontal: wp(6),
    borderRadius: wp(6),
    alignItems: 'center',
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 18,
    elevation: 8,
  },
  text: {
    color: COLORS.primary,
    fontSize: wp(9),
    textAlign: 'center',
    fontFamily: FONTS.ExtraBold,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  subtitle: {
    marginTop: hp(0.8),
    color: COLORS.Text,
    fontSize: wp(3.6),
    textAlign: 'center',
    fontFamily: FONTS.Regular,
  },
  bottomHint: {
    position: 'absolute',
    bottom: hp(4),
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  hintText: {
    color: COLORS.white,
    fontSize: wp(3.4),
    fontFamily: FONTS.Medium,
    letterSpacing: 0.4,
  },
});

export default styles;
