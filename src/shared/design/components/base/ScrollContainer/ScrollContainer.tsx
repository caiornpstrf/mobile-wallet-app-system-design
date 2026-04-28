import { forwardRef } from 'react';

import { ScrollView, ScrollViewProps } from 'react-native';

import { Colors, theme } from '../../../theme';

export interface ScrollContainerProps extends Omit<
  ScrollViewProps,
  'style' | 'showsVerticalScrollIndicator'
> {
  full?: boolean;
  backgroundColor?: Colors;
}

/**
 * Opinionated scroll container built on top of `ScrollView`.
 *
 * Fixed behaviors:
 * - `showsVerticalScrollIndicator` is always `false`
 * - `style` is controlled internally (use `full` to fill available space)
 *
 * @param full - When `true`, sets `flex: 1` on the outer view and `flexGrow: 1`
 *   on the content container, making the scroll area fill its parent.
 * @param backgroundColor - Background color applied to the content container.
 *   Defaults to `'transparent'`.
 * @param contentContainerStyle - Merged with the default content container styles,
 *   allowing custom overrides (e.g. padding, gap).
 */
export const ScrollContainer = forwardRef<ScrollView, ScrollContainerProps>(
  ({ full, backgroundColor, contentContainerStyle, ...rest }, ref) => {
    return (
      <ScrollView
        {...rest}
        ref={ref}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          {
            flexGrow: full ? 1 : undefined,
            backgroundColor: theme.colors[backgroundColor ?? 'app-transparent'],
          },
          contentContainerStyle,
        ]}
        style={{ flex: full ? 1 : undefined }}
      />
    );
  },
);
