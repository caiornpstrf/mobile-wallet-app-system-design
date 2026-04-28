# Review Checklist Prompt

Use this prompt when reviewing a change in this repository.

## Prompt

Review this WalletApp change with the project requirements in mind.

Check for:

- missing or unsafe PIN handling,
- cache and connectivity regressions,
- Redux state shape problems or unnecessary rerenders,
- native-module calls that are not OTA-safe,
- analytics events that expose sensitive data,
- mock API assumptions that are not validated,
- documentation drift between implementation and the ADR.

Report findings in this order:

1. Bugs or regressions.
2. Security or privacy risks.
3. OTA compatibility issues.
4. Missing tests or validation gaps.
5. Documentation mismatches.