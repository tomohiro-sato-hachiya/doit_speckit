# Tasks: Drag and Drop Ordering

**Input**: Design documents from `/specs/001-drag-drop/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Validation**: Manual validation only (no automated tests).

**Organization**: Tasks are grouped by user story to enable independent implementation and validation of each story.

## Constitution Check

- Clean Code Discipline: Pass. Tasks target small, focused modules.
- Simple UX: Pass. Tasks preserve direct drag-to-reorder flows.
- Responsive Design: Pass. Validation includes narrow viewport checks.
- Minimal Dependencies: Pass. No new dependencies are introduced.
- No Testing (Non-Negotiable): Pass. Manual validation tasks only.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Confirm drag-and-drop approach in docs: `specs/001-drag-drop/research.md`
- [X] T002 Confirm local persistence approach in docs: `specs/001-drag-drop/research.md`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T003 Define reorder data shape in `lib/ordering/types.ts`
- [X] T004 [P] Add list ordering persistence helpers in `lib/ordering/storage.ts`
- [X] T005 [P] Add reorder utility for list items in `lib/ordering/reorder.ts`
- [X] T006 [P] Add drag state helper utilities in `lib/ordering/drag-state.ts`
- [X] T007 Create base list item components for goals and tasks in `components/list/item.tsx`
- [X] T008 Add reorder contract reference in `specs/001-drag-drop/contracts/reorder.yaml`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Reorder items quickly (Priority: P1) 🎯 MVP

**Goal**: Drag-and-drop reordering for goals and tasks with persisted order

**Independent Test**: Reorder items in a goal list and a task list and confirm order persists after refresh.

### Validation for User Story 1

- [X] T009 [P] [US1] Manual validation checklist in `specs/001-drag-drop/quickstart.md`

### Implementation for User Story 1

- [X] T010 [P] [US1] Wire drag handlers for goal lists in `components/goals/goal-list.tsx`
- [X] T011 [P] [US1] Wire drag handlers for task lists in `components/tasks/task-list.tsx`
- [X] T012 [US1] Persist reordered goal list in `lib/ordering/storage.ts`
- [X] T013 [US1] Persist reordered task list in `lib/ordering/storage.ts`
- [X] T014 [US1] Update list rendering to use new ordering in `components/goals/goal-list.tsx`
- [X] T015 [US1] Update list rendering to use new ordering in `components/tasks/task-list.tsx`
- [X] T016 [US1] Handle drop outside list in `components/goals/goal-list.tsx`
- [X] T017 [US1] Handle drop outside list in `components/tasks/task-list.tsx`

**Checkpoint**: User Story 1 is fully functional and validated independently

---

## Phase 4: User Story 2 - Understand drag placement (Priority: P2)

**Goal**: Show a clear insertion marker while dragging over lists

**Independent Test**: Drag an item across lists and confirm the marker shows the intended drop position.

### Validation for User Story 2

- [X] T018 [P] [US2] Manual validation checklist in `specs/001-drag-drop/quickstart.md`

### Implementation for User Story 2

- [X] T019 [P] [US2] Add insertion marker styles in `components/list/drag-indicator.module.css`
- [X] T020 [P] [US2] Render insertion marker in goal list items in `components/goals/goal-list.tsx`
- [X] T021 [P] [US2] Render insertion marker in task list items in `components/tasks/task-list.tsx`
- [X] T022 [US2] Sync marker position with drag state in `lib/ordering/drag-state.ts`

**Checkpoint**: User Story 2 is fully functional and validated independently

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [X] T023 [P] Update documentation in `specs/001-drag-drop/quickstart.md`
- [ ] T024 [P] Validate drag feedback performance (200 items) per `specs/001-drag-drop/quickstart.md`
- [ ] T025 Run manual validation per `specs/001-drag-drop/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: Depend on Foundational completion; can run in parallel if staffed
- **Polish (Final Phase)**: Depends on desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Depends on Foundational completion
- **User Story 2 (P2)**: Depends on Foundational completion; can be developed in parallel with US1

### Parallel Opportunities

- T004, T005, T006 can run in parallel
- T010 and T011 can run in parallel
- T019, T020, T021 can run in parallel

---

## Parallel Example: User Story 1

```bash
Task: "Wire drag handlers for goal lists in components/goals/goal-list.tsx"
Task: "Wire drag handlers for task lists in components/tasks/task-list.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. Validate User Story 1 independently

### Incremental Delivery

1. Setup + Foundational
2. User Story 1 → Validate
3. User Story 2 → Validate
4. Polish tasks
