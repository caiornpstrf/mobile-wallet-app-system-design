# Code Review Skill

## Use When

- Reviewing a wallet feature change.
- Checking whether an implementation still respects project constraints.
- Looking for high-risk regressions.

## Focus Areas

- Authentication secrets never leak into general-purpose storage.
- Cached data has freshness semantics and intentional offline behavior.
- Native integrations are guarded for OTA mismatch.
- Tracking is meaningful but privacy-safe.
- UI code stays thin and feature logic remains testable.

## Review Questions

- Does any code path store or log sensitive values outside secure storage?
- Can the app recover gracefully when the network disappears and later returns?
- Are native bridge calls centralized and availability-checked?
- Does Redux state contain only durable shared state?
- Are selectors and list items shaped to avoid avoidable rerenders?

## Red Flags

- Raw PIN in state, logs, or analytics.
- Components calling APIs or native modules directly.
- Cached wallet data shown without stale-state context.
- Tracking providers called directly from screens.
- Fallback logic duplicated across multiple files.