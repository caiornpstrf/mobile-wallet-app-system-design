import { createSlice } from '@reduxjs/toolkit';

interface AuthState {
  isAuthenticated: boolean;
  hasPinSet: boolean;
  lastActiveAt: number | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  hasPinSet: false,
  lastActiveAt: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setPinSet: state => {
      state.hasPinSet = true;
    },
    setAuthenticated: state => {
      state.isAuthenticated = true;
      state.lastActiveAt = Date.now();
    },
    updateLastActive: state => {
      state.lastActiveAt = Date.now();
    },
    lock: state => {
      state.isAuthenticated = false;
    },
  },
});

export const { setPinSet, setAuthenticated, updateLastActive, lock } =
  authSlice.actions;
export default authSlice.reducer;
