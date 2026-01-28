import React, { useMemo, useState, useRef } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from 'react-native';
import { useScrollToTop } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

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

const AddPostScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const scrollRef = useRef<ScrollView>(null);

  useScrollToTop(scrollRef);
  const steps = useMemo(
    () => [
      {
        key: 'media',
        title: t('addPost.steps.media.title'),
        subtitle: t('addPost.steps.media.subtitle'),
      },
      {
        key: 'basic',
        title: t('addPost.steps.basic.title'),
        subtitle: t('addPost.steps.basic.subtitle'),
      },
      {
        key: 'pricing',
        title: t('addPost.steps.pricing.title'),
        subtitle: t('addPost.steps.pricing.subtitle'),
      },
      {
        key: 'details',
        title: t('addPost.steps.details.title'),
        subtitle: t('addPost.steps.details.subtitle'),
      },
      {
        key: 'contact',
        title: t('addPost.steps.contact.title'),
        subtitle: t('addPost.steps.contact.subtitle'),
      },
      {
        key: 'payment',
        title: t('addPost.steps.payment.title'),
        subtitle: t('addPost.steps.payment.subtitle'),
      },
    ],
    [t]
  );
  const categoryData = useMemo(
    () => [
      {
        label: t('property.categories.forRent'),
        value: 'rent',
        icon: 'home-city',
        iconType: 'MaterialCommunityIcons',
      },
      {
        label: t('property.categories.dailyRent'),
        value: 'daily',
        icon: 'calendar-today',
        iconType: 'MaterialCommunityIcons',
      },
      {
        label: t('property.categories.monthlyRent'),
        value: 'monthly',
        icon: 'calendar-month',
        iconType: 'MaterialCommunityIcons',
      },
      {
        label: t('property.categories.forSale'),
        value: 'sale',
        icon: 'currency-usd',
        iconType: 'MaterialCommunityIcons',
      },
    ],
    [t]
  );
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
        title: t('addPost.payment.options.card.title'),
        subtitle: t('addPost.payment.options.card.subtitle'),
        icon: 'card-outline',
        iconType: 'Ionicons',
      },
      {
        id: 'wallet',
        title: t('addPost.payment.options.wallet.title'),
        subtitle: t('addPost.payment.options.wallet.subtitle'),
        icon: 'wallet-outline',
        iconType: 'Ionicons',
      },
      {
        id: 'cash',
        title: t('addPost.payment.options.cash.title'),
        subtitle: t('addPost.payment.options.cash.subtitle'),
        icon: 'cash-outline',
        iconType: 'Ionicons',
      },
    ];

    if (freePostsLeft > 0) {
      return [
        {
          id: 'free',
          title: t('addPost.payment.options.free.title'),
          subtitle: t('addPost.payment.options.free.subtitle', {
            count: freePostsLeft,
          }),
          icon: 'gift-outline',
          iconType: 'Ionicons',
        },
        ...baseOptions,
      ];
    }

    return baseOptions;
  }, [freePostsLeft, t]);

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const stepErrors = useMemo(
    () => [
      t('addPost.stepErrors.media'),
      t('addPost.stepErrors.basic'),
      t('addPost.stepErrors.pricing'),
      t('addPost.stepErrors.details'),
      t('addPost.stepErrors.contact'),
      t('addPost.stepErrors.payment'),
    ],
    [t]
  );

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
      Alert.alert(t('addPost.alerts.completeStepTitle'), stepErrors[currentStep]);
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
        t('addPost.alerts.missingFieldsTitle'),
        t('addPost.alerts.missingTitlePriceCategory'),
      );
      return false;
    }
    if (!formData.rooms || !formData.size) {
      Alert.alert(
        t('addPost.alerts.missingFieldsTitle'),
        t('addPost.alerts.missingRoomsSize'),
      );
      return false;
    }
    if (!formData.phone || !formData.location) {
      Alert.alert(
        t('addPost.alerts.missingFieldsTitle'),
        t('addPost.alerts.missingPhoneLocation'),
      );
      return false;
    }
    if (images.length === 0) {
      Alert.alert(
        t('addPost.alerts.noPhotosTitle'),
        t('addPost.alerts.noPhotosMessage'),
      );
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
      Alert.alert(
        t('addPost.alerts.paymentRequiredTitle'),
        t('addPost.alerts.paymentRequiredMessage'),
      );
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const usingFree = freePostsLeft > 0 && paymentMethod === 'free';
      setPublishCopy({
        title: usingFree
          ? t('addPost.publish.publishedTitle')
          : t('addPost.publish.submittedTitle'),
        message: usingFree
          ? t('addPost.publish.publishedMessage')
          : t('addPost.publish.submittedMessage'),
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
        {
          const categoryLabel =
            categoryData.find((option) => option.value === formData.category)
              ?.label || '';
          return (
            <PaymentStep
              title={formData.title}
              category={formData.category}
              categoryLabel={categoryLabel}
              price={formData.price}
              imagesCount={images.length}
              paymentOptions={paymentOptions}
              paymentMethod={paymentMethod}
              onSelectPayment={setPaymentMethod}
            />
          );
        }
      default:
        return null;
    }
  };

  return (
    <AppScreenContainer style={styles.container}>
      <AppHeader title={t('addPost.title')} arrowBack onLeftIconPress={goBack} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          ref={scrollRef}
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
              text={
                currentStep === 0
                  ? t('addPost.buttons.cancel')
                  : t('addPost.buttons.back')
              }
              onPress={goBack}
              secondry
              style={[styles.stepButton, styles.stepButtonSecondary]}
              buttonTextStyle={styles.stepButtonSecondaryText}
            />
            <Button
              text={
                currentStep === steps.length - 1
                  ? t('addPost.buttons.publish')
                  : t('addPost.buttons.next')
              }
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
            text={t('addPost.buttons.done')}
            onPress={handlePublishDone}
            style={styles.publishModalButton}
          />
        </View>
      </CustomModal>
    </AppScreenContainer>
  );
};

export default AddPostScreen;
