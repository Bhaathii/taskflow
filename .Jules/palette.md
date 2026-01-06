## 2024-10-24 - Accessibility Patterns
**Learning:** React applications often lack utility classes for screen-reader-only content, leading to developers skipping labels or using placeholder text as labels.
**Action:** Always check for and add a `.visually-hidden` or `.sr-only` utility class early to encourage accessible labeling without compromising visual design.

## 2025-05-23 - State Indicators
**Learning:** Toggle buttons that use background color alone to indicate state are inaccessible to screen reader users and colorblind users. `aria-pressed` is a simple, standard way to communicate this state programmatically.
**Action:** When identifying stateful buttons (like filters or toggles), immediately check for `aria-pressed`. If missing, add it along with `role="group"` if they are part of a set.
