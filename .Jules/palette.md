## 2024-10-24 - Accessibility Patterns
**Learning:** React applications often lack utility classes for screen-reader-only content, leading to developers skipping labels or using placeholder text as labels.
**Action:** Always check for and add a `.visually-hidden` or `.sr-only` utility class early to encourage accessible labeling without compromising visual design.

## 2025-01-25 - Contextual Accessibility in Edit Modes
**Learning:** When using "Edit-in-Place" patterns where visible labels are removed for cleaner UI, `aria-label` is critical. Furthermore, for repeated actions like "Edit" or "Delete" in a list, generic labels are insufficient. Adding the item name (e.g., "Edit task: Buy Milk") provides necessary context for screen reader users.
**Action:** Always verify that inputs in "editing" states have `aria-label` and that action buttons in lists include specific item context in their accessible name.
