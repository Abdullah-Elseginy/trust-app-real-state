import React from 'react';
import { AppScreenContainer, CustomText } from '../../components';
import styles from './styles';
import { useDispatch, useSelector } from 'react-redux';
import { View } from 'react-native';
import { AppDispatch } from '../../redux/store';
import { countPlusandmunus } from '../../redux/slices/authSlice';

const HomeScreen = () => {
  const { count } = useSelector((state: any) => state.auth);
  const dispatch = useDispatch<AppDispatch>();
  const counterPlusMinus = (type: string) => {
    dispatch(countPlusandmunus(type));
  };
  return (
    <AppScreenContainer style={styles.container}>
      <View>
        <CustomText text="abdullah" />
        <CustomText text={count} />
      </View>
    </AppScreenContainer>
  );
};

export default HomeScreen;
