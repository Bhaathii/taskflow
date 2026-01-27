## 2024-10-24 - Accessibility Patterns
**Learning:** React applications often lack utility classes for screen-reader-only content, leading to developers skipping labels or using placeholder text as labels.
**Action:** Always check for and add a `.visually-hidden` or `.sr-only` utility class early to encourage accessible labeling without compromising visual design.

## 2024-10-24 - Interactive Widget Focus
**Learning:** Icon-only buttons in interactive widgets (like Chatbots) are a frequent accessibility blindspot. Adding `autoFocus` to the primary input upon opening such widgets significantly improves keyboard usability.
**Action:** When auditing interactive overlays/modals, check for focus management immediately after opening.
