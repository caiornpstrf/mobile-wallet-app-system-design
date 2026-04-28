import { withProps } from '../../../../helpers';
import { AppText, Container } from '../../../base';

export const MainContainer = withProps(Container, {
  height: 64,
  width: '100%',
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  px: 'space-24',
} as const);

export const LeftContainer = withProps(Container, {
  alignItems: 'flex-start',
} as const);

export const CenterContainer = withProps(Container, {
  alignItems: 'center',
  justifyContent: 'center',
} as const);

export const RightContainer = withProps(Container, {
  alignItems: 'flex-end',
  justifyContent: 'flex-end',
} as const);

export const Title = withProps(AppText, {
  variant: 'size-20',
  bold: true,
  numberOfLines: 1,
} as const);
