# Redux Review Skill

## Use When

- Designing or reviewing Redux slices, selectors, listeners, and persistence boundaries.
- Checking whether a feature is using Redux because it is shared, not because it is convenient.

## Desired Shape

- One slice per domain responsibility unless there is a strong reason to split further.
- Selectors provide derived data and UI-ready projections.
- Listener middleware reacts to domain events, connectivity changes, and session transitions.
- Persistence is explicit about what is durable, what is cache, and what must never persist.

## Questions to Ask

- Is this state truly shared across screens or lifecycle boundaries?
- Can this derived value live in a selector instead of stored state?
- Is the reducer deterministic and serializable?
- Is the listener doing orchestration instead of embedding business logic in components?
- Is sensitive information excluded from persistence by design?

## Failure Modes

- Overusing Redux for local component state.
- Persisting data without ownership rules.
- Listeners that trigger broad reloads instead of scoped updates.
- Selectors that allocate new objects unnecessarily.