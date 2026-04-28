import React from 'react';

import { createText } from '@shopify/restyle';

import { Theme } from '../../../theme';

const Text = createText<Theme>();
export type AppTextProps = Omit<
  React.ComponentProps<typeof Text>,
  'fontWeight'
> & {
  bold?: boolean;
};

export function AppText({ bold, ...props }: AppTextProps) {
  return <Text {...props} fontWeight={bold ? 'bold' : 'normal'} />;
}
