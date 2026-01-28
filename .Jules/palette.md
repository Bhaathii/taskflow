## 2024-10-24 - Accessibility Patterns
**Learning:** React applications often lack utility classes for screen-reader-only content, leading to developers skipping labels or using placeholder text as labels.
**Action:** Always check for and add a `.visually-hidden` or `.sr-only` utility class early to encourage accessible labeling without compromising visual design.

## 2024-10-24 - Verifying Transient UI States
**Learning:** Verifying transient states (like "Deleting..." or loading spinners) in automated tests requires precise control over network request duration. Relying on actual backend latency is flaky.
**Action:** Use request interception (e.g., Playwright's `page.route`) to artificially delay responses when testing loading indicators to ensure the UI state persists long enough to be captured.
