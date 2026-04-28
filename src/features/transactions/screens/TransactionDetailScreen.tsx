import React, { useEffect } from 'react';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import {
  useAppNavigation,
  useAppRoute,
} from '../../../app/navigation/navigation';
import { Screens } from '../../../app/navigation/routes';
import { TransactionResponse } from '../../../data/api/endpoints/transactions';
import { AppText } from '../../../shared/design/components/base/AppText';
import { Container } from '../../../shared/design/components/base/Container';
import { SafeAreaContainer } from '../../../shared/design/components/base/SafeAreaContainer';
import { ScrollContainer } from '../../../shared/design/components/base/ScrollContainer';
import { Spacer } from '../../../shared/design/components/base/Spacer';
import { Header } from '../../../shared/design/components/elements/Header';
import { Colors } from '../../../shared/design/theme';
import { useTranslation } from '../../../shared/i18n';
import { StaleBanner, StaleBannerText } from '../components';
import { TransactionEvents } from '../events';
import {
  clearSelected,
  fetchTransaction,
  selectSelectedStale,
  selectSelectedStatus,
  selectSelectedTransaction,
} from '../store';

const STATUS_COLORS: Record<TransactionResponse['status'], Colors> = {
  completed: 'app-success-05',
  pending: 'app-warning-05',
  failed: 'app-error-05',
};

const TYPE_COLORS: Record<TransactionResponse['type'], Colors> = {
  deposit: 'app-success-05',
  withdrawal: 'app-error-05',
  transfer: 'app-info-05',
  payment: 'app-warning-05',
};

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

function formatDate(dateStr: string): string {
  try {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return dateStr;
  }
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <Container
      flexDirection='row'
      justifyContent='space-between'
      alignItems='flex-start'
      paddingVertical='space-12'
    >
      <AppText variant='size-14' color='app-gray-04' flex={1}>
        {label}
      </AppText>
      <AppText variant='size-14' color='app-gray-00' flex={2} textAlign='right'>
        {value}
      </AppText>
    </Container>
  );
}

export function TransactionDetailScreen() {
  const dispatch = useAppDispatch();
  const navigation = useAppNavigation<Screens.TransactionDetail>();
  const { params } = useAppRoute<Screens.TransactionDetail>();
  const { t } = useTranslation('wallet.transactionDetail');
  const { t: tShared } = useTranslation('wallet.shared');

  const transaction = useAppSelector(selectSelectedTransaction);
  const status = useAppSelector(selectSelectedStatus);
  const isStale = useAppSelector(selectSelectedStale);

  useEffect(() => {
    TransactionEvents.detailViewed(params.id);
    dispatch(fetchTransaction(params.id));
    return () => {
      dispatch(clearSelected());
    };
  }, [dispatch, params.id]);

  const typeLabels: Record<TransactionResponse['type'], string> = {
    deposit: tShared('types.deposit'),
    withdrawal: tShared('types.withdrawal'),
    transfer: tShared('types.transfer'),
    payment: tShared('types.payment'),
  };
  const statusLabels: Record<TransactionResponse['status'], string> = {
    completed: tShared('statuses.completed'),
    pending: tShared('statuses.pending'),
    failed: tShared('statuses.failed'),
  };

  const isDebit = transaction && transaction.type !== 'deposit';

  return (
    <SafeAreaContainer
      flex={1}
      backgroundColor='app-gray-10'
      testID='transaction-detail-screen'
    >
      <Header.CenterTitle
        title={t('title')}
        backgroundColor='app-gray-11'
        leftIcon={{ name: 'chevron-left', onPress: () => navigation.goBack() }}
      />

      <ScrollContainer full backgroundColor='app-gray-10'>
        <Container padding='space-16' gap='space-16'>
          {isStale && (
            <StaleBanner testID='transaction-detail-stale-banner'>
              <StaleBannerText>{t('staleData')}</StaleBannerText>
            </StaleBanner>
          )}

          {status === 'loading' && !transaction && (
            <Container alignItems='center' paddingTop='space-48'>
              <AppText
                variant='size-16'
                color='app-gray-04'
                testID='transaction-detail-loading'
              >
                …
              </AppText>
            </Container>
          )}

          {status === 'failed' && !transaction && (
            <Container alignItems='center' paddingTop='space-48'>
              <AppText
                variant='size-16'
                color='app-error-05'
                testID='transaction-detail-error'
              >
                {t('errorLoad')}
              </AppText>
            </Container>
          )}

          {transaction && (
            <>
              <Container
                testID='transaction-detail-amount-card'
                padding='space-24'
                backgroundColor='app-gray-11'
                borderRadius='radius-16'
                alignItems='center'
                gap='space-08'
              >
                <AppText
                  testID='transaction-detail-amount'
                  variant='size-32'
                  bold
                  color={isDebit ? 'app-error-05' : 'app-success-05'}
                >
                  {isDebit ? '-' : '+'}
                  {formatCurrency(transaction.amount, transaction.currency)}
                </AppText>
                <Container flexDirection='row' gap='space-08'>
                  <AppText
                    variant='size-14'
                    bold
                    color={TYPE_COLORS[transaction.type]}
                  >
                    {typeLabels[transaction.type]}
                  </AppText>
                  <AppText
                    variant='size-14'
                    color={STATUS_COLORS[transaction.status]}
                  >
                    {statusLabels[transaction.status]}
                  </AppText>
                </Container>
              </Container>

              <Container
                backgroundColor='app-gray-11'
                borderRadius='radius-16'
                paddingHorizontal='space-16'
              >
                <DetailRow
                  label={t('date')}
                  value={formatDate(transaction.date)}
                />
                <Spacer />
                <DetailRow
                  label={t('description')}
                  value={transaction.description}
                />
                <Spacer />
                <DetailRow
                  label={t('from')}
                  value={`${transaction.fromAccount.name}\n${t('accountNumber')}: ${transaction.fromAccount.accountNumber}`}
                />
                <Spacer />
                <DetailRow
                  label={t('to')}
                  value={`${transaction.toAccount.name}\n${t('accountNumber')}: ${transaction.toAccount.accountNumber}`}
                />
                {transaction.fee > 0 && (
                  <>
                    <Spacer />
                    <DetailRow
                      label={t('fee')}
                      value={formatCurrency(
                        transaction.fee,
                        transaction.currency,
                      )}
                    />
                  </>
                )}
                {transaction.creditCard && (
                  <>
                    <Spacer />
                    <DetailRow
                      label={t('card')}
                      value={`${transaction.creditCard.brand} •••• ${transaction.creditCard.number.slice(-4)}`}
                    />
                  </>
                )}
              </Container>
            </>
          )}
        </Container>
      </ScrollContainer>
    </SafeAreaContainer>
  );
}
