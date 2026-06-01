---
name: "session-manager"
description: "Maintain an Obsidian SSoT by updating tasks, issues, handoff notes, and project status before stopping work or when the user asks for status, audit, or session close."
---

# Session Manager

Use this skill to keep the vault current before stopping work or when the user asks for status, handoff, audit, or session close.

## Inputs

Optional:

- `scope`: `session-end`, `status`, `audit`, `handoff`, `task-update`
- `task_ids`: specific Task notes to update
- `issue_ids`: specific Issue notes to update

## Required Checks

Run these before final handoff:

1. Inspect active handoff note in `70-handoff/`.
2. Inspect active Task notes if work touched SSoT state.
3. Inspect linked Issue or QA notes when task status changes.
4. Check repository status if this vault is tracked in Git.

## Session-End Workflow

1. Identify work completed in this session.
2. Update affected Task notes:
   - `Work Log`
   - `Result`
   - `Verification`
   - `Handoff`
   - `status`
3. Add or update `70-handoff/HANDOFF-YYYY-MM-DD.md`.
4. Record blockers and next first action.
5. Note documents that should not be revisited unless needed.
6. Report dirty Git state separately; do not commit or revert unrelated user changes.

## Audit Rules

Flag these as SSoT issues:

- QA source without linked Issue when triage is required.
- Issue without linked Task when a fix is actionable.
- Task marked done without `Result` or `Verification`.
- Evidence referenced by a task but missing from the vault.
- Dirty tracked changes at session end.

## Safety

- Do not store secrets, passwords, tokens, or private login URLs.
- Do not overwrite user-authored notes; append or create linked notes.
- Keep source observations separate from confirmed root cause.
