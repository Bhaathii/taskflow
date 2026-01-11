## 2024-10-24 - Accessibility Patterns
**Learning:** React applications often lack utility classes for screen-reader-only content, leading to developers skipping labels or using placeholder text as labels.
**Action:** Always check for and add a `.visually-hidden` or `.sr-only` utility class early to encourage accessible labeling without compromising visual design.

## 2024-10-24 - Contextual Actions
**Learning:** In lists of items (like tasks), generic action buttons ("Edit", "Delete") are confusing for screen reader users. Adding the item's name to the `aria-label` (e.g., "Edit task: Buy Milk") provides critical context.
**Action:** Always append dynamic context (like item titles) to `aria-label`s for repeated action buttons in lists.
