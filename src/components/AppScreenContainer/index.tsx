import { ViewStyle, StyleProp } from 'react-native';
import React from 'react';
import { styles } from './styles';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
};

const AppScreenContainer = ({ children, style }: Props) => {
  return (
    <SafeAreaView
      style={[styles.container, style]}
      edges={['top', 'left', 'right', 'bottom']}
    >
      {children}
    </SafeAreaView>
  );
};

export default AppScreenContainer;
