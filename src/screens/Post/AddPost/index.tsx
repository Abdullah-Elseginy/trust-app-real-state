import React, { useMemo, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from 'react-native';

import { styles } from './styles';
import {
  AppHeader,
  AppScreenContainer,
  Button,
  CustomModal,
  StepIndicatorBar,
} from '../../../components';
import { COLORS } from '../../../constants/COLORS';
import BasicStep from './BasicStep';
import ContactStep from './ContactStep';
import DetailsStep from './DetailsStep';
import MediaStep from './MediaStep';
import PaymentStep from './PaymentStep';
import PricingStep from './PricingStep';
import { ImageItem } from './types';

const steps = [
  { key: 'media', title: 'Photos', subtitle: 'Upload property images' },
  { key: 'basic', title: 'Basics', subtitle: 'Title and description' },
  { key: 'pricing', title: 'Pricing', subtitle: 'Price and listing type' },
  { key: 'details', title: 'Details', subtitle: 'Rooms and size' },
  { key: 'contact', title: 'Contact', subtitle: 'Phone and location' },
  { key: 'payment', title: 'Payment', subtitle: 'Choose publish method' },
];

const categoryData = [
  {
    label: 'For Rent',
    value: 'rent',
    icon: 'home-city',
    iconType: 'MaterialCommunityIcons',
  },
  {
    label: 'Daily Rent',
    value: 'daily',
    icon: 'calendar-today',
    iconType: 'MaterialCommunityIcons',
  },
  {
    label: 'Monthly Rent',
    value: 'monthly',
    icon: 'calendar-month',
    iconType: 'MaterialCommunityIcons',
  },
  {
    label: 'For Sale',
    value: 'sale',
    icon: 'currency-usd',
    iconType: 'MaterialCommunityIcons',
  },
];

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
  const [currentStep, setCurrentStep] = useState(0);
  const freePostsLeft = 2;
  const [paymentMethod, setPaymentMethod] = useState(
    freePostsLeft > 0 ? 'free' : 'card'
  );
  const [publishModalVisible, setPublishModalVisible] = useState(false);
  const [publishCopy, setPublishCopy] = useState({
    title: '',
    message: '',
  });

  const paymentOptions = useMemo(() => {
    const baseOptions = [
      {
        id: 'card',
        title: 'Card Payment',
        subtitle: 'Visa, MasterCard',
        icon: 'card-outline',
        iconType: 'Ionicons',
      },
      {
        id: 'wallet',
        title: 'Wallet',
        subtitle: 'Pay from in-app wallet',
        icon: 'wallet-outline',
        iconType: 'Ionicons',
      },
      {
        id: 'cash',
        title: 'Cash on Review',
        subtitle: 'Pay after approval',
        icon: 'cash-outline',
        iconType: 'Ionicons',
      },
    ];

    if (freePostsLeft > 0) {
      return [
        {
          id: 'free',
          title: 'Use Free Post',
          subtitle: `${freePostsLeft} free posts left`,
          icon: 'gift-outline',
          iconType: 'Ionicons',
        },
        ...baseOptions,
      ];
    }

    return baseOptions;
  }, [freePostsLeft]);

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const stepErrors = [
    'Add at least one photo to continue.',
    'Enter a title for your listing.',
    'Add price and select a category.',
    'Enter rooms and size.',
    'Enter phone and location.',
    'Select a payment method.',
  ];

  const isStepComplete = (stepIndex: number) => {
    switch (stepIndex) {
      case 0:
        return images.length > 0;
      case 1:
        return formData.title.trim().length > 0;
      case 2:
        return (
          formData.price.trim().length > 0 &&
          formData.category.trim().length > 0
        );
      case 3:
        return formData.rooms.trim().length > 0 && formData.size.trim().length > 0;
      case 4:
        return (
          formData.phone.trim().length > 0 &&
          formData.location.trim().length > 0
        );
      case 5:
        return paymentMethod.length > 0;
      default:
        return false;
    }
  };

  const isStepValid = useMemo(
    () => isStepComplete(currentStep),
    [currentStep, formData, images, paymentMethod]
  );

  const progressPercent = Math.round(((currentStep + 1) / steps.length) * 100);

  const goNext = () => {
    if (!isStepValid) {
      Alert.alert('Complete this step', stepErrors[currentStep]);
      return;
    }

    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
      return;
    }

    handleSubmit();
  };

  const goBack = () => {
    if (currentStep === 0) {
      navigation.goBack();
      return;
    }
    setCurrentStep(prev => prev - 1);
  };

  const validateAll = () => {
    if (!formData.title || !formData.price || !formData.category) {
      Alert.alert(
        'Missing Fields',
        'Please fill in Title, Price, and Category.',
      );
      return false;
    }
    if (!formData.rooms || !formData.size) {
      Alert.alert('Missing Fields', 'Please add rooms and size.');
      return false;
    }
    if (!formData.phone || !formData.location) {
      Alert.alert('Missing Fields', 'Please add phone and location.');
      return false;
    }
    if (images.length === 0) {
      Alert.alert('No Photos', 'Please add at least one photo.');
      return false;
    }
    return true;
  };

  const handlePublishModalVisibility = (visible: boolean) => {
    setPublishModalVisible(visible);
    if (!visible) {
      navigation.goBack();
    }
  };

  const handlePublishDone = () => {
    handlePublishModalVisibility(false);
  };

  const handleSubmit = () => {
    if (!validateAll()) {
      return;
    }

    if (!paymentMethod) {
      Alert.alert('Payment Required', 'Please select a payment method.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const usingFree = freePostsLeft > 0 && paymentMethod === 'free';
      setPublishCopy({
        title: usingFree ? 'Post Published' : 'Post Submitted',
        message: usingFree
          ? 'Post published using your free posting credit.'
          : 'Post submitted. Payment will be processed.',
      });
      setPublishModalVisible(true);
    }, 1200);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <MediaStep images={images} onImagesChange={setImages} />;
      case 1:
        return (
          <BasicStep
            title={formData.title}
            description={formData.description}
            onChange={handleInputChange}
          />
        );
      case 2:
        return (
          <PricingStep
            price={formData.price}
            category={formData.category}
            categoryOptions={categoryData}
            onChange={handleInputChange}
          />
        );
      case 3:
        return (
          <DetailsStep
            rooms={formData.rooms}
            size={formData.size}
            onChange={handleInputChange}
          />
        );
      case 4:
        return (
          <ContactStep
            phone={formData.phone}
            location={formData.location}
            onChange={handleInputChange}
          />
        );
      case 5:
        return (
          <PaymentStep
            title={formData.title}
            category={formData.category}
            price={formData.price}
            imagesCount={images.length}
            paymentOptions={paymentOptions}
            paymentMethod={paymentMethod}
            onSelectPayment={setPaymentMethod}
          />
        );
      default:
        return null;
    }
  };

  return (
    <AppScreenContainer style={styles.container}>
      <AppHeader title="Create New Post" arrowBack onLeftIconPress={goBack} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <StepIndicatorBar
            steps={steps}
            currentStep={currentStep}
            progressPercent={progressPercent}
            containerStyle={styles.stepperCard}
          />

          {renderStep()}

          <View style={styles.stepActions}>
            <Button
              text={currentStep === 0 ? 'Cancel' : 'Back'}
              onPress={goBack}
              secondry
              style={[styles.stepButton, styles.stepButtonSecondary]}
              buttonTextStyle={styles.stepButtonSecondaryText}
            />
            <Button
              text={currentStep === steps.length - 1 ? 'Publish' : 'Next'}
              onPress={goNext}
              loading={loading}
              style={[styles.stepButton, styles.stepButtonPrimary]}
              isDisapled={!isStepValid}
              disabledBGColor={COLORS.grayMoreLight}
              disabledColor={COLORS.gray}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <CustomModal
        modalVisible={publishModalVisible}
        setModalVisible={handlePublishModalVisibility}
        title={publishCopy.title}
        subtitle={publishCopy.message}
        closeIcon
        modalContentStyle={styles.publishModalContent}
      >
        <View style={styles.publishModalActions}>
          <Button
            text="Done"
            onPress={handlePublishDone}
            style={styles.publishModalButton}
          />
        </View>
      </CustomModal>
    </AppScreenContainer>
  );
};

export default AddPostScreen;
