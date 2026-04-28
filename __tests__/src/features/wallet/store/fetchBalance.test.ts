import { configureStore } from '@reduxjs/toolkit';

import connectivityReducer from '../../../../../src/app/connectivitySlice';
import { getBalance } from '../../../../../src/data/api/endpoints/balance';
import {
  BalanceError,
  BalanceResponse,
} from '../../../../../src/data/api/endpoints/balance/types';
import {
  isBalanceStale,
  readBalance,
  writeBalance,
} from '../../../../../src/data/cache';
import walletReducer from '../../../../../src/features/wallet/store/slice';
import { fetchBalance } from '../../../../../src/features/wallet/store/thunks';

jest.mock('../../../../../src/data/api/endpoints/balance', () => ({
  getBalance: jest.fn(),
  BalanceError: { GenericError: 'balance.generic.error' },
}));

jest.mock('../../../../../src/data/cache', () => ({
  readBalance: jest.fn(),
  writeBalance: jest.fn(),
  isBalanceStale: jest.fn(),
}));

const mockGetBalance = getBalance as jest.MockedFunction<typeof getBalance>;
const mockReadBalance = readBalance as jest.MockedFunction<typeof readBalance>;
const mockWriteBalance = writeBalance as jest.MockedFunction<
  typeof writeBalance
>;
const mockIsStale = isBalanceStale as jest.MockedFunction<
  typeof isBalanceStale
>;

const CACHED: BalanceResponse = { balance: 500, currency: 'BRL' };
const FRESH: BalanceResponse = { balance: 800, currency: 'BRL' };

const makeStore = (isConnected: boolean | null = null) =>
  configureStore({
    reducer: { wallet: walletReducer, connectivity: connectivityReducer },
    preloadedState: { connectivity: { isConnected } },
  });

beforeEach(() => {
  jest.clearAllMocks();
});

describe('fetchBalance thunk', () => {
  describe('when offline (isConnected === false)', () => {
    it('resolves from cache with stale flag', async () => {
      mockReadBalance.mockReturnValue(CACHED);
      const store = makeStore(false);

      await (store.dispatch as any)(fetchBalance());

      const { balance, stale, status } = store.getState().wallet;
      expect(status).toBe('succeeded');
      expect(balance).toEqual(CACHED);
      expect(stale).toBe(true);
      expect(mockGetBalance).not.toHaveBeenCalled();
    });

    it('rejects when cache is also empty', async () => {
      mockReadBalance.mockReturnValue(null);
      const store = makeStore(false);

      await (store.dispatch as any)(fetchBalance());

      expect(store.getState().wallet.status).toBe('failed');
      expect(store.getState().wallet.error).toBe(BalanceError.GenericError);
    });
  });

  describe('when online or connectivity unknown', () => {
    it('serves fresh cache without a network call', async () => {
      mockIsStale.mockReturnValue(false);
      mockReadBalance.mockReturnValue(CACHED);
      const store = makeStore(true);

      await (store.dispatch as any)(fetchBalance());

      const { balance, stale, status } = store.getState().wallet;
      expect(status).toBe('succeeded');
      expect(balance).toEqual(CACHED);
      expect(stale).toBe(false);
      expect(mockGetBalance).not.toHaveBeenCalled();
    });

    it('fetches network when cache is stale and writes result', async () => {
      mockIsStale.mockReturnValue(true);
      mockGetBalance.mockResolvedValue(FRESH);
      const store = makeStore(true);

      await (store.dispatch as any)(fetchBalance());

      const { balance, stale, status } = store.getState().wallet;
      expect(status).toBe('succeeded');
      expect(balance).toEqual(FRESH);
      expect(stale).toBe(false);
      expect(mockWriteBalance).toHaveBeenCalledWith(FRESH);
    });

    it('falls back to cache when network fails', async () => {
      mockIsStale.mockReturnValue(true);
      mockGetBalance.mockRejectedValue(new Error('network error'));
      mockReadBalance.mockReturnValue(CACHED);
      const store = makeStore(true);

      await (store.dispatch as any)(fetchBalance());

      const { balance, stale, status } = store.getState().wallet;
      expect(status).toBe('succeeded');
      expect(balance).toEqual(CACHED);
      expect(stale).toBe(true);
    });

    it('rejects when network fails and cache is empty', async () => {
      mockIsStale.mockReturnValue(true);
      mockGetBalance.mockRejectedValue(new Error('network error'));
      mockReadBalance.mockReturnValue(null);
      const store = makeStore(true);

      await (store.dispatch as any)(fetchBalance());

      expect(store.getState().wallet.status).toBe('failed');
      expect(store.getState().wallet.error).toBe(BalanceError.GenericError);
    });

    it('falls through to network when connectivity is null (initial state)', async () => {
      mockIsStale.mockReturnValue(true);
      mockGetBalance.mockResolvedValue(FRESH);
      const store = makeStore(null);

      await (store.dispatch as any)(fetchBalance());

      expect(store.getState().wallet.status).toBe('succeeded');
      expect(mockGetBalance).toHaveBeenCalled();
    });
  });
});
