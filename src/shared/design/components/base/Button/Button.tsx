import { Pressable, PressableProps } from 'react-native';

import { Container } from '../Container';
import { AppText } from '../AppText';
import { Colors } from '../../../theme';

export interface ButtonProps extends PressableProps {
  label?: string;
  backgroundColor?: Colors;
}

export const Button = ({
  label,
  disabled,
  backgroundColor = 'app-primary-02',
  ...rest
}: ButtonProps) => {
  const selectBackgroundColor = (disabled: boolean): Colors => {
    if (disabled) return 'app-gray-05';
    return backgroundColor;
  };

  return (
    <Pressable disabled={disabled} {...rest}>
      {({ pressed }) => (
        <Container
          height={58}
          width='100%'
          paddingHorizontal='space-16'
          borderRadius='radius-12'
          backgroundColor={selectBackgroundColor(!!disabled)}
          justifyContent='center'
          alignItems='center'
          opacity={pressed ? 0.8 : 1}
        >
          <AppText variant='size-16' color='app-gray-11' bold>
            {label}
          </AppText>
        </Container>
      )}
    </Pressable>
  );
};
