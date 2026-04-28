import { FontAwesomeFreeSolid } from '@react-native-vector-icons/fontawesome-free-solid';

import { Colors, TextVariants, theme } from '../../../theme';

type FontAwesome6Props = React.ComponentProps<typeof FontAwesomeFreeSolid>;
type Size = Exclude<TextVariants, 'defaults'>;

export interface IconProps extends Omit<FontAwesome6Props, 'size' | 'color'> {
  size?: Size;
  color?: Colors;
}

export const Icon = ({ name, size, color, ...props }: IconProps) => {
  return (
    <FontAwesomeFreeSolid
      name={name}
      size={theme.iconVariants[size || 'defaults'].fontSize}
      color={color || theme.colors['app-gray-00']}
      {...props}
    />
  );
};
