import { withProps } from '../../../helpers';
import { Container } from '../Container';

export const Spacer = withProps(Container, {
  height: 1,
  backgroundColor: 'app-gray-09',
} as const);
