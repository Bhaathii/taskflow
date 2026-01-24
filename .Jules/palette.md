## 2024-10-24 - Accessibility Patterns
**Learning:** React applications often lack utility classes for screen-reader-only content, leading to developers skipping labels or using placeholder text as labels.
**Action:** Always check for and add a `.visually-hidden` or `.sr-only` utility class early to encourage accessible labeling without compromising visual design.

## 2025-05-22 - Destructive Action Feedback
**Learning:** Users lack confidence when performing destructive actions like deletion if there is no immediate visual feedback (loading state) between confirmation and completion.
**Action:** Always implement a local "deleting" state (disabled button + loading text) for destructive actions, even if the parent component handles the actual removal.
