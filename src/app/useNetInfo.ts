import { useEffect, useRef } from 'react';

import NetInfo from '@react-native-community/netinfo';

import { fetchTransactionsHistory } from '../features/transactions/store';
import { fetchBalance } from '../features/wallet/store';

import { setConnected } from './connectivitySlice';
import { useAppDispatch } from './hooks';

export function useNetInfo() {
  const dispatch = useAppDispatch();
  const wasConnectedRef = useRef<boolean | null>(null);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      const connected = state.isConnected;
      dispatch(setConnected(connected));

      // Explicit false: null means the initial state hasn't fired yet — only reconcile
      // on a confirmed offline → online transition, not on the first NetInfo emission.
      if (wasConnectedRef.current === false && connected === true) {
        dispatch(fetchBalance());
        dispatch(fetchTransactionsHistory());
      }
      wasConnectedRef.current = connected;
    });
    return () => unsubscribe();
  }, [dispatch]);
}
