## 2024-10-24 - Accessibility Patterns
**Learning:** React applications often lack utility classes for screen-reader-only content, leading to developers skipping labels or using placeholder text as labels.
**Action:** Always check for and add a `.visually-hidden` or `.sr-only` utility class early to encourage accessible labeling without compromising visual design.

## 2024-10-24 - Contextual Aria Labels
**Learning:** In lists of items, generic labels like "Delete" or "Edit" are confusing for screen reader users when navigating out of context.
**Action:** Always append the item's unique identifier (like title) to the `aria-label`, e.g., "Delete task: Buy Milk".
