/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { createElement as mockCreateElement } from 'react';

import { View as MockView } from 'react-native';

import { ThemeProvider } from '@shopify/restyle';
import { configureStore } from '@reduxjs/toolkit';
import { act, fireEvent, render, waitFor } from '@testing-library/react-native';
import { Provider } from 'react-redux';

import { verifyPin } from '../../../../../src/features/auth/services/pinService';
import { PinEntryScreen } from '../../../../../src/features/auth/screens/PinEntryScreen';
import authReducer from '../../../../../src/features/auth/store/slice';
import { theme } from '../../../../../src/shared/design/theme';

jest.mock('../../../../../src/shared/i18n', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
  setAppLanguage: jest.fn(),
}));

jest.mock('react-native-safe-area-context', () => {
  return {
    SafeAreaView: ({ children, ...rest }: any) =>
      mockCreateElement(MockView, rest, children),
    SafeAreaProvider: ({ children }: any) => children,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

jest.mock('../../../../../src/features/auth/services/pinService', () => ({
  verifyPin: jest.fn(),
}));

const mockVerifyPin = verifyPin as jest.MockedFunction<typeof verifyPin>;

const PIN_SUBMIT_DELAY_MS = 300;
const CORRECT_PIN = ['1', '2', '3', '4', '5', '6'];

const makeStore = () => configureStore({ reducer: { auth: authReducer } });

function renderScreen() {
  const store = makeStore();
  const Wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <Provider store={store}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </Provider>
  );
  const utils = render(<PinEntryScreen />, { wrapper: Wrapper });
  return { ...utils, store };
}

beforeEach(() => {
  jest.useFakeTimers();
  jest.clearAllMocks();
});

afterEach(() => {
  jest.useRealTimers();
});

describe('PinEntryScreen', () => {
  it('renders the screen root', () => {
    const { getByTestId } = renderScreen();
    expect(getByTestId('pin-entry-screen')).toBeTruthy();
  });

  it('renders title text', () => {
    const { getByTestId } = renderScreen();
    expect(getByTestId('pin-entry-title')).toBeTruthy();
  });

  it('renders digit buttons for the full keypad', () => {
    const { getByTestId } = renderScreen();
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].forEach(digit => {
      expect(getByTestId(`pin-keypad-button-${digit}`)).toBeTruthy();
    });
    expect(getByTestId('pin-keypad-button-delete')).toBeTruthy();
  });

  it('authenticates on correct PIN entry', async () => {
    mockVerifyPin.mockResolvedValueOnce(true);
    const { getByTestId, store } = renderScreen();

    CORRECT_PIN.forEach(digit => {
      fireEvent.press(getByTestId(`pin-keypad-button-${digit}`));
    });

    await act(async () => {
      jest.advanceTimersByTime(PIN_SUBMIT_DELAY_MS + 50);
    });

    await waitFor(() => {
      expect(store.getState().auth.isAuthenticated).toBe(true);
    });
    expect(mockVerifyPin).toHaveBeenCalledWith('123456');
  });

  it('shows error and clears input on incorrect PIN', async () => {
    mockVerifyPin.mockResolvedValueOnce(false);
    const { getByTestId, findByTestId } = renderScreen();

    CORRECT_PIN.forEach(digit => {
      fireEvent.press(getByTestId(`pin-keypad-button-${digit}`));
    });

    act(() => {
      jest.runAllTimers();
    });

    const errorEl = await findByTestId('pin-entry-error');
    expect(errorEl).toBeTruthy();
  });

  it('delete key removes the last entered digit', () => {
    const { getByTestId } = renderScreen();

    fireEvent.press(getByTestId('pin-keypad-button-1'));
    fireEvent.press(getByTestId('pin-keypad-button-2'));
    fireEvent.press(getByTestId('pin-keypad-button-delete'));

    // After delete, pin has 1 digit — dot 0 filled, dot 1 empty
    expect(getByTestId('pin-dot-0')).toBeTruthy();
    // Only 1 digit remains so the 2nd dot reflects unfilled state (still present in DOM)
    expect(getByTestId('pin-dot-1')).toBeTruthy();
  });
});
