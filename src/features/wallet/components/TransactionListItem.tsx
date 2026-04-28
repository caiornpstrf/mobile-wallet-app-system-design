import React from 'react';

import { Pressable } from 'react-native';

import { TransactionHistoryItem } from '../../../data/api/endpoints/transactionsHistory';
import { AppText } from '../../../shared/design/components/base/AppText';
import { Container } from '../../../shared/design/components/base/Container';
import { Colors } from '../../../shared/design/theme';
import { useTranslation } from '../../../shared/i18n';

const TYPE_COLORS: Record<TransactionHistoryItem['type'], Colors> = {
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
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

interface TransactionListItemProps {
  item: TransactionHistoryItem;
  onPress: (id: string) => void;
}

export function TransactionListItem({
  item,
  onPress,
}: TransactionListItemProps) {
  const { t } = useTranslation('wallet.shared');
  const isDebit = item.type !== 'deposit';
  const amountColor: Colors = isDebit ? 'app-error-05' : 'app-success-05';

  const typeLabels: Record<TransactionHistoryItem['type'], string> = {
    deposit: t('types.deposit'),
    withdrawal: t('types.withdrawal'),
    transfer: t('types.transfer'),
    payment: t('types.payment'),
  };
  const statusLabels: Record<TransactionHistoryItem['status'], string> = {
    completed: t('statuses.completed'),
    pending: t('statuses.pending'),
    failed: t('statuses.failed'),
  };

  return (
    <Pressable
      onPress={() => onPress(item.id)}
      testID={`wallet-transaction-item-${item.id}`}
    >
      {({ pressed }) => (
        <Container
          flexDirection='row'
          justifyContent='space-between'
          alignItems='center'
          paddingHorizontal='space-16'
          paddingVertical='space-12'
          backgroundColor={pressed ? 'app-gray-10' : 'app-gray-11'}
        >
          <Container flex={1} gap='space-04'>
            <Container flexDirection='row' alignItems='center' gap='space-08'>
              <AppText variant='size-12' color={TYPE_COLORS[item.type]} bold>
                {typeLabels[item.type]}
              </AppText>
              {item.status !== 'completed' && (
                <AppText
                  variant='size-12'
                  color={
                    item.status === 'pending'
                      ? 'app-warning-05'
                      : 'app-error-05'
                  }
                >
                  {statusLabels[item.status]}
                </AppText>
              )}
            </Container>
            <AppText variant='size-14' color='app-gray-00' numberOfLines={1}>
              {item.description}
            </AppText>
            <AppText variant='size-12' color='app-gray-04'>
              {formatDate(item.date)}
            </AppText>
          </Container>
          <AppText variant='size-16' bold color={amountColor}>
            {isDebit ? '-' : '+'}
            {formatCurrency(item.amount, item.currency)}
          </AppText>
        </Container>
      )}
    </Pressable>
  );
}
