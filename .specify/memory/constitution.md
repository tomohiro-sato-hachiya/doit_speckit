<!--
Sync Impact Report
- Version change: N/A -> 1.0.0
- Modified principles: template placeholders -> I. Clean Code Discipline; II. Simple UX; III. Responsive Design; IV. Minimal Dependencies; V. No Testing (Non-Negotiable)
- Added sections: Technology Constraints; Development Workflow
- Removed sections: None
- Templates requiring updates:
  - .specify/templates/plan-template.md ✅ updated
  - .specify/templates/spec-template.md ✅ updated
  - .specify/templates/tasks-template.md ✅ updated
  - .specify/templates/checklist-template.md ⚠ pending (no changes required)
  - .specify/templates/commands/*.md ⚠ pending (directory not present)
  - README.md ⚠ pending (no changes required)
- Follow-up TODOs:
  - TODO(RATIFICATION_DATE): Original ratification date unknown.
-->
# doit_speckit Constitution

## Core Principles

### I. Clean Code Discipline
- Code MUST be readable, cohesive, and intentionally structured; favor clear naming and small
  units with single responsibility.
- Complexity MUST be justified in code review; prefer the simplest design that meets needs.
Rationale: Clean code reduces maintenance cost and supports fast iteration.

### II. Simple UX
- User flows MUST be minimal, predictable, and focused on the primary task.
- Each screen or state MUST answer "what can I do next" without additional explanation.
Rationale: Simplicity lowers cognitive load and drives adoption.

### III. Responsive Design
- UI MUST adapt across common mobile and desktop breakpoints without layout breakage.
- Layout decisions MUST be mobile-first, with progressive enhancements for larger screens.
Rationale: Responsive layouts ensure consistent usability across devices.

### IV. Minimal Dependencies
- Introduce dependencies ONLY when a clear, material benefit outweighs cost.
- Prefer built-in platform features and existing project dependencies before adding new ones.
Rationale: Fewer dependencies reduce risk, bundle size, and maintenance overhead.

### V. No Testing (Non-Negotiable)
- Automated tests of any kind (unit, integration, end-to-end) are prohibited.
- Do NOT add test frameworks, test directories, or test tasks to specs or plans.
Rationale: This project explicitly prioritizes delivery without automated testing.

## Technology Constraints

- The project MUST use the Next.js, React, and Tailwind versions pinned in `package.json`.
- Version upgrades for Next.js, React, or Tailwind require a constitution amendment.
- Keep the dependency set lean; avoid redundant UI kits or state libraries.

## Development Workflow

- Every change MUST be manually validated in the UI for UX and responsiveness.
- Reviewers MUST reject changes that add automated tests or violate dependency limits.
- Document any necessary complexity in the plan and reference the relevant principle.

## Governance
- This constitution overrides all other guidance in this repository.
- Amendments require: written proposal, explicit rationale, and recorded version bump.
- Versioning follows semantic versioning: MAJOR for removals/redefinitions, MINOR for new
  principles/sections, PATCH for clarifications.
- Every plan, spec, and task list MUST include a constitution compliance check.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): original adoption date unknown. | **Last Amended**: 2025-12-26
