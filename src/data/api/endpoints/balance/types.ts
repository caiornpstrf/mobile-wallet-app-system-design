export interface BalanceResponse {
  balance: number;
  currency: string;
}

export enum BalanceError {
  GenericError = 'balance.generic.error',
}
