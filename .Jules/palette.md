## 2024-10-24 - Accessibility Patterns
**Learning:** React applications often lack utility classes for screen-reader-only content, leading to developers skipping labels or using placeholder text as labels.
**Action:** Always check for and add a `.visually-hidden` or `.sr-only` utility class early to encourage accessible labeling without compromising visual design.

## 2024-10-25 - Edit-in-Place Accessibility
**Learning:** Edit-in-place inputs often lack visible labels because the read-only text serves as the context. This leaves screen reader users with unlabeled inputs.
**Action:** Use `aria-label` on edit inputs to describe the field (e.g., "Edit task title") when visual labels are omitted.
