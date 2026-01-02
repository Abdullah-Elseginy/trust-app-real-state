import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import { styles } from './styles';
import AppInput from '../../../components/AppInput';
import Button from '../../../components/Button';
import CustomText from '../../../components/CustomText';
import ScreenNames from '../../../navigations/ScreenNames';

const LoginScreen = () => {
  const navigation = useNavigation<any>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({ email: '', password: '' });

  const validate = () => {
    let valid = true;
    let newErrors = { email: '', password: '' };

    if (!email) {
      newErrors.email = 'Email is required';
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
      valid = false;
    }

    if (!password) {
      newErrors.password = 'Password is required';
      valid = false;
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleLogin = () => {
    if (validate()) {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        setLoading(false);
        navigation.navigate(ScreenNames.BottomTabs); // Goto Home/Tabs after login
      }, 1500);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <CustomText text="Welcome Back!" textStyle={styles.title} />
            <CustomText text="Login to find your perfect home" textStyle={styles.subtitle} />
          </View>

          <View style={styles.form}>
            <AppInput
              label="Email"
              placeholder="Enter your email"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                setErrors({ ...errors, email: '' });
              }}
              keyboardType="email-address"
              // Error not supported in AppInput, rendering manually below if needed or just relying on alert/toast. 
              // Added simple error text below input
            />
            {errors.email ? <CustomText text={errors.email} textStyle={{color: 'red', fontSize: 12, marginTop: 4, marginLeft: 4}} /> : null}

            <AppInput
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                setErrors({ ...errors, password: '' });
              }}
              secureTextEntry
            />
            {errors.password ? <CustomText text={errors.password} textStyle={{color: 'red', fontSize: 12, marginTop: 4, marginLeft: 4}} /> : null}

            <TouchableOpacity style={styles.forgotPassContainer}>
              <CustomText text="Forgot Password?" textStyle={styles.forgotPassText} />
            </TouchableOpacity>

            <Button
              text="Login"
              onPress={handleLogin}
              loading={loading}
              style={styles.loginBtn}
            />

            <View style={styles.footer}>
              <CustomText text="Don't have an account? " textStyle={styles.footerText} />
              <TouchableOpacity
                onPress={() => navigation.navigate(ScreenNames.Signup)}
              >
                <CustomText text="Sign Up" textStyle={styles.signupText} />
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;
