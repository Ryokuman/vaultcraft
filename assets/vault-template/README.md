---
type: guide
id: OBS-PM-README
status: active
created: 2026-05-28
updated: 2026-05-28
---

# obs-pm

`obs-pm` is an Obsidian-based project management vault template for human and AI collaboration.

This template keeps project state in Markdown files with YAML frontmatter so the same source can be reviewed by humans, queried in Obsidian, and updated by automation.

## Core Workflow

Source / QA / Observation -> Issue -> Task -> Result -> Handoff -> Close

## Directory Layout

`00-dashboard/` Project status and one-screen overview

`05-setup/` Setup checklist, runbook, and onboarding outputs

`20-issues/` Cause-oriented issue records

`30-tasks/` Actionable work items

`40-qa/` QA rounds and summaries

`50-decisions/` ADR and operating decisions

`60-evidence/` Verification artifacts

`70-handoff/` Session-end handoffs

`80-source-docs/` Raw documents

`scripts/` Project-specific automation

`skills/` Codex workflow instruction files

`templates/` Reusable note templates

`schemas/` Field contracts and status policy

## Working rules

- Do not close a task without `Result` and `Verification`.
- Read `00-dashboard/project-status.md` before starting a session.
- Keep project-specific quality definitions in ADR or project extensions.
