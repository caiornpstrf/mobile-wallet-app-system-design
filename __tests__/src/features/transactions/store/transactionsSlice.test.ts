import transactionsReducer, {
  clearSelected,
} from '../../../../../src/features/transactions/store/slice';

const initialState = {
  history: [],
  historyStale: false,
  historyStatus: 'idle',
  historyError: null,
  selected: null,
  selectedStale: false,
  selectedStatus: 'idle',
  selectedError: null,
};

const SELECTED_TRANSACTION = {
  id: 'tx-1',
  date: '2024-01-01',
  type: 'deposit' as const,
  amount: 100,
  currency: 'BRL',
  status: 'completed' as const,
  description: 'Test deposit',
  fromAccount: { name: 'Bank A', accountNumber: '0001' },
  toAccount: { name: 'Bank B', accountNumber: '0002' },
  fee: 0,
};

describe('transactionsSlice', () => {
  it('has correct initial state', () => {
    expect(transactionsReducer(undefined, { type: '@@INIT' })).toEqual(
      initialState,
    );
  });

  describe('clearSelected', () => {
    it('resets selected transaction and its status', () => {
      const withSelected = {
        ...initialState,
        selected: SELECTED_TRANSACTION,
        selectedStatus: 'succeeded' as const,
        selectedStale: true,
      };

      const state = transactionsReducer(withSelected, clearSelected());

      expect(state.selected).toBeNull();
      expect(state.selectedStatus).toBe('idle');
      expect(state.selectedStale).toBe(false);
      expect(state.selectedError).toBeNull();
    });

    it('does not touch history state', () => {
      const withHistory = {
        ...initialState,
        history: [{ ...SELECTED_TRANSACTION, creditCard: undefined }],
        historyStatus: 'succeeded' as const,
      };

      const state = transactionsReducer(withHistory, clearSelected());

      expect(state.history).toHaveLength(1);
      expect(state.historyStatus).toBe('succeeded');
    });
  });
});
