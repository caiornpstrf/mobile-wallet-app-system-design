import { withProps } from '../../../shared/design/helpers';
import { AppText } from '../../../shared/design/components/base/AppText';
import { Container } from '../../../shared/design/components/base/Container';

export const StaleBanner = withProps(Container, {
  paddingHorizontal: 'space-12',
  paddingVertical: 'space-08',
  backgroundColor: 'app-warning-09',
  borderRadius: 'radius-06',
} as const);

export const StaleBannerText = withProps(AppText, {
  variant: 'size-12',
  color: 'app-warning-00',
} as const);

export const OfflineBanner = withProps(Container, {
  paddingHorizontal: 'space-12',
  paddingVertical: 'space-08',
  backgroundColor: 'app-error-09',
  borderRadius: 'radius-06',
} as const);

export const OfflineBannerText = withProps(AppText, {
  variant: 'size-12',
  color: 'app-error-00',
} as const);
