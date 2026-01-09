# Camera Integration Guide

## Current Implementation

The `ImageUploader` component now includes:
- ✅ CustomModal for choosing between Camera and Gallery
- ✅ Persistent animations that don't disappear when images are added
- ✅ Modern UI with icon-based selection

## To Add Real Camera Functionality

### Step 1: Install react-native-image-picker

```bash
npm install react-native-image-picker
# or
yarn add react-native-image-picker

# For iOS
cd ios && pod install && cd ..
```

### Step 2: Update ImageUploader Component

Replace the mock functions in `src/components/ImageUploader/index.tsx`:

```typescript
import { launchCamera, launchImageLibrary, ImagePickerResponse } from 'react-native-image-picker';

const pickImageFromGallery = async (): Promise<string | null> => {
  return new Promise((resolve) => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 0.8,
        selectionLimit: 1,
      },
      (response: ImagePickerResponse) => {
        if (response.didCancel || response.errorCode) {
          resolve(null);
        } else if (response.assets && response.assets[0]) {
          resolve(response.assets[0].uri || null);
        } else {
          resolve(null);
        }
      }
    );
  });
};

const takePhotoWithCamera = async (): Promise<string | null> => {
  return new Promise((resolve) => {
    launchCamera(
      {
        mediaType: 'photo',
        quality: 0.8,
        saveToPhotos: true,
      },
      (response: ImagePickerResponse) => {
        if (response.didCancel || response.errorCode) {
          resolve(null);
        } else if (response.assets && response.assets[0]) {
          resolve(response.assets[0].uri || null);
        } else {
          resolve(null);
        }
      }
    );
  });
};
```

### Step 3: Add Permissions

#### Android (`android/app/src/main/AndroidManifest.xml`)

```xml
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
```

#### iOS (`ios/trust/Info.plist`)

```xml
<key>NSCameraUsageDescription</key>
<string>We need access to your camera to take photos for your property listings</string>
<key>NSPhotoLibraryUsageDescription</key>
<string>We need access to your photo library to select images for your property listings</string>
```

### Step 4: Request Permissions at Runtime (Optional)

You can add permission requests before opening camera/gallery:

```typescript
import { request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import { Platform } from 'react-native';

const requestCameraPermission = async () => {
  if (Platform.OS === 'android') {
    const result = await request(PERMISSIONS.ANDROID.CAMERA);
    return result === RESULTS.GRANTED;
  } else {
    const result = await request(PERMISSIONS.IOS.CAMERA);
    return result === RESULTS.GRANTED;
  }
};
```

## Alternative: Using Expo Image Picker

If you're using Expo or want a simpler solution:

```bash
npx expo install expo-image-picker
```

Then use:
```typescript
import * as ImagePicker from 'expo-image-picker';

const pickImageFromGallery = async () => {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    quality: 0.8,
  });
  
  if (!result.canceled) {
    return result.assets[0].uri;
  }
  return null;
};

const takePhotoWithCamera = async () => {
  const result = await ImagePicker.launchCameraAsync({
    allowsEditing: true,
    quality: 0.8,
  });
  
  if (!result.canceled) {
    return result.assets[0].uri;
  }
  return null;
};
```

## Current Features

✅ **Persistent Animations**: Images animate in smoothly and animations persist
✅ **Modal Selection**: Beautiful modal with camera/gallery options
✅ **Modern Design**: Icon-based UI matching your app's design system
✅ **Error Handling**: Proper error messages and loading states
✅ **Image Management**: Add, remove, and reorder images with smooth animations

## Notes

- The current implementation uses mock images for testing
- Replace the mock functions with actual image picker calls as shown above
- All animations are persistent and won't disappear when images are added
- The modal automatically closes after selection

