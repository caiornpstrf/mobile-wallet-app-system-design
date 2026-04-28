export interface TransactionCreditCard {
  number: string;
  brand: string;
}

export interface TransactionHistoryItem {
  id: string;
  date: string;
  type: 'deposit' | 'withdrawal' | 'transfer' | 'payment';
  amount: number;
  currency: string;
  status: 'completed' | 'pending' | 'failed';
  description: string;
  creditCard?: TransactionCreditCard;
}

export type TransactionsHistoryResponse = TransactionHistoryItem[];

export enum TransactionsHistoryError {
  GenericError = 'transactions-history.generic.error',
}
