import { RootState } from '../../../app/store';

export const selectIsAuthenticated = (state: RootState) =>
  state.auth.isAuthenticated;
export const selectHasPinSet = (state: RootState) => state.auth.hasPinSet;
export const selectLastActiveAt = (state: RootState) => state.auth.lastActiveAt;
