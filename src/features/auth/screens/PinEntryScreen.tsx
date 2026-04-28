import React, { useEffect, useState } from 'react';

import { useAppDispatch } from '../../../app/hooks';
import { AppText } from '../../../shared/design/components/base/AppText';
import { Container } from '../../../shared/design/components/base/Container';
import { SafeAreaContainer } from '../../../shared/design/components/base/SafeAreaContainer';
import { useTranslation } from '../../../shared/i18n';
import { ErrorText, PinDots, PinKeypad } from '../components';
import { AuthEvents } from '../events';
import { verifyPin } from '../services/pinService';
import { setAuthenticated } from '../store';
import { PIN_SUBMIT_DELAY_MS, PIN_LENGTH } from '../constants/pinConstants';

export function PinEntryScreen() {
  const dispatch = useAppDispatch();
  const { t } = useTranslation('auth.pinEntry');

  const [pin, setPin] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleKey = (digit: string) => {
    if (pin.length >= PIN_LENGTH) return;
    setError(null);
    setPin(prev => prev + digit);
  };

  const handleDelete = () => {
    setError(null);
    setPin(prev => prev.slice(0, -1));
  };

  useEffect(() => {
    if (pin.length === PIN_LENGTH) {
      const timer = setTimeout(async () => {
        const valid = await verifyPin(pin);
        if (valid) {
          dispatch(setAuthenticated());
          AuthEvents.pinEntrySuccess();
        } else {
          setError(t('errorIncorrect'));
          setPin('');
          AuthEvents.pinEntryFailed();
        }
      }, PIN_SUBMIT_DELAY_MS);
      return () => clearTimeout(timer);
    }
  }, [pin, dispatch, t]);

  return (
    <SafeAreaContainer
      flex={1}
      backgroundColor='app-gray-11'
      testID='pin-entry-screen'
    >
      <Container
        flex={1}
        justifyContent='space-between'
        paddingBottom='space-48'
      >
        <Container
          flex={1}
          justifyContent='center'
          alignItems='center'
          gap='space-32'
        >
          <Container alignItems='center' gap='space-12'>
            <AppText variant='size-24' bold testID='pin-entry-title'>
              {t('title')}
            </AppText>
            {error && <ErrorText testID='pin-entry-error'>{error}</ErrorText>}
          </Container>

          <PinDots total={PIN_LENGTH} filled={pin.length} />
        </Container>

        <PinKeypad onPress={handleKey} onDelete={handleDelete} />
      </Container>
    </SafeAreaContainer>
  );
}
