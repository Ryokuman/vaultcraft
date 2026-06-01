---
type: automation-doc
id: SKILLS-README
status: active
created: 2026-05-28
updated: 2026-05-28
---

# Skills

`skills/` contains Codex workflow instructions.

Skills describe how Codex should read evidence, ask for confirmation, update SSoT notes, and decide when to run scripts. They are not executable implementations.

Installed skill folders are selected during `obs init` and can be added later with `obs skill add`.

## Included default skills

- `session-start`: start or resume work from the SSoT.
- `session-manager`: update status and handoff notes.
- `qa-issue-intake`: turn QA observations into managed issues and tasks.
- `l-maker`: onboarding flow for goal/roadmap/quality policy.

## Optional

- `l-runner`: conceptual scaffold for project-specific quality-stage workflow.
