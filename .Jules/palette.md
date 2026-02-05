## 2024-10-24 - Accessibility Patterns
**Learning:** React applications often lack utility classes for screen-reader-only content, leading to developers skipping labels or using placeholder text as labels.
**Action:** Always check for and add a `.visually-hidden` or `.sr-only` utility class early to encourage accessible labeling without compromising visual design.

## 2026-02-05 - Destructive Action Feedback
**Learning:** Destructive actions (like delete) in list items often result in the component unmounting upon success. Without proper state management (mounted ref) and loading feedback, this can lead to console warnings and user uncertainty ("Did it work?").
**Action:** Always implement a local  state with a "Delete" -> "Deleting..." transition, and use a  to track component mount status before resetting state in async handlers.

## 2026-02-05 - Destructive Action Feedback
**Learning:** Destructive actions (like delete) in list items often result in the component unmounting upon success. Without proper state management (mounted ref) and loading feedback, this can lead to console warnings and user uncertainty ("Did it work?").
**Action:** Always implement a local `isDeleting` state with a "Delete" -> "Deleting..." transition, and use a `useRef` to track component mount status before resetting state in async handlers.
