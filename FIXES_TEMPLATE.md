# Fixes Summary

**Name:** Sathish C
**Registration Number:** 73152318025
**Time Spent:** 10 hrs

---

## Bugs Fixed

### 1. Dependency management was unstable

**File:** package.json

**Explanation:**
Updated dependency configuration to pin package versions and improve build consistency. Floating versions were causing unpredictable installs across environments.

**Verification:**
- Dependencies install cleanly with no conflicts.
- Application builds and runs without errors.

---

### 2. Responsive layout broken on mobile devices

**File:** styles.css

**Explanation:**
Fixed a nested duplicate `@media (max-width: 720px)` block that was causing conflicting styles. Consolidated all mobile breakpoint rules into a single clean block. Also fixed `.hero-card` flex direction, `.metrics-grid` column layout, `.filters` stacking, `.panel` overflow, and `.modal-stats` grid for small screens.

**Verification:**
- Tested on mobile viewport (390px and below).
- No horizontal overflow on tables, cards, or forms.
- Layout stacks correctly on mobile and tablet.

---

### 3. Dashboard functionality and student management bugs

**File:** App.jsx

**Explanation:**
Fixed six separate bugs:

- **Tab navigation** — replaced assignment operator `=` with strict equality `===` in the tab condition. The `=` was silently setting `activeTab` to `'dashboard'` on every render, making other tabs unreachable.
- **Student search** — added `.toLowerCase()` and `.trim()` so searching "aarav" matches "Aarav Mehta" and trailing spaces don't break results.
- **Department filter** — fixed condition from `student.department === 'All'` to `student.department === department` so the selected filter value is actually compared.
- **Open assignments** — flipped `=== true` to `!== true` so only incomplete assignments are shown. Also wrapped in `useMemo` and sorted by due date.
- **Average progress** — changed divisor from `assignmentItems.length` to `students.length` with a zero guard to prevent `NaN` or `Infinity`.
- **Theme toggle** — moved `document.body.className` assignment into a `useEffect` dependent on `theme` so it runs after state updates, not before.

**Verification:**
- Dashboard loads without crashing.
- All three tabs are reachable via sidebar navigation.
- Student search works case-insensitively with whitespace.
- Department filter returns correct results.
- Average progress displays the correct value.

---

### 4. Theme persistence not maintained after page refresh

**File:** hooks/useLocalStorage.js

**Explanation:**
The `useEffect` was writing `initialValue` back to localStorage instead of the current `value`. This meant every theme change was discarded on refresh and the app always reverted to `'light'`. Fixed by changing the dependency and the stored value from `initialValue` to `value`.

**Verification:**
- Theme preference persists correctly after page refresh.
- No localStorage-related console errors.

---

### 5. Student table data handling issues

**File:** components/StudentTable.jsx

**Explanation:**
- Fixed progress bar to use `student.progress` instead of `student.attendance` — the bar was showing the wrong metric.
- Clamped progress value to `[0, 100]` with a `Number()` cast and fallback to `0`.
- Replaced array index keys with `student.id` to prevent React reconciliation bugs when the list is filtered or reordered.
- Added `tabIndex={0}` and `role="button"` to each row for keyboard accessibility.
- Added an empty-state message when no students match the active filters.

**Verification:**
- Progress bars reflect project progress, not attendance.
- No React key warnings in the console.
- Empty state appears correctly when filters return no results.
- Table rows are keyboard-navigable.

---

### 6. Student modal accessibility and usability issues

**File:** components/StudentModal.jsx

**Explanation:**
The modal had no way to close except the ✕ button. Added:
- ESC key listener via `useEffect` with proper cleanup on unmount.
- Backdrop `onClick={onClose}` with `e.stopPropagation()` on the inner dialog to prevent immediate close on content clicks.
- ARIA attributes for screen reader support.

**Verification:**
- Modal closes on ESC key, ✕ button, and backdrop click.
- Event listener is cleaned up correctly on unmount.

---

### 7. Mobile sidebar could not be closed easily

**File:** components/Sidebar.jsx

**Explanation:**
Added a close button inside the sidebar for mobile view. Wired the open/close state to toggle the `.open` CSS class, which controls the `translateX` transform. Navigation between tabs also closes the sidebar automatically.

**Verification:**
- Sidebar opens and closes correctly on mobile.
- Tab navigation works and sidebar dismisses after selection.

---

### 8. Assignment form validation and submission issues

**File:** components/NewAssignmentForm.jsx

**Explanation:**
Fixed three bugs:

- **updateField wiped the form** — `{ field: value }` was used instead of `{ ...form, [field]: value }`, so every keystroke replaced the entire form state with a single property.
- **Validation logic was wrong** — `&&` was used so the form only blocked submission when all three fields were empty. Changed to `||` so any missing required field blocks submission.
- **Form not reset after submit** — added `setForm(initialForm)` after a successful `onCreate(form)` call so the form returns to its empty state.

**Verification:**
- Typing in one field no longer clears others.
- Submitting with any required field missing is blocked.
- Form clears after a successful assignment creation.

---

### 9. Assignment list ordering and state update issues

**File:** components/AssignmentList.jsx

**Explanation:**
- Fixed sort comparator from `a.dueDate > b.dueDate` (returns boolean, never `-1`) to `new Date(a.dueDate) - new Date(b.dueDate)` for correct numeric comparison.
- Replaced `key={assignment.title}` with `key={assignment.id}` since titles are not guaranteed unique.
- Fixed `handleToggleAssignment` which mutated the item directly and passed the same array reference to `setAssignmentItems`. Replaced with `.map()` to return a new array and a new object at the toggled position.

**Verification:**
- Assignments sort predictably by due date.
- Completion toggle updates the UI immediately.
- No React key warnings in the console.

---

### 10. Announcement management functionality missing

**File:** components/AnnouncementPanel.jsx

**Explanation:**
Implemented announcement pinning with toggle support, pinned badge display, and correct rendering for both the dashboard preview and expanded announcement views.

**Verification:**
- Announcements can be pinned and unpinned.
- Pinned badge displays on pinned items.
- Dashboard preview and full announcement views render correctly.

---

## UI Improvements Made

- Dark mode support added for the assignment planner — panel background, card surfaces, text, form inputs, complete button, pin icon, and form messages all respond to `.theme-dark`.
- Responsive mobile sidebar with open/close controls added across Sidebar.jsx and code.css.
- Announcement pinning indicators and interactive pin button added in AnnouncementPanel.jsx.
- Assignment form validation messages and completion indicators improved in NewAssignmentForm.jsx and AssignmentList.jsx.

---

## Out-of-Scope Changes

None.

---

## Testing Performed

| Surface | What was tested |
|---|---|
| Desktop | Dashboard, student search, assignments, announcements, theme switching |
| Tablet | Responsive layout, sidebar navigation |
| Mobile | Sidebar open/close, layout stacking, tables, forms |
| Browser console | Checked — no key warnings, no uncaught errors |
| Refresh/persistence | Theme preference persists after page refresh |

---
## Screenshots
## Screenshots

### Dashboard
![Dashboard](Screenshot 2026-06-24 164154.png)

### Student Search
![Student Search](Screenshot 2026-06-24 164210.png)

### Assignments
![Assignments](Screenshot 2026-06-24 164227.png)

### Announcements
![Announcements](Screenshot 2026-06-24 164303.png)

### Mobile Sidebar
![Mobile Sidebar](Screenshot 2026-06-24 164317.png)
## Known Limitations

- Announcement pin state is not persisted after page refresh (localStorage not wired to pin toggle).
- Application uses local mock data and does not connect to a backend service.
- Student search filters only on available mock dataset fields (name, department).
