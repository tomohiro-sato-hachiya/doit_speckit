# Quickstart: Doit Goal Tracking

## Purpose

Manual validation steps for the Doit goal-tracking UI.

## Run Locally

1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Open: `http://localhost:3000`

## Manual Validation

### P1 - Add and view current goals

1. Click the add-goal button to open the modal.
2. Enter a title and an end date in the future.
3. Save the goal.
4. Verify the goal appears in Current Goals with days remaining.
5. Set an end date within 3 days and confirm it is highlighted.

Checklist:
- [ ] Goal modal opens from the primary action.
- [ ] Goal saves with a valid title and future end date.
- [ ] Days remaining matches the chosen end date.
- [ ] Urgent styling appears for goals within 3 days.

### P2 - Complete and delete goals

1. In Current Goals, check the goal checkbox.
2. Confirm the goal moves to Completed Goals.
3. Click delete on a goal and confirm the dialog.
4. Verify the goal is removed from all lists.

Checklist:
- [ ] Checkbox moves a goal to Completed Goals immediately.
- [ ] Delete dialog requires confirmation before removal.
- [ ] Deleted goals disappear from both columns.

### P3 - Review completed goals

1. Confirm Completed Goals lists completed items separately from current goals.

Checklist:
- [ ] Completed column lists finished goals only.

## Data Persistence

1. Refresh the page.
2. Verify current and completed goals remain listed.
