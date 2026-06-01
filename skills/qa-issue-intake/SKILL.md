---
name: "qa-issue-intake"
description: "Intake QA result documents, identify repeated common problems, pause for human tag/classification decisions, then create or update Obsidian issue notes and follow-up task drafts."
---

# QA Issue Intake

Use this skill when QA result documents need to become managed SSoT issues and tasks.

## Goal

Convert QA observations into cause-oriented issues only after a human confirms tags and classification. Do not create one issue per case unless the problem is genuinely case-specific.

## Required Inputs

Accept one or more:

- Raw QA document path under `80-source-docs/raw/`
- QA note under `40-qa/`
- Pasted QA text from the user
- Optional automation evidence under `60-evidence/`

## Workflow

1. Read QA source and existing SSoT.
   - Relevant QA source
   - Existing issues in `20-issues/`
   - Existing tasks in `30-tasks/`
   - Existing QA notes in `40-qa/`
   - Evidence only when it helps confirm repetition

2. Extract observations.
   - Record affected target, symptom, quoted or paraphrased evidence, and suspected area.
   - Preserve uncertainty. Do not claim root cause from symptom alone.

3. Cluster common problems before issue creation.
   - Group by repeated symptom, suspected source, affected component, failed behavior, and affected targets.
   - Prefer cause candidates over one-off symptom notes.

4. Report proposed clusters before creating issues.
   - Do not create issue files yet unless the user has already approved classification.
   - Ask the user to confirm or adjust tags, area, severity, and split/merge decisions.
   - Suggested tags must be plain frontmatter tags, not only inline body hashtags.

5. Create or update issues after user approval.
   - Reuse existing issues if they already cover the cluster.
   - Otherwise create the next `ISSUE-0000` file in `20-issues/`.
   - Fill frontmatter with tags, area, affected targets, source, root_cause_status, and linked tasks.

6. Create task drafts only when the fix is actionable.
   - Reuse existing tasks if appropriate.
   - Otherwise create the next `TASK-0000` file in `30-tasks/`.
   - Link every issue task back to the issue.

7. Write a short intake report.
   - Record source, proposed clusters, user-approved tags/classification, created/updated issues, created/updated tasks, unresolved questions, and next action.
   - Prefer `40-qa/` for QA-round triage summaries unless the user asks for a temporary note.

## Issue Frontmatter Contract

Recommended fields:

- `type`: always `issue`
- `id`: stable id like `ISSUE-0015`
- `status`: `todo`, `in_progress`, `blocked`, `review`, `done`, or `closed`
- `severity`: `p0`, `p1`, or `p2`
- `tags`: human-confirmed tags for browsing and Dataview
- `area`: primary subsystem or domain area
- `root_cause_status`: `unknown`, `observed`, `confirmed`, or `not-a-bug`
- `cause_group`: short stable cluster key
- `affected_targets`: target ids, page ids, feature names, or other project-specific target identifiers
- `source`: QA note, raw source, automation run, or manual source
- `linked_tasks`: task ids
- `created`, `updated`: dates

## Task Frontmatter Contract

Recommended fields:

- `type`: always `task`
- `id`: stable id like `TASK-0021`
- `status`: `todo`, `in_progress`, `blocked`, `review`, `done`, or `closed`
- `priority`: `p0`, `p1`, or `p2`
- `task_type`: `regular` or `issue`
- `tags`: inherited or refined from the linked issue
- `source`: `qa`, `automation`, `manual`, `handoff`, `setup`, or `design`
- `owner`: current owner
- `issue`: linked issue ids
- `affected_targets`: targets used for fix and verification
- `dueDate`: planned due date when known
- `created`, `updated`, `started`, `closed`: dates
- `files_touched`: expected or actual files

## Safety

- Do not modify source data without explicit user approval.
- Do not create issues before the user confirms tags/classification unless the user explicitly asks for direct creation.
- Keep source observations separate from confirmed root cause.

## User Report Format

When reporting, include:

1. Source read.
2. Proposed common problem clusters.
3. Suggested tags and area per cluster.
4. Questions requiring human classification.
5. Files created or updated only after approval.
