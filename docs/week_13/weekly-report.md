# Weekly Report

**Team:** Team 5 — Smart Study Companion  
**Week:** 13  
**Date:** November 26, 2026  
**Repository:** [Team-5-Capstone-Design](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design)  
**Code on `main`:** merged from `feature/manual-time-schedule-and-improvements` in pull request #91 (`f5dcc8c`); sidebar order is commit `223ab15`  
**MVP Core Gate (`main`):** **NO-GO — Pending Live Security and Release Verification** (preserved unchanged from Week 12)  
**Week 13 code status:** In the repository on `main`. **Live Supabase migrations (`014`, `015`) and live 2-account E2E remain `NOT RUN`.**

---

## 1. This Week's Goal

Following the Week 12 bridge plan, Week 13 delivered the post-MVP usability and planning enhancements. That code is on `main` through pull request #91. The Week 12 release gate stays NO-GO, and live database checks stay not run:

1. Protect students against accidental subject deselection with an accessible confirmation dialog and Supabase rollback safety.
2. Reorder sidebar navigation so **Subjects & University** sits first, **Dashboard** stays second and remains the default post-login route, and **Study Tasks** sits third. **Time Schedule** sits between **Quiz Practice & Results** and **AI Tutor**. Quiz internals stay unchanged.
3. Support optional multiline **Task Description / Details** (up to 1,000 characters) across forms, task cards, search, and Supabase schema (`014`).
4. Deliver a manual **Time Schedule & Study Planner** (`015`) with Daily & Weekly views, overview stats, recurring schedules, overlap conflict warnings, single-occurrence vs full-series actions, completion/undo, and full responsive Light/Dark support.

---

## 2. Work Completed

### Feature 1 — Subject Deselection Confirmation Dialog (`public/index.html`, `public/app.js`, `src/services/subjects.js`)
- Kept selecting unselected subject cards immediate (`aria-checked="true"`).
- Triggered accessible modal `#subject-remove-modal` (`Remove Subject?`) whenever clicking or pressing `Enter`/`Space` on an already-selected card, explaining clearly that existing study tasks, quiz history, and progress will not be deleted.
- Added keyboard `Escape` / backdrop / Close dismissal, `Tab`/`Shift+Tab` focus trapping, focus return to the re-rendered card, double-click prevention (`Removing...`), Supabase synchronization via `saveStudentSubjects`, and automatic selection rollback with an error toast on save failure.

### Feature 2 — Reordered Sidebar Navigation (`public/index.html`, `public/app.js`)
- Reordered `.side-nav` identically for desktop and the mobile drawer. Dashboard remains the default post-login route. Unfinished onboarding opens Subjects.
  1. `Subjects & University` (`#subjects`)
  2. `Dashboard` (`#dashboard` — default post-login route)
  3. `Study Tasks` (`#tasks`)
  4. `Study Analytics` (`#analytics`)
  5. `Quiz Practice & Results` (`#quiz` — internal quiz experience unchanged)
  6. `Time Schedule` (`#schedule`)
  7. `AI Tutor` (`#ai-tutor`)

### Feature 3 — Optional Task Description / Details (`014_task_description.sql`, `src/services/tasks.js`, `public/index.html`, `public/app.js`)
- Added optional multiline `<textarea>` labeled `Task Description / Details` (`maxlength="1000"`, placeholder, live `0 / 1000` counter) to both `#task-form` and Quick Add `#create-task-form`.
- Safely rendered escaped multiline notes inside `.task-copy` with a `Show more` / `Show less` clamp toggle on long entries, full search matching, editing/clearing support, and missing-column backward compatibility.

### Feature 4 — Manual Time Schedule & Study Planner (`015_time_schedules.sql`, `src/lib/time-schedule.js`, `src/services/schedules.js`, `src/time-schedule-ui.js`, `public/time-schedule.css`)
- Built Daily Summary metrics (`Today's Activities`, `Planned Study Time Today`, `Completed Today`, `Upcoming Session`), **Daily View** (chronological timeline + current/upcoming highlight), **Weekly View** (Mon–Sun desktop grid + prev/next week + `Today` button + mobile stacked layout), and encouraging empty state (`Your schedule is empty` + `Add Schedule` button).
- Implemented manual creation/editing across all 8 required activity types (`Study Session`, `Assignment`, `Exam Preparation`, `Quiz Practice`, `Revision`, `Break`, `Personal Activity`, `Other`) and 4 repeat modes (`Does not repeat`, `Every day`, `Every week`, `Selected weekdays` + optional repeat end date).
- Added overlap conflict detection (`#schedule-conflict-modal` letting the student adjust or save anyway without overwriting), completion/undo toggling, and recurring single-occurrence vs entire-series edit & delete flows (`study_schedule_exceptions`).

---

## 3. Database & Security Verification

- **Added SQL Migrations & Rollbacks (mirrored to `Backend/supabase/migrations/`):**
  - [`014_task_description.sql`](../../supabase/migrations/014_task_description.sql) / [`014_task_description_down.sql`](../../supabase/rollbacks/014_task_description_down.sql) — nullable `tasks.description`, `<= 1000` check constraint, inherits `tasks` per-student RLS.
  - [`015_time_schedules.sql`](../../supabase/migrations/015_time_schedules.sql) / [`015_time_schedules_down.sql`](../../supabase/rollbacks/015_time_schedules_down.sql) — `study_schedules`, `study_schedule_exceptions`, qualified `study_schedules.subject_id` enrollment validation via RLS & helper functions, historical subject preservation on updates, `end_time > start_time`, `updated_at` triggers, and `anon` revocation.
- **PGlite Local PostgreSQL WASM (`tests/db/time-schedule.db.test.js` + `ai-tutor.db.test.js`):** **7 / 7 PASS** covering idempotency, 2-student RLS isolation, unowned subject blocking, constraint enforcement, exception cascading, and clean rollbacks.
- **Live Cloud Supabase Application:** **NOT RUN** (migrations `009`, `010`, `012`, `013`, `014`, `015` and `DATA-01` 2-account live checks remain open on live Supabase).
- **AI Tutor schema the app uses:** `supabase/migrations/013_ai_tutor.sql` (`ai_tutor_conversations`, `ai_tutor_messages`, `ai_tutor_learning_sessions`, `ai_tutor_usage_quotas`). Sumit's proposed model in `docs/week_12/AI tutor DB model.md` (`ai_conversations`, `ai_messages`, `ai_usage_quotas`, `ai_saved_notes`) is a separate proposal and is **not applied**. A clean database starts with `supabase/setup_all.sql` (`001`–`010`), then `011_study_streak_analytics.sql`, `012_quiz_difficulty_and_repetition.sql`, `013_ai_tutor.sql`, `014_task_description.sql`, and `015_time_schedules.sql`. Live application of the pending migrations is still **NOT RUN**.

---

## 4. Automated & Visual Testing Summary

| Check | Outcome | Scope / Notes |
|---|---|---|
| `npm run build` | **PASS** (`172ms`) | Multi-entry Vite production bundle |
| Mirror diff (`src` ↔ `public/src` ↔ `Backend`) | **PASS** (`0` diffs) | All frontend/backend mirrors synchronized |
| `npx vitest run` | **105 / 105 PASS** (`13` files) | Pure schedule engine, task validation, & service unit checks (mocked `supabase.js`) |
| `node --test tests/db/ai-tutor.db.test.js tests/db/time-schedule.db.test.js` | **7 / 7 PASS** | Real local Postgres WASM RLS, constraints, & rollbacks |
| `python3 tests/run_tests.py` & `tests/test_ai_quiz.py` | **11 / 11** + **4 / 4 PASS** | Project structure, schema, & AI quiz static checks |
| Playwright `Desktop Chrome` (`ui-regression-mocked.spec.js` + `improvements-schedule.spec.js`) | **10 / 10 PASS** | Non-cloud mocked Supabase routes across Desktop + 7 responsive viewports |
| Playwright `Mobile Chrome (Pixel 5)` (`improvements-schedule.spec.js`) | **4 / 4 PASS** | Mobile drawer nav, modals, Time Schedule Light/Dark overflow |
| Visual Before/After Evidence | **12 PNGs verified** | Saved in [`docs/time_schedule/Evidence/`](../time_schedule/Evidence/) |
| Live Credentialed Supabase E2E (`auth`, `onboarding`, `tasks`, `rls-isolation`) & Live `e2e_runner.py` HTTP probe | **NOT RUN** | Sandbox network blocked / awaiting team live deployment |

---

## 5. Week 13 Individual Contributions — One Row per Member

| Member | GitHub login | What they did in Week 13 | Evidence links | Verification status |
|---|---|---|---|---|
| **Nabin Khadka** | `liftupkhadka555-spec` | Designed and implemented all 4 Week 13 feature enhancements on branch `feature/manual-time-schedule-and-improvements`: custom Subject Removal Confirmation modal (`#subject-remove-modal`) with Supabase sync & error rollback; reordered sidebar navigation (`Subjects & University` first, `Dashboard` second as the default post-login route, `Study Tasks` third, `Quiz Practice & Results` fifth, `Time Schedule` between Quiz and `AI Tutor`, quiz internals unchanged); optional 1,000-char `Task Description / Details` (`014` SQL migration + rollback, UI forms, escaped multiline rendering & search); and manual `Time Schedule` planner (`015` SQL migration + rollback, pure recurrence/conflict engine `time-schedule.js`, service CRUD `schedules.js`, Daily/Weekly/mobile UI `time-schedule-ui.js`). Authored Vitest (`105/105`), PGlite PostgreSQL WASM (`7/7`), and mocked Playwright Desktop/Mobile suites (`14/14`), captured 12 before/after screenshots, and authored Week 13 + feature reports (`docs/week_13/`, `docs/time_schedule/`). | Branch `feature/manual-time-schedule-and-improvements` (`d7a80af`, `bb866c4`, `9eb04d5`, `647acee`); [Report](../time_schedule/IMPROVEMENTS_AND_TIME_SCHEDULE_REPORT.md); [Evidence](../time_schedule/Evidence/); [`014`](../../supabase/migrations/014_task_description.sql); [`015`](../../supabase/migrations/015_time_schedules.sql); [`time-schedule.db.test.js`](../../tests/db/time-schedule.db.test.js); [`improvements-schedule.spec.js`](../../tests/e2e/improvements-schedule.spec.js) | **Local tests & screenshots verified (`PASS`); PR review & live Supabase deploy pending** |
| **Sumit Adhikari** | `adronnie` | Wrote the proposed AI Tutor PostgreSQL model for the `013` slot. That model is **not applied** and is not the schema the app uses. The app uses `supabase/migrations/013_ai_tutor.sql`. Live migrations `009`, `010`, `012`, `013`, `014`, and `015`, and two-account `DATA-01`, remain **NOT RUN**. **Reporter** of Issue #84: tested Add a Study Task in light and dark mode, found the dark-mode subject dropdown contrast problem, and opened the issue. **Implemented by:** Nabin Khadka. Week 13 review of `014` and `015` is still pending. | [`AI tutor DB model`](../week_12/AI%20tutor%20DB%20model.md); [Issue #84](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/84); [`013_ai_tutor.sql`](../../supabase/migrations/013_ai_tutor.sql); [`014`](../../supabase/migrations/014_task_description.sql); [`015`](../../supabase/migrations/015_time_schedules.sql) | **PENDING** |
| **Prabin Rai** | `RaiPrabin697` | Automation QA reviewer target for new Vitest, PGlite, and Playwright E2E regression suites (`improvements-schedule.spec.js`) and live credentialed E2E execution. | [`docs/week_12/Prabin-Rai-Automation-Repair-Report.md`](../week_12/Prabin-Rai-Automation-Repair-Report.md) | **PENDING** |
| **Prince Karki** | `princekark` | Independent QA verification target for live credentialed Task Descriptions, Subject Removal sync, and Time Schedule E2E flows. | [`docs/week_12/PRINCE_KARKI_AUTOMATED_QA_REPORT.md`](../week_12/PRINCE_KARKI_AUTOMATED_QA_REPORT.md) | **PENDING** |
| J.N. Taj Oli (`jn-oli`) | Personally performed mobile and desktop UI/UX verification using Chrome DevTools at 390 × 844 px and 1440 × 900 px. Verified navigation, Dark and Light Mode readability, subject deselection and cancellation, task and quiz data preservation, Time Schedule creation, editing, completion, undo, deletion, refresh persistence, and conflict dialog interactions. Recorded the initial subject validation failure, successful retest, and remaining UI observations. Testing evidence published. Independent handoff retrial remains pending. | [Issue #115 — Verification and Evidence](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/115) |

---

## 6. Open Blockers, Risks & Bridge Tasks Before Merging to `main`

| Action Item | Owner | Current Status |
|---|---|---|
| Week 13 feature code on `main` (pull request #91, `f5dcc8c`). Week 12 release gate stays NO-GO | Team 5 | **MERGED** |
| Apply migrations (`009`, `010`, `012`, `013`, `014`, `015`) in order on live Supabase after admin authorization | Nabin / Sumit | **NOT RUN** |
| Run live 2-account `DATA-01` RLS verification covering `tasks.description`, `study_schedules`, and `study_schedule_exceptions` | Sumit / Prince / Prabin | **NOT RUN** |
| Execute full credentialed Playwright live run (`24` core + Week 13 feature specs) + manual Desktop/Mobile Light/Dark spot-check | Prabin / Prince / J.N. Taj | **NOT RUN** |
| Update official course Vercel deployment & verify active commit SHA (`Issue #59`) + collect `5/5` sign-offs | Nabin / All Team 5 | **BLOCKED / PENDING** |
