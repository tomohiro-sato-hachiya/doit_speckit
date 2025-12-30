# Feature Specification: Drag and Drop Ordering

**Feature Branch**: `001-drag-drop`  
**Created**: 2025-12-30  
**Status**: Draft  
**Input**: User description: "drag and drop -"

## Constitution Check

- Clean Code Discipline: Pass. Scope is limited to list ordering and supporting utilities.
- Simple UX: Pass. Direct drag-to-reorder with clear feedback.
- Responsive Design: Pass. Drag-and-drop behavior must work on mobile and desktop.
- Minimal Dependencies: Pass. No new dependencies required.
- No Testing (Non-Negotiable): Pass. Manual validation only.

## User Scenarios & Validation *(mandatory)*

<!--
  IMPORTANT: User stories should be PRIORITIZED as user journeys ordered by importance.
  Each user story/journey must be INDEPENDENTLY VALIDATABLE without automated tests - meaning
  if you implement just ONE of them, you should still have a viable MVP (Minimum Viable Product)
  that delivers value.
  
  Assign priorities (P1, P2, P3, etc.) to each story, where P1 is the most critical.
  Think of each story as a standalone slice of functionality that can be:
  - Developed independently
  - Validated independently
  - Deployed independently
  - Demonstrated to users independently
-->

### User Story 1 - Reorder items quickly (Priority: P1)

As a user managing goals and tasks, I want to drag items to a new position so I can quickly adjust priority without extra steps.

**Why this priority**: Reordering is the core value of drag and drop and directly improves daily planning speed.

**Independent Validation**: Manually reorder several items in a list and confirm the new order sticks after leaving and returning to the page.

**Acceptance Scenarios**:

1. **Given** a list with at least three items, **When** the user drags an item between two others, **Then** the item appears in the new position and the list order updates.
2. **Given** a list with items, **When** the user drops an item outside the list, **Then** the list order remains unchanged.

---

### User Story 2 - Understand drag placement (Priority: P2)

As a user, I want clear visual feedback while dragging so I know exactly where the item will land before I drop it.

**Why this priority**: Clear placement feedback prevents mistakes and reduces the need for corrective moves.

**Independent Validation**: Drag an item through a list and confirm the insertion point indicator moves with the cursor and matches the final drop position.

**Acceptance Scenarios**:

1. **Given** a list with items, **When** the user drags an item over the list, **Then** a visible insertion marker shows the current drop position.

### Edge Cases

- Dragging an item to its current position keeps the list order unchanged.
- When a list has only one item, drag-and-drop is disabled and no reorder action is triggered.
- Releasing the drag outside the list leaves the order unchanged.
- For long lists, the insertion marker remains visible and accurate for offscreen targets as the user scrolls.

## Requirements *(mandatory)*

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right functional requirements.
-->

### Functional Requirements

- **FR-001**: Users MUST be able to reorder items within a list via drag and drop.
- **FR-002**: The system MUST display a clear insertion marker that shows the intended drop position during a drag.
- **FR-003**: The system MUST keep the list order unchanged when an item is dropped outside the list.
- **FR-004**: The system MUST persist the new order so it remains after the user leaves and returns to the page.
- **FR-005**: The system MUST support drag and drop for both goals and tasks in their respective lists.

#### Functional Acceptance Criteria

- **FR-001**: Reordering changes the item position within the same list and the new order is visible immediately after drop.
- **FR-002**: While dragging, a visible insertion marker indicates the exact drop position at all times.
- **FR-003**: Dropping outside the list results in no change to the list order.
- **FR-004**: After leaving and returning to the page (including refresh), the last saved order is preserved.
- **FR-005**: Drag and drop works in both the goals list and the tasks list, with each list reorderable independently.

### Non-Functional Requirements

- **NFR-001**: Drag feedback MUST remain at ~60 fps for lists up to 200 items.

### Key Entities *(include if feature involves data)*

- **List Item**: A goal or task shown in a list, with a title and an order position.
- **List**: A collection of items presented together on a page, with a defined item order.

## Success Criteria *(mandatory)*

<!--
  ACTION REQUIRED: Define measurable success criteria.
  These must be technology-agnostic and measurable.
-->

### Measurable Outcomes

- **SC-001**: 90% of users can reorder an item within 10 seconds on their first attempt.
- **SC-002**: 95% of drag-and-drop actions result in the intended final order with no correction needed.
- **SC-003**: The reordered list remains consistent after a page refresh in 100% of validation checks.
- **SC-004**: User-reported difficulty with reordering items drops by 50% after release.

## Clarifications

### Session 2025-12-30

- Q: Which item types and lists are in scope for drag-and-drop reordering? → A: Both goals and tasks.

## Assumptions

- Drag and drop applies to list views where items are already displayed in order.
- Reordering is limited to items within the same list unless otherwise specified.
