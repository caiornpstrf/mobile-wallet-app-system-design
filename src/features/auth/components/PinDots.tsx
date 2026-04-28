import React from 'react';

import { Container } from '../../../shared/design/components/base';

interface PinDotsProps {
  total: number;
  filled: number;
}

export function PinDots({ total, filled }: PinDotsProps) {
  return (
    <Container flexDirection='row' gap='space-16' testID='pin-dots'>
      {Array.from({ length: total }).map((_, i) => (
        <Container
          key={i}
          testID={`pin-dot-${i}`}
          width={14}
          height={14}
          borderRadius='full'
          backgroundColor={i < filled ? 'app-primary-05' : 'app-gray-09'}
        />
      ))}
    </Container>
  );
}
