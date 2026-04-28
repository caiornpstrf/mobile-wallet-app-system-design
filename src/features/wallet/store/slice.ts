import { createSlice } from '@reduxjs/toolkit';

import {
  BalanceError,
  BalanceResponse,
} from '../../../data/api/endpoints/balance';

import { fetchBalance } from './thunks';

interface WalletState {
  balance: BalanceResponse | null;
  stale: boolean;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: BalanceError | null;
}

const initialState: WalletState = {
  balance: null,
  stale: false,
  status: 'idle',
  error: null,
};

const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchBalance.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchBalance.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.balance = action.payload.data;
        state.stale = action.payload.stale;
        state.error = null;
      })
      .addCase(fetchBalance.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? BalanceError.GenericError;
      });
  },
});

export default walletSlice.reducer;
