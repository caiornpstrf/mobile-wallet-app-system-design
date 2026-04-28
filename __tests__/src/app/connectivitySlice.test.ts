import connectivityReducer, {
  selectIsConnected,
  setConnected,
} from '../../../src/app/connectivitySlice';

const initialState = { isConnected: null };

describe('connectivitySlice', () => {
  it('initial state is null (connectivity not yet determined)', () => {
    expect(connectivityReducer(undefined, { type: '@@INIT' })).toEqual(
      initialState,
    );
  });

  it('setConnected stores true when online', () => {
    const state = connectivityReducer(initialState, setConnected(true));
    expect(state.isConnected).toBe(true);
  });

  it('setConnected stores false when offline', () => {
    const state = connectivityReducer(initialState, setConnected(false));
    expect(state.isConnected).toBe(false);
  });

  it('setConnected can be reset to null', () => {
    const online = { isConnected: true };
    const state = connectivityReducer(online, setConnected(null));
    expect(state.isConnected).toBeNull();
  });

  describe('selectIsConnected', () => {
    it('returns null from initial state', () => {
      const rootState = { connectivity: initialState };
      expect(selectIsConnected(rootState)).toBeNull();
    });

    it('returns false — the only value that blocks network calls in thunks', () => {
      const rootState = { connectivity: { isConnected: false } };
      expect(selectIsConnected(rootState)).toBe(false);
    });
  });
});
