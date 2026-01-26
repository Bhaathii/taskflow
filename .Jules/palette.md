## 2024-10-24 - Accessibility Patterns
**Learning:** React applications often lack utility classes for screen-reader-only content, leading to developers skipping labels or using placeholder text as labels.
**Action:** Always check for and add a `.visually-hidden` or `.sr-only` utility class early to encourage accessible labeling without compromising visual design.

## 2024-05-21 - Edit-in-Place Accessibility
**Learning:** The application uses an "Edit-in-place" pattern where text is replaced by inputs. These inputs often lack labels because the original text served as the "label".
**Action:** When implementing or fixing edit-in-place, ensure inputs have `aria-label`s describing the field (e.g., "Edit task title") since visual labels are often omitted for a cleaner UI.
