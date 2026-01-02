import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  Platform,
} from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
  Layout,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import Icon from '../Icon';
import { styles } from './styles';
import { COLORS } from '../../constants/COLORS';

interface ImageItem {
  uri: string;
  id: string;
}

interface ImageUploaderProps {
  images: ImageItem[];
  onImagesChange: (images: ImageItem[]) => void;
  maxImages?: number;
  onImagePick?: () => Promise<string | null>;
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

const ImageUploader: React.FC<ImageUploaderProps> = ({
  images,
  onImagesChange,
  maxImages = 10,
  onImagePick,
}) => {
  const [loading, setLoading] = useState(false);

  const handleAddImage = async () => {
    if (images.length >= maxImages) {
      Alert.alert('Limit Reached', `You can only upload up to ${maxImages} images.`);
      return;
    }

    setLoading(true);
    
    try {
      // If custom picker provided, use it; otherwise use mock
      let uri: string | null = null;
      
      if (onImagePick) {
        uri = await onImagePick();
      } else {
        // Mock image picker - replace with actual image picker
        const mockImages = [
          'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400',
          'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400',
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400',
          'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400',
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400',
        ];
        uri = mockImages[Math.floor(Math.random() * mockImages.length)];
      }

      if (uri) {
        const newImage: ImageItem = {
          uri,
          id: Date.now().toString() + Math.random(),
        };
        onImagesChange([...images, newImage]);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveImage = (id: string) => {
    onImagesChange(images.filter((img) => img.id !== id));
  };

  const ImageCard = ({ item, index }: { item: ImageItem; index: number }) => {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));

    const handlePressIn = () => {
      scale.value = withSpring(0.95);
    };

    const handlePressOut = () => {
      scale.value = withSpring(1);
    };

    return (
      <AnimatedTouchable
        entering={FadeIn.delay(index * 100).springify()}
        exiting={FadeOut.duration(200)}
        layout={Layout.springify()}
        style={[styles.imageCard, animatedStyle]}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.9}
      >
        <Image source={{ uri: item.uri }} style={styles.image} resizeMode="cover" />
        
        {/* Image Number Badge */}
        <View style={styles.imageBadge}>
          <Text style={styles.imageBadgeText}>{index + 1}</Text>
        </View>

        {/* Remove Button */}
        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => handleRemoveImage(item.id)}
          activeOpacity={0.8}
        >
          <Icon
            type="MaterialCommunityIcons"
            name="close-circle"
            size={24}
            color={COLORS.white}
          />
        </TouchableOpacity>
      </AnimatedTouchable>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>Property Photos</Text>
        <Text style={styles.counter}>
          {images.length} / {maxImages}
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Add Image Button */}
        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddImage}
          disabled={loading || images.length >= maxImages}
          activeOpacity={0.8}
        >
          <Animated.View
            style={[
              styles.addButtonContent,
              (loading || images.length >= maxImages) && styles.addButtonDisabled,
            ]}
          >
            <Icon
              type="MaterialCommunityIcons"
              name={loading ? 'loading' : 'camera-plus'}
              size={32}
              color={images.length >= maxImages ? COLORS.grayLight : COLORS.primary}
            />
            <Text
              style={[
                styles.addButtonText,
                images.length >= maxImages && styles.addButtonTextDisabled,
              ]}
            >
              {loading ? 'Loading...' : 'Add Photo'}
            </Text>
          </Animated.View>
        </TouchableOpacity>

        {/* Image List */}
        {images.map((item, index) => (
          <ImageCard key={item.id} item={item} index={index} />
        ))}
      </ScrollView>

      {images.length === 0 && (
        <View style={styles.emptyState}>
          <Icon
            type="MaterialCommunityIcons"
            name="image-multiple-outline"
            size={48}
            color={COLORS.grayLight}
          />
          <Text style={styles.emptyText}>Add photos to showcase your property</Text>
          <Text style={styles.emptySubtext}>The first photo will be the cover image</Text>
        </View>
      )}
    </View>
  );
};

export default ImageUploader;
