import { configureStore } from '@reduxjs/toolkit';

import connectivityReducer from '../../../../../src/app/connectivitySlice';
import { getTransaction } from '../../../../../src/data/api/endpoints/transactions';
import {
  TransactionError,
  TransactionResponse,
} from '../../../../../src/data/api/endpoints/transactions/types';
import { getTransactionsHistory } from '../../../../../src/data/api/endpoints/transactionsHistory';
import {
  TransactionsHistoryError,
  TransactionsHistoryResponse,
} from '../../../../../src/data/api/endpoints/transactionsHistory/types';
import {
  isTransactionStale,
  isTransactionsHistoryStale,
  readTransaction,
  readTransactionsHistory,
  writeTransaction,
  writeTransactionsHistory,
} from '../../../../../src/data/cache';
import transactionsReducer from '../../../../../src/features/transactions/store/slice';
import {
  fetchTransaction,
  fetchTransactionsHistory,
} from '../../../../../src/features/transactions/store/thunks';

jest.mock('../../../../../src/data/api/endpoints/transactionsHistory', () => ({
  getTransactionsHistory: jest.fn(),
  TransactionsHistoryError: {
    GenericError: 'transactions-history.generic.error',
  },
}));

jest.mock('../../../../../src/data/api/endpoints/transactions', () => ({
  getTransaction: jest.fn(),
  TransactionError: { GenericError: 'transaction.generic.error' },
}));

jest.mock('../../../../../src/data/cache', () => ({
  readTransactionsHistory: jest.fn(),
  writeTransactionsHistory: jest.fn(),
  isTransactionsHistoryStale: jest.fn(),
  readTransaction: jest.fn(),
  writeTransaction: jest.fn(),
  isTransactionStale: jest.fn(),
}));

const mockGetHistory = getTransactionsHistory as jest.MockedFunction<
  typeof getTransactionsHistory
>;
const mockReadHistory = readTransactionsHistory as jest.MockedFunction<
  typeof readTransactionsHistory
>;
const mockWriteHistory = writeTransactionsHistory as jest.MockedFunction<
  typeof writeTransactionsHistory
>;
const mockIsHistoryStale = isTransactionsHistoryStale as jest.MockedFunction<
  typeof isTransactionsHistoryStale
>;

const mockGetTransaction = getTransaction as jest.MockedFunction<
  typeof getTransaction
>;
const mockReadTransaction = readTransaction as jest.MockedFunction<
  typeof readTransaction
>;
const mockWriteTransaction = writeTransaction as jest.MockedFunction<
  typeof writeTransaction
>;
const mockIsTransactionStale = isTransactionStale as jest.MockedFunction<
  typeof isTransactionStale
>;

const HISTORY: TransactionsHistoryResponse = [
  {
    id: 'tx-1',
    date: '2024-01-01',
    type: 'deposit',
    amount: 100,
    currency: 'BRL',
    status: 'completed',
    description: 'Deposit',
  },
  {
    id: 'tx-2',
    date: '2024-01-02',
    type: 'payment',
    amount: 50,
    currency: 'BRL',
    status: 'completed',
    description: 'Payment',
  },
];

const TRANSACTION: TransactionResponse = {
  id: 'tx-1',
  date: '2024-01-01',
  type: 'deposit',
  amount: 100,
  currency: 'BRL',
  status: 'completed',
  description: 'Deposit',
  fromAccount: { name: 'Sender', accountNumber: '0001' },
  toAccount: { name: 'Receiver', accountNumber: '0002' },
  fee: 0,
};

const makeStore = (isConnected: boolean | null = null) =>
  configureStore({
    reducer: {
      transactions: transactionsReducer,
      connectivity: connectivityReducer,
    },
    preloadedState: { connectivity: { isConnected } },
  });

beforeEach(() => {
  jest.clearAllMocks();
});

// ─── fetchTransactionsHistory ────────────────────────────────────────────────

describe('fetchTransactionsHistory thunk', () => {
  describe('when offline (isConnected === false)', () => {
    it('resolves from cache with stale flag', async () => {
      mockReadHistory.mockReturnValue(HISTORY);
      const store = makeStore(false);

      await (store.dispatch as any)(fetchTransactionsHistory());

      const { history, historyStale, historyStatus } =
        store.getState().transactions;
      expect(historyStatus).toBe('succeeded');
      expect(history).toEqual(HISTORY);
      expect(historyStale).toBe(true);
      expect(mockGetHistory).not.toHaveBeenCalled();
    });

    it('rejects when cache is also empty', async () => {
      mockReadHistory.mockReturnValue(null);
      const store = makeStore(false);

      await (store.dispatch as any)(fetchTransactionsHistory());

      expect(store.getState().transactions.historyStatus).toBe('failed');
      expect(store.getState().transactions.historyError).toBe(
        TransactionsHistoryError.GenericError,
      );
    });
  });

  describe('when online or connectivity unknown', () => {
    it('serves fresh cache without a network call', async () => {
      mockIsHistoryStale.mockReturnValue(false);
      mockReadHistory.mockReturnValue(HISTORY);
      const store = makeStore(true);

      await (store.dispatch as any)(fetchTransactionsHistory());

      expect(store.getState().transactions.historyStatus).toBe('succeeded');
      expect(store.getState().transactions.history).toEqual(HISTORY);
      expect(mockGetHistory).not.toHaveBeenCalled();
    });

    it('fetches network when cache is stale and writes result', async () => {
      mockIsHistoryStale.mockReturnValue(true);
      mockGetHistory.mockResolvedValue(HISTORY);
      const store = makeStore(true);

      await (store.dispatch as any)(fetchTransactionsHistory());

      expect(store.getState().transactions.historyStatus).toBe('succeeded');
      expect(mockWriteHistory).toHaveBeenCalledWith(HISTORY);
    });

    it('falls back to cache when network fails', async () => {
      mockIsHistoryStale.mockReturnValue(true);
      mockGetHistory.mockRejectedValue(new Error('network error'));
      mockReadHistory.mockReturnValue(HISTORY);
      const store = makeStore(true);

      await (store.dispatch as any)(fetchTransactionsHistory());

      expect(store.getState().transactions.historyStatus).toBe('succeeded');
      expect(store.getState().transactions.historyStale).toBe(true);
    });
  });
});

// ─── fetchTransaction ────────────────────────────────────────────────────────

describe('fetchTransaction thunk', () => {
  describe('when offline (isConnected === false)', () => {
    it('resolves from cache with stale flag', async () => {
      mockReadTransaction.mockReturnValue(TRANSACTION);
      const store = makeStore(false);

      await (store.dispatch as any)(fetchTransaction('tx-1'));

      const { selected, selectedStale, selectedStatus } =
        store.getState().transactions;
      expect(selectedStatus).toBe('succeeded');
      expect(selected).toEqual(TRANSACTION);
      expect(selectedStale).toBe(true);
      expect(mockGetTransaction).not.toHaveBeenCalled();
    });

    it('rejects when cache is also empty', async () => {
      mockReadTransaction.mockReturnValue(null);
      const store = makeStore(false);

      await (store.dispatch as any)(fetchTransaction('tx-1'));

      expect(store.getState().transactions.selectedStatus).toBe('failed');
      expect(store.getState().transactions.selectedError).toBe(
        TransactionError.GenericError,
      );
    });
  });

  describe('when online or connectivity unknown', () => {
    it('serves fresh cache without a network call', async () => {
      mockIsTransactionStale.mockReturnValue(false);
      mockReadTransaction.mockReturnValue(TRANSACTION);
      const store = makeStore(true);

      await (store.dispatch as any)(fetchTransaction('tx-1'));

      expect(store.getState().transactions.selectedStatus).toBe('succeeded');
      expect(mockGetTransaction).not.toHaveBeenCalled();
    });

    it('fetches network when cache is stale and writes result', async () => {
      mockIsTransactionStale.mockReturnValue(true);
      mockGetTransaction.mockResolvedValue(TRANSACTION);
      const store = makeStore(true);

      await (store.dispatch as any)(fetchTransaction('tx-1'));

      expect(store.getState().transactions.selectedStatus).toBe('succeeded');
      expect(mockWriteTransaction).toHaveBeenCalledWith(TRANSACTION);
    });

    it('passes the id to the API call', async () => {
      mockIsTransactionStale.mockReturnValue(true);
      mockGetTransaction.mockResolvedValue(TRANSACTION);
      const store = makeStore(true);

      await (store.dispatch as any)(fetchTransaction('tx-42'));

      expect(mockGetTransaction).toHaveBeenCalledWith({ id: 'tx-42' });
    });

    it('falls back to cache when network fails', async () => {
      mockIsTransactionStale.mockReturnValue(true);
      mockGetTransaction.mockRejectedValue(new Error('network error'));
      mockReadTransaction.mockReturnValue(TRANSACTION);
      const store = makeStore(true);

      await (store.dispatch as any)(fetchTransaction('tx-1'));

      expect(store.getState().transactions.selectedStatus).toBe('succeeded');
      expect(store.getState().transactions.selectedStale).toBe(true);
    });
  });
});
