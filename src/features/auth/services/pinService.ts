import * as Keychain from 'react-native-keychain';

const PIN_SERVICE = 'com.walletapp.pin';

export async function savePin(pin: string): Promise<boolean> {
  try {
    await Keychain.setGenericPassword('pin', pin, { service: PIN_SERVICE });
    return true;
  } catch {
    return false;
  }
}

export async function verifyPin(pin: string): Promise<boolean> {
  try {
    const result = await Keychain.getGenericPassword({ service: PIN_SERVICE });
    if (!result) return false;
    return result.password === pin;
  } catch {
    return false;
  }
}

export async function hasPin(): Promise<boolean> {
  try {
    const result = await Keychain.getGenericPassword({ service: PIN_SERVICE });
    return !!result;
  } catch {
    return false;
  }
}

export async function clearPin(): Promise<void> {
  try {
    await Keychain.resetGenericPassword({ service: PIN_SERVICE });
  } catch {}
}
