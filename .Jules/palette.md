## 2024-10-24 - Accessibility Patterns
**Learning:** React applications often lack utility classes for screen-reader-only content, leading to developers skipping labels or using placeholder text as labels.
**Action:** Always check for and add a `.visually-hidden` or `.sr-only` utility class early to encourage accessible labeling without compromising visual design.

## 2024-05-21 - Destructive Feedback & Edit Labels
**Learning:** In `TaskItem`, destructive actions (delete) lacked immediate feedback, and "edit-in-place" inputs were missing labels, relying solely on visual context.
**Action:** Implement local `isDeleting` loading states to prevent double-submissions. Use `visually-hidden` labels linked with `useId` for seamless edit-in-place accessibility.

## 2024-05-21 - Strict Mode & Refs
**Learning:** React 18+ Strict Mode simulates unmount/remount. `isMounted` refs must be reset to `true` inside `useEffect`, otherwise the initial cleanup leaves them `false`, breaking async updates in dev.
**Action:** Always set `isMounted.current = true` at the start of the `useEffect` body.
