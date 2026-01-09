## 2024-10-24 - Accessibility Patterns
**Learning:** React applications often lack utility classes for screen-reader-only content, leading to developers skipping labels or using placeholder text as labels.
**Action:** Always check for and add a `.visually-hidden` or `.sr-only` utility class early to encourage accessible labeling without compromising visual design.

## 2024-10-24 - Toggle Button Accessibility
**Learning:** Groups of buttons acting as filters or toggles (e.g., "All", "Pending", "Completed") are frequently implemented as `div`s with `button`s, missing semantic grouping and state information.
**Action:** Wrap such groups in a container with `role="group"` and `aria-label`, and ensure the active button has `aria-pressed="true"`.
