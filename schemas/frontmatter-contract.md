---
type: schema
id: FRONTMATTER-CONTRACT
status: active
created: 2026-05-28
updated: 2026-05-28
---

# Frontmatter Contract

This project uses Markdown files with YAML frontmatter as its SSoT.

## Common Fields

| Field | Meaning |
|---|---|
| `type` | Note type, such as `issue`, `task`, `qa`, `decision`, `handoff`, `dashboard`, `guide`, `schema` |
| `id` | Stable human-readable identifier |
| `status` | Lifecycle state |
| `created` | Creation date |
| `updated` | Last meaningful update date |
| `owner` | Responsible person or role |
| `tags` | Browsing and grouping tags |
| `source` | Source notes, source files, or workflow origins |

## Status Values

Issue and task status:

- `todo`
- `in_progress`
- `blocked`
- `review`
- `done`
- `closed`

QA status:

- `raw`
- `review`
- `issues-created`
- `done`
- `closed`

Decision status:

- `proposed`
- `accepted`
- `superseded`
- `rejected`

## Close Reasons

Use `close_reason` when an item is closed without normal completion.

- `cancelled`
- `duplicate`
- `obsolete`
- `wontfix`
- `not-a-bug`
- `out-of-scope`

## Issue Fields

| Field | Meaning |
|---|---|
| `severity` | `p0`, `p1`, or `p2` |
| `area` | Primary subsystem, domain area, or workstream |
| `root_cause_status` | `unknown`, `observed`, `confirmed`, or `not-a-bug` |
| `cause_group` | Short stable cluster key |
| `affected_targets` | Project-specific targets affected by the issue |
| `linked_tasks` | Related task IDs |

## Task Fields

| Field | Meaning |
|---|---|
| `priority` | `p0`, `p1`, or `p2` |
| `task_type` | `regular` or `issue` |
| `issue` | Related issue IDs |
| `affected_targets` | Project-specific verification targets |
| `files_touched` | Expected or actual touched files |
| `started` | Start date |
| `closed` | Close date |

Project-specific extensions should be documented by ADR before becoming dashboard assumptions.
