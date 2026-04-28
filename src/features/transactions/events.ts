import { view } from '../../data/tracking';

export const TransactionEvents = {
  detailViewed: (id: string) => view('transaction.detail', { id }),
};
