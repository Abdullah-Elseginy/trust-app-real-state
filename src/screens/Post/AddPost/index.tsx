import React, { useState, useMemo } from 'react';
import {
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated from 'react-native-reanimated';

import { styles } from './styles';
import AppInput from '../../../components/AppInput';
import Button from '../../../components/Button';
import CustomText from '../../../components/CustomText';
import AppHeader from '../../../components/AppHeader';
import { CustomDropdown, ImageUploader } from '../../../components';

interface ImageItem {
  uri: string;
  id: string;
}

const AddPostScreen = ({ navigation }: any) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    rooms: '',
    size: '',
    category: '',
    phone: '',
    location: '',
  });

  const [images, setImages] = useState<ImageItem[]>([]);
  const [loading, setLoading] = useState(false);

  const categoryData = [
    { label: 'For Rent', value: 'rent', icon: 'home-city', iconType: 'MaterialCommunityIcons' },
    { label: 'Daily Rent', value: 'daily', icon: 'calendar-today', iconType: 'MaterialCommunityIcons' },
    { label: 'Monthly Rent', value: 'monthly', icon: 'calendar-month', iconType: 'MaterialCommunityIcons' },
    { label: 'For Sale', value: 'sale', icon: 'currency-usd', iconType: 'MaterialCommunityIcons' },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  // Calculate form completion percentage
  const formProgress = useMemo(() => {
    const fields = Object.values(formData);
    const filled = fields.filter((val) => val.trim() !== '').length;
    const hasImages = images.length > 0;
    const totalFields = fields.length + 1; // +1 for images
    return Math.round(((filled + (hasImages ? 1 : 0)) / totalFields) * 100);
  }, [formData, images]);

  const validate = () => {
    if (!formData.title || !formData.price || !formData.category) {
      Alert.alert('Missing Fields', 'Please fill in Title, Price, and Category.');
      return false;
    }
    if (images.length === 0) {
      Alert.alert('No Photos', 'Please add at least one photo of your property.');
      return false;
    }
    return true;
  };

  const handleSubmit = () => {
    if (validate()) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        Alert.alert('Success', 'Post submitted for approval!', [
          { text: 'OK', onPress: () => navigation.goBack() },
        ]);
      }, 1500);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader title="Add New Post" />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Progress Indicator */}
          <View style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <CustomText text="Form Progress" textStyle={styles.progressTitle} />
              <CustomText text={`${formProgress}%`} textStyle={styles.progressPercent} />
            </View>
            <View style={styles.progressBarBg}>
              <Animated.View
                style={[
                  styles.progressBarFill,
                  { width: `${formProgress}%` },
                ]}
              />
            </View>
            <CustomText
              text={formProgress === 100 ? '✓ Ready to submit!' : 'Fill all fields to continue'}
              textStyle={styles.progressSubtext}
            />
          </View>

          {/* Image Upload Section */}
          <View style={styles.section}>
            <ImageUploader images={images} onImagesChange={setImages} maxImages={10} />
          </View>

          {/* Basic Info Section */}
          <View style={styles.section}>
            <CustomText text="Basic Information" textStyle={styles.sectionTitle} />
            
            <AppInput
              label="Apartment Title*"
              placeholder="e.g. Sunny 2BR in Maadi"
              value={formData.title}
              onChangeText={(t) => handleInputChange('title', t)}
            />

            <AppInput
              label="Description"
              placeholder="Describe your property..."
              multiline
              value={formData.description}
              onChangeText={(t) => handleInputChange('description', t)}
            />
          </View>

          {/* Pricing & Category */}
          <View style={styles.section}>
            <CustomText text="Pricing & Type" textStyle={styles.sectionTitle} />
            
            <AppInput
              label="Price (EGP)*"
              placeholder="5000"
              keyboardType="numeric"
              value={formData.price}
              onChangeText={(t) => handleInputChange('price', t)}
            />
            
            <CustomDropdown
              label="Category*"
              data={categoryData}
              value={formData.category}
              onChange={(item) => handleInputChange('category', item.value)}
              placeholder="Select type"
            />
          </View>

          {/* Property Details */}
          <View style={styles.section}>
            <CustomText text="Property Details" textStyle={styles.sectionTitle} />
            
            <View style={styles.row}>
              <View style={{ flex: 1, marginRight: 8 }}>
                <AppInput
                  label="Rooms"
                  placeholder="3"
                  keyboardType="numeric"
                  value={formData.rooms}
                  onChangeText={(t) => handleInputChange('rooms', t)}
                />
              </View>
              <View style={{ flex: 1, marginLeft: 8 }}>
                <AppInput
                  label="Size (m²)"
                  placeholder="120"
                  keyboardType="numeric"
                  value={formData.size}
                  onChangeText={(t) => handleInputChange('size', t)}
                />
              </View>
            </View>
          </View>

          {/* Contact & Location */}
          <View style={styles.section}>
            <CustomText text="Contact & Location" textStyle={styles.sectionTitle} />
            
            <AppInput
              label="Phone Number"
              placeholder="01xxxxxxxxx"
              keyboardType="phone-pad"
              value={formData.phone}
              onChangeText={(t) => handleInputChange('phone', t)}
            />

            <AppInput
              label="Location"
              placeholder="Address or Google Maps link"
              value={formData.location}
              onChangeText={(t) => handleInputChange('location', t)}
            />
          </View>

          {/* Submit Button */}
          <Button
            text={loading ? 'Submitting...' : 'Submit Post'}
            onPress={handleSubmit}
            loading={loading}
            style={styles.submitBtn}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AddPostScreen;

