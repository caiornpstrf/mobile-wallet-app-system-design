import authReducer, {
  lock,
  setAuthenticated,
  setPinSet,
  updateLastActive,
} from '../../../../../src/features/auth/store/slice';

const initialState = {
  isAuthenticated: false,
  hasPinSet: false,
  lastActiveAt: null,
};

describe('authSlice', () => {
  it('has correct initial state', () => {
    expect(authReducer(undefined, { type: '@@INIT' })).toEqual(initialState);
  });

  it('setPinSet marks pin as configured', () => {
    const state = authReducer(initialState, setPinSet());
    expect(state.hasPinSet).toBe(true);
    expect(state.isAuthenticated).toBe(false);
  });

  it('setAuthenticated grants access and records timestamp', () => {
    const before = Date.now();
    const state = authReducer(initialState, setAuthenticated());
    const after = Date.now();

    expect(state.isAuthenticated).toBe(true);
    expect(state.lastActiveAt).toBeGreaterThanOrEqual(before);
    expect(state.lastActiveAt).toBeLessThanOrEqual(after);
  });

  it('updateLastActive refreshes the activity timestamp', () => {
    const outdated = { ...initialState, lastActiveAt: 0 };
    const state = authReducer(outdated, updateLastActive());

    expect(state.lastActiveAt).toBeGreaterThan(0);
  });

  it('lock revokes access but preserves hasPinSet', () => {
    const authed = {
      isAuthenticated: true,
      hasPinSet: true,
      lastActiveAt: Date.now(),
    };
    const state = authReducer(authed, lock());

    expect(state.isAuthenticated).toBe(false);
    expect(state.hasPinSet).toBe(true);
  });

  it('lock does not clear lastActiveAt', () => {
    const ts = 1_700_000_000_000;
    const authed = { isAuthenticated: true, hasPinSet: true, lastActiveAt: ts };
    const state = authReducer(authed, lock());

    expect(state.lastActiveAt).toBe(ts);
  });
});
