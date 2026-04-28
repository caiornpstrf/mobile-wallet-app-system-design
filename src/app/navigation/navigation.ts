import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { RootStackParamList, Screens } from './routes';

type NavigationProps<ScreenID extends Screens> = NativeStackNavigationProp<
  RootStackParamList,
  ScreenID
>;

type RouteProps<ScreenID extends Screens> = RouteProp<
  RootStackParamList,
  ScreenID
>;

export const useAppNavigation = <ScreenID extends Screens>() =>
  useNavigation<NavigationProps<ScreenID>>();

export const useAppRoute = <ScreenID extends Screens>() =>
  useRoute<RouteProps<ScreenID>>();
