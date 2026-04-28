# WalletApp

WalletApp is a React Native wallet application. The product goal is a secure wallet experience with PIN-based access, resilient offline data handling, transaction drill-down, analytics instrumentation, and a native device-language bridge that remains safe under OTA version skew.

The initial commits established the documentation, architecture direction, and AI workflow artifacts before the feature code was fully implemented. The documentation distinguishes between what was available at that point and what was planned.

## Objectives

- Protect wallet access with a user-defined PIN.
- Render balance and transaction history with scale-oriented performance.
- Open a transaction detail screen with precise financial metadata.
- Read the operating system language through native Android and iOS code.
- Preserve a deliberate offline experience with cache reconciliation after reconnection.
- Expose meaningful product analytics without leaking sensitive data.

## Documentation Map

- [docs/ADR.md](docs/ADR.md): architectural decisions, security posture, OTA strategy, and AI influence.
- [docs/TRADEOFFS.md](docs/TRADEOFFS.md): explicit compromises, deferred items, and rationale.
- [docs/AI.md](docs/AI.md): AI workflow transparency and repository-local orchestration artifacts.
- [.ai/rules/project-rules.md](.ai/rules/project-rules.md): project-level implementation constraints.
- [.ai/rules/architecture-rules.md](.ai/rules/architecture-rules.md): code organization and state-management guardrails.
- [.ai/rules/security-rules.md](.ai/rules/security-rules.md): security-by-design rules for secrets, storage, and telemetry.
- [.ai/prompts/implementation-plan.md](.ai/prompts/implementation-plan.md): reusable planning prompt for future implementation sessions.
- [.ai/prompts/review-checklist.md](.ai/prompts/review-checklist.md): review prompt focused on key project risks.
- [.ai/skills/code-review.md](.ai/skills/code-review.md): project-specific code review skill notes.
- [.ai/skills/redux-review.md](.ai/skills/redux-review.md): project-specific Redux review skill notes.

## Technical Stack

- React Native 0.85.2 with TypeScript.
- Redux Toolkit for predictable state and side-effect orchestration.
- React Navigation for auth and wallet flows.
- Shopify Restyle for typed design tokens and themeable UI primitives.
- Axios for HTTP access.
- `@react-native-community/netinfo` for connectivity awareness.
- `react-native-mmkv` for non-sensitive high-performance cache.
- `react-native-keychain` for secret storage.
- Zod for API contract validation before data reaches Redux state.
- Jest and React Native Testing Library for unit and integration coverage.

## Intended Architecture

The target source layout is organized by feature and cross-cutting data concerns:

```text
src/
	app/
		store.ts
		navigation.tsx
		providers.tsx
	features/
		auth/
		wallet/
		transactions/
	shared/
		components/
		hooks/
		utils/
		types/
	data/
		api/
		cache/
		tracking/
		native/
```

Implementation rules behind this structure:

- Screens stay thin and delegate business decisions to hooks, services, and Redux logic.
- Feature state stays local to the feature unless another slice must consume it.
- Data access, caching, telemetry, and native bridges live in explicit cross-cutting modules.
- Native-dependent JavaScript always goes through a safe wrapper to tolerate older binaries.

## Current Repository Status

Available today:

- React Native 0.85.2 project compiles with the default entry points.
- Yarn 4 configured with the `node-modules` linker.
- Full dependency stack installed (Redux Toolkit, React Navigation, Restyle, Axios, NetInfo, MMKV, Keychain, Zod).
- Design system foundation under `src/shared/design/` — theme tokens and base UI primitives.
- HTTP client skeleton under `src/data/api/client.ts`.
- `db.json` at the repository root with mock balance, transaction history, and transaction detail data.
- `yarn mock` script configured — starts json-server on port 3000 with Android/iOS URL handled automatically.
- iOS CocoaPods files present.

Implemented subsequently:

- Mock server script (`yarn mock`) wired to `db.json`.
- Feature code under `src/features/` (auth, wallet, transactions).
- Redux store, slices, selectors, and listener middleware.
- Native device-language module for Android and iOS.
- `src/data/` infrastructure: cache policy, offline reconciliation, tracking adapter, native safe wrapper.
- Tests for reducers, selectors, listeners, and critical UI flows.

## Prerequisites

- Node.js 22.11.0 or newer.
- Corepack enabled for Yarn 4.
- Ruby and Bundler for CocoaPods.
- Xcode and CocoaPods for iOS builds.
- Android Studio and a configured Android SDK for Android builds.

## Install Dependencies

```sh
corepack enable
yarn install
bundle install
cd ios && bundle exec pod install
```

## Available Commands

```sh
yarn start
yarn android
yarn ios
yarn lint
yarn test
```

These scripts reflect the current bootstrap state. Additional commands for mock data and project-specific checks will be added when the data layer lands.

## Data Setup

The mock API is backed by `db.json` at the repository root and served via `json-server`. It exposes:

- `GET /balance`
- `GET /transactions-history`
- `GET /transactions/:id`

`json-server` is installed as a dev dependency. Start the mock server with:

```sh
yarn mock
```

The server runs on port 3000. iOS simulator connects to `localhost:3000`; Android emulator connects to `10.0.2.2:3000` — the HTTP client handles this automatically via `Platform.OS`.

## Security and Reliability Direction

- The PIN secret will never be stored in Redux, MMKV, or plain files.
- Non-sensitive cached wallet data will be stored separately from credentials.
- App unlock will be revalidated after background inactivity, with the exact policy documented in the ADR.
- Offline mode will prefer the most recent validated cache and reconcile after connectivity returns.
- Tracking events will pass through an internal adapter boundary so third-party providers can be swapped without refactoring feature code.

## Native Module Direction

The device language requirement will be implemented with native code on Android and iOS, then exposed to JavaScript through a safe wrapper. JavaScript callers must assume the module can be absent on older binaries receiving newer OTA bundles and degrade without crashing.

## Notes for Reviewers

Use the documentation package as the source of truth for the intended solution shape and decision record. The mock-server setup and validation commands are covered in the sections above.
