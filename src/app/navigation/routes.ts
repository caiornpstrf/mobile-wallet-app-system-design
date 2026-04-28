export enum Screens {
  PinSetup = 'app.pin-setup',
  PinEntry = 'app.pin-entry',
  WalletDashboard = 'app.wallet-dashboard',
  TransactionDetail = 'app.transaction-detail',
}

export type RootStackParamList = {
  [Screens.PinSetup]: undefined;
  [Screens.PinEntry]: undefined;
  [Screens.WalletDashboard]: undefined;
  [Screens.TransactionDetail]: { id: string };
};
