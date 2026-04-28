# Implementation Plan Prompt

Use this prompt when starting a new implementation slice in this repository.

## Prompt

You are implementing a feature for the WalletApp.

Context:

- Follow the stack and architecture direction documented in `README.md`, `docs/ADR.md`, and `.ai/rules/*.md`.
- Prefer Redux Toolkit, feature-based folders, and shared infrastructure under `src/data`.
- Assume OTA compatibility matters for anything that touches native modules.
- Assume offline behavior and security boundaries are product requirements, not optional polish.

Task:

1. Summarize the feature objective in one paragraph.
2. List the files that should change and why.
3. State the risks for security, offline behavior, performance, and OTA compatibility.
4. Propose the smallest implementation slice that provides testable value.
5. Define the validation commands or checks that should run immediately after the first edit.

Output format:

- Objective
- Files to touch
- Risks
- First implementation slice
- Validation plan
