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

// Mock list of governorates (could be moved to constants)
const dataGovernorates = [
  { label: 'Cairo', value: 'Cairo' },
  { label: 'Giza', value: 'Giza' },
  { label: 'Alexandria', value: 'Alexandria' },
  // Add more as needed
];

const dataUserTypes = [
  { label: 'Renter', value: 'Renter' },
  { label: 'Owner', value: 'Owner' },
];

const signupSteps = [
  { key: 'profile', title: 'Profile', subtitle: 'Basic details' },
  { key: 'location', title: 'Location', subtitle: 'Where you live' },
  { key: 'security', title: 'Security', subtitle: 'Password & verification' },
];

const SignupSchema = Yup.object().shape({
  fullName: Yup.string()
    .min(3, 'Full name must be at least 3 characters')
    .required('Full name is required'),
  email: Yup.string().email('Enter a valid email').required('Email is required'),
  phone: Yup.string()
    .min(8, 'Phone number is too short')
    .required('Phone number is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords do not match')
    .required('Confirm your password'),
  governorate: Yup.string().required('Governorate is required'),
  city: Yup.string().required('City is required'),
  userType: Yup.string().required('Account type is required'),
  nationalId: Yup.string().when('userType', {
    is: 'Owner',
    then: Yup.string()
      .required('National ID is required')
      .matches(/^\d{14}$/, 'National ID must be 14 digits'),
    otherwise: Yup.string().test(
      'national-id',
      'National ID must be 14 digits',
      (value) => !value || /^\d{14}$/.test(value)
    ),
  }),
  terms: Yup.boolean().oneOf([true], 'Accept the terms to continue'),
});

const SignupScreen = () => {
  const navigation = useNavigation<any>();
  const [currentStep, setCurrentStep] = useState(0);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [photoModalVisible, setPhotoModalVisible] = useState(false);
  const [photoLoading, setPhotoLoading] = useState(false);
  const [photoLoadingMessage, setPhotoLoadingMessage] = useState('Loading...');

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
      await SignupSchema.validate(values, { abortEarly: false });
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
      source === 'camera' ? 'Opening camera...' : 'Opening gallery...'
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
        Alert.alert('Error', 'Failed to take photo');
        return;
      }

      const results = await pickImageFromGallery(1);
      if (results?.length && results[0].uri) {
        setProfilePhoto(results[0].uri);
        return;
      }
      Alert.alert('Error', 'Failed to pick image');
    } catch (error) {
      Alert.alert('Error', 'Failed to open image picker');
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
              text="Start listing, saving, and booking tours."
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
            validationSchema={SignupSchema}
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
                profilePhoto={profilePhoto}
                onPickPhoto={() => setPhotoModalVisible(true)}
              />
            )}
          </Formik>
        </ScrollView>
      </KeyboardAvoidingView>

      <CustomModal
        modalVisible={photoModalVisible}
        setModalVisible={setPhotoModalVisible}
        title="Profile Photo"
        subtitle="Take a photo or choose from gallery"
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
              <CustomText text="Take Photo" textStyle={styles.photoModalTitle} />
              <CustomText
                text="Use your camera to capture a photo"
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
                text="Choose from Gallery"
                textStyle={styles.photoModalTitle}
              />
              <CustomText
                text="Select an existing photo"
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
  profilePhoto: string | null;
  onPickPhoto: () => void;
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
  profilePhoto,
  onPickPhoto,
}: SignupFormBodyProps) => {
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
          governorateOptions={dataGovernorates}
          userTypeOptions={dataUserTypes}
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
          text="Back"
          onPress={onStepBack}
          secondry
          style={[styles.stepButton, styles.stepButtonSecondary]}
          buttonTextStyle={styles.stepButtonSecondaryText}
        />
        <Button
          text={currentStep === signupSteps.length - 1 ? 'Create Account' : 'Next'}
          onPress={() =>
            onStepNext(values, setFieldTouched, setFieldError, onSubmit)
          }
          loading={currentStep === signupSteps.length - 1 && isSubmitting}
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
