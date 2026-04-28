import { BalanceResponse } from '../../api/endpoints/balance';
import { isStale } from '../cachePolicy';
import { cacheDelete, cacheGet, cacheSet } from '../storage';

const KEY = 'wallet:balance';

export function readBalance(): BalanceResponse | null {
  return cacheGet<BalanceResponse>(KEY)?.data ?? null;
}

export function writeBalance(data: BalanceResponse): void {
  cacheSet(KEY, data);
}

export function clearBalance(): void {
  cacheDelete(KEY);
}

export function isBalanceStale(): boolean {
  const entry = cacheGet<BalanceResponse>(KEY);
  return entry === null || isStale(entry.cachedAt);
}
