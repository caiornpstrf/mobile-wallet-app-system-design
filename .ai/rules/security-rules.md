# Security Rules

## Secret Handling

- Never store the raw PIN in Redux, MMKV, AsyncStorage, or logs.
- Keep secret material in Keychain or Keystore only.
- Keep authentication state separate from the secret itself.

## Telemetry Rules

- Do not send PIN values, tokens, or financial payload fragments to analytics.
- Track user intent and system outcomes, not sensitive content.
- Route tracking through an internal abstraction.

## Offline Rules

- Cached data must be treated as potentially stale.
- Show cached wallet data intentionally, not by accident.
- Reconcile after connectivity returns and update freshness metadata.

## OTA Rules

- Assume a JavaScript bundle can run without the latest native module.
- Guard every native call behind availability checks and safe fallbacks.

## Session Rules

- Revalidate access after background inactivity.
- Lock immediately on explicit sign-out and cold start.