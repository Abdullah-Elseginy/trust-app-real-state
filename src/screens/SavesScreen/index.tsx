import React from 'react';
import { AppScreenContainer, CustomText } from '../../components';

const SavesScreen = () => {
  return (
    <AppScreenContainer>
      <CustomText text="Saves Screen" />
    </AppScreenContainer>
  );
};

export default React.memo(SavesScreen);
