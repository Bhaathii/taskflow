## 2024-10-24 - Accessibility Patterns
**Learning:** React applications often lack utility classes for screen-reader-only content, leading to developers skipping labels or using placeholder text as labels.
**Action:** Always check for and add a `.visually-hidden` or `.sr-only` utility class early to encourage accessible labeling without compromising visual design.

## 2025-01-29 - List Item Async Feedback
**Learning:** Deleting items from a list often lacks feedback, leading to double-clicks or uncertainty. Async delete operations in child components need `isMounted` checks to avoid state update warnings when the parent removes the item.
**Action:** Implement local `isDeleting` state in list items with proper `useRef` mounting checks to provide immediate "Deleting..." feedback.
