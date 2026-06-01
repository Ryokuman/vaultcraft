---
name: "l-maker"
description: "Create project setup context: goal, phases, roadmap, and quality policy as a one-time onboarding flow."
---

# L-maker

Use this skill as the onboarding workflow for a new project.

## Goal

Collect and record:
- 전체 프로젝트 Goal
- 단계별 계획
- 앞으로의 할 일과 기한(대략)
- 품질관리 기준
- 품질 단계별 정의(L 단계 등)

## Required Output

- `05-setup/project-goals.md`
- `05-setup/quality-policy.md`
- `.obs-pm/project-context.json`

## Recommended Session Sequence

1. 프로젝트 Goal 수집
2. 단계별 산출물 기준 정의
3. Roadmap(할 일/기한) 수집
4. 품질관리 방안과 L 단계 정의 수집
5. 저장 후 `obs init --maker` 또는 `obs maker` 결과로 반영

## Safety

- 품질 단계는 프로젝트 규약에 맞게 변경 가능.
- 프로젝트별 기준(스크립트/테스트)은 별도 ADR 또는 실행 스킬로 관리.
