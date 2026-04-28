import { TransactionResponse } from '../../api/endpoints/transactions';
import { isStale } from '../cachePolicy';
import { cacheDelete, cacheGet, cacheSet } from '../storage';

const KEY_PREFIX = 'wallet:transaction:';

export function readTransaction(id: string): TransactionResponse | null {
  return cacheGet<TransactionResponse>(`${KEY_PREFIX}${id}`)?.data ?? null;
}

export function writeTransaction(data: TransactionResponse): void {
  cacheSet(`${KEY_PREFIX}${data.id}`, data);
}

export function clearTransaction(id: string): void {
  cacheDelete(`${KEY_PREFIX}${id}`);
}

export function isTransactionStale(id: string): boolean {
  const entry = cacheGet<TransactionResponse>(`${KEY_PREFIX}${id}`);
  return entry === null || isStale(entry.cachedAt);
}
