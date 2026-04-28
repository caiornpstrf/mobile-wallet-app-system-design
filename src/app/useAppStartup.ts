import { useEffect } from 'react';

import { getDeviceLanguage } from '../data/native';
import { hasPin } from '../features/auth/services/pinService';
import { setPinSet } from '../features/auth/store';
import { setAppLanguage } from '../shared/i18n';

import { useAppDispatch } from './hooks';

export function useAppStartup() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    getDeviceLanguage().then(setAppLanguage);
    hasPin().then(exists => {
      if (exists) dispatch(setPinSet());
    });
  }, [dispatch]);
}
