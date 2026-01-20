## 2024-10-24 - Accessibility Patterns
**Learning:** React applications often lack utility classes for screen-reader-only content, leading to developers skipping labels or using placeholder text as labels.
**Action:** Always check for and add a `.visually-hidden` or `.sr-only` utility class early to encourage accessible labeling without compromising visual design.

## 2024-10-27 - Loading State Constraints
**Learning:** This repo prohibits custom CSS in global files (`App.css`) and lacks a utility-first framework like Tailwind. Adding animations (spinners) via custom CSS was rejected.
**Action:** When no animation utilities exist, prefer logic-based feedback (e.g., text change "Deleting...", disabled state) over introducing new global CSS, or investigate component-scoped styling libraries if permitted.
