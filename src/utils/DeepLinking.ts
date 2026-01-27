/**
 * Deep Linking Utility
 * Handles deep link generation and parsing for posts
 *
 * Smart Links: Like TikTok/Facebook, these links automatically:
 * - Open the app if installed
 * - Redirect to app store if not installed
 */

import i18n from '../i18n';

export const DEEP_LINK_SCHEME = 'trustapp://';

// Web domain for smart links - Replace with your actual domain
// This should host the redirect HTML page
export const SMART_LINK_DOMAIN = 'https://trustapp.com'; // TODO: Replace with your domain

// App Store URLs - Replace with your actual app store URLs when published
export const APP_STORE_URL = 'https://apps.apple.com/app/trust-app'; // TODO: Replace with your iOS App Store URL
export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.trustapp'; // TODO: Replace with your Android Play Store URL

/**
 * Generate deep link URL for a post (direct app link)
 */
export const generatePostDeepLink = (postId: string): string => {
  return `${DEEP_LINK_SCHEME}post?id=${postId}`;
};

/**
 * Generate smart link URL (web URL that redirects to app or app store)
 * This is the URL you should share - it works like TikTok/Facebook links
 */
export const generateSmartLink = (postId: string): string => {
  return `${SMART_LINK_DOMAIN}/post/${postId}`;
};

/**
 * Generate shareable message with smart link
 * The smart link will automatically open app or redirect to app store
 */
export const generateShareMessage = (
  postId: string,
  title: string,
  price: string,
  location: string,
): string => {
  const smartLink = generateSmartLink(postId);

  return i18n.t('share.message', {
    title,
    price,
    location,
    link: smartLink,
  });
};

/**
 * Parse deep link URL to extract post ID
 */
export const parsePostDeepLink = (url: string): string | null => {
  try {
    if (!url.includes('post')) {
      return null;
    }

    // Parse query parameter format: trustapp://post?id=123
    const queryMatch = url.match(/[?&]id=([^&]+)/);
    if (queryMatch && queryMatch[1]) {
      return queryMatch[1];
    }

    // Parse path format: trustapp://post/123 or https://trustapp.com/post/123
    const pathMatch = url.match(/post[/:]([^?&]+)/);
    if (pathMatch && pathMatch[1]) {
      return pathMatch[1];
    }

    return null;
  } catch (error) {
    console.error('Error parsing deep link:', error);
    return null;
  }
};


