import { NativeModules } from 'react-native';

const FALLBACK = 'en';

function normalizeLocale(raw: string): string {
  // 'en-US' or 'en_US' → 'en'
  return raw.split(/[-_]/)[0];
}

// Module-level cache: getDeviceLanguage is called at startup (useAppStartup) and again
// by WalletDashboardScreen. Caching avoids crossing the native bridge twice.
let cached: string | null = null;

export async function getDeviceLanguage(): Promise<string> {
  if (cached !== null) return cached;
  try {
    const raw: string | null | undefined =
      await NativeModules.LanguageModule?.getLanguage();
    cached = raw ? normalizeLocale(raw) : FALLBACK;
  } catch {
    cached = FALLBACK;
  }
  return cached;
}
