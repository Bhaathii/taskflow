# Palette's UX Journal

## 2024-05-21 - Destructive Action Feedback
**Learning:** Users lack confidence when destructive actions (like delete) are instant without feedback, leading to potential double-clicks or confusion.
**Action:** Always implement a `loading` state (disabled button + text change) for destructive actions, even if the API is fast.

## 2024-05-21 - Accessibility Context
**Learning:** Generic "Edit" or "Delete" labels on repeated list items are confusing for screen reader users.
**Action:** Always append the item's title/context to the `aria-label` (e.g., "Delete task: Buy milk") for icon-only buttons in lists.
