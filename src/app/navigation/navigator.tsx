import React from 'react';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { PinEntryScreen } from '../../features/auth/screens/PinEntryScreen';
import { PinSetupScreen } from '../../features/auth/screens/PinSetupScreen';
import {
  selectHasPinSet,
  selectIsAuthenticated,
} from '../../features/auth/store';
import { TransactionDetailScreen } from '../../features/transactions/screens/TransactionDetailScreen';
import { WalletDashboardScreen } from '../../features/wallet/screens/WalletDashboardScreen';
import { useAppSelector } from '../hooks';
import { useAppStartup } from '../useAppStartup';
import { useNetInfo } from '../useNetInfo';
import { useSessionListener } from '../useSessionListener';

import { RootStackParamList, Screens } from './routes';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  useAppStartup();
  useSessionListener();
  useNetInfo();

  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const hasPinSet = useAppSelector(selectHasPinSet);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        <>
          <Stack.Screen
            name={Screens.WalletDashboard}
            component={WalletDashboardScreen}
          />
          <Stack.Screen
            name={Screens.TransactionDetail}
            component={TransactionDetailScreen}
          />
        </>
      ) : hasPinSet ? (
        <Stack.Screen name={Screens.PinEntry} component={PinEntryScreen} />
      ) : (
        <Stack.Screen name={Screens.PinSetup} component={PinSetupScreen} />
      )}
    </Stack.Navigator>
  );
}
