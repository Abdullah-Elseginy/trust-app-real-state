/**
 * Image Picker Utility
 * Handles camera and gallery image selection
 * 
 * To use real camera/gallery, install: npm install react-native-image-picker
 * Then uncomment the imports and implementation below
 */

import { Alert } from 'react-native';

// Uncomment when react-native-image-picker is installed:
// import { launchCamera, launchImageLibrary, ImagePickerResponse, ImagePickerOptions } from 'react-native-image-picker';

export interface ImagePickerResult {
  uri: string;
  type?: string;
  fileName?: string;
  fileSize?: number;
}

/**
 * Pick image from gallery
 */
export const pickImageFromGallery = async (
  selectionLimit = 1,
): Promise<ImagePickerResult[] | null> => {
  try {
    const { launchImageLibrary } = await import('react-native-image-picker');

    return new Promise((resolve) => {
      const options = {
        mediaType: 'photo',
        quality: 0.8,
        selectionLimit,
      };

      launchImageLibrary(options, (response: any) => {
        if (response.didCancel) {
          resolve(null);
          return;
        }

        if (response.errorCode) {
          Alert.alert('Error', response.errorMessage || 'Failed to pick image');
          resolve(null);
          return;
        }

        if (response.assets && response.assets.length) {
          const mappedAssets = response.assets
            .filter((asset: any) => asset?.uri)
            .map((asset: any) => ({
              uri: asset.uri || '',
              type: asset.type,
              fileName: asset.fileName,
              fileSize: asset.fileSize,
            }));
          resolve(mappedAssets.length ? mappedAssets : null);
        } else {
          resolve(null);
        }
      });
    });
  } catch (error) {
    console.warn('react-native-image-picker not available, using mock data');

    // Mock implementation for development
    const mockImages = [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400',
    ];
    
    // Simulate async operation
    await new Promise(resolve => setTimeout(resolve, 500));

    const limit =
      selectionLimit === 0
        ? mockImages.length
        : Math.min(selectionLimit, mockImages.length);
    const shuffled = [...mockImages].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, Math.max(1, limit));

    return selected.map((uri, index) => ({
      uri,
      type: 'image/jpeg',
      fileName: `image-${index + 1}.jpg`,
    }));
  }
};

/**
 * Take photo with camera
 */
export const takePhotoWithCamera = async (): Promise<ImagePickerResult | null> => {
  try {
    const { launchCamera } = await import('react-native-image-picker');

    return new Promise((resolve) => {
      const options = {
        mediaType: 'photo',
        quality: 0.8,
        saveToPhotos: true,
      };

      launchCamera(options, (response: any) => {
        if (response.didCancel) {
          resolve(null);
          return;
        }

        if (response.errorCode) {
          if (response.errorCode === 'camera_unavailable') {
            Alert.alert('Camera Unavailable', 'Camera is not available on this device');
          } else {
            Alert.alert('Error', response.errorMessage || 'Failed to take photo');
          }
          resolve(null);
          return;
        }

        if (response.assets && response.assets[0]) {
          const asset = response.assets[0];
          resolve({
            uri: asset.uri || '',
            type: asset.type,
            fileName: asset.fileName,
            fileSize: asset.fileSize,
          });
        } else {
          resolve(null);
        }
      });
    });
  } catch (error) {
    console.warn('react-native-image-picker not available, using mock data');

    // Mock implementation for development
    const mockImages = [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400',
    ];
    
    // Simulate async operation
    await new Promise(resolve => setTimeout(resolve, 800));
    
    return {
      uri: mockImages[Math.floor(Math.random() * mockImages.length)],
      type: 'image/jpeg',
      fileName: 'camera-photo.jpg',
    };
  }
};

