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

- `cancelled`
- `duplicate`
- `obsolete`
- `wontfix`
- `not-a-bug`
- `out-of-scope`

Project-specific extensions should be documented by ADR before becoming dashboard assumptions.
