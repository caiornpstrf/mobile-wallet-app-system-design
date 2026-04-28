import { withProps } from '../../../shared/design/helpers';
import { AppText } from '../../../shared/design/components/base/AppText';

export const ErrorText = withProps(AppText, {
  variant: 'size-14',
  color: 'app-error-05',
} as const);
