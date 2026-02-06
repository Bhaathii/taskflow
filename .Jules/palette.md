## 2024-10-24 - Accessibility Patterns
**Learning:** React applications often lack utility classes for screen-reader-only content, leading to developers skipping labels or using placeholder text as labels.
**Action:** Always check for and add a `.visually-hidden` or `.sr-only` utility class early to encourage accessible labeling without compromising visual design.

## 2025-05-20 - Destructive Action Feedback
**Learning:** Async delete actions without immediate visual feedback (like "Deleting..." text or disabled state) can cause user uncertainty and double-clicking, especially when the backend response is slow.
**Action:** Always implement a local loading state for destructive actions that immediately updates the UI (button text/disabled state) before awaiting the API call.
