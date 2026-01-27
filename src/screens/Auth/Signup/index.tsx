import React, { useMemo, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useTranslation } from 'react-i18next';

import { styles } from './styles';
import Button from '../../../components/Button';
import CustomText from '../../../components/CustomText';
import ScreenNames from '../../../navigations/ScreenNames';
import { Apploader, CustomModal, Icon, StepIndicatorBar } from '../../../components';
import { pickImageFromGallery, takePhotoWithCamera } from '../../../utils/ImagePicker';
import { COLORS } from '../../../constants/COLORS';
import { wp } from '../../../constants/Dimensions';
import ProfileStep from './ProfileStep';
import LocationStep from './LocationStep';
import SecurityStep from './SecurityStep';
import { SignupFormValues } from './types';


const SignupScreen = () => {
  const navigation = useNavigation<any>();
  const { t } = useTranslation();
  const dataGovernorates = useMemo(
    () => [
      { label: t('locations.governorates.cairo'), value: 'Cairo' },
      { label: t('locations.governorates.giza'), value: 'Giza' },
      { label: t('locations.governorates.alexandria'), value: 'Alexandria' },
    ],
    [t]
  );
  const dataUserTypes = useMemo(
    () => [
      { label: t('auth.signup.userTypes.renter'), value: 'Renter' },
      { label: t('auth.signup.userTypes.owner'), value: 'Owner' },
    ],
    [t]
  );
  const signupSteps = useMemo(
    () => [
      {
        key: 'profile',
        title: t('auth.signup.steps.profile.title'),
        subtitle: t('auth.signup.steps.profile.subtitle'),
      },
      {
        key: 'location',
        title: t('auth.signup.steps.location.title'),
        subtitle: t('auth.signup.steps.location.subtitle'),
      },
      {
        key: 'security',
        title: t('auth.signup.steps.security.title'),
        subtitle: t('auth.signup.steps.security.subtitle'),
      },
    ],
    [t]
  );
  const signupSchema = useMemo(
    () =>
      Yup.object().shape({
        fullName: Yup.string()
          .min(3, t('validation.fullNameMin'))
          .required(t('validation.fullNameRequired')),
        email: Yup.string()
          .email(t('validation.emailInvalid'))
          .required(t('validation.emailRequired')),
        phone: Yup.string()
          .min(8, t('validation.phoneMin'))
          .required(t('validation.phoneRequired')),
        password: Yup.string()
          .min(6, t('validation.passwordMin'))
          .required(t('validation.passwordRequired')),
        confirmPassword: Yup.string()
          .oneOf([Yup.ref('password')], t('validation.confirmPasswordMatch'))
          .required(t('validation.confirmPasswordRequired')),
        governorate: Yup.string().required(t('validation.governorateRequired')),
        city: Yup.string().required(t('validation.cityRequired')),
        userType: Yup.string().required(t('validation.accountTypeRequired')),
        nationalId: Yup.string().when('userType', {
          is: 'Owner',
          then: Yup.string()
            .required(t('validation.nationalIdRequired'))
            .matches(/^\d{14}$/, t('validation.nationalIdInvalid')),
          otherwise: Yup.string().test(
            'national-id',
            t('validation.nationalIdInvalid'),
            (value) => !value || /^\d{14}$/.test(value)
          ),
        }),
        terms: Yup.boolean().oneOf([true], t('validation.termsRequired')),
      }),
    [t]
  );
  const [currentStep, setCurrentStep] = useState(0);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [photoModalVisible, setPhotoModalVisible] = useState(false);
  const [photoLoading, setPhotoLoading] = useState(false);
  const [photoLoadingMessage, setPhotoLoadingMessage] = useState(
    t('common.loading')
  );

  const progressPercent = Math.round(
    ((currentStep + 1) / signupSteps.length) * 100
  );

  const getStepFields = (values: SignupFormValues, stepIndex: number): string[] => {
    const stepFields = [
      ['fullName', 'email', 'phone'],
      ['governorate', 'city', 'userType'],
      ['password', 'confirmPassword', 'terms'],
    ];

    if (stepIndex === 2 && values.userType === 'Owner') {
      return [...stepFields[2], 'nationalId'];
    }

    return stepFields[stepIndex] || [];
  };

  const handleStepBack = () => {
    if (currentStep === 0) {
      navigation.goBack();
      return;
    }
    setCurrentStep((prev) => prev - 1);
  };

  const getStepErrors = async (
    values: SignupFormValues,
    stepIndex: number
  ): Promise<Record<string, string>> => {
    try {
      await signupSchema.validate(values, { abortEarly: false });
      return {};
    } catch (error: any) {
      const allErrors: Record<string, string> = {};

      if (error?.inner?.length) {
        error.inner.forEach((err: any) => {
          if (err.path && !allErrors[err.path]) {
            allErrors[err.path] = err.message;
          }
        });
      } else if (error?.path) {
        allErrors[error.path] = error.message;
      }

      const fieldsToCheck = getStepFields(values, stepIndex);
      return fieldsToCheck.reduce((acc, field) => {
        if (allErrors[field]) {
          acc[field] = allErrors[field];
        }
        return acc;
      }, {} as Record<string, string>);
    }
  };

  const handleStepNext = async (
    values: SignupFormValues,
    setFieldTouched: (field: string, touched?: boolean, shouldValidate?: boolean) => void,
    setFieldError: (field: string, value: string | undefined) => void,
    submitForm: () => void
  ) => {
    const fieldsToCheck = getStepFields(values, currentStep);
    const stepErrors = await getStepErrors(values, currentStep);

    fieldsToCheck.forEach((field) => {
      setFieldTouched(field, true, false);
      setFieldError(field, stepErrors[field]);
    });

    if (Object.keys(stepErrors).length) {
      return;
    }

    if (currentStep < signupSteps.length - 1) {
      setCurrentStep((prev) => prev + 1);
      return;
    }

    submitForm();
  };

  const handlePickPhoto = async (source: 'camera' | 'gallery') => {
    setPhotoLoadingMessage(
      source === 'camera'
        ? t('common.openingCamera')
        : t('common.openingGallery')
    );
    setPhotoLoading(true);
    setPhotoModalVisible(false);

    try {
      if (source === 'camera') {
        const result = await takePhotoWithCamera();
        if (result?.uri) {
          setProfilePhoto(result.uri);
          return;
        }
        Alert.alert(t('common.error'), t('media.failedToTakePhoto'));
        return;
      }

      const results = await pickImageFromGallery(1);
      if (results?.length && results[0].uri) {
        setProfilePhoto(results[0].uri);
        return;
      }
      Alert.alert(t('common.error'), t('media.failedToPickImage'));
    } catch (error) {
      Alert.alert(t('common.error'), t('media.failedToOpenPicker'));
    } finally {
      setPhotoLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.subtitleContainer}>
            <CustomText
              text={t('auth.signup.subtitle')}
              textStyle={styles.subtitle}
            />
          </View>

          <StepIndicatorBar
            steps={signupSteps}
            currentStep={currentStep}
            progressPercent={progressPercent}
            containerStyle={styles.stepperCard}
          />

          <Formik
            initialValues={{
              fullName: '',
              email: '',
              phone: '',
              password: '',
              confirmPassword: '',
              governorate: '',
              city: '',
              userType: '',
              nationalId: '',
              terms: false,
            }}
            validationSchema={signupSchema}
            onSubmit={(_, { setSubmitting }) => {
              setSubmitting(true);
              setTimeout(() => {
                setSubmitting(false);
                navigation.navigate(ScreenNames.Login);
              }, 1500);
            }}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleSubmit,
              isSubmitting,
              setFieldValue,
              setFieldTouched,
              setFieldError,
            }) => (
              <SignupFormBody
                values={values}
                errors={errors}
                touched={touched}
                isSubmitting={isSubmitting}
                onChange={handleChange}
                onSubmit={handleSubmit}
                onStepBack={handleStepBack}
                onStepNext={handleStepNext}
                setFieldValue={setFieldValue}
                setFieldTouched={setFieldTouched}
                setFieldError={setFieldError}
                currentStep={currentStep}
                totalSteps={signupSteps.length}
                profilePhoto={profilePhoto}
                onPickPhoto={() => setPhotoModalVisible(true)}
                governorateOptions={dataGovernorates}
                userTypeOptions={dataUserTypes}
              />
            )}
          </Formik>
        </ScrollView>
      </KeyboardAvoidingView>

      <CustomModal
        modalVisible={photoModalVisible}
        setModalVisible={setPhotoModalVisible}
        title={t('auth.signup.profilePhoto.title')}
        subtitle={t('auth.signup.profilePhoto.subtitle')}
        closeIcon
        modalContentStyle={styles.photoModalContent}
      >
        <View style={styles.photoModalOptions}>
          <TouchableOpacity
            style={styles.photoModalOption}
            onPress={() => handlePickPhoto('camera')}
            activeOpacity={0.8}
          >
            <View style={styles.photoModalIcon}>
              <Icon
                type="Ionicons"
                name="camera"
                size={wp(7)}
                color={COLORS.Accent}
              />
            </View>
            <View style={styles.photoModalTextContainer}>
              <CustomText
                text={t('common.takePhoto')}
                textStyle={styles.photoModalTitle}
              />
              <CustomText
                text={t('auth.signup.photoOptions.takePhotoSubtitle')}
                textStyle={styles.photoModalSubtitle}
              />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.photoModalOption}
            onPress={() => handlePickPhoto('gallery')}
            activeOpacity={0.8}
          >
            <View style={styles.photoModalIcon}>
              <Icon
                type="Ionicons"
                name="images"
                size={wp(7)}
                color={COLORS.Accent}
              />
            </View>
            <View style={styles.photoModalTextContainer}>
              <CustomText
                text={t('common.chooseFromGallery')}
                textStyle={styles.photoModalTitle}
              />
              <CustomText
                text={t('auth.signup.photoOptions.chooseGallerySubtitle')}
                textStyle={styles.photoModalSubtitle}
              />
            </View>
          </TouchableOpacity>
        </View>
      </CustomModal>

      <Apploader visible={photoLoading} message={photoLoadingMessage} />
    </SafeAreaView>
  );
};

type SignupFormBodyProps = {
  values: SignupFormValues;
  errors: Record<string, string | undefined>;
  touched: Record<string, boolean | undefined>;
  isSubmitting: boolean;
  onChange: (field: string) => (value: string) => void;
  onSubmit: () => void;
  onStepBack: () => void;
  onStepNext: (
    values: SignupFormValues,
    setFieldTouched: (field: string, touched?: boolean, shouldValidate?: boolean) => void,
    setFieldError: (field: string, value: string | undefined) => void,
    submitForm: () => void
  ) => void;
  setFieldValue: (field: string, value: any, shouldValidate?: boolean) => void;
  setFieldTouched: (field: string, touched?: boolean, shouldValidate?: boolean) => void;
  setFieldError: (field: string, value: string | undefined) => void;
  currentStep: number;
  totalSteps: number;
  profilePhoto: string | null;
  onPickPhoto: () => void;
  governorateOptions: Array<{ label: string; value: string }>;
  userTypeOptions: Array<{ label: string; value: string }>;
};

const SignupFormBody = ({
  values,
  errors,
  touched,
  isSubmitting,
  onChange,
  onSubmit,
  onStepBack,
  onStepNext,
  setFieldValue,
  setFieldTouched,
  setFieldError,
  currentStep,
  totalSteps,
  profilePhoto,
  onPickPhoto,
  governorateOptions,
  userTypeOptions,
}: SignupFormBodyProps) => {
  const { t } = useTranslation();
  const stepFields = useMemo(() => {
    const fields: Record<number, Array<keyof SignupFormValues>> = {
      0: ['fullName', 'email', 'phone'],
      1: ['governorate', 'city', 'userType'],
      2: ['password', 'confirmPassword', 'terms'],
    };

    if (values.userType === 'Owner') {
      fields[2] = [...fields[2], 'nationalId'];
    }

    return fields[currentStep] || [];
  }, [currentStep, values.userType]);

  const isStepComplete = stepFields.every((field) => {
    if (field === 'terms') {
      return Boolean(values.terms);
    }
    const value = values[field];
    return typeof value === 'string' ? value.trim().length > 0 : Boolean(value);
  });

  return (
    <View style={styles.formCard}>
      {currentStep === 0 && (
        <ProfileStep
          fullName={values.fullName}
          email={values.email}
          phone={values.phone}
          errors={errors}
          touched={touched}
          profilePhoto={profilePhoto}
          onChange={onChange}
          onPickPhoto={onPickPhoto}
        />
      )}

      {currentStep === 1 && (
        <LocationStep
          governorate={values.governorate}
          city={values.city}
          userType={values.userType}
          governorateOptions={governorateOptions}
          userTypeOptions={userTypeOptions}
          errors={errors}
          touched={touched}
          onChange={onChange}
          onSelect={(field, value) => {
            setFieldValue(field, value);
            if (field === 'userType' && value !== 'Owner') {
              setFieldValue('nationalId', '');
            }
          }}
        />
      )}

      {currentStep === 2 && (
        <SecurityStep
          userType={values.userType}
          nationalId={values.nationalId}
          password={values.password}
          confirmPassword={values.confirmPassword}
          terms={values.terms}
          errors={errors}
          touched={touched}
          onChange={onChange}
          onToggleTerms={() => setFieldValue('terms', !values.terms)}
        />
      )}

      <View style={styles.stepActions}>
        <Button
          text={t('common.back')}
          onPress={onStepBack}
          secondry
          style={[styles.stepButton, styles.stepButtonSecondary]}
          buttonTextStyle={styles.stepButtonSecondaryText}
        />
        <Button
          text={
            currentStep === totalSteps - 1
              ? t('auth.signup.createAccount')
              : t('common.next')
          }
          onPress={() =>
            onStepNext(values, setFieldTouched, setFieldError, onSubmit)
          }
          loading={currentStep === totalSteps - 1 && isSubmitting}
          style={[styles.stepButton, styles.stepButtonPrimary]}
          isDisapled={!isStepComplete}
          disabledBGColor={COLORS.grayMoreLight}
          disabledColor={COLORS.gray}
        />
      </View>
    </View>
  );
};

export default SignupScreen;
