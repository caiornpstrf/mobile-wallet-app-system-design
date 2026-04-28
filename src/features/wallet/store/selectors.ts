import { RootState } from '../../../app/store';

export const selectBalance = (state: RootState) => state.wallet.balance;
export const selectBalanceStatus = (state: RootState) => state.wallet.status;
export const selectBalanceStale = (state: RootState) => state.wallet.stale;
export const selectBalanceError = (state: RootState) => state.wallet.error;
