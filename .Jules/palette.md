## 2024-10-24 - Accessibility Patterns
**Learning:** React applications often lack utility classes for screen-reader-only content, leading to developers skipping labels or using placeholder text as labels.
**Action:** Always check for and add a `.visually-hidden` or `.sr-only` utility class early to encourage accessible labeling without compromising visual design.

## 2026-01-19 - Playwright Transient State
**Learning:** Verifying transient UI states (like loading spinners) in Playwright requires careful network interception. Using `sync_playwright` with `time.sleep` in route handlers blocks the entire execution.
**Action:** Use manual route fulfillment (storing route objects in a list) or `async_playwright` to simulate network delays without blocking the event loop.
