import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ScreenNames from './ScreenNames';
import {
  LoginScreen,
  SignupScreen,
  ForgotPasswordScreen,
  OtpScreen,
} from '../screens';

const Stack = createNativeStackNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={ScreenNames.Login}>
      <Stack.Screen name={ScreenNames.Login} component={LoginScreen} />
      <Stack.Screen name={ScreenNames.Signup} component={SignupScreen} />
      <Stack.Screen
        name={ScreenNames.ForgotPassword}
        component={ForgotPasswordScreen}
      />
      <Stack.Screen name={ScreenNames.Otp} component={OtpScreen} />
    </Stack.Navigator>
  );
};

export default AuthStack;
