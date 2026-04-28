import { CenterTitleHeaderProps } from '../types';
import {
  CenterContainer,
  LeftContainer,
  LocalIcon,
  MainContainer,
  RightContainer,
  Title,
  useTitleLimit,
} from '../helpers';
import { Container } from '../../../base';

export function CenterTitle({
  backgroundColor = 'app-transparent',
  contentColor = 'app-gray-00',
  contentBackgroundColor = 'app-transparent',
  title,
  leftIcon,
  rightIcons,
  customTitleLimit = 10,
}: CenterTitleHeaderProps) {
  const limitedTitle = useTitleLimit(title, customTitleLimit);

  return (
    <MainContainer bg={backgroundColor}>
      <LeftContainer>
        {leftIcon && (
          <LocalIcon
            name={leftIcon.name}
            onPress={leftIcon.onPress}
            backgroundColor={contentBackgroundColor}
            color={contentColor}
          />
        )}
      </LeftContainer>

      <CenterContainer
        position='absolute'
        style={{ left: 0, right: 0 }}
        pointerEvents='box-none'
      >
        <Container
          py='space-08'
          px='space-12'
          borderRadius='full'
          bg={contentBackgroundColor}
        >
          <Title color={contentColor}>{limitedTitle}</Title>
        </Container>
      </CenterContainer>

      <RightContainer>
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
