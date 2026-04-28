import { useEffect, useRef } from 'react';

import { AppState, AppStateStatus } from 'react-native';

import { AuthEvents } from '../features/auth/events';
import {
  lock,
  selectLastActiveAt,
  updateLastActive,
} from '../features/auth/store';

import { useAppDispatch, useAppSelector } from './hooks';

const INACTIVITY_THRESHOLD_MS = 60_000;

export function useSessionListener() {
  const dispatch = useAppDispatch();
  const lastActiveAt = useAppSelector(selectLastActiveAt);

  // Ref keeps the AppState callback in sync with the latest Redux value
  // without re-registering the listener on every render
  const lastActiveAtRef = useRef(lastActiveAt);
  useEffect(() => {
    lastActiveAtRef.current = lastActiveAt;
  }, [lastActiveAt]);

  useEffect(() => {
    const handleChange = (next: AppStateStatus) => {
      if (next === 'active') {
        const last = lastActiveAtRef.current;
        if (last !== null && Date.now() - last > INACTIVITY_THRESHOLD_MS) {
          dispatch(lock());
          AuthEvents.sessionLocked();
        } else {
          dispatch(updateLastActive());
          AuthEvents.sessionResumed();
        }
      } else if (next === 'background' || next === 'inactive') {
        dispatch(updateLastActive());
      }
    };

    const subscription = AppState.addEventListener('change', handleChange);
    return () => subscription.remove();
  }, [dispatch]);
}
