---

description: "Task list template for feature implementation"

---

# Tasks: Doit Goal Tracking

**Input**: Design documents from `/specs/001-goal-tracking/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Validation**: Use manual validation tasks only; no automated tests.

**Organization**: Tasks are grouped by user story to enable independent implementation and validation of each story.

## Constitution Check

- Clean Code Discipline: Keep UI logic and storage logic in separate modules (`components/`, `lib/`).
- Simple UX: Two-column layout with minimal flows and clear actions.
- Responsive Design: Mobile-first layout with responsive polish tasks.
- Minimal Dependencies: Use only Next.js/React/Tailwind + shadcn/ui + date-fns.
- No Testing (Non-Negotiable): No automated tests in tasks.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `app/`, `components/`, `lib/`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create baseline component and lib directories in `components/` and `lib/`
- [X] T002 Add shadcn/ui configuration and base components in `components/ui/`
- [X] T003 Configure Tailwind `@theme` palette in `app/globals.css`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T004 Define Goal types and enums in `lib/goal-types.ts`
- [X] T005 Implement localStorage persistence helpers in `lib/goals-storage.ts`
- [X] T006 Implement date helpers (days remaining, urgency) in `lib/date-utils.ts`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Add and view current goals (Priority: P1) 🎯 MVP

**Goal**: Users can create goals and view them in the Current Goals column with days remaining

**Independent Validation**: Add a goal with a future end date and confirm it appears in Current Goals with
correct days remaining and urgent highlighting.

### Validation for User Story 1 (OPTIONAL)

- [X] T007 [P] [US1] Add manual validation checklist for add/view flow in `specs/001-goal-tracking/quickstart.md`

### Implementation for User Story 1

- [X] T008 [P] [US1] Build Goal board shell layout in `components/goal-board.tsx`
- [X] T009 [P] [US1] Build column component for current goals in `components/goal-column.tsx`
- [X] T010 [P] [US1] Build goal item display with days remaining in `components/goal-item.tsx`
- [X] T011 [P] [US1] Build add-goal modal with title/date fields in `components/goal-form-modal.tsx`
- [X] T012 [US1] Wire goal creation flow with storage and state in `components/goal-board.tsx`
- [X] T013 [US1] Render Current Goals list in `components/goal-board.tsx`
- [X] T014 [US1] Update main page composition in `app/page.tsx`
- [X] T015 [US1] Add empty-state UI for Current Goals in `components/goal-column.tsx`

**Checkpoint**: At this point, User Story 1 should be fully functional and validated independently

---

## Phase 4: User Story 2 - Complete or delete goals (Priority: P2)

**Goal**: Users can mark goals complete or delete them with confirmation

**Independent Validation**: Mark a goal complete and confirm it moves to Completed Goals; delete a goal
and confirm it disappears after confirmation.

### Validation for User Story 2 (OPTIONAL)

- [X] T016 [P] [US2] Add manual validation checklist for complete/delete flow in `specs/001-goal-tracking/quickstart.md`

### Implementation for User Story 2

- [X] T017 [P] [US2] Add completion checkbox control in `components/goal-item.tsx`
- [X] T018 [P] [US2] Add delete action and confirmation dialog in `components/goal-item.tsx`
- [X] T019 [US2] Wire completion flow to move goals to completed state in `components/goal-board.tsx`
- [X] T020 [US2] Wire delete flow to remove goals in `components/goal-board.tsx`

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Review completed goals (Priority: P3)

**Goal**: Users can view completed goals in a dedicated column

**Independent Validation**: Complete a goal and confirm it appears in the Completed Goals column.

### Validation for User Story 3 (OPTIONAL)

- [X] T021 [P] [US3] Add manual validation checklist for completed column in `specs/001-goal-tracking/quickstart.md`

### Implementation for User Story 3

- [X] T022 [P] [US3] Extend column component for completed goals in `components/goal-column.tsx`
- [X] T023 [US3] Render Completed Goals list in `components/goal-board.tsx`
- [X] T024 [US3] Add empty-state UI for Completed Goals in `components/goal-column.tsx`

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [X] T025 [P] Final responsive layout polish in `components/goal-board.tsx`
- [X] T026 [P] Add accessible labels and keyboard focus styles in `components/goal-form-modal.tsx`
- [X] T027 [P] Add keyboard operability for goal actions in `components/goal-item.tsx`
- [X] T028 [P] Copy refinements and empty-state messaging in `components/goal-column.tsx`
- [X] T029 [P] Manual validation sweep and quickstart update in `specs/001-goal-tracking/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Integrates with US1 state and UI
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - Depends on US2 completion state

### Within Each User Story

- Validation checklist updates before UI wiring
- Types/helpers before UI wiring
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, user stories can start in parallel (if team capacity allows)
- Models and UI components within a story marked [P] can run in parallel

---

## Parallel Example: User Story 1

```bash
# Launch all UI component tasks for User Story 1 together:
Task: "Build Goal board shell layout in components/goal-board.tsx"
Task: "Build column component for current goals in components/goal-column.tsx"
Task: "Build goal item display with days remaining in components/goal-item.tsx"
Task: "Build add-goal modal with title/date fields in components/goal-form-modal.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Validate User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Validate independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Validate independently → Deploy/Demo
4. Add User Story 3 → Validate independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and validated manually
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
