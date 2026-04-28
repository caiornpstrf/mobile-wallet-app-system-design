import { NativeModules } from 'react-native';

// OTA safety: after a CodePush update the JS bundle may be ahead of the installed native binary,
// making a previously registered NativeModule temporarily undefined. Optional chaining + try/catch
// prevents a hard crash in that window.
export function safeGet<T>(moduleName: string, key: string, fallback: T): T {
  try {
    const value = (NativeModules[moduleName] as Record<string, unknown>)?.[key];
    return value !== undefined && value !== null ? (value as T) : fallback;
  } catch {
    return fallback;
  }
}
