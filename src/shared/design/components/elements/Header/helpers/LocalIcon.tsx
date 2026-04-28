import { TouchableOpacity } from 'react-native';

import { Container, Icon } from '../../../base';
import { Colors } from '../../../../theme';
import { HeaderIcon } from '../types';

interface HeaderIconProps extends HeaderIcon {
  backgroundColor?: Colors;
  color?: Colors;
}

export function LocalIcon({
  name,
  backgroundColor,
  color,
  onPress,
}: HeaderIconProps & { color: Colors }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <Container
        bg={backgroundColor}
        py='space-08'
        px='space-12'
        borderRadius='full'
      >
        <Icon size='size-20' name={name} color={color} />
      </Container>
    </TouchableOpacity>
  );
}
