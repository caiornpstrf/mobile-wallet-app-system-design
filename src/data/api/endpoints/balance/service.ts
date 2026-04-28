import { HttpClient } from '../../client';

import { BalanceResponse } from './types';

class BalanceService extends HttpClient<object, BalanceResponse> {
  constructor() {
    super('/balance');
  }
}

export async function getBalance(): Promise<BalanceResponse> {
  return new BalanceService().get();
}
