import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ConnectivityState {
  isConnected: boolean | null;
}

const initialState: ConnectivityState = {
  // null = not yet determined; false = confirmed offline; true = online.
  // Thunks check for explicit false to avoid blocking requests before the first NetInfo event.
  isConnected: null,
};

const connectivitySlice = createSlice({
  name: 'connectivity',
  initialState,
  reducers: {
    setConnected: (state, action: PayloadAction<boolean | null>) => {
      state.isConnected = action.payload;
    },
  },
});

export const { setConnected } = connectivitySlice.actions;
export const selectIsConnected = (state: { connectivity: ConnectivityState }) =>
  state.connectivity.isConnected;
export default connectivitySlice.reducer;
