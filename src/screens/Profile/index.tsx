import React from 'react';
import { AppScreenContainer, CustomText } from '../../components';

const Profile = () => {
  return (
    <AppScreenContainer>
      <CustomText text="Profile Screen" />
    </AppScreenContainer>
  );
};

export default React.memo(Profile);
