import { KeyPrefix } from 'i18next';
import { useTranslation as useI18next } from 'react-i18next';

import i18n from './setup';

const NAMESPACE = 'translation';

export function useTranslation<KP extends KeyPrefix<typeof NAMESPACE>>(
  keyPrefix?: KP,
) {
  const { t } = useI18next(NAMESPACE, { keyPrefix });
  return { t };
}

export function setAppLanguage(locale: string) {
  i18n.changeLanguage(locale);
}
