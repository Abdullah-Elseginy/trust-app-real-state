import React, { useEffect, useRef } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Linking } from 'react-native';
import ScreenNames from './ScreenNames';
import BottomTabNavigator from './BottomNavigation';
import {
  OnboardingScreen,
  SplashScreen,
  PostDetailsScreen,
  EditPostScreen,
  PrivacySecurityScreen,
  TermsScreen,
  HelpSupportScreen,
  AboutScreen,
  EditProfileScreen,
} from '../screens';
import AuthStack from './AuthStack';
import { parsePostDeepLink } from '../utils/DeepLinking';

const Stack = createNativeStackNavigator();

// Deep linking configuration
// Supports both custom scheme (trustapp://) and web URLs (https://trustapp.com)
const linking = {
  prefixes: [
    'trustapp://', // Custom scheme
    'https://trustapp.com', // Web URL for smart links (replace with your domain)
  ],
  config: {
    screens: {
      [ScreenNames.BottomTabs]: {
        screens: {
          [ScreenNames.Home]: 'home',
        },
      },
      [ScreenNames.PostDetails]: {
        path: 'post/:id',
        parse: {
          id: (id: string) => id,
        },
      },
    },
  },
};

const MainStack = () => {
  const navigationRef = useRef<any>(null);
  const isReadyRef = useRef(false);

  // Handle deep links
  useEffect(() => {
    const handleDeepLink = (url: string) => {
      if (!isReadyRef.current || !navigationRef.current) {
        return;
      }

      // Parse the deep link or smart link URL
      if (url.includes('post')) {
        const postId = parsePostDeepLink(url);
        
        if (postId) {
          // Navigate to PostDetails with the post ID
          // In a real app, you would fetch the post data by ID from your API
          // For now, we'll navigate and let the screen handle fetching
          navigationRef.current.navigate(ScreenNames.PostDetails, {
            post: {
              id: postId,
              // You would fetch the actual post data here using the postId
              // Example: const postData = await fetchPostById(postId);
            },
          });
        }
      }
    };

    // Handle initial URL (app opened via deep link)
    Linking.getInitialURL().then((url) => {
      if (url) {
        handleDeepLink(url);
      }
    });

    // Handle URL when app is already open
    const subscription = Linking.addEventListener('url', ({ url }) => {
      handleDeepLink(url);
    });

    isReadyRef.current = true;

    return () => {
      subscription.remove();
    };
  }, []);

  return (
    <NavigationContainer
      ref={navigationRef}
      linking={linking}
      onReady={() => {
        isReadyRef.current = true;
      }}
    >
      <Stack.Navigator
        screenOptions={{ headerShown: false }}
        initialRouteName={ScreenNames.Splash}
      >
        <Stack.Screen name={ScreenNames.Splash} component={SplashScreen} />
        <Stack.Screen name={ScreenNames.Onboarding} component={OnboardingScreen} />
        <Stack.Screen name={ScreenNames.AuthStack} component={AuthStack} />
        <Stack.Screen
          name={ScreenNames.BottomTabs}
          component={BottomTabNavigator}
        />
        <Stack.Screen
          name={ScreenNames.PostDetails}
          component={PostDetailsScreen}
        />
        <Stack.Screen
          name={ScreenNames.EditPost}
          component={EditPostScreen}
        />
        <Stack.Screen
          name={ScreenNames.PrivacySecurity}
          component={PrivacySecurityScreen}
        />
        <Stack.Screen name={ScreenNames.Terms} component={TermsScreen} />
        <Stack.Screen name={ScreenNames.HelpSupport} component={HelpSupportScreen} />
        <Stack.Screen name={ScreenNames.About} component={AboutScreen} />
        <Stack.Screen name={ScreenNames.EditProfile} component={EditProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default MainStack;
