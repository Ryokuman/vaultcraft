---
type: dashboard
id: DASH-PROJECT
status: active
created: 2026-05-28
updated: 2026-05-28
---

# Project Status

Use this note as the first page for every work session.

## Current Goal

Describe the current project goal here.

## Start Sequence

1. Read this status note.
2. Read the latest handoff in `70-handoff/`.
3. Review active regular tasks.
4. Review active issue tasks.
5. Pick exactly one next working target.
6. Identify the evidence that will prove completion.

## Active Tasks

```dataview
TABLE WITHOUT ID
  link(file.path, id) AS Task,
  status AS Status,
  priority AS Priority,
  task_type AS Type,
  choice(source, join(source, ", "), "") AS Source,
  dateformat(updated, "yyyy-MM-dd") AS Updated
FROM "30-tasks"
WHERE contains(["todo", "in_progress", "blocked", "review"], status)
SORT priority ASC, updated DESC
```

## Active Issues

```dataview
TABLE WITHOUT ID
  link(file.path, id) AS Issue,
  status AS Status,
  severity AS Severity,
  area AS Area,
  root_cause_status AS Cause,
  choice(linked_tasks, join(linked_tasks, ", "), "") AS Tasks
FROM "20-issues"
WHERE contains(["todo", "in_progress", "blocked", "review"], status)
SORT severity ASC, updated DESC
```

## Open QA

```dataview
TABLE WITHOUT ID
  link(file.path, id) AS QA,
  status AS Status,
  reviewer AS Reviewer,
  choice(linked_issues, join(linked_issues, ", "), "") AS Issues,
  dateformat(updated, "yyyy-MM-dd") AS Updated
FROM "40-qa"
WHERE status != "closed"
SORT updated DESC
```

## Recent Handoffs

```dataview
TABLE WITHOUT ID
  link(file.path, id) AS Handoff,
  dateformat(date, "yyyy-MM-dd") AS Date,
  next_first_action AS "Next First Action",
  choice(blockers, join(blockers, " / "), "") AS Blockers
FROM "70-handoff"
SORT date DESC
LIMIT 5
```
