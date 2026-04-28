import { LeftTitleHeaderProps } from '../types';
import {
  LeftContainer,
  LocalIcon,
  MainContainer,
  RightContainer,
  Title,
  useTitleLimit,
} from '../helpers';
import { Container } from '../../../base';

export function LeftTitle({
  backgroundColor = 'app-transparent',
  contentColor = 'app-gray-00',
  contentBackgroundColor = 'app-transparent',
  title,
  rightIcons,
  customTitleLimit = 14,
}: LeftTitleHeaderProps) {
  const limitedTitle = useTitleLimit(title, customTitleLimit);

  return (
    <MainContainer bg={backgroundColor}>
      <LeftContainer>
        <Container
          py='space-08'
          px='space-12'
          borderRadius='full'
          bg={contentBackgroundColor}
        >
          <Title color={contentColor}>{limitedTitle}</Title>
        </Container>
      </LeftContainer>

      <RightContainer flex={1}>
        {rightIcons && rightIcons.length > 0 && (
          <Container flexDirection='row' alignItems='center' gap='space-04'>
            {rightIcons.map(icon => (
              <LocalIcon
                key={icon.name}
                name={icon.name}
                onPress={icon.onPress}
                backgroundColor={contentBackgroundColor}
                color={contentColor}
              />
            ))}
          </Container>
        )}
      </RightContainer>
    </MainContainer>
  );
}
