import React from 'react';

import { createBox } from '@shopify/restyle';

import { Theme } from '../../../theme';

export const Container = createBox<Theme>();
export type ContainerProps = React.ComponentProps<typeof Container>;
