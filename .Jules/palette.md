## 2024-10-24 - Accessibility Patterns
**Learning:** React applications often lack utility classes for screen-reader-only content, leading to developers skipping labels or using placeholder text as labels.
**Action:** Always check for and add a `.visually-hidden` or `.sr-only` utility class early to encourage accessible labeling without compromising visual design.

## 2024-10-25 - Edit-in-Place Accessibility
**Learning:** Edit-in-place inputs often miss labels because they are visually replacing text that acts as a label contextually.
**Action:** Ensure all edit mode inputs have `aria-label` matching the content they are editing (e.g., "Task title", "Due date").
