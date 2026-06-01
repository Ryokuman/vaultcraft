---
type: decision
id: ADR-0001
status: accepted
created: 2026-05-28
updated: 2026-05-28
area: project-management
---

# ADR-0001 Obsidian SSoT

## Decision

This project keeps operational state in Markdown files with YAML frontmatter inside an Obsidian vault.

## Reason

- Humans and Codex can read and edit the same files.
- Git diff can review operational state changes.
- QA, Issue, Task, Evidence, and Handoff notes can be linked.
- Obsidian Dataview/Bases can provide lightweight dashboards.

## Consequences

- Large work should be connected to a Task.
- QA results should be triaged into Issues before implementation work when the cause is unclear.
- Tasks should not be closed without Result and Verification.
- Project-specific automation should be documented as an extension, not baked into the generic core.
