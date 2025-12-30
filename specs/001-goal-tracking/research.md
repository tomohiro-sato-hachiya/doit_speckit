# Research: Doit Goal Tracking

## Decision 1: Local persistence via browser storage

- Decision: Use browser localStorage to persist goals on the same device.
- Rationale: Matches clarified scope (single-user, same device), avoids backend setup,
  and keeps dependencies minimal.
- Alternatives considered: Session-only storage; server-backed accounts.

## Decision 2: UI primitives from shadcn/ui

- Decision: Use shadcn/ui components for modal, buttons, inputs, and checkbox.
- Rationale: Provides accessible, consistent primitives with minimal design overhead
  while keeping dependencies small.
- Alternatives considered: Custom components; larger UI kits.

## Decision 3: Tailwind theme tokens

- Decision: Define theme colors using Tailwind `@theme` to standardize the palette.
- Rationale: Keeps styling consistent and centralized, supporting the Simple UX and
  Responsive Design principles.
- Alternatives considered: Ad-hoc color utilities; CSS variables only.

## Decision 4: date-fns for date handling

- Decision: Use date-fns for formatting dates and computing days remaining.
- Rationale: Small, focused utility library that reduces date math errors.
- Alternatives considered: Manual date math; other date libraries.
