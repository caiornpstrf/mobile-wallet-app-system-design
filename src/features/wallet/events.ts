import { click, refresh, view } from '../../data/tracking';

export const WalletEvents = {
  dashboardViewed: () => view('wallet.dashboard'),
  balanceRefreshed: () => refresh('wallet.balance'),
  transactionTapped: (id: string) => click('wallet.transaction', { id }),
};
