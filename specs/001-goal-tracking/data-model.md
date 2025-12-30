# Data Model: Doit Goal Tracking

## Entity: Goal

**Fields**:
- `id`: Unique identifier for the goal.
- `title`: Short description provided by the user (required, non-empty).
- `endDate`: Target date for completion (required, cannot be in the past).
- `status`: `current` or `completed`.
- `createdAt`: Date/time the goal was created.
- `completedAt`: Date/time the goal was completed (nullable).

**Validation Rules**:
- `title` must be non-empty after trimming.
- `endDate` must be today or a future date.
- `status` must be either `current` or `completed`.

**Derived Attributes**:
- `daysRemaining`: Whole days rounded down from current date to `endDate`.
- `isUrgent`: `true` when `daysRemaining` is 3 or fewer and status is `current`.

## State Transitions

- `current` -> `completed` when the user checks the goal checkbox.
- `current` -> deleted when the user confirms deletion.
- `completed` -> deleted when the user confirms deletion.

## Storage Model

- Store an array of Goal records in localStorage under a single app key.
- Persist changes after each create, complete, or delete action.
