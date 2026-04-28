import React from 'react';

import {
  SafeAreaView,
  SafeAreaViewProps,
} from 'react-native-safe-area-context';
import {
  all,
  AllProps,
  composeRestyleFunctions,
  useRestyle,
} from '@shopify/restyle';

import { Theme } from '../../../theme';

export type SafeAreaContainerProps = SafeAreaViewProps & AllProps<Theme>;
const restyleFunctions = composeRestyleFunctions<Theme, SafeAreaContainerProps>(
  all,
);

export function SafeAreaContainer({ ...rest }: SafeAreaContainerProps) {
  const props = useRestyle(restyleFunctions, rest);
  return <SafeAreaView {...props} />;
}
