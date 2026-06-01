---
type: setup
id: SESSION-START-RUNBOOK
status: active
created: 2026-05-28
updated: 2026-05-28
owner: human
---

# Session Start Runbook

Use this note at the beginning of every Codex or human work session.

## Required First Reads

1. `00-dashboard/project-status.md`
2. Latest handoff in `70-handoff/`
3. Active regular tasks from `30-tasks/`
4. Active issue tasks from `30-tasks/`
5. Open QA notes from `40-qa/`

## Start Sequence

1. Check the current project goal.
2. Check the immediately previous work.
3. Check regular planned work.
4. Check issue-driven work.
5. Pick exactly one next working target.
6. Record the evidence source that will verify completion.

## Task Metadata Contract

Every task should include:

```yaml
task_type: regular | issue
source: [design | qa | manual | handoff | setup | automation]
```

Project-specific fields may be added by ADR, but they should not replace the core fields defined in `schemas/frontmatter-contract.md`.
