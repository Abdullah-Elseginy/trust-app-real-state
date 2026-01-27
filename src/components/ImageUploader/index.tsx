import React, { useState } from 'react';
import {
  ActivityIndicator,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Icon from '../Icon';
import Apploader from '../AppLoader';
import CustomModal from '../CustomModal';
import { styles } from './styles';
import { COLORS } from '../../constants/COLORS';
import { wp, hp } from '../../constants/Dimensions';
import CustomText from '../CustomText';

interface ImageItem {
  uri: string;
  id: string;
}

interface ImageUploaderProps {
  images: ImageItem[];
  onImagesChange: (images: ImageItem[]) => void;
  maxImages?: number;
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

const ImageUploader: React.FC<ImageUploaderProps> = ({
  images,
  onImagesChange,
  maxImages = 10,
}) => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState(t('common.loading'));
  const [modalVisible, setModalVisible] = useState(false);
  const defaultLoadingMessage = t('common.loading');

  React.useEffect(() => {
    if (!loading) {
      setLoadingMessage(defaultLoadingMessage);
    }
  }, [defaultLoadingMessage, loading]);

  // Animation values for images - persistent
  const imageAnimations = React.useRef<{ [key: string]: any }>({});

  const getImageAnimation = (id: string) => {
    if (!imageAnimations.current[id]) {
      imageAnimations.current[id] = {
        opacity: useSharedValue(0),
        scale: useSharedValue(0.8),
      };
      // Animate in
      imageAnimations.current[id].opacity.value = withTiming(1, { duration: 300 });
      imageAnimations.current[id].scale.value = withSpring(1, { damping: 12 });
    }
    return imageAnimations.current[id];
  };

  const pickImagesFromGallery = async (selectionLimit: number): Promise<string[]> => {
    try {
      const { pickImageFromGallery: pickImage } = await import('../../utils/ImagePicker');
      const results = await pickImage(selectionLimit);
      if (!results?.length) {
        return [];
      }
      return results.map((item) => item.uri).filter(Boolean);
    } catch (error) {
      console.error('Error picking image from gallery:', error);
      return [];
    }
  };

  const takePhotoWithCamera = async (): Promise<string | null> => {
    try {
      const { takePhotoWithCamera: takePhoto } = await import('../../utils/ImagePicker');
      const result = await takePhoto();
      return result?.uri || null;
    } catch (error) {
      console.error('Error taking photo:', error);
      return null;
    }
  };

  const handleAddImage = async (source: 'camera' | 'gallery') => {
    if (images.length >= maxImages) {
      Alert.alert(
        t('media.limitReachedTitle'),
        t('media.limitReachedMessage', { count: maxImages })
      );
      setModalVisible(false);
      return;
    }

    setLoadingMessage(
      source === 'camera'
        ? t('common.openingCamera')
        : t('common.openingGallery')
    );
    setLoading(true);
    setModalVisible(false);

    try {
      if (source === 'camera') {
        const uri = await takePhotoWithCamera();
        if (uri) {
          const newImage: ImageItem = {
            uri,
            id: Date.now().toString() + Math.random(),
          };
          onImagesChange([...images, newImage]);
        } else {
          Alert.alert(t('common.error'), t('media.failedToGetImage'));
        }
        return;
      }

      const remaining = maxImages - images.length;
      const uris = await pickImagesFromGallery(remaining);
      if (!uris.length) {
        Alert.alert(t('common.error'), t('media.failedToGetImages'));
        return;
      }

      const newImages: ImageItem[] = uris.slice(0, remaining).map((uri) => ({
        uri,
        id: Date.now().toString() + Math.random(),
      }));
      onImagesChange([...images, ...newImages]);
    } catch (error) {
      Alert.alert(t('common.error'), t('media.failedToPickImage'));
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveImage = (id: string) => {
    // Remove animation when image is removed
    delete imageAnimations.current[id];
    onImagesChange(images.filter((img) => img.id !== id));
  };

  const ImageCard = ({ item, index }: { item: ImageItem; index: number }) => {
    const anim = getImageAnimation(item.id);
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
      opacity: anim.opacity.value,
      transform: [
        { scale: anim.scale.value * scale.value },
      ],
    }));

    const handlePressIn = () => {
      scale.value = withSpring(0.95);
    };

    const handlePressOut = () => {
      scale.value = withSpring(1);
    };

    return (
      <AnimatedTouchable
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
        <Text style={styles.label}>{t('common.propertyPhotos')}</Text>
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
          onPress={() => setModalVisible(true)}
          disabled={loading || images.length >= maxImages}
          activeOpacity={0.8}
        >
          <Animated.View
            style={[
              styles.addButtonContent,
              (loading || images.length >= maxImages) && styles.addButtonDisabled,
            ]}
          >
            {loading ? (
              <ActivityIndicator size="small" color={COLORS.primary} />
            ) : (
              <Icon
                type="MaterialCommunityIcons"
                name="camera-plus"
                size={32}
                color={images.length >= maxImages ? COLORS.grayLight : COLORS.primary}
              />
            )}
            <Text
              style={[
                styles.addButtonText,
                images.length >= maxImages && styles.addButtonTextDisabled,
              ]}
            >
              {loading ? t('common.loading') : t('common.addPhotos')}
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
          <Text style={styles.emptyText}>{t('media.addPhotosHint')}</Text>
          <Text style={styles.emptySubtext}>{t('media.firstPhotoCover')}</Text>
        </View>
      )}

      {/* Image Source Selection Modal */}
      <CustomModal
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        title={t('media.selectImageSourceTitle')}
        subtitle={t('media.selectImageSourceSubtitle')}
        closeIcon
        modalContentStyle={styles.modalContent}
      >
        <View style={styles.modalOptions}>
          <TouchableOpacity
            style={styles.modalOption}
            onPress={() => handleAddImage('camera')}
            activeOpacity={0.8}
          >
            <View style={[styles.modalOptionIcon, { backgroundColor: COLORS.blueLight }]}>
              <Icon
                type="Ionicons"
                name="camera"
                size={wp(7)}
                color={COLORS.Accent}
              />
            </View>
            <View style={styles.modalOptionTextContainer}>
              <CustomText
                text={t('common.takePhoto')}
                textStyle={styles.modalOptionText}
              />
              <CustomText
                text={t('media.takePhotoSubtitle')}
                textStyle={styles.modalOptionSubtext}
              />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.modalOption}
            onPress={() => handleAddImage('gallery')}
            activeOpacity={0.8}
          >
            <View style={[styles.modalOptionIcon, { backgroundColor: COLORS.blueLight }]}>
              <Icon
                type="Ionicons"
                name="images"
                size={wp(7)}
                color={COLORS.Accent}
              />
            </View>
            <View style={styles.modalOptionTextContainer}>
              <CustomText
                text={t('common.chooseFromGallery')}
                textStyle={styles.modalOptionText}
              />
              <CustomText
                text={t('media.chooseGallerySubtitle')}
                textStyle={styles.modalOptionSubtext}
              />
            </View>
          </TouchableOpacity>
        </View>
      </CustomModal>

      <Apploader visible={loading} message={loadingMessage} />
    </View>
  );
};

export default ImageUploader;
