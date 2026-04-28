# Trade-Offs

## Purpose

This document captures decisions that are intentionally pragmatic rather than universally optimal. The goal is to make compromises explicit.

## Chosen Trade-Offs

### RTK listener middleware instead of Redux Saga

- Benefit: less setup, faster onboarding, fewer moving parts for a focused codebase.
- Cost: complex async orchestration may become harder to read if too much behavior accumulates in listeners.
- Mitigation: keep listeners small, feature-scoped, and event-driven.

### MMKV for cache, Keychain for secrets

- Benefit: performance-sensitive wallet data reads stay fast while credentials remain in secure storage.
- Cost: two persistence mechanisms must be understood and maintained.
- Mitigation: document storage ownership clearly and avoid overlapping responsibilities.

### Native language module plus JavaScript fallback wrapper

- Benefit: satisfies the native requirement while handling OTA version skew safely.
- Cost: more code paths than a direct module call.
- Mitigation: centralize normalization and fallback logic in one wrapper.

### Session revalidation after background inactivity instead of immediate lock on every background event

- Benefit: reduces friction for short app switches.
- Cost: slightly wider exposure window than an immediate lock policy.
- Mitigation: use a short threshold, lock on cold start, and keep the rule explicit in code and docs.

### JSON-based mock server instead of a richer mock backend

- Benefit: easy reviewer setup and simple contract visibility.
- Cost: lower realism for more complex failure or pagination scenarios.
- Mitigation: keep response validation and error handling in the app layer so the transport can be swapped later.

## Deferred Items

These are valuable, but intentionally secondary to the mandatory scope:

- Biometrics.
- Deep linking.
- Detox end-to-end coverage.
- Crash reporting provider integration.
- Advanced request-level TTL analytics dashboards.

## Non-Negotiables Despite Time Pressure

- Secure storage boundaries.
- OTA-safe native access.
- Intentional offline behavior.
- Analytics abstraction instead of provider coupling.
- Documentation that explains decisions and AI involvement.