# ADR-0001: Wallet Screen Architecture Baseline

- Status: Accepted
- Date: 2026-04-27

## Context

This project is a React Native application that combines secure PIN-based access, wallet data rendering, transaction details, a native device-language integration, analytics instrumentation, offline resilience, and OTA-safe JavaScript behavior. The codebase should remain maintainable, easy to review, and realistic for a financial mobile product.

## Decision Drivers

- Clear separation between UI, business logic, infrastructure, and native integration.
- Strong control over sensitive data handling.
- Predictable Redux behavior with minimal incidental complexity.
- Intentional offline support instead of accidental cache leftovers.
- OTA compatibility for JavaScript running against older native binaries.
- Fast reviewer onboarding and low setup friction.

## Decisions

### 1. Use React Native + TypeScript + Redux Toolkit

Redux Toolkit provides the state predictability required by this project while keeping boilerplate low enough for a time-boxed implementation. TypeScript remains the contract layer across features, services, and native boundaries.

### 2. Organize source code by feature, with shared infrastructure under `src/data`

The target structure is:

```text
src/
  app/
  features/
    auth/
    wallet/
    transactions/
  shared/
  data/
    api/
    cache/
    tracking/
    native/
```

This keeps product behavior close to feature folders while centralizing infrastructure that must be reused consistently.

### 3. Use React Navigation for flow orchestration

The wallet requires at least an authentication flow, a dashboard, and a transaction detail screen. React Navigation is the lowest-risk solution for this scope and leaves room for future deep linking.

### 4. Use Axios plus Zod for network access and response validation

Axios gives simple request configuration and interceptors. Zod is used to validate the mock API payloads before they reach Redux state, reducing the risk of silent corruption from malformed or stale mock data.

### 5. Use `react-native-mmkv` only for non-sensitive cache

MMKV is chosen for fast local storage of wallet data, metadata, and lightweight persistence flags. It is explicitly not the storage layer for the PIN or credential-like material.

### 6. Use `react-native-keychain` for PIN secret material

The raw PIN must never be stored directly. The authentication flow will store only the minimum required secret representation in the platform secure store, keeping Redux and general-purpose storage free from sensitive values.

### 7. Use `@react-native-community/netinfo` to drive offline behavior

Connectivity state is a first-class input for this application. NetInfo provides the minimum reliable signal needed to decide when to serve cache, retry fetches, and trigger reconciliation after reconnection.

### 8. Prefer RTK listener middleware over Redux Saga for this scope

Listener middleware is sufficient for authentication revalidation, cache refresh triggers, connectivity-driven sync, and tracking dispatches. It reduces infrastructure overhead relative to Saga while preserving explicit side-effect orchestration.

### 9. Implement native device-language access behind a safe wrapper

The app will expose a small native module on Android and iOS to read the operating system language without third-party libraries. JavaScript will never access the module directly. Instead, it will call a wrapper in `src/data/native/safeNativeModules.ts` that:

- checks whether the native bridge exists,
- returns a normalized response shape,
- falls back safely when the binary predates the module.

### 10. Lock the session after background inactivity

The planned policy is:

- require PIN on first launch setup,
- require PIN on subsequent cold starts,
- require revalidation when the app returns from background after 60 seconds or more,
- lock immediately on explicit sign-out.

This is a balance between security posture and realistic wallet usability.

### 11. Keep telemetry behind an internal tracker interface

Feature code should emit domain events to a local tracking abstraction instead of calling Firebase, New Relic, or any other provider directly. This preserves privacy controls and allows provider changes without touching feature code.

### 12. Keep services thin and handle errors in the thunk layer

Service functions return the response directly and throw on failure. Error categorization, cache fallback, and Redux signaling happen in the thunk via `rejectWithValue`.

The initial implementation used a `[error, response]` Result tuple at the service layer to force error handling at the call site. This pattern was revised because `createAsyncThunk` introduces a second error model (`.fulfilled` / `.rejected`) that is incompatible with the tuple: the thunk always fulfills unless it throws or calls `rejectWithValue`, so the tuple required a mechanical translation step in every thunk without adding logic.

The adopted pattern keeps each concern in its natural layer:

- **Service** — thin HTTP wrapper, throws on failure, no try/catch.
- **Thunk** — orchestrates network call, cache fallback, and Redux state signaling with typed `rejectValue`.
- **Domain error enums** — defined in `types.ts`, used by the thunk to produce typed `action.payload` in the `.rejected` case.

```ts
const fetchBalance = createAsyncThunk<
  { data: BalanceResponse; stale: boolean },
  void,
  { rejectValue: BalanceError }
>('wallet/fetchBalance', async (_, { rejectWithValue }) => {
  try {
    const data = await getBalance();
    writeBalance(data);
    return { data, stale: false };
  } catch {
    const cached = readBalance();
    if (!cached) return rejectWithValue(BalanceError.GenericError);
    return { data: cached, stale: true };
  }
});
```

### 13. Use Shopify Restyle as the UI token layer

Restyle provides compile-time-safe access to theme tokens (colors, spacing, border radii, typography variants) through typed props. All base UI primitives (`AppText`, `Button`, `Container`, etc.) are built on Restyle, which enforces consistency and makes theme changes a single-source operation.

The design system lives under `src/shared/design/` and exposes typed theme tokens through a central `theme.ts`. Feature screens consume primitives from there rather than writing inline styles.

### 14. Use i18next for string management with a thin facade

Reading the device OS language requires a native module (Decision 9). A simple string-manager would handle only static substitution and would need to be entirely replaced once the native module delivers a locale. i18next is an established library that handles locale application, namespace scoping, and fallback out of the box, so the native module only needs to call `setAppLanguage(locale)` once.

To avoid i18next leaking into feature code, all consumption goes through a `useTranslation(keyPrefix?)` facade in `src/shared/i18n/`. The facade returns a scoped `t` function and is the only place that knows the underlying library. The `setAppLanguage` export on the same facade is the single integration point for the native module.

Strings are organized in locale files under `src/shared/i18n/locales/en/` as strongly-typed `as const` objects, giving TypeScript full key inference through the `CustomTypeOptions` declaration augmentation on the `i18next` module.

## Consequences

Positive:

- Reviewers can reason about the system by feature and by infrastructure concern.
- Sensitive data boundaries remain explicit.
- Offline logic is based on connectivity awareness instead of opportunistic persistence.
- OTA safety is handled once in a shared wrapper rather than ad hoc in screens.
- The stack stays realistic and feasible for a focused implementation.

Negative:

- MMKV, NetInfo, and Keychain add native dependency management overhead.
- Listener middleware is lighter than Saga, but long-lived orchestration patterns may need discipline to stay readable.
- A native module plus a safe wrapper increases up-front design work for a seemingly simple locale requirement.

## Alternatives Considered

### Redux Saga instead of RTK listener middleware

Saga remains a strong option for larger orchestration surfaces, but it adds concepts and boilerplate that are not justified by the current project scope.

### AsyncStorage instead of MMKV

AsyncStorage is simpler, but MMKV is a better fit for low-latency cache reads in a wallet screen and better reflects performance-conscious mobile design.

### No schema validation for mock data

Skipping validation would save time initially, but it would also make offline persistence and reconciliation less trustworthy.

### Result tuple at the service layer instead of throwing

A `[error, response]` tuple was evaluated as the service return contract. It enforces error handling at the call site and works well when services are called directly from hooks or components. It was discarded because `createAsyncThunk` has its own error model: the thunk always dispatches `.fulfilled` unless it throws or calls `rejectWithValue`, which meant every thunk needed a mechanical tuple-to-`rejectWithValue` translation step with no added logic. Keeping the error handling in the thunk removes that translation while preserving typed errors via `rejectValue` on the thunk's `ThunkApiConfig`.

### Direct native module access from feature code

That would be faster initially, but it fails the OTA safety requirement because screens would have to understand native availability details.

## Security Notes

- Do not log the PIN, derived secrets, or wallet-sensitive payload fragments.
- Do not attach sensitive fields to analytics events.
- Keep cache invalidation rules explicit to avoid displaying stale financial data without context.
- Treat device-language access as non-sensitive but still version-sensitive because of OTA compatibility.

## AI Influence

AI assistance was used to structure the documentation set, compare architectural options, and externalize review heuristics into repository-local artifacts under `.ai/`. The final decisions were human-selected, especially for:

- choosing RTK listener middleware over Redux Saga,
- separating MMKV cache from secure credential storage,
- defining the OTA-safe native wrapper pattern,
- selecting the session revalidation threshold.

AI was not treated as a source of truth for security sign-off or implementation completeness.