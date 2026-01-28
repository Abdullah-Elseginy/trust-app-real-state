import Toast from 'react-native-toast-message';

type ToastVariant = 'info' | 'success' | 'error' | 'warning';

type ShowToastParams = {
  title: string;
  message?: string;
  variant?: ToastVariant;
  visibilityTime?: number;
};

export const showToast = ({
  title,
  message,
  variant = 'info',
  visibilityTime = 2500,
}: ShowToastParams) => {
  Toast.show({
    type: 'modern',
    text1: title,
    text2: message,
    visibilityTime,
    props: { variant },
  });
};

export const showErrorToast = (title: string, message?: string) =>
  showToast({ title, message, variant: 'error' });
