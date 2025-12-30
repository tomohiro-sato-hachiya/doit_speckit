# Implementation Plan: Doit Goal Tracking

**Branch**: `001-goal-tracking` | **Date**: 2025-12-26 | **Spec**: specs/001-goal-tracking/spec.md
**Input**: Feature specification from `/specs/001-goal-tracking/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Build the initial Doit goal-tracking page with two columns for current and completed goals,
local persistence, manual completion/deletion flows, and urgent highlighting for goals due
within three days. The UI uses Tailwind `@theme` tokens for consistent colors, shadcn/ui
components for modal and form primitives, and date-fns for date formatting.

## Phase 0: Outline & Research

Outputs:
- `specs/001-goal-tracking/research.md`

## Phase 1: Design & Contracts

Outputs:
- `specs/001-goal-tracking/data-model.md`
- `specs/001-goal-tracking/contracts/openapi.yaml`
- `specs/001-goal-tracking/quickstart.md`

## Technical Context

**Language/Version**: TypeScript (project default)  
**Primary Dependencies**: Next.js 16.1.1, React 19.2.3, Tailwind CSS 4.x, shadcn/ui,
`date-fns`  
**Storage**: Browser localStorage (single-device persistence)  
**Validation**: Manual walkthroughs only; no automated tests  
**Target Platform**: Modern desktop and mobile browsers  
**Project Type**: Web application (Next.js app router)  
**Performance Goals**: N/A (no explicit performance targets)  
**Constraints**: No automated tests, minimal dependencies, responsive layout, Tailwind
`@theme` for palette  
**Scale/Scope**: Single user, tens to low hundreds of goals

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Clean Code Discipline: PASS. Keep UI/data logic separated and readable modules.
- Simple UX: PASS. Two-column layout with clear next actions and minimal flows.
- Responsive Design: PASS. Mobile-first layout and responsive columns.
- Minimal Dependencies: PASS with justification. shadcn/ui provides consistent UI
  primitives; date-fns provides safe date formatting. No other new deps planned.
- No Testing (Non-Negotiable): PASS. Plan excludes unit/integration/e2e tests.

Re-check after Phase 1 design: PASS. Artifacts align with manual validation and minimal
dependency usage.

## Project Structure

### Documentation (this feature)

```text
specs/001-goal-tracking/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
app/
├── layout.tsx
├── page.tsx
├── globals.css

components/
├── goal-board.tsx
├── goal-column.tsx
├── goal-item.tsx
├── goal-form-modal.tsx
└── ui/                  # shadcn/ui components

lib/
├── goals-storage.ts
├── goal-types.ts
└── date-utils.ts
```

**Structure Decision**: Use the Next.js app router in `app/`, plus shared components
and lib utilities for local storage and date helpers.

## Complexity Tracking

No constitution violations.
