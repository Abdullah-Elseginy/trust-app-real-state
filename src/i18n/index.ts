import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { DevSettings, I18nManager, NativeModules } from 'react-native';
import en from './locales/en';
import ar from './locales/ar';

export const LANGUAGE_KEY = '@trust.language';
export const SUPPORTED_LANGUAGES = ['en', 'ar'] as const;
export const DEFAULT_LANGUAGE: SupportedLanguage = 'ar';

export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export const normalizeLanguage = (
  languageTag?: string | null,
): SupportedLanguage => {
  if (!languageTag) {
    return DEFAULT_LANGUAGE;
  }
  const base = languageTag.split('-')[0];
  return SUPPORTED_LANGUAGES.includes(base as SupportedLanguage)
    ? (base as SupportedLanguage)
    : DEFAULT_LANGUAGE;
};

const setRTL = (language: SupportedLanguage) => {
  const isRTL = language === 'ar';
  I18nManager.allowRTL(isRTL);
  I18nManager.forceRTL(isRTL);
};

const getRestartHandler = () => {
  const rnRestart = (NativeModules as { RNRestart?: { Restart?: () => void } })
    ?.RNRestart;
  if (rnRestart?.Restart) {
    return { canRestart: true, restart: () => rnRestart.Restart?.() };
  }
  if (__DEV__ && DevSettings?.reload) {
    return { canRestart: true, restart: () => DevSettings.reload?.() };
  }
  return { canRestart: false, restart: () => undefined };
};

export const setLanguage = async (language: SupportedLanguage) => {
  const normalized = normalizeLanguage(language);
  const nextIsRTL = normalized === 'ar';
  const currentIsRTL = I18nManager.isRTL;
  const { canRestart, restart } = getRestartHandler();
  await i18n.changeLanguage(normalized);
  await AsyncStorage.setItem(LANGUAGE_KEY, normalized);
  if (currentIsRTL !== nextIsRTL) {
    if (canRestart) {
      setRTL(normalized);
      restart();
    }
    return;
  }
  setRTL(normalized);
};

const initI18n = async () => {
  const storedLanguage = await AsyncStorage.getItem(LANGUAGE_KEY);
  const language = normalizeLanguage(storedLanguage || DEFAULT_LANGUAGE);
  if (!storedLanguage) {
    await AsyncStorage.setItem(LANGUAGE_KEY, language);
  }

  await i18n.use(initReactI18next).init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
    },
    lng: language,
    fallbackLng: DEFAULT_LANGUAGE,
    interpolation: { escapeValue: false },
  });

  setRTL(language);
};

void initI18n();

export const getCurrentLanguage = (): SupportedLanguage =>
  normalizeLanguage(i18n.language);

export default i18n;
