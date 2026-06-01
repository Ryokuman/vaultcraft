---
type: automation-doc
id: SKILLS-README
status: active
created: 2026-05-28
updated: 2026-05-28
---

# Skills

`skills/` contains Codex workflow instructions.

Skills describe how Codex should read evidence, ask for confirmation, update SSoT notes, and decide when to run scripts. They are not executable implementation.

Included generic skills:

- `session-start`: start or resume work from the SSoT.
- `session-manager`: update status and handoff notes.
- `qa-issue-intake`: turn QA observations into managed issues and tasks.

Scripts execute work. Skills govern workflow.
