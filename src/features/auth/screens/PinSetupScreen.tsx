import React, { useEffect, useState } from 'react';

import { useAppDispatch } from '../../../app/hooks';
import { AppText } from '../../../shared/design/components/base/AppText';
import { Container } from '../../../shared/design/components/base/Container';
import { SafeAreaContainer } from '../../../shared/design/components/base/SafeAreaContainer';
import { useTranslation } from '../../../shared/i18n';
import { ErrorText, PinDots, PinKeypad } from '../components';
import { AuthEvents } from '../events';
import { savePin } from '../services/pinService';
import { setAuthenticated, setPinSet } from '../store';
import { PIN_LENGTH, PIN_SUBMIT_DELAY_MS } from '../constants/pinConstants';

type Phase = 'create' | 'confirm';

export function PinSetupScreen() {
  const dispatch = useAppDispatch();
  const { t } = useTranslation('auth.pinSetup');

  const [phase, setPhase] = useState<Phase>('create');
  const [createPin, setCreatePin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [error, setError] = useState<string | null>(null);

  const activePin = phase === 'create' ? createPin : confirmPin;

  const handleKey = (digit: string) => {
    if (activePin.length >= PIN_LENGTH) return;
    setError(null);
    if (phase === 'create') setCreatePin(prev => prev + digit);
    else setConfirmPin(prev => prev + digit);
  };

  const handleDelete = () => {
    setError(null);
    if (phase === 'create') setCreatePin(prev => prev.slice(0, -1));
    else setConfirmPin(prev => prev.slice(0, -1));
  };

  useEffect(() => {
    if (phase === 'create' && createPin.length === PIN_LENGTH) {
      const timer = setTimeout(() => setPhase('confirm'), PIN_SUBMIT_DELAY_MS);
      return () => clearTimeout(timer);
    }
  }, [phase, createPin]);

  useEffect(() => {
    if (phase === 'confirm' && confirmPin.length === PIN_LENGTH) {
      const timer = setTimeout(async () => {
        if (createPin !== confirmPin) {
          setError(t('errorMismatch'));
          setCreatePin('');
          setConfirmPin('');
          setPhase('create');
          return;
        }

        const saved = await savePin(createPin);
        if (!saved) {
          setError(t('errorSave'));
          setConfirmPin('');
          return;
        }

        dispatch(setPinSet());
        dispatch(setAuthenticated());
        AuthEvents.pinSetupCompleted();
      }, PIN_SUBMIT_DELAY_MS);
      return () => clearTimeout(timer);
    }
  }, [phase, confirmPin, createPin, dispatch, t]);

  return (
    <SafeAreaContainer
      flex={1}
      backgroundColor='app-gray-11'
      testID='pin-setup-screen'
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
            <AppText variant='size-24' bold testID='pin-setup-title'>
              {phase === 'create' ? t('createTitle') : t('confirmTitle')}
            </AppText>
            <AppText
              variant='size-16'
              color='app-gray-04'
              testID='pin-setup-subtitle'
            >
              {phase === 'create' ? t('createSubtitle') : t('confirmSubtitle')}
            </AppText>
            {error && <ErrorText testID='pin-setup-error'>{error}</ErrorText>}
          </Container>

          <PinDots total={PIN_LENGTH} filled={activePin.length} />
        </Container>

        <PinKeypad onPress={handleKey} onDelete={handleDelete} />
      </Container>
    </SafeAreaContainer>
  );
}
