---
name: "l-runner"
description: "Concept skill for projects that need custom L-stage quality runner definitions."
---

# L Runner (Concept)

This is a template skill for project-specific quality runners.

Use this when a team has:

- 프로젝트별로 고정된 L 단계를 갖고 있는 경우
- 단계별 승인 조건이 정형화된 경우
- 자동화 도구(스크립트/CI)로 각 단계 상태를 계산하려는 경우

## Note

`l-runner` is intentionally conceptual here. Implement per-project logic in your
project-specific extension once installed.
