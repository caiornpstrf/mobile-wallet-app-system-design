import { HttpClient } from '../../client';

import { TransactionsHistoryResponse } from './types';

class TransactionsHistoryService extends HttpClient<
  object,
  TransactionsHistoryResponse
> {
  constructor() {
    super('/transactions-history');
  }
}

export async function getTransactionsHistory(): Promise<TransactionsHistoryResponse> {
  return new TransactionsHistoryService().get();
}
