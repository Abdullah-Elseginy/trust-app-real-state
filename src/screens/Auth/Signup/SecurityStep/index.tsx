import React from 'react';
import { TouchableOpacity, View } from 'react-native';

import { styles } from '../styles';
import AppInput from '../../../../components/AppInput';
import CustomText from '../../../../components/CustomText';

type Props = {
  userType: string;
  nationalId: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
  errors: Record<string, string | undefined>;
  touched: Record<string, boolean | undefined>;
  onChange: (field: string) => (value: string) => void;
  onToggleTerms: () => void;
};

const SecurityStep = ({
  userType,
  nationalId,
  password,
  confirmPassword,
  terms,
  errors,
  touched,
  onChange,
  onToggleTerms,
}: Props) => {
  return (
    <>
      {userType === 'Owner' && (
        <View style={styles.fieldGroup}>
          <AppInput
            label="National ID"
            placeholder="14 digits"
            value={nationalId}
            onChangeText={onChange('nationalId')}
            keyboardType="number-pad"
          />
          {touched.nationalId && errors.nationalId ? (
            <CustomText text={errors.nationalId} textStyle={styles.errorText} />
          ) : null}
        </View>
      )}

      <View style={styles.fieldGroup}>
        <AppInput
          label="Password"
          placeholder="Create a password"
          value={password}
          onChangeText={onChange('password')}
          secureTextEntry
        />
        {touched.password && errors.password ? (
          <CustomText text={errors.password} textStyle={styles.errorText} />
        ) : null}
      </View>

      <View style={styles.fieldGroup}>
        <AppInput
          label="Confirm Password"
          placeholder="Re-enter your password"
          value={confirmPassword}
          onChangeText={onChange('confirmPassword')}
          secureTextEntry
        />
        {touched.confirmPassword && errors.confirmPassword ? (
          <CustomText
            text={errors.confirmPassword}
            textStyle={styles.errorText}
          />
        ) : null}
      </View>

      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={onToggleTerms}
        activeOpacity={0.8}
      >
        <View style={[styles.checkbox, terms && styles.checkboxChecked]} />
        <CustomText
          text="I accept the Terms & Conditions"
          textStyle={styles.checkboxLabel}
        />
      </TouchableOpacity>
      {touched.terms && errors.terms ? (
        <CustomText text={errors.terms} textStyle={styles.errorText} />
      ) : null}
    </>
  );
};

export default SecurityStep;
