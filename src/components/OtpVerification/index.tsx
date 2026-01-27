import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import { styles } from './styles';
import CustomText from '../CustomText';
import Button from '../Button';

type Props = {
  title: string;
  subtitle?: string;
  helperText?: string;
  length?: number;
  value?: string;
  onChange?: (code: string) => void;
  onSubmit?: (code: string) => void;
  onResend?: () => void;
  onChangeContact?: () => void;
  primaryLabel?: string;
  resendLabel?: string;
  changeContactLabel?: string;
  loading?: boolean;
  autoFocus?: boolean;
};

const OtpVerification = ({
  title,
  subtitle,
  helperText,
  length = 6,
  value,
  onChange,
  onSubmit,
  onResend,
  onChangeContact,
  primaryLabel = 'Verify',
  resendLabel = 'Resend code',
  changeContactLabel = 'Change',
  loading,
  autoFocus = true,
}: Props) => {
  const [internalValue, setInternalValue] = useState('');
  const code = value ?? internalValue;
  const setCode = onChange ?? setInternalValue;
  const ref = useBlurOnFulfill({ value: code, cellCount: length });
  const [fieldProps, getCellOnLayoutHandler] = useClearByFocusCell({
    value: code,
    setValue: setCode,
  });
  const canSubmit = code.length === length;

  return (
    <View style={styles.card}>
      <CustomText text={title} textStyle={styles.title} />
      {subtitle ? (
        <CustomText text={subtitle} textStyle={styles.subtitle} />
      ) : null}
      {helperText ? (
        <CustomText text={helperText} textStyle={styles.helperText} />
      ) : null}

      <CodeField
        ref={ref}
        {...fieldProps}
        value={code}
        onChangeText={setCode}
        cellCount={length}
        rootStyle={styles.codeFieldRoot}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoFocus={autoFocus}
        renderCell={({ index, symbol, isFocused }) => (
          <View
            key={index}
            style={[
              styles.cell,
              isFocused && styles.focusCell,
              symbol && styles.filledCell,
            ]}
            onLayout={getCellOnLayoutHandler(index)}
          >
            <Text style={styles.cellText}>
              {symbol || (isFocused ? <Cursor /> : null)}
            </Text>
          </View>
        )}
      />

      <Button
        text={primaryLabel}
        onPress={() => onSubmit?.(code)}
        isDisapled={!canSubmit}
        loading={loading}
        style={styles.primaryButton}
      />

      {(onResend || onChangeContact) && (
        <View style={styles.linkRow}>
          {onResend ? (
            <TouchableOpacity onPress={onResend} activeOpacity={0.7}>
              <CustomText text={resendLabel} textStyle={styles.linkText} />
            </TouchableOpacity>
          ) : (
            <View />
          )}
          {onChangeContact ? (
            <TouchableOpacity onPress={onChangeContact} activeOpacity={0.7}>
              <CustomText
                text={changeContactLabel}
                textStyle={styles.linkTextMuted}
              />
            </TouchableOpacity>
          ) : null}
        </View>
      )}
    </View>
  );
};

export default React.memo(OtpVerification);
