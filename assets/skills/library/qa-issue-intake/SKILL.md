---
name: "qa-issue-intake"
description: "Intake QA result documents, identify repeated common problems, pause for human tag/classification decisions, then create or update Obsidian issue/task drafts."
---

# QA Issue Intake

Use this skill when QA result documents need to become managed SSoT issues and tasks.

## Goal

Convert QA observations into cause-oriented issues only after a human confirms tags and classification. Do not create one issue per case unless the problem is genuinely case-specific.

## Workflow

1. Read QA source and existing SSoT.
2. Extract and cluster repeated observations.
3. Ask for user classification before creating files (unless user pre-approved).
4. Create issue/task drafts and link back to source evidence.
5. Record an intake report in `40-qa/`.

## Safety

- Do not modify source data without explicit user approval.
- Keep source observations separate from confirmed root cause.
