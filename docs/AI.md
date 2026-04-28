# AI Workflow Transparency

## Goal

This repository includes explicit AI artifacts so reviewers can understand how assistance was guided, constrained, and audited during development.

## Repository-Local Artifacts

### Rules

- `.ai/rules/project-rules.md`
- `.ai/rules/architecture-rules.md`
- `.ai/rules/security-rules.md`

These files describe the implementation boundaries the assistant should respect for this project.

### Prompts

- `.ai/prompts/implementation-plan.md`
- `.ai/prompts/review-checklist.md`

These prompts are workflow aids used to keep planning and review aligned with the project requirements.

### Skills

- `.ai/skills/code-review.md`
- `.ai/skills/redux-review.md`

These documents package reusable review heuristics for the most important risk areas in this project.

## How AI Was Used

AI assistance was used for:

- drafting the initial documentation skeleton,
- comparing architectural options and their trade-offs,
- externalizing project rules into reusable artifacts,
- generating structured review checklists for security, OTA safety, offline behavior, and Redux consistency.

## What Stayed Human-Driven

The following decisions were made intentionally by the project author, even when AI proposed options:

- storage separation between MMKV and secure storage,
- session revalidation strategy,
- OTA-safe native wrapper pattern,
- scope control for optional features,
- the final wording of documented trade-offs.

## Guardrails

- AI outputs must not be treated as security approval.
- AI must not invent implementation status that does not exist in the repository.
- Sensitive data handling decisions must remain explicit in repository docs.
- Project-local artifacts should be sufficient for another developer to understand the intended workflow without relying on hidden chat history.

## MCP and External Tooling Note

At this planning stage there is no project-local MCP server configuration committed in the repository. The repository-local `.ai/` folder is the explicit source of workflow guidance for future implementation sessions.

## Expected Evolution

As the implementation progresses, this document should be updated with:

- concrete examples of prompts that materially influenced the code,
- any additional automation or indexing tools introduced into the workflow,
- links to final validation commands and review evidence.