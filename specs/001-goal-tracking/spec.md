# Feature Specification: Doit Goal Tracking

**Feature Branch**: `001-goal-tracking`  
**Created**: 2025-12-26  
**Status**: Draft  
**Input**: User description: "initial page setup - this application should be a goal tracking web app called doit. There should be two columns - a left one where current goals are shown, along with how many days left the user has to achieve the goal, and a right one where completed goals are. Each goal can be checked using a checkbox, and then either moved to the completed column or permanently deleted. To add new goals, a user can click on a button to open a new goal form in a modal (title and end date fields). Goals reaching their end date (within 3 days) are highlighted."

## Clarifications

### Session 2025-12-26

- Q: How should goals persist between sessions? → A: Persist goals on the same device.
- Q: What should the checkbox do? → A: Checkbox immediately marks complete and moves the goal; delete is a separate action.
- Q: How should delete be confirmed? → A: Require a confirmation dialog before delete.
- Q: Can completed goals return to current? → A: Completed goals are read-only and cannot return to current.
- Q: How should days remaining be calculated? → A: Use whole days rounded down.

## Constitution Check

- Clean Code Discipline: Keep data logic and UI components separate and readable.
- Simple UX: Two-column layout with clear primary actions and minimal steps.
- Responsive Design: Mobile-first layout that adapts to desktop without breakage.
- Minimal Dependencies: Use only Next.js/React/Tailwind + shadcn/ui + date-fns.
- No Testing (Non-Negotiable): No automated tests are added.

## User Scenarios & Validation *(mandatory)*

### User Story 1 - Add and view current goals (Priority: P1)

As a user, I want to add a goal with a title and end date so I can see it listed
with how many days I have left.

**Why this priority**: Adding goals is the core function and unlocks all other flows.

**Independent Validation**: Add a goal and confirm it appears in the Current Goals
column with a days-remaining indicator and correct urgency highlight.

**Acceptance Scenarios**:

1. **Given** no goals exist, **When** I add a goal with a valid title and end date,
   **Then** it appears in Current Goals with the correct days-remaining value.
2. **Given** a goal ends within 3 days, **When** I view Current Goals, **Then** that
   goal is visually highlighted as urgent.

---

### User Story 2 - Complete or delete goals (Priority: P2)

As a user, I want to check off a goal to complete it or delete it so I can keep my
lists accurate.

**Why this priority**: Completing or deleting goals keeps the list meaningful and
prevents clutter.

**Independent Validation**: Mark an existing goal as complete and verify it moves to
Completed Goals; delete a goal and verify it is removed from all lists.

**Acceptance Scenarios**:

1. **Given** a goal in Current Goals, **When** I check its checkbox and confirm the
   action, **Then** the goal moves to Completed Goals.
2. **Given** a goal in Current Goals, **When** I delete it, **Then** it is removed
   and no longer appears in any list.

---

### User Story 3 - Review completed goals (Priority: P3)

As a user, I want to see completed goals in a separate column so I can review my
progress.

**Why this priority**: A separate completed list provides feedback on progress and
keeps current goals focused.

**Independent Validation**: Complete a goal and confirm it appears in Completed
Goals with its title and completion status.

**Acceptance Scenarios**:

1. **Given** at least one completed goal exists, **When** I view the Completed Goals
   column, **Then** those goals are listed separately from Current Goals.

---

### Edge Cases

- Submitting a goal without a title is blocked and shows a clear validation message.
- Selecting an end date in the past is blocked and shows a clear validation message.
- When there are no goals, each column shows an empty-state message and a call to add a goal.
- Multiple goals ending on the same day display the same days-remaining value and urgency state.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST present two columns labeled Current Goals and Completed Goals.
- **FR-002**: Users MUST be able to add a goal with a title and end date.
- **FR-003**: System MUST display days remaining for each current goal.
- **FR-004**: System MUST highlight goals with end dates within 3 days (inclusive).
- **FR-005**: Checking a current goal MUST immediately mark it complete and move it to
  Completed Goals; deletion remains a separate action.
- **FR-006**: Users MUST be able to delete a goal from either column.
- **FR-007**: System MUST prevent saving goals with empty titles.
- **FR-008**: System MUST prevent saving goals with end dates in the past.
- **FR-009**: System MUST ask for confirmation before deleting a goal.
- **FR-010**: System MUST persist goals on the same device between sessions.
- **FR-011**: Completed goals MUST be read-only and cannot be moved back to Current Goals.
- **FR-012**: Days remaining MUST use whole days rounded down from the current date to
  the goal end date.
- **FR-013**: System MUST show empty-state messaging when a column has no goals.
- **FR-014**: UI MUST be responsive across mobile and desktop breakpoints.
- **FR-015**: Form fields and controls MUST have accessible labels and be keyboard operable.

### Key Entities *(include if feature involves data)*

- **Goal**: Represents a user goal with title, end date, status (current or completed),
  and completion date (if completed).

## Assumptions

- The experience is for a single user with no shared or multi-account features.
- Goals persist for the user between sessions on the same device.
- Completed goals are read-only aside from deletion.

## Dependencies

- None identified.

## Out of Scope

- User accounts, authentication, or multi-user collaboration.
- Notifications, reminders, or calendar integrations.
- Goal analytics, streaks, or gamification.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A user can add a new goal and see it listed in under 30 seconds.
- **SC-002**: 95% of users can complete a goal and see it in Completed Goals on the
  first attempt.
- **SC-003**: Urgent goals (within 3 days) are highlighted correctly 100% of the time
  during manual validation.
- **SC-004**: Users report the interface is clear and easy to understand in at least
  4 out of 5 satisfaction ratings.
