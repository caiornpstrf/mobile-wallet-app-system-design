import { createAsyncThunk } from '@reduxjs/toolkit';

import type { RootState } from '../../../app/store';
import { selectIsConnected } from '../../../app/connectivitySlice';
import {
  BalanceError,
  BalanceResponse,
  getBalance,
} from '../../../data/api/endpoints/balance';
import { isBalanceStale, readBalance, writeBalance } from '../../../data/cache';

export const fetchBalance = createAsyncThunk<
  { data: BalanceResponse; stale: boolean },
  void,
  { rejectValue: BalanceError; state: RootState }
>('wallet/fetchBalance', async (_, { rejectWithValue, getState }) => {
  // Explicit false: null (initial/unknown) falls through to the network attempt.
  // Requirement: serve cache directly when offline instead of waiting for a network timeout.
  if (selectIsConnected(getState()) === false) {
    const cached = readBalance();
    if (!cached) return rejectWithValue(BalanceError.GenericError);
    return { data: cached, stale: true };
  }

  // TTL check: cache is fresh — skip the network round-trip entirely.
  if (!isBalanceStale()) {
    return { data: readBalance()!, stale: false };
  }

  try {
    const data = await getBalance();
    writeBalance(data);
    return { data, stale: false };
  } catch {
    const cached = readBalance();
    if (!cached) return rejectWithValue(BalanceError.GenericError);
    return { data: cached, stale: true };
  }
});
