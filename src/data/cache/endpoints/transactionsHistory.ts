import { TransactionsHistoryResponse } from '../../api/endpoints/transactionsHistory';
import { isStale } from '../cachePolicy';
import { cacheDelete, cacheGet, cacheSet } from '../storage';

const KEY = 'wallet:transactions-history';

export function readTransactionsHistory(): TransactionsHistoryResponse | null {
  return cacheGet<TransactionsHistoryResponse>(KEY)?.data ?? null;
}

export function writeTransactionsHistory(
  data: TransactionsHistoryResponse,
): void {
  cacheSet(KEY, data);
}

export function clearTransactionsHistory(): void {
  cacheDelete(KEY);
}

export function isTransactionsHistoryStale(): boolean {
  const entry = cacheGet<TransactionsHistoryResponse>(KEY);
  return entry === null || isStale(entry.cachedAt);
}
