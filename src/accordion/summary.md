# Accordion Component

## Problems:
- Used `<h3>` as clickable element → not keyboard focusable.
- Shared one state for all questions.
- Missing `aria-expanded`, `aria-controls`, and `aria-labelledby`.
- No semantic roles for panels.

## Fixes:
- Used `<button>` inside `<h3>` for correct semantics.
- Independent open state via `openIndex`.
- Added accessible attributes: `aria-expanded`, `aria-controls`, `aria-labelledby`.
- Panels use `role="region"` for screen reader navigation.
