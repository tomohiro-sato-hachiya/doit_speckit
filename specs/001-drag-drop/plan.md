# Implementation Plan: Drag and Drop Ordering

**Branch**: `001-drag-drop` | **Date**: 2025-12-30 | **Spec**: /Users/tomohiro/Documents/GitHub/doit_speckit/specs/001-drag-drop/spec.md
**Input**: Feature specification from `/specs/001-drag-drop/spec.md`

## Summary

Enable drag-and-drop reordering for goal and task lists with clear insertion feedback and persisted ordering, using existing UI patterns and local storage.

## Technical Context

**Language/Version**: TypeScript 5.x  
**Primary Dependencies**: Next.js 16.1.1, React 19.2.3, Tailwind CSS 4.x, shadcn/ui  
**Storage**: Browser localStorage  
**Validation**: Manual walkthroughs only; no automated tests  
**Target Platform**: Modern desktop and mobile browsers  
**Project Type**: Web application (Next.js app router)  
**Performance Goals**: Maintain smooth drag feedback at 60 fps for lists up to 200 items  
**Constraints**: No new dependencies; no automated tests; drag-and-drop must work in responsive layouts  
**Scale/Scope**: Single-device usage; lists of goals/tasks capped at roughly 200 items per list

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Clean Code Discipline: Pass. Scope is localized to list components and ordering utilities.
- Simple UX: Pass. Direct drag-to-reorder with visible insertion marker.
- Responsive Design: Pass. Plan includes mobile-friendly interaction and manual responsive validation.
- Minimal Dependencies: Pass. No new libraries required.
- No Testing (Non-Negotiable): Pass. Manual validation only.

## Project Structure

### Documentation (this feature)

```text
specs/001-drag-drop/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
└── tasks.md
```

### Source Code (repository root)

```text
app/
components/
lib/
public/
```

**Structure Decision**: Single Next.js web app using `app/` for routes and `components/` + `lib/` for reusable UI and utilities.

## Phase 0: Outline & Research

- Confirm drag-and-drop approach with zero new dependencies and best practices for responsive support.
- Define local persistence shape for ordering data.

## Phase 1: Design & Contracts

- Model list and list-item ordering data to support goals and tasks.
- Define a small internal contract for reorder operations to keep UI and persistence aligned.
- Add a quickstart manual validation guide for drag-and-drop behavior.

## Constitution Check (Post-Design)

- Re-evaluated after Phase 1 artifacts: Pass. No violations introduced.

## Complexity Tracking

No constitution violations requiring justification.
