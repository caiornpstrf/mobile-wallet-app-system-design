import { createAsyncThunk } from '@reduxjs/toolkit';

import type { RootState } from '../../../app/store';
import { selectIsConnected } from '../../../app/connectivitySlice';
import {
  TransactionError,
  TransactionResponse,
  getTransaction,
} from '../../../data/api/endpoints/transactions';
import {
  TransactionsHistoryError,
  TransactionsHistoryResponse,
  getTransactionsHistory,
} from '../../../data/api/endpoints/transactionsHistory';
import {
  isTransactionStale,
  isTransactionsHistoryStale,
  readTransaction,
  readTransactionsHistory,
  writeTransaction,
  writeTransactionsHistory,
} from '../../../data/cache';

export const fetchTransactionsHistory = createAsyncThunk<
  { data: TransactionsHistoryResponse; stale: boolean },
  void,
  { rejectValue: TransactionsHistoryError; state: RootState }
>('transactions/fetchHistory', async (_, { rejectWithValue, getState }) => {
  // Explicit false: null (initial/unknown) falls through to the network attempt.
  // Requirement: serve cache directly when offline instead of waiting for a network timeout.
  if (selectIsConnected(getState()) === false) {
    const cached = readTransactionsHistory();
    if (!cached) return rejectWithValue(TransactionsHistoryError.GenericError);
    return { data: cached, stale: true };
  }

  // TTL check: cache is fresh — skip the network round-trip entirely.
  if (!isTransactionsHistoryStale()) {
    return { data: readTransactionsHistory()!, stale: false };
  }

  try {
    const data = await getTransactionsHistory();
    writeTransactionsHistory(data);
    return { data, stale: false };
  } catch {
    const cached = readTransactionsHistory();
    if (!cached) return rejectWithValue(TransactionsHistoryError.GenericError);
    return { data: cached, stale: true };
  }
});

export const fetchTransaction = createAsyncThunk<
  { data: TransactionResponse; stale: boolean },
  string,
  { rejectValue: TransactionError; state: RootState }
>('transactions/fetchDetail', async (id, { rejectWithValue, getState }) => {
  // Same three-state pattern: serve cache when confirmed offline.
  if (selectIsConnected(getState()) === false) {
    const cached = readTransaction(id);
    if (!cached) return rejectWithValue(TransactionError.GenericError);
    return { data: cached, stale: true };
  }

  // TTL check: cache is fresh — skip the network round-trip entirely.
  if (!isTransactionStale(id)) {
    return { data: readTransaction(id)!, stale: false };
  }

  try {
    const data = await getTransaction({ id });
    writeTransaction(data);
    return { data, stale: false };
  } catch {
    const cached = readTransaction(id);
    if (!cached) return rejectWithValue(TransactionError.GenericError);
    return { data: cached, stale: true };
  }
});
