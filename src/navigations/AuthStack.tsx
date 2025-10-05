import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ScreenNames from './ScreenNames';
import {HomeScreen} from '../screens';

const Stack = createNativeStackNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={ScreenNames.Home}>
      <Stack.Screen name={ScreenNames.Home} component={HomeScreen} />
    </Stack.Navigator>
  );
};

export default AuthStack;
