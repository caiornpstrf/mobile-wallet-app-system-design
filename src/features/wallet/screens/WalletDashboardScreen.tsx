import React, { useCallback, useEffect, useMemo, useState } from 'react';

import {
  FlatList,
  ListRenderItem,
  RefreshControl,
  ViewStyle,
} from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { selectIsConnected } from '../../../app/connectivitySlice';
import { useAppNavigation } from '../../../app/navigation/navigation';
import { Screens } from '../../../app/navigation/routes';
import { TransactionHistoryItem } from '../../../data/api/endpoints/transactionsHistory';
import { getDeviceLanguage } from '../../../data/native';
import { AppText } from '../../../shared/design/components/base/AppText';
import { Container } from '../../../shared/design/components/base/Container';
import { SafeAreaContainer } from '../../../shared/design/components/base/SafeAreaContainer';
import { Spacer } from '../../../shared/design/components/base/Spacer';
import { Header } from '../../../shared/design/components/elements/Header';
import { theme } from '../../../shared/design/theme';
import { useTranslation } from '../../../shared/i18n';
import {
  fetchTransactionsHistory,
  selectHistoryStale,
  selectHistoryStatus,
  selectTransactionsHistory,
} from '../../transactions/store';
import {
  fetchBalance,
  selectBalance,
  selectBalanceStale,
  selectBalanceStatus,
} from '../store';
import {
  OfflineBanner,
  OfflineBannerText,
  StaleBanner,
  StaleBannerText,
  TransactionListItem,
} from '../components';
import { WalletEvents } from '../events';

function formatCurrency(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

const listContent: ViewStyle = { flexGrow: 1 };

// Must match TransactionListItem's paddingVertical (space-12 × 2 = 24) + three text rows
// (size-12 ≈ 16, size-14 ≈ 18, size-12 ≈ 16) + two gaps (space-04 × 2 = 8).
const ITEM_HEIGHT = 82;
const SEPARATOR_HEIGHT = 1; // Spacer height

export function WalletDashboardScreen() {
  const dispatch = useAppDispatch();
  const navigation = useAppNavigation<Screens.WalletDashboard>();
  const { t } = useTranslation('wallet.dashboard');

  const balance = useAppSelector(selectBalance);
  const balanceStatus = useAppSelector(selectBalanceStatus);
  const balanceStale = useAppSelector(selectBalanceStale);

  const transactions = useAppSelector(selectTransactionsHistory);
  const historyStatus = useAppSelector(selectHistoryStatus);
  const historyStale = useAppSelector(selectHistoryStale);

  const isConnected = useAppSelector(selectIsConnected);
  const isStale = balanceStale || historyStale;
  const isHistoryLoading = historyStatus === 'loading';

  const [refreshing, setRefreshing] = useState(false);
  const [deviceLang, setDeviceLang] = useState<string | null>(null);

  useEffect(() => {
    getDeviceLanguage().then(setDeviceLang);
  }, []);

  useEffect(() => {
    WalletEvents.dashboardViewed();
    dispatch(fetchBalance());
    dispatch(fetchTransactionsHistory());
  }, [dispatch]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    WalletEvents.balanceRefreshed();
    await Promise.all([
      dispatch(fetchBalance()),
      dispatch(fetchTransactionsHistory()),
    ]);
    setRefreshing(false);
  }, [dispatch]);

  const handleTransactionPress = useCallback(
    (id: string) => {
      WalletEvents.transactionTapped(id);
      navigation.navigate(Screens.TransactionDetail, { id });
    },
    [navigation],
  );

  const renderItem: ListRenderItem<TransactionHistoryItem> = useCallback(
    ({ item }) => (
      <TransactionListItem item={item} onPress={handleTransactionPress} />
    ),
    [handleTransactionPress],
  );

  const ListHeader = useMemo(
    () => (
      <Container>
        {isConnected === false && (
          <OfflineBanner
            testID='wallet-dashboard-offline-banner'
            marginHorizontal='space-16'
            marginTop='space-08'
            marginBottom='space-08'
          >
            <OfflineBannerText>{t('offline')}</OfflineBannerText>
          </OfflineBanner>
        )}
        {isStale && (
          <StaleBanner
            testID='wallet-dashboard-stale-banner'
            marginHorizontal='space-16'
            marginTop='space-08'
            marginBottom='space-08'
          >
            <StaleBannerText>{t('staleData')}</StaleBannerText>
          </StaleBanner>
        )}

        <Container
          testID='wallet-dashboard-balance-card'
          margin='space-16'
          padding='space-24'
          backgroundColor='app-primary-05'
          borderRadius='radius-16'
          gap='space-08'
        >
          <AppText variant='size-14' color='app-primary-09'>
            {t('balanceLabel')}
          </AppText>
          {balanceStatus === 'loading' && !balance ? (
            <AppText
              variant='size-32'
              bold
              color='app-gray-11'
              testID='wallet-dashboard-balance-loading'
            >
              {t('loadingBalance')}
            </AppText>
          ) : balance ? (
            <AppText
              variant='size-32'
              bold
              color='app-gray-11'
              testID='wallet-dashboard-balance-value'
            >
              {formatCurrency(balance.balance, balance.currency)}
            </AppText>
          ) : (
            <AppText
              variant='size-18'
              color='app-primary-08'
              testID='wallet-dashboard-balance-error'
            >
              {t('errorBalance')}
            </AppText>
          )}
          {deviceLang && (
            <AppText bold variant='size-12' color='app-gray-11'>
              {t('deviceLanguage', { language: deviceLang.toUpperCase() })}
            </AppText>
          )}
        </Container>

        <Container paddingHorizontal='space-16' paddingBottom='space-08'>
          <AppText variant='size-18' bold color='app-gray-00'>
            {t('transactionsTitle')}
          </AppText>
        </Container>
      </Container>
    ),
    [t, isConnected, isStale, balance, balanceStatus, deviceLang],
  );

  const ListEmpty = useMemo(
    () =>
      !isHistoryLoading ? (
        <Container padding='space-24' alignItems='center'>
          <AppText variant='size-14' color='app-gray-04'>
            {historyStatus === 'failed'
              ? t('errorTransactions')
              : t('emptyTransactions')}
          </AppText>
        </Container>
      ) : null,
    [isHistoryLoading, historyStatus, t],
  );

  return (
    <SafeAreaContainer
      flex={1}
      backgroundColor='app-gray-10'
      testID='wallet-dashboard-screen'
    >
      <Header.LeftTitle title={t('title')} />
      <FlatList
        testID='wallet-dashboard-transaction-list'
        data={transactions}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={ListEmpty}
        ItemSeparatorComponent={Spacer}
        getItemLayout={(_, index) => ({
          length: ITEM_HEIGHT,
          offset: (ITEM_HEIGHT + SEPARATOR_HEIGHT) * index,
          index,
        })}
        removeClippedSubviews
        windowSize={5}
        initialNumToRender={10}
        maxToRenderPerBatch={5}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={theme.colors['app-primary-05']}
            colors={[theme.colors['app-primary-05']]}
          />
        }
      />
    </SafeAreaContainer>
  );
}
