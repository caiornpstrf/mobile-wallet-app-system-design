import { HttpClient } from '../../client';

import { TransactionPayload, TransactionResponse } from './types';

class TransactionService extends HttpClient<object, TransactionResponse> {
  constructor({ id }: TransactionPayload) {
    super(`/transactions/${id}`);
  }
}

export async function getTransaction(
  payload: TransactionPayload,
): Promise<TransactionResponse> {
  return new TransactionService(payload).get();
}
