import { createSlice } from '@reduxjs/toolkit';

import {
  TransactionError,
  TransactionResponse,
} from '../../../data/api/endpoints/transactions';
import {
  TransactionHistoryItem,
  TransactionsHistoryError,
} from '../../../data/api/endpoints/transactionsHistory';

import { fetchTransaction, fetchTransactionsHistory } from './thunks';

interface TransactionsState {
  history: TransactionHistoryItem[];
  historyStale: boolean;
  historyStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  historyError: TransactionsHistoryError | null;
  selected: TransactionResponse | null;
  selectedStale: boolean;
  selectedStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  selectedError: TransactionError | null;
}

const initialState: TransactionsState = {
  history: [],
  historyStale: false,
  historyStatus: 'idle',
  historyError: null,
  selected: null,
  selectedStale: false,
  selectedStatus: 'idle',
  selectedError: null,
};

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    clearSelected: state => {
      state.selected = null;
      state.selectedStatus = 'idle';
      state.selectedError = null;
      state.selectedStale = false;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchTransactionsHistory.pending, state => {
        state.historyStatus = 'loading';
        state.historyError = null;
      })
      .addCase(fetchTransactionsHistory.fulfilled, (state, action) => {
        state.historyStatus = 'succeeded';
        state.history = action.payload.data;
        state.historyStale = action.payload.stale;
        state.historyError = null;
      })
      .addCase(fetchTransactionsHistory.rejected, (state, action) => {
        state.historyStatus = 'failed';
        state.historyError =
          action.payload ?? TransactionsHistoryError.GenericError;
      })
      .addCase(fetchTransaction.pending, state => {
        state.selectedStatus = 'loading';
        state.selectedError = null;
      })
      .addCase(fetchTransaction.fulfilled, (state, action) => {
        state.selectedStatus = 'succeeded';
        state.selected = action.payload.data;
        state.selectedStale = action.payload.stale;
        state.selectedError = null;
      })
      .addCase(fetchTransaction.rejected, (state, action) => {
        state.selectedStatus = 'failed';
        state.selectedError = action.payload ?? TransactionError.GenericError;
      });
  },
});

export const { clearSelected } = transactionsSlice.actions;
export default transactionsSlice.reducer;
