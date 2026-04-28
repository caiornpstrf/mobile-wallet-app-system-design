export interface TransactionPayload {
  id: string;
}

export interface TransactionAccount {
  name: string;
  accountNumber: string;
}

export interface TransactionCreditCard {
  number: string;
  brand: string;
}

export interface TransactionResponse {
  id: string;
  date: string;
  type: 'deposit' | 'withdrawal' | 'transfer' | 'payment';
  amount: number;
  currency: string;
  status: 'completed' | 'pending' | 'failed';
  description: string;
  fromAccount: TransactionAccount;
  toAccount: TransactionAccount;
  fee: number;
  creditCard?: TransactionCreditCard;
}

export enum TransactionError {
  GenericError = 'transaction.generic.error',
  NotFound = 'transaction.not.found',
}
