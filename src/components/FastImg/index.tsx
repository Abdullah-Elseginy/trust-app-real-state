import React from 'react';
import FastImage, {
  ResizeMode,
  Source,
  FastImageProps,
} from 'react-native-fast-image';
import { ImageStyle, StyleProp } from 'react-native';
import { styles } from './styles';

interface FastImgProps {
  /** Image source: either a remote URI or a local require() */
  source: Source | string;
  /** Custom style for the image */
  style?: StyleProp<ImageStyle>;
  /** Resize mode (default: cover) */
  resizeMode?: ResizeMode;
  /** Optional children (for overlay content) */
  children?: React.ReactNode;
  /** Caching strategy (default: immutable) */
  cacheControl?: keyof typeof FastImage.cacheControl;
  /** Loading priority (default: normal) */
  priority?: keyof typeof FastImage.priority;
}

/**
 * 🔹 FastImg — A reusable, type-safe wrapper around `react-native-fast-image`
 * with caching, priority, and optional children support.
 */
const FastImg: React.FC<FastImgProps> = ({
  source,
  style,
  resizeMode = FastImage.resizeMode.cover,
  children,
  cacheControl = 'immutable',
  priority = 'normal',
}) => {
  const isRemote = typeof source === 'string';
  const formattedSource: Source = isRemote
    ? {
        uri: source,
        cache: FastImage.cacheControl[cacheControl],
        priority: FastImage.priority[priority],
      }
    : (source as Source);

  return (
    <FastImage
      style={[styles.image, style]}
      source={formattedSource}
      resizeMode={resizeMode}
    >
      {children}
    </FastImage>
  );
};

export default React.memo(FastImg);
