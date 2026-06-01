---
name: "session-start"
description: "Start or resume an Obsidian SSoT work session by reading project status, latest handoff, active tasks, active issues, and open QA notes, then recommend exactly one next target."
---

# Session Start

Use this skill when the user asks to start a session, resume work, check what to do next, or inspect the current project state.

## Goal

Build a concise current-state summary from the vault and choose one next working target.

## Required Reads

1. `00-dashboard/project-status.md`
2. Latest note in `70-handoff/`
3. Active tasks in `30-tasks/`
4. Active issues in `20-issues/`
5. Open QA notes in `40-qa/`

## Workflow

1. Report the current project goal.
2. Summarize the latest handoff.
3. List active regular tasks.
4. List active issue tasks.
5. Note open QA or untriaged sources.
6. Recommend exactly one next target.
7. State what evidence would prove completion.

## Output

Keep the report short and actionable. Do not start changing files unless the user asks to proceed.
