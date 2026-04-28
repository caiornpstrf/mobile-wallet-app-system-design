import React from 'react';

import { Container } from '../../../shared/design/components/base/Container';
import { Icon } from '../../../shared/design/components/base/Icon';

import { PinKey } from './PinKey';

const ROWS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['', '0', 'delete'],
] as const;

interface PinKeypadProps {
  onPress: (digit: string) => void;
  onDelete: () => void;
}

export function PinKeypad({ onPress, onDelete }: PinKeypadProps) {
  return (
    <Container alignItems='center' gap='space-08'>
      {ROWS.map((row, rowIndex) => (
        <Container key={rowIndex} flexDirection='row' gap='space-24'>
          {row.map(key => {
            if (key === '') {
              return <Container key='empty' width={72} height={72} />;
            }

            if (key === 'delete') {
              return (
                <PinKey
                  key='delete'
                  onPress={onDelete}
                  testID='pin-keypad-button-delete'
                >
                  <Icon name='delete-left' size='size-24' color='app-gray-00' />
                </PinKey>
              );
            }

            return (
              <PinKey
                key={key}
                label={key}
                onPress={() => onPress(key)}
                testID={`pin-keypad-button-${key}`}
              />
            );
          })}
        </Container>
      ))}
    </Container>
  );
}
