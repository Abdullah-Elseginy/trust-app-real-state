import React from 'react';
import { View } from 'react-native';

import { styles } from '../styles';
import AppInput from '../../../../components/AppInput';
import CustomDropdown from '../../../../components/CustomDropdown';
import CustomText from '../../../../components/CustomText';

type DropdownItem = { label: string; value: string };

type Props = {
  governorate: string;
  city: string;
  userType: string;
  governorateOptions: DropdownItem[];
  userTypeOptions: DropdownItem[];
  errors: Record<string, string | undefined>;
  touched: Record<string, boolean | undefined>;
  onChange: (field: string) => (value: string) => void;
  onSelect: (field: string, value: string) => void;
};

const LocationStep = ({
  governorate,
  city,
  userType,
  governorateOptions,
  userTypeOptions,
  errors,
  touched,
  onChange,
  onSelect,
}: Props) => {
  return (
    <>
      <View style={styles.fieldGroup}>
        <CustomDropdown
          label="Governorate"
          data={governorateOptions}
          placeholder="Select governorate"
          value={governorate}
          searchable
          onChange={(item) => onSelect('governorate', item.value)}
          error={touched.governorate ? errors.governorate : undefined}
        />
      </View>

      <View style={styles.fieldGroup}>
        <AppInput
          label="City"
          placeholder="Nasr City"
          value={city}
          onChangeText={onChange('city')}
        />
        {touched.city && errors.city ? (
          <CustomText text={errors.city} textStyle={styles.errorText} />
        ) : null}
      </View>

      <View style={styles.fieldGroup}>
        <CustomDropdown
          label="I am a"
          data={userTypeOptions}
          placeholder="Select account type"
          value={userType}
          onChange={(item) => onSelect('userType', item.value)}
          error={touched.userType ? errors.userType : undefined}
        />
      </View>
    </>
  );
};

export default LocationStep;
