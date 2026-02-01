## 2024-10-24 - Accessibility Patterns
**Learning:** React applications often lack utility classes for screen-reader-only content, leading to developers skipping labels or using placeholder text as labels.
**Action:** Always check for and add a `.visually-hidden` or `.sr-only` utility class early to encourage accessible labeling without compromising visual design.

## 2024-10-25 - Destructive Action Feedback
**Learning:** Destructive actions (like deleting) without immediate visual feedback (loading state) cause user uncertainty and potential double-submissions, especially when network latency is involved.
**Action:** Always implement a local loading state (e.g., `isDeleting`) for destructive buttons that disables the button and provides text or visual feedback immediately upon click.
