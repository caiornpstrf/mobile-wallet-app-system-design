import { RootState } from '../../../app/store';

export const selectTransactionsHistory = (state: RootState) =>
  state.transactions.history;
export const selectHistoryStatus = (state: RootState) =>
  state.transactions.historyStatus;
export const selectHistoryStale = (state: RootState) =>
  state.transactions.historyStale;
export const selectHistoryError = (state: RootState) =>
  state.transactions.historyError;

export const selectSelectedTransaction = (state: RootState) =>
  state.transactions.selected;
export const selectSelectedStatus = (state: RootState) =>
  state.transactions.selectedStatus;
export const selectSelectedStale = (state: RootState) =>
  state.transactions.selectedStale;
export const selectSelectedError = (state: RootState) =>
  state.transactions.selectedError;
