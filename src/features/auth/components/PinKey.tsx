import React from 'react';

import { Pressable } from 'react-native';

import { Container } from '../../../shared/design/components/base/Container';
import { AppText } from '../../../shared/design/components/base/AppText';

interface PinKeyProps {
  label?: string;
  onPress: () => void;
  children?: React.ReactNode;
  testID?: string;
}

export function PinKey({ label, onPress, children, testID }: PinKeyProps) {
  return (
    <Pressable onPress={onPress} hitSlop={8} testID={testID}>
      {({ pressed }) => (
        <Container
          width={72}
          height={72}
          borderRadius='full'
          backgroundColor={pressed ? 'app-gray-09' : 'app-transparent'}
          justifyContent='center'
          alignItems='center'
        >
          {children ?? <AppText variant='size-32'>{label}</AppText>}
        </Container>
      )}
    </Pressable>
  );
}
