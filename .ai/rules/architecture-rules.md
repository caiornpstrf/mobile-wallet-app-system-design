# Architecture Rules

## Separation of Concerns

- Screens render state and dispatch user intent.
- Hooks compose screen behavior.
- Services talk to APIs, storage, tracking, and native wrappers.
- Redux owns shared feature state and event-driven transitions.

## Source Layout

- Put domain behavior under `src/features/<feature>`.
- Put cross-cutting infrastructure under `src/data`.
- Put reusable UI primitives and generic helpers under `src/shared`.
- Keep app wiring in `src/app`.

## Redux Rules

- Use Redux Toolkit slices, selectors, and listener middleware.
- Prefer derived selectors over recomputing data in components.
- Keep reducers serializable and deterministic.
- Avoid storing transient UI-only state globally unless multiple screens need it.

## Performance Rules

- Assume transaction history can grow large.
- Design list rendering for stable keys, cheap item components, and minimal rerenders.
- Validate data once at the boundary instead of repeatedly in presentation code.

## Service Return Contract

- Service functions return the response directly and throw on failure — no tuple wrapping.
- Keep services thin: one class extending `HttpClient`, one exported async function. No try/catch inside the service.
- Error categorization and cache fallback happen in the thunk, not in the service.
- Define domain `*Error` enums in `types.ts` for use with `rejectWithValue` in the thunk.

### Thunk pattern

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

## Cache Return Contract

- Cache read functions return `T | null` — `null` means no data available (miss or corrupted).
- Cache reads are synchronous; the tuple pattern is not applicable.
- When a network call fails and cache is also null, report the network error via `rejectWithValue`, not a cache error.
- Write to cache only after a successful network response.

## Native Integration Rules

- All native modules must be accessed through a safe JavaScript wrapper.
- Normalize native responses before feature code consumes them.