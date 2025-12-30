# Phase 0 Research: Drag and Drop Ordering

## Decision 1: Drag-and-drop interaction approach

- **Decision**: Use native HTML5 drag events with lightweight pointer/touch handling and no new dependencies.
- **Rationale**: Satisfies Minimal Dependencies, keeps UX simple, and avoids adding a drag-and-drop library for a small, contained feature.
- **Alternatives considered**: `@dnd-kit` (richer features but adds dependency and bundle size), `react-beautiful-dnd` (deprecated/maintenance risk).

## Decision 2: Order persistence strategy

- **Decision**: Persist list order in local storage immediately after drop.
- **Rationale**: Matches current single-device persistence model and ensures order survives refresh.
- **Alternatives considered**: Session-only state (does not meet persistence requirement), remote storage (out of scope).
