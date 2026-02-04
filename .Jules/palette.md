## 2024-10-24 - Accessibility Patterns
**Learning:** React applications often lack utility classes for screen-reader-only content, leading to developers skipping labels or using placeholder text as labels.
**Action:** Always check for and add a `.visually-hidden` or `.sr-only` utility class early to encourage accessible labeling without compromising visual design.

## 2024-05-23 - Destructive Action Feedback
**Learning:** Native `window.confirm` blocks the main thread but doesn't provide visual feedback *after* confirmation while the async operation completes. This leaves users wondering if the deletion is happening.
**Action:** Always couple confirmation dialogs with a local `isDeleting` / loading state on the trigger button to provide immediate visual feedback and disable further interaction.
