# Data Model: Drag and Drop Ordering

## Entities

### List

- **id**: Unique identifier for the list
- **type**: "goals" or "tasks"
- **title**: Display name (if applicable)
- **items**: Ordered collection of List Item references

### List Item

- **id**: Unique identifier
- **type**: "goal" or "task"
- **title**: Display label
- **order**: Numeric position within its list
- **listId**: Parent list identifier

## Relationships

- A **List** contains many **List Items**.
- A **List Item** belongs to exactly one **List**.

## Validation Rules

- `order` values must be contiguous and unique within a list after each reorder.
- Items may only be reordered within their current list.

## State Transitions

- **Idle** → **Dragging** → **Dropped** (persist order) → **Idle**
