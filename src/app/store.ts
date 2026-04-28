import { configureStore } from '@reduxjs/toolkit';

import authReducer from '../features/auth/store/slice';
import transactionsReducer from '../features/transactions/store/slice';
import walletReducer from '../features/wallet/store/slice';

import connectivityReducer from './connectivitySlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    wallet: walletReducer,
    transactions: transactionsReducer,
    connectivity: connectivityReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
