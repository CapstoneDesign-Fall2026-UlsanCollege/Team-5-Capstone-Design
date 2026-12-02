# Week 13 — Three Existing Bug Fixes Report (Issues #96, #97, #101)

- **Repository:** `CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design`
- **Branch:** `fix/dashboard-search-subject-selection-deadlines`
- **Base `origin/main` SHA:** `30f03b5`
- **Tested Fix Commit SHA:** `fead819`
- **Date:** December 2, 2026
- **MVP Release Decision:** Unchanged (`NO-GO` — feature freeze preserved; local/mocked verification only, no live production deployment claimed).

---

## 1. Summary of Fixed Issues

### Bug 1 — Dashboard search does not filter the dashboard
- **Issue Reference:** [#96 — Bug: Dashboard search does not filter the dashboard](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/96)
- **Root Cause:**
  1. The `#search-input` `input` event listener in `public/app.js` only called `renderTaskList()` and never re-rendered `renderUpcomingDeadlines()`.
  2. `renderUpcomingDeadlines()` ignored `searchQuery` completely.
  3. `#dashboard-deadlines-empty` lacked `.is-visible` class toggling (`.empty-state` is hidden in CSS without `.is-visible`), preventing empty-state feedback from showing when zero deadlines matched.
- **Implemented Solution:**
  - Updated `#search-input`'s `input` listener in `public/app.js` to call both `renderTaskList()` and `renderUpcomingDeadlines()`.
  - Updated `renderUpcomingDeadlines()` to pass `searchQuery.trim()` to `filterUpcomingDeadlines()` (`src/lib/date-utils.js`), performing case-insensitive partial matching on task name and subject name strictly within the eligible upcoming 7-day window.
  - Kept `#deadline-count-text` synchronized (`N matching deadline(s)` while searching, `N deadline(s) ahead` when cleared) and toggled `.is-visible` + contextual empty-state copy (`No matching deadlines` vs `No upcoming deadlines`) on `#dashboard-deadlines-empty`.
- **Before / After Evidence:**
  - Before (`30f03b5`): [bug96-dashboard-search-before.png](Evidence/three_bug_fixes/bug96-dashboard-search-before.png)
  - After (`fead819`): [bug96-dashboard-search-after.png](Evidence/three_bug_fixes/bug96-dashboard-search-after.png)

### Bug 2 — Faculty or major change silently replaces selected subjects
- **Issue Reference:** [#97 — Bug: Changing major replaces a small subject selection](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/97)
- **Root Cause:**
  1. In `initAcademicHierarchy()` (`public/app.js`), the `#academic-faculty` `change` listener unconditionally executed `selectedEnrolledSlugs.clear()`, wiping all manually selected subjects immediately.
  2. In `onAcademicHierarchyChange()` (`public/app.js`), the auto-enroll check used `selectedEnrolledSlugs.size === 0 || (!hasOverlap && selectedEnrolledSlugs.size <= 3)`, silently clearing and replacing 1–3 manually selected subjects with the new major's core courses without confirmation.
  3. `onAcademicHierarchyChange()` also mutated `currentProfile` in memory before Save was clicked.
- **Implemented Solution:**
  - Removed `selectedEnrolledSlugs.clear()` from the `#academic-faculty` `change` handler and switched its call to `onAcademicHierarchyChange(false)`.
  - Restricted automatic core-subject selection in `onAcademicHierarchyChange()` strictly to initial empty onboarding (`selectedEnrolledSlugs.size === 0`). When 1 or more subjects are already selected, existing selections are preserved across faculty and major changes; students can still optionally add the new major's core courses via the existing `Select All Core` button or remove individual subjects through the existing `#subject-remove-modal` confirmation flow.
  - Deferred `currentProfile` mutation until `saveAcademicProfileAndSubjects()` succeeds so unsaved or failed saves do not leave profile state out of sync.
- **Before / After Evidence:**
  - Before (`30f03b5`): [bug97-major-change-before.png](Evidence/three_bug_fixes/bug97-major-change-before.png)
  - After (`fead819`): [bug97-major-change-after.png](Evidence/three_bug_fixes/bug97-major-change-after.png)

### Bug 3 — Upcoming Deadlines includes old overdue tasks
- **Issue Reference:** [#101 — Bug: Next 7 days list includes old overdue tasks](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/101)
- **Root Cause:**
  - `renderUpcomingDeadlines()` in `public/app.js` filtered tasks with `!t.completed && new Date(t.deadline) <= nextWeek`, omitting both a lower bound (`>= now`) and invalid-date checks. Date-only strings (`YYYY-MM-DD`) were also parsed via `new Date(str)` (UTC midnight), risking timezone-shifted overdue classifications.
- **Implemented Solution:**
  - Added pure helpers `parseTaskDeadlineDate()` and `filterUpcomingDeadlines()` to `src/lib/date-utils.js` and synchronized identical mirrors to `public/src/lib/date-utils.js` and `Backend/lib/date-utils.js`.
  - Enforced local-date-safe parsing (date-only `YYYY-MM-DD` parsed as local end-of-day `23:59:59.999`; invalid dates return `null`), lower bound `deadline >= now`, upper bound `deadline <= end of local day (today + 7)`, exclusion of completed tasks, and chronological sorting.
  - Updated `formatDate()` and `relativeDeadline()` in `public/app.js` to use `parseTaskDeadlineDate()` for consistent local-date display, while keeping overdue tasks intact in Study Task Tracker, Dashboard overdue KPI pill, and Study Analytics.
- **Before / After Evidence:**
  - Before (`30f03b5`): [bug101-upcoming-deadlines-before.png](Evidence/three_bug_fixes/bug101-upcoming-deadlines-before.png)
  - After (`fead819`): [bug101-upcoming-deadlines-after.png](Evidence/three_bug_fixes/bug101-upcoming-deadlines-after.png)

---

## 2. Modified & Added Files

- `public/app.js` — Wired `#search-input` to `renderUpcomingDeadlines()`, switched `renderUpcomingDeadlines()` / `formatDate()` / `relativeDeadline()` to `date-utils.js` helpers with `.is-visible` empty-state toggling, and fixed faculty/major change handlers to preserve existing subject selections.
- `src/lib/date-utils.js` — Added `parseTaskDeadlineDate()` and `filterUpcomingDeadlines()`.
- `public/src/lib/date-utils.js` — Synchronized mirror of `src/lib/date-utils.js`.
- `Backend/lib/date-utils.js` — Synchronized mirror of `src/lib/date-utils.js`.
- `tests/unit/three-bug-fixes.test.js` — Added 6 unit/contract tests covering Issues `#96`, `#97`, `#101`, and mirror synchronization.
- `tests/e2e/three-bug-fixes.spec.js` — Added 5 Playwright E2E regression tests covering Issues `#96`, `#97`, `#101`, Dark/Light mode, zero console errors, save/reload persistence, failed-save handling, and empty onboarding.
- `docs/week_13/Evidence/three_bug_fixes/*.png` — 6 genuine before-and-after screenshots.
- `docs/week_13/THREE_BUG_FIX_REPORT.md` — This report.

No database migrations, schema changes, navigation changes, or UI redesigns were introduced.

---

## 3. Verification Results & Environment

- **Tested Environment:** macOS workstation, Vite `6.4.5`, Vitest `2.1.9`, Playwright (`Desktop Chrome` 1440×900 and `Mobile Chrome (Pixel 5)`), Python 3.9, tested commit `fead819` (base `origin/main` `30f03b5`).

| Check | Exact Command Executed | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| Production build | `npm run build` | Clean Vite build of all 6 HTML entry points into `dist/` | `37 modules transformed`, built in `181ms` | **PASS** |
| Unit & mirror tests | `npm test` (`vitest run --config vitest.config.js`) | All existing + 6 new bug-fix unit tests pass | `14 passed (14)` files, `111 passed (111)` tests | **PASS** |
| Python structural & AI Quiz suites | `python3 tests/run_tests.py && python3 tests/test_ai_quiz.py` | Existing automated Python checks pass | `11/11` passed + `ALL AI QUIZ TESTS PASSED!` | **PASS** |
| Playwright E2E — Three Bug Fixes (Desktop) | `./node_modules/.bin/playwright test tests/e2e/three-bug-fixes.spec.js --project="Desktop Chrome"` | All 5 E2E tests pass with zero console errors, Light & Dark mode | `5 passed (5.8s)` | **PASS** |
| Playwright E2E — Three Bug Fixes (Mobile) | `./node_modules/.bin/playwright test tests/e2e/three-bug-fixes.spec.js --project="Mobile Chrome (Pixel 5)"` | All 5 E2E tests pass on mobile viewport | `5 passed (16.0s)` | **PASS** |
| Playwright E2E — Existing UI & Schedule Regressions (Desktop) | `./node_modules/.bin/playwright test tests/e2e/improvements-schedule.spec.js tests/e2e/ui-regression-mocked.spec.js --project="Desktop Chrome"` | All 10 existing regression tests pass unaffected | `10 passed` (`4/4` schedule/improvements + `6/6` UI/quiz regressions) | **PASS** |
| Live Supabase Cloud / Production Vercel verification | N/A (live credentials and production deployment out of scope for unmerged PR branch) | Verified against live Supabase Auth/DB and live Vercel URL after approved merge | Not executed in this branch verification | **NOT RUN** |

---

## 4. Remaining Limitations

1. **Mocked Browser Backend Only:** Playwright E2E tests and before/after screenshots were executed against the local production build (`vite preview`) with mocked Supabase REST/Auth endpoints (`tests/e2e/helpers/auth.js`). They do **not** constitute live Supabase Cloud or production Vercel verification.
2. **No Automatic Issue Closure or Merge:** Issues `#96`, `#97`, and `#101` remain open pending independent review on the pull request; `main` and production deployments have not been modified.
3. **Legacy Root `app.js`:** Only `public/app.js` (the active Vite entrypoint) and the three synchronized `date-utils.js` mirrors (`src/lib/`, `public/src/lib/`, `Backend/lib/`) were updated; legacy root `app.js` was intentionally left untouched to avoid unrelated refactoring.
