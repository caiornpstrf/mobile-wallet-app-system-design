import { Colors } from '../../../theme';
import { IconProps } from '../../base';

export interface HeaderIcon {
  name: IconProps['name'];
  onPress: () => void;
}

export interface BaseHeaderProps {
  backgroundColor?: Colors;
  contentColor?: Colors;
  contentBackgroundColor?: Colors;
}

export interface BaseTitledHeaderProps {
  title?: string;
  customTitleLimit?: number;
}

export interface CenterTitleHeaderProps
  extends BaseHeaderProps, BaseTitledHeaderProps {
  leftIcon?: HeaderIcon;
  // When using CenterTitle, we allow a maximum of 2 icons on the right side
  rightIcons?: [HeaderIcon] | [HeaderIcon, HeaderIcon];
}

export interface LeftTitleHeaderProps
  extends BaseHeaderProps, BaseTitledHeaderProps {
  // When using LeftTitle, we allow a maximum of 3 icons on the right side
  rightIcons?:
    | [HeaderIcon]
    | [HeaderIcon, HeaderIcon]
    | [HeaderIcon, HeaderIcon, HeaderIcon];
}

export interface NoTitleHeaderProps extends BaseHeaderProps {
  leftIcon?: HeaderIcon;
  // When using NoTitle, we allow a maximum of 4 icons on the right side
  rightIcons?:
    | [HeaderIcon]
    | [HeaderIcon, HeaderIcon]
    | [HeaderIcon, HeaderIcon, HeaderIcon]
    | [HeaderIcon, HeaderIcon, HeaderIcon, HeaderIcon];
}
