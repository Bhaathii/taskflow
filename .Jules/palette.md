## 2024-10-24 - Accessibility Patterns
**Learning:** React applications often lack utility classes for screen-reader-only content, leading to developers skipping labels or using placeholder text as labels.
**Action:** Always check for and add a `.visually-hidden` or `.sr-only` utility class early to encourage accessible labeling without compromising visual design.

## 2024-12-25 - Destructive Action Feedback
**Learning:** Providing feedback for destructive actions in list items (e.g., "Deleting...") improves perceived performance but requires handling component unmounts gracefully, as success often immediately removes the item.
**Action:** Use a `useRef` hook to track `isMounted` status before updating state in async delete handlers to prevent memory leak warnings.
