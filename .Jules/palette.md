## 2024-10-24 - Accessibility Patterns
**Learning:** React applications often lack utility classes for screen-reader-only content, leading to developers skipping labels or using placeholder text as labels.
**Action:** Always check for and add a `.visually-hidden` or `.sr-only` utility class early to encourage accessible labeling without compromising visual design.

## 2026-01-17 - Edit-in-Place Accessibility
**Learning:** Edit-in-place inputs often replace text content without visible labels, confusing screen reader users about the input's purpose.
**Action:** When implementing edit-in-place, always ensure inputs have descriptive `aria-label` attributes (e.g., "Edit task title") since they lack visible labels.
