import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import StepIndicator from 'react-native-step-indicator';
import { useTranslation } from 'react-i18next';

import { COLORS } from '../../constants/COLORS';
import { FONTS } from '../../constants/Fonts';
import { hp, wp } from '../../constants/Dimensions';
import CustomText from '../CustomText';

type Step = {
  title: string;
  subtitle: string;
};

type Props = {
  steps: Step[];
  currentStep: number;
  progressPercent: number;
  containerStyle?: StyleProp<ViewStyle>;
};

const stepIndicatorStyles = {
  stepIndicatorSize: wp(6),
  currentStepIndicatorSize: wp(7),
  separatorStrokeWidth: 2,
  currentStepStrokeWidth: 3,
  stepStrokeWidth: 2,
  stepStrokeCurrentColor: COLORS.Accent,
  stepStrokeFinishedColor: COLORS.Accent,
  stepStrokeUnFinishedColor: COLORS.grayMoreLight,
  separatorFinishedColor: COLORS.Accent,
  separatorUnFinishedColor: COLORS.grayMoreLight,
  stepIndicatorFinishedColor: COLORS.Accent,
  stepIndicatorUnFinishedColor: COLORS.grayMoreLight,
  stepIndicatorCurrentColor: COLORS.Accent,
  stepIndicatorLabelFontSize: wp(3),
  currentStepIndicatorLabelFontSize: wp(3.2),
  stepIndicatorLabelCurrentColor: COLORS.white,
  stepIndicatorLabelFinishedColor: COLORS.white,
  stepIndicatorLabelUnFinishedColor: COLORS.gray,
  labelColor: COLORS.gray,
  labelSize: wp(2.8),
  currentStepLabelColor: COLORS.primary,
};

const StepIndicatorBar = ({
  steps,
  currentStep,
  progressPercent,
  containerStyle,
}: Props) => {
  const { t } = useTranslation();
  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.metaRow}>
        <CustomText
          text={t('common.stepIndicator', {
            current: currentStep + 1,
            total: steps.length,
          })}
          textStyle={styles.metaText}
        />
        <CustomText
          text={`${progressPercent}%`}
          textStyle={styles.metaPercent}
        />
      </View>

      <StepIndicator
        customStyles={stepIndicatorStyles}
        currentPosition={currentStep}
        stepCount={steps.length}
        labels={steps.map((step) => step.title)}
      />

      <CustomText text={steps[currentStep].title} textStyle={styles.title} />
      <CustomText
        text={steps[currentStep].subtitle}
        textStyle={styles.subtitle}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderRadius: wp(6),
    padding: wp(5.5),
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp(1),
  },
  metaText: {
    fontFamily: FONTS.Medium,
    fontSize: wp(3.4),
    color: COLORS.gray,
  },
  metaPercent: {
    fontFamily: FONTS.Bold,
    fontSize: wp(3.4),
    color: COLORS.Accent,
  },
  title: {
    fontFamily: FONTS.Bold,
    fontSize: wp(4.8),
    color: COLORS.primary,
    marginTop: hp(1.2),
  },
  subtitle: {
    fontFamily: FONTS.Regular,
    fontSize: wp(3.4),
    color: COLORS.gray,
    marginTop: hp(0.4),
  },
});

export default StepIndicatorBar;
