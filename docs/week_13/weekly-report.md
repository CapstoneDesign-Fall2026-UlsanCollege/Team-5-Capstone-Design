# Weekly Report

**Team:** Team 5 — Smart Study Companion  
**Week:** 13  
**Date:** November 26, 2026  
**Last Updated:** December 2, 2026

**Repository:** [Team-5-Capstone-Design](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design)

**MVP Core Gate:** **NO-GO — Pending Live Security and Release Verification.**

**Scope Boundary & Feature Freeze:** All four Week 13 enhancements (subject removal confirmation/rollback, sidebar navigation reordering, optional task descriptions, and manual Time Schedule) are formally classified as **Post-MVP** enhancements outside the approved frozen MVP final-demo promise (`docs/FINAL_ROADMAP.md`). Their implementations remain in the codebase, **further feature expansion is paused**, and post-MVP work does not alter the frozen MVP release gate.

**Week 13 Feature Status:** Post-MVP enhancements were merged into `main` through PR #89 (`df712c5`), PR #90 (`3820ff0`), and PR #91 (`f5dcc8c`). Subsequent targeted bug fixes merged via PR #119 (`2e80402`, AI Tutor mobile placeholder) and PR #121 (`719453b`, Issues #96, #97, #101). The supplied Vercel dashboard evidence identifies `223ab15` (Nov 26) on the personal fork deployments; official course repository deployment remains pending (Issue #59).

## This week's goal

What did your team try to improve this week?

> Improve Smart Study Companion's usability, navigation, study task management, and manual study planning while strengthening testing evidence, documentation, and independent handoff readiness.
>
> Complete personal verification of the current application without changing the existing MVP release gate or claiming unverified live database and security results.

## What we committed to do

### Feature Development (Classified as Post-MVP — Feature Expansion Paused)

| Enhancement | Classification | Status |
|---|---|---|
| Subject removal confirmation and rollback | **Post-MVP** | Implemented & merged (retained in codebase; outside frozen MVP gate) |
| Sidebar navigation reordering (`Subjects & University`, `Dashboard`, `Study Tasks`, ...) | **Post-MVP** | Implemented & merged via PR #91 (`f5dcc8c`) |
| Optional task description (1,000-character limit) | **Post-MVP** | Implemented & merged; migration 014 column, optional NULL storage, persistence and 1,000-character boundary verified against Supabase on December 2; full verification remains partial. |
| Manual Time Schedule, recurrence, and conflict handling | **Post-MVP** | Implemented & merged; migration 015 tables, selected constraints, RLS configuration, schedule persistence, daily recurrence and single-occurrence exceptions verified on December 2; complete schema reconciliation and authenticated schedule RLS remain pending. |

Further feature expansion is **paused** per professor feedback; existing implementations are preserved in the repository without altering the approved frozen MVP scope.

- [x] Implement subject deselection confirmation to prevent accidental removal *(Post-MVP)*.
- [x] Preserve existing task and quiz history during subject deselection *(Post-MVP)*.
- [x] Reorder sidebar navigation for improved usability *(Post-MVP)*.
- [x] Keep Dashboard as the default post-login page.
- [x] Add optional Task Description / Details with a 1,000-character limit *(Post-MVP)*.
- [x] Support task description creation, editing, display, and search *(Post-MVP)*.
- [x] Implement manual Time Schedule and Study Planner *(Post-MVP)*.
- [x] Implement Daily and Weekly schedule views *(Post-MVP)*.
- [x] Implement schedule creation, editing, deletion, completion, and undo *(Post-MVP)*.
- [x] Implement recurring schedule functionality *(Post-MVP)*.
- [x] Implement schedule conflict detection and confirmation *(Post-MVP)*.
- [x] Support responsive Light Mode and Dark Mode layouts.
- [x] Prepare database migrations (`014`, `015`) and rollback scripts for post-MVP features.
- [x] Merge Week 13 post-MVP enhancements into `main` (PR #89 / #90 / #91).

### Revision Reconciliation (Tested vs. Merged vs. Current vs. Deployed)

| Revision Role | Exact Commit SHA | Scope & Notes |
|---|---|---|
| Original post-MVP feature implementation | `d7a80af` / `bb866c4` → PR #89 (`df712c5`) | Initial implementation of `014`/`015` and the four post-MVP enhancements on `feature/manual-time-schedule-and-improvements`. |
| Revision used for historical reported local tests | `9eb04d5` (initial suite) & `223ab15` (sidebar reorder re-run) | Exact commits where historical agent-assisted `105/105` Vitest, `7/7` PGlite, `11/11` Python, `4/4` AI Quiz, `10/10` Desktop + `4/4` Mobile mocked Playwright, and `12` screenshots were captured; **not** re-run as a full baseline on current `main`. |
| PR #91 merged revision | `f5dcc8c5d93e284c378d746a9a7a7fae327c3d1f` (`f5dcc8c`) | Merge of PR #91 (`223ab15` sidebar reordering) into `main`. |
| Handoff source revision (`HANDOFF-UI-01`) | `f5dcc8c5d93e284c378d746a9a7a7fae327c3d1f` (`f5dcc8c`) | Planned source revision in `HANDOFF_ROUTE.md` for Prince Karki's uncoached retrial (**Blocked — awaiting retrial**). |
| Main branch revision recorded on December 2 | `719453b1a1aa6505eb7f1fa89606145edab00223` (`719453b`) | Includes PR #112, #113, #114, #119 (`2e80402`), doc updates, and PR #121 (`fead819`/`3a40804` fixing Issues #96, #97, #101). |
| Issue #101 regression-tested revision | `719453b1a1aa6505eb7f1fa89606145edab00223` | December 2 agent-assisted JavaScript and simulated DOM regression — 12/12 PASS. Personal browser execution and deployed revision confirmation remain pending. |
| Active Vercel deployed revision | `223ab15434c74b8e1ef4c11ebdf9b3988f62c763` (`223ab15`, Nov 26, `Ready`, `Production`) | Verified via Vercel Dashboard screenshots ([Deployments](Evidence/vercel_deployment/vercel-deployments-production-223ab15.png), [Projects](Evidence/vercel_deployment/vercel-projects-overview-223ab15.png)): both `team-5-capstone-design.vercel.app` and `team-5-capstone-design-761v.vercel.app` deploy from personal fork `liftupkhadka555-spec/Team-5-Capstone-Design` (`main`) at `223ab15`, lagging behind `origin/main` (`804d41d`). Official course org repo connection (Issue #59) remains **PENDING**. |
| Sumit’s December 2 database review revision | `8d01230076bbcea7c2e7fa3651bafa41f6013a6e` (`8d01230`) | Personal SQL inspection, application functional testing and targeted simulated authenticated RLS testing against Supabase Production / PostgreSQL 17.11. Distinct from the deployed Vercel revision. |

### Automated Testing

- [x] Complete Vite production build verification — PASS.
- [x] Verify frontend and backend mirror synchronization — PASS, 0 differences.
- [x] Complete Vitest unit testing — 105/105 PASS.
- [x] Complete local PGlite database testing — 7/7 PASS.
- [x] Complete Python project structure and schema testing — 11/11 PASS.
- [x] Complete AI Quiz static testing — 4/4 PASS.
- [x] Complete mocked Desktop Chrome Playwright testing — 10/10 PASS.
- [x] Complete mocked Mobile Chrome Playwright testing — 4/4 PASS.
- [x] Capture 12 feature before-and-after screenshots.
- [x] Complete agent-assisted Issue #101 bounded deadline regression — 12/12 PASS on `719453b`.
- [x] Record expected date-window behavior, actual regression results, counter accuracy, and empty-state behavior.
- [x] Publish Issue #101 regression receipt and Issue #115 handoff status clarification.
- [ ] Complete Prince Karki's personal Issue #101 browser retest on an identified revision.
- [ ] Complete full credentialed live Playwright verification.
- [x] Execute targeted two-account task isolation and simulated authenticated PostgreSQL RLS tests (see Database and Release Verification).
- [ ] Complete direct authenticated API-level DATA-01 and broader private-table runtime verification.

### Personal UI/UX Verification

- [x] Verify navigation across all seven application pages.
- [x] Verify mobile responsiveness at 390 × 844 px.
- [x] Verify desktop responsiveness at 1440 × 900 px.
- [x] Verify mobile Light Mode and Dark Mode readability.
- [x] Verify subject deselection and cancellation interactions.
- [x] Verify existing task and quiz history preservation.
- [x] Verify Time Schedule creation, editing, completion, and undo.
- [x] Verify Daily View and Weekly View.
- [x] Verify schedule persistence after page refresh.
- [x] Verify schedule deletion and cancellation.
- [x] Verify schedule conflict detection.
- [x] Verify Adjust Schedule and Save Anyway interactions.
- [x] Record initial failures and successful retest results.
- [x] Publish personal UI/UX verification evidence in Issue #115.
- [x] Create separate bug issues #116 and #117.
- [x] Classify intentional floating enrollment panel behavior as not a bug.
- [x] Record personal UI/UX testing environment.
- [x] Fix AI Tutor mobile message input placeholder clipping under Issue #117.
- [x] Verify complete placeholder readability at 390 × 844 px.
- [x] Verify the AI Tutor input field in mobile Light Mode and Dark Mode.
- [x] Verify that the desktop input layout remains unaffected.
- [x] Confirm Send button visibility on mobile and desktop.
- [x] Capture post-fix mobile and desktop regression screenshots.
- [x] Submit AI Tutor placeholder fix through PR #119.
- [x] Obtain independent peer review approval from Sumit Adhikari (@adronnie).
- [x] Merge the approved fix into `main`.
- [ ] Confirm exact tested deployment commit SHA.
- [ ] Complete independent UI-readability handoff retrial with Prince Karki.

### Issue #101 — Upcoming Deadlines Regression Verification

**Issue Owner:** Prince Karki (`princekark`)  
**Verification Date:** December 2, 2026  
**Execution Method:** ChatGPT agent-assisted JavaScript and simulated DOM testing  
**Tested Source Revision:** `719453b1a1aa6505eb7f1fa89606145edab00223`  
**Environment:** Isolated JavaScript runtime, UTC, fixed simulated local clock December 2, 2026, 14:00  
**Deployed Revision:** UNKNOWN  
**Overall Result:** **12/12 PASS — within controlled regression scope**

#### Expected Behavior

The Upcoming Deadlines section should display only pending tasks whose deadlines fall between the current time and the end of the seventh upcoming calendar day, according to the implemented local-date window.

Old overdue tasks, completed tasks, invalid deadlines, and tasks outside the specified window should be excluded. The displayed deadline counter must match the number of eligible tasks. If no eligible tasks exist, the appropriate empty-state message must appear.

#### Regression Results

| Test Case | Expected Result | Actual Result | Status |
|---|---|---|---|
| Old overdue task | Excluded | Excluded | PASS |
| Task overdue earlier today | Excluded | Excluded | PASS |
| Deadline at current time | Included | Included | PASS |
| Tomorrow's pending task | Included | Included | PASS |
| Seventh-day end boundary | Included | Included | PASS |
| Deadline outside the window | Excluded | Excluded | PASS |
| Completed task | Excluded | Excluded | PASS |
| Invalid deadline | Excluded | Excluded | PASS |
| Deadline ordering and counter | Chronological rows and matching count | 3 eligible rows and 3 deadlines ahead | PASS |
| Empty deadline list | Zero rows and zero count | 0 deadlines ahead | PASS |
| Empty-state message | Correct heading and explanatory message | Correct message displayed in simulated DOM | PASS |
| Search and matching counter | Matching row and accurate count | 1 matching deadline | PASS |

**Regression Summary:** 12 PASS, 0 FAIL.

The controlled regression verified the existing deadline filtering and dashboard rendering logic. No additional application code changes or feature expansion were introduced.

**December 2 database-review observation:** Two account dashboards still displayed overdue tasks under Upcoming Deadlines. The browser build/deployed SHA was not established by these screenshots; this observation does not invalidate the controlled regression on `719453b` but requires an identified-revision browser retest. See the E26-A/E26-B screenshots in the database evidence index.

**Verification Limitations:**

- Personal browser execution by Prince Karki remains NOT RUN.
- The actual deployed Vercel revision remains UNKNOWN.
- Authenticated live application behavior, browser refresh, and Supabase persistence were not verified by this regression.
- The result does not establish complete MVP readiness.

**Evidence:** [Issue #101 — December 2 Regression Receipt](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/101#issuecomment-7335784676)

### Independent UI-Readability Handoff Retrial

**Designated Reviewer:** Prince Karki (`princekark`)  
**Route:** `HANDOFF-UI-01`  
**Status:** **BLOCKED / PERSONAL RETRIAL NOT RUN**

The written handoff procedure was inspected, but the independent Light Mode and Dark Mode subject dropdown readability checks have not been personally executed by Prince Karki.

The agent-assisted session did not have access to an authenticated browser session or private disposable account.

**Required Access and Remaining Verification:**

- Prince Karki's own browser session.
- Private disposable authenticated student account with at least one enrolled subject.
- Named application URL and tested revision.
- Independent verification of closed, open, and highlighted subject dropdown options in Light and Dark Mode.
- Actual reviewer observations, assistance received, and sanitized screenshot evidence.

No independent handoff PASS is claimed until the required personal verification is completed.

**Evidence:** [Issue #115 — Handoff Status and Required Access](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/115#issuecomment-7335785480)

### Independent Cross-Team Handoff Verification

- [x] Arrange independent documentation and live application review with `DevyanaCT` from Team 4 — CampusVibes.
- [x] Complete independent documentation review — 7/7 PASS.
- [x] Complete independent live application testing — 11/11 PASS.
- [x] Verify account registration, onboarding, Dashboard, Study Tasks, Analytics, quizzes, session persistence, themes, mobile responsiveness, and logout.
- [x] Record independent reviewer feedback and supporting screenshot evidence.
- [x] Confirm no Team 5 assistance was required.
- [x] Record local setup verification as NOT RUN — 6 checks.
- [x] Preserve automated testing and production security verification boundaries.

**Independent Reviewer:** `DevyanaCT` — Team 4  
**Review Date:** December 2, 2026  
**Review Result:** 18/18 PASS within the selected scope, 0 FAIL, 6 local setup checks NOT RUN.

**Evidence:** [Independent Reviewer Report and Screenshots](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/118)

### Database and Release Verification

**Database reviewer:** Sumit Adhikari (`@adronnie`)  
**Verification date:** December 2, 2026  
**Reviewed source commit:** `8d01230076bbcea7c2e7fa3651bafa41f6013a6e` (`main`)  
**Environment:** Windows / VS Code / PowerShell / Chrome; inspected Supabase Production, PostgreSQL 17.11, `public` schema.  
**Method:** Personal SQL metadata inspection, manual application testing and transaction-scoped simulated authenticated PostgreSQL RLS testing. Browser deployment SHA was not established by this review.

Historical local verification (unchanged attribution):

- [x] Prepare `014_task_description.sql` and rollback script.
- [x] Prepare `015_time_schedules.sql` and rollback script.
- [x] Verify local database constraints and RLS behavior using PGlite.
- [x] Verify local two-student data isolation.
- [x] Verify local schedule subject ownership validation.
- [x] Verify local schedule exception cascading.

December 2 personal database review:

- [x] Record exact source revision, migration inventory and database environment.
- [x] Investigate migration history and record missing tracking table.
- [x] Investigate migration requirements 009–015 and selected schedule integrity objects.
- [x] Verify migration 014 description column, validated length constraint, optional NULL storage, persistence and exact 1,000-character storage.
- [x] Verify migration 015 tables, selected constraints, indexes, triggers and RLS configuration.
- [x] Verify schedule creation, persistence, daily recurrence, invalid-time rejection and single-occurrence exception persistence.
- [x] Confirm original recurring schedule remains unchanged.
- [x] Inspect Study Analytics and AI Tutor database configuration and selected permissions.
- [x] Verify automatic study activity event generation after task completion.
- [x] Inspect core student data RLS policies.
- [x] Execute two-account task isolation and simulated authenticated database read/write tests.
- [x] Confirm original test records remain present and no matching unauthorized records exist.
- [x] Document failed migration requirements 009, 010 and 012.
- [ ] Reconcile migration deployment history — BLOCKED: tracking table unavailable.
- [ ] Complete migration 016 source and production schema reconciliation.
- [ ] Complete direct authenticated API-level and broader private-table RLS tests.
- [ ] Resolve required missing migration objects through an approved deployment procedure.
- [ ] Confirm official course Vercel deployment and active commit SHA.
- [ ] Collect final team release sign-offs.

#### Database Migration Verification Results

| Migration / area | Actual result | Status |
|---|---|---|
| 001–008 | Migration inventory and selected core RLS policies inspected | PARTIAL |
| 009 — AI Quiz | 0/3 expected tables found; application code references missing cloud tables and includes fallback | FAIL |
| 010 — Universities | 0/25 expected additions found; existing catalog contains 46 records | FAIL |
| 011 — Study Analytics | 3 tables, 10 validated constraints, 3 indexes, 7 functions, 2 enabled triggers, RLS and selected permissions; task completion produced one active event | PASS — Tested scope |
| 012 — Quiz Difficulty | 0/4 expected columns and 0/4 expected indexes found | FAIL |
| 013 — AI Tutor | 4 tables, 31 columns, 9 policies, 5 indexes, 2 enabled triggers and selected permission checks | PASS — Configuration scope |
| 014 — Task Description | Nullable text column, validated 1,000-character constraint, description persistence, NULL storage and exact 1,000-character storage | PARTIAL — Tested functionality passed |
| 015 — Time Schedules | 20 schedule and 18 exception columns; selected constraints, indexes, triggers and RLS; creation, daily recurrence, invalid-time rejection and exception persistence | PARTIAL — Tested functionality passed |
| 016 — Schedule Integrity | Separate source file absent from reviewed inventory; selected additional integrity objects present | PARTIAL — Source reconciliation pending |
| Core RLS | 15 policies across 5 core student tables; some conditions truncated | PASS — Inspected scope |
| Migration history | Tracking table unavailable; error 42P01 | BLOCKED |

#### DATA-01 — Two-Account Security Verification

| Test | Actual result | Status |
|---|---|---|
| Account A and B authentication (2 checks) | Both dashboards accessible | PASS |
| Account A and B task creation (2 checks) | Separate private test tasks created | PASS |
| Account A application isolation | Own task visible; other task absent from complete captured list | PASS |
| Account B application isolation | Own task visible; other task absent from visible portion; fifth task not captured | LIMITED evidence |
| Record ownership | Different student IDs and task IDs | PASS |
| Account A simulated authenticated read | Own = 1; other = 0 | PASS |
| Account B simulated authenticated read | Own = 1; other = 0 | PASS |
| Unauthorized UPDATE (B against A) | 0 affected rows | PASS |
| Unauthorized DELETE (B against A) | 0 affected rows | PASS |
| Unauthorized INSERT (B using A ownership) | RLS error 42501 | PASS — Tester-reported text |
| Final integrity | A = 1; B = 1; unauthorized update/insert markers = 0 | PASS |

**Targeted DATA-01 result:** 13 checks recorded: 11 screenshot-supported PASS results, one limited-view application observation, and one tester-reported PASS (INSERT rejection). The targeted results are consistent with task isolation, but do not establish complete end-to-end DATA-01 security. SQL tests used simulated authenticated identities; real client JWT API tests, reverse-direction unauthorized writes and broader private-table runtime tests remain NOT RUN. No missing migrations were applied; no production schema changes were made during this review.

**Detailed report:** [Database and RLS Verification Report](SUMIT_DATABASE_VERIFICATION_REPORT.md)

**Evidence:** [Database and RLS Evidence](evidence/database_rls/PACKAGE_INDEX.md)

**Release recommendation:** NO-GO pending required migration reconciliation, security and release verification.

## Evidence links

If it is not linked, it does not count.

| Evidence | Link |
|---|---|
| Week 13 feature implementation PR | [PR #91](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/91) |
| Merged feature commit | [Commit f5dcc8c](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/commit/f5dcc8c) |
| Sidebar navigation improvement | [Commit 223ab15](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/commit/223ab15) |
| Subject dropdown contrast issue | [Issue #84](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/84) |
| Personal mobile and desktop UI/UX verification | [Issue #115](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/115) |
| Schedule subject validation bug | [Issue #116](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/116) |
| AI Tutor mobile placeholder clipping bug | [Issue #117](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/117) |
| Feature implementation and testing report | [Improvements and Time Schedule Report](../time_schedule/IMPROVEMENTS_AND_TIME_SCHEDULE_REPORT.md) |
| Feature before-and-after screenshots | [Visual Evidence](../time_schedule/Evidence/) |
| Personal mobile Dark Mode evidence | [Issue #115 — Main verification report](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/115) |
| Personal mobile Light Mode evidence | [Issue #115 — Verification comments](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/115) |
| Personal desktop verification evidence | [Issue #115 — Verification comments](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/115) |
| Task description database migration | [014_task_description.sql](../../supabase/migrations/014_task_description.sql) |
| Task description rollback | [014_task_description_down.sql](../../supabase/rollbacks/014_task_description_down.sql) |
| Time Schedule database migration | [015_time_schedules.sql](../../supabase/migrations/015_time_schedules.sql) |
| Time Schedule rollback | [015_time_schedules_down.sql](../../supabase/rollbacks/015_time_schedules_down.sql) |
| Current AI Tutor database schema | [013_ai_tutor.sql](../../supabase/migrations/013_ai_tutor.sql) |
| Proposed AI Tutor database model | [AI Tutor DB Model — Proposal Only](../week_12/AI%20tutor%20DB%20model.md) |
| Local database testing | [Time Schedule DB Tests](../../tests/db/time-schedule.db.test.js) |
| Automated UI regression testing | [Improvements and Schedule E2E Tests](../../tests/e2e/improvements-schedule.spec.js) |
| Previous automation QA report | [Prabin's Week 12 QA Report](../week_12/Prabin-Rai-Automation-Repair-Report.md) |
| Previous independent QA report | [Prince's Week 12 QA Report](../week_12/PRINCE_KARKI_AUTOMATED_QA_REPORT.md) |
| Live application used for personal UI/UX testing | [Smart Study Companion](https://team-5-capstone-design-761v.vercel.app/) |
| Official deployment decision | [Issue #59](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/59) |
| Existing codebase area map / ownership audit | [Current AI Use and Code Ownership Audit](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/blob/08b7099487496444714f665fae7068c196858b2e/docs/week_10/AI_USE_AND_CODE_OWNERSHIP_AUDIT.md) |
| AI Tutor placeholder readability fix | [Merged PR #119](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/119) |
| AI Tutor placeholder bug and regression results | [Issue #117](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/117) |
| Issue #101 deadline bug | [Issue #101](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/101) |
| Issue #101 merged bug fix | [PR #121](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/121) |
| Issue #101 agent-assisted regression | [12/12 PASS — Regression Receipt](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/101#issuecomment-7335784676) |
| Issue #101 tested source revision | [Commit 719453b](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/commit/719453b1a1aa6505eb7f1fa89606145edab00223) |
| Independent handoff retrial | [Issue #115 — BLOCKED Status and Required Access](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/115#issuecomment-7335785480) |
| Independent handoff procedure | [HANDOFF_ROUTE.md](HANDOFF_ROUTE.md) |
| Independent cross-team documentation and live application review | [DevyanaCT — December 2 Review, 18/18 PASS](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/118) |
| Independent cross-team peer test note | [Peer test notes](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/blob/ba2c5ae73fc7ec3a2576200da3adebd70d6dc651/docs/week_13/Peer-Test-Notes.md) |
| Nabin's Week 13 professor feedback reconciliation | [Nabin Professor Feedback Response](NABIN_PROFESSOR_FEEDBACK_RESPONSE.md) |
| Three bug fixes report (Issues #96, #97, #101) | [Three Bug Fix Report](THREE_BUG_FIX_REPORT.md) |
| Sumit’s December 2 database verification report | [Database and RLS Verification Report](SUMIT_DATABASE_VERIFICATION_REPORT.md) |
| Sumit’s reviewed database source revision | [Reviewed commit 8d01230](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/commit/8d01230076bbcea7c2e7fa3651bafa41f6013a6e) |
| Database and RLS evidence package index | [Database and RLS Evidence](evidence/database_rls/PACKAGE_INDEX.md) |
| DATA-01 Account A simulated read | [E27-A](evidence/database_rls/E27-A_DATA01_Account_A_Read_Isolation.png) |
| DATA-01 Account B simulated read | [E27-B](evidence/database_rls/E27-B_DATA01_Account_B_Read_Isolation.png) |
| DATA-01 unauthorized UPDATE | [E27-D](evidence/database_rls/E27-D_DATA01_Update_Prevention.png) |
| DATA-01 unauthorized DELETE | [E27-C](evidence/database_rls/E27-C_DATA01_Delete_Prevention.png) |
| DATA-01 unauthorized INSERT (reported error) | [E27-E](evidence/database_rls/E27-E_DATA01_Insert_Prevention_reported.txt) |
| DATA-01 final integrity | [E27-F](evidence/database_rls/E27-F_DATA01_Final_Integrity.png) |
| Live cloud migration and QA report (Nov 30) | [Live Cloud Migration & QA Report](LIVE_CLOUD_MIGRATION_AND_QA_REPORT.md) |
| Project User Guide (with 9 screenshots) | [USER_GUIDE.md](../USER_GUIDE.md) ([Merged PR #124](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/124)) |
| Updated Project README (Week 13) | [README.md](../../README.md) ([Merged PR #123](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/123)) |
| Vercel Production Deployments proof (`223ab15`, Nov 26, `Ready`) | [vercel-deployments-production-223ab15.png](Evidence/vercel_deployment/vercel-deployments-production-223ab15.png) |
| Vercel Projects Overview proof (`liftupkhadka555-spec` fork) | [vercel-projects-overview-223ab15.png](Evidence/vercel_deployment/vercel-projects-overview-223ab15.png) |
| Vercel Observability live traffic proof (Last 12h: 154 + 2 requests) | [vercel-observability-traffic.png](Evidence/vercel_deployment/vercel-observability-traffic.png) |

### Testing Results Summary

> **Attribution & Scope Boundary:** The `105/105` Vitest, `7/7` PGlite, `11/11` Python, `4/4` AI Quiz, `10/10` Desktop + `4/4` Mobile mocked Playwright runs, and `12` before/after screenshots below are **historical reported results (agent-assisted local/mocked verification)** recorded on commits `9eb04d5`/`223ab15` (prior to `719453b`). They are distinct from personal manual execution evidence and do **not** establish live Supabase behavior, authenticated cross-account security, or production deployment readiness.
>
> The December 2 Issue #101 regression represents a separate agent-assisted controlled execution against `719453b`. It must not be counted as personal browser testing or as part of the 24 core Playwright cases.

| Verification | Result | Scope |
|---|---|---|
| Vite production build | Historical reported PASS (`9eb04d5`/`223ab15`) | Local build (agent-assisted) |
| Code mirror synchronization | Historical reported PASS — 0 differences | Local source mirrors (agent-assisted) |
| Vitest | Historical reported 105/105 PASS (`9eb04d5`/`223ab15`) | Local unit & mocked service testing (agent-assisted) |
| PGlite database tests | Historical reported 7/7 PASS (`9eb04d5`) | Local PostgreSQL WASM (not live Supabase) |
| Python structure and schema tests | Historical reported 11/11 PASS (`9eb04d5`/`223ab15`) | Static verification (agent-assisted) |
| Python AI Quiz tests | Historical reported 4/4 PASS (`9eb04d5`/`223ab15`) | Static verification (agent-assisted) |
| Desktop Chrome Playwright | Historical reported 10/10 PASS (`223ab15`) | Mocked browser testing (agent-assisted) |
| Mobile Chrome Playwright | Historical reported 4/4 PASS (`223ab15`) | Mocked browser testing (agent-assisted) |
| Feature screenshot evidence | Historical 12 PNGs (`9eb04d5`/`223ab15`) | Local/mocked feature evidence |
| Personal mobile UI/UX verification | PASS with observations | 390 × 844 px |
| Personal desktop UI/UX verification | PASS for tested scenarios | 1440 × 900 px |
| Subject deselection and cancellation | PASS | Tested interactions |
| Existing task and quiz preservation | PASS | Inspected records |
| Schedule preservation during subject removal | NOT RUN | Separate preservation scenario |
| Schedule subject validation | Initial FAIL → Retest PASS | Issue #116 |
| Time Schedule interactions | PASS | Tested manual scenarios |
| Schedule refresh persistence | PASS | Personal live UI verification |
| Schedule conflict handling | PASS | Adjust Schedule and Save Anyway |
| AI Tutor placeholder readability | Initial FAIL → Retest PASS — FIXED | Issue #117 / PR #119 |
| AI Tutor mobile Light Mode | PASS | 390 × 844 px |
| AI Tutor mobile Dark Mode | PASS | 390 × 844 px |
| AI Tutor desktop input layout regression | PASS | Desktop Light Mode |
| AI Tutor Send button visibility | PASS | Mobile and desktop |
| AI Tutor placeholder visual regression | 9/9 PASS | Manual visual verification |
| AI Tutor placeholder fix merge | MERGED | PR #119 into main |
| Issue #101 deadline filtering regression | **12/12 PASS** | Agent-assisted JavaScript and simulated DOM testing on `719453b` |
| Issue #101 deadline counter and empty-state behavior | PASS | Included in the 12 controlled regression checks |
| Issue #101 personal live browser retest | NOT RUN | Prince Karki — personal execution and identified revision required |
| Live Supabase migration verification | EXECUTED — Mixed results | Sumit, December 2, reviewed source `8d01230`; 009/010/012 FAIL, 011/013 scoped PASS, 014/015/016 PARTIAL; history BLOCKED |
| Live credentialed Playwright | NOT RUN | Full live E2E suite |
| Targeted two-account DATA-01 | 13 recorded checks: 11 screenshot-supported PASS, 1 limited-view observation, 1 tester-reported PASS | Application accounts and simulated authenticated PostgreSQL task tests |
| Direct authenticated API-level DATA-01 | NOT RUN | Real client JWT and broader private-table testing pending |
| Independent UI-readability handoff retrial | BLOCKED / NOT RUN | Prince Karki — personal retrial and required access pending |
| Official deployment commit SHA | PENDING | Release verification |
| External documentation review — `DevyanaCT`-Team4 | 7/7 PASS | Independent documentation review — December 2 |
| External live application review — `DevyanaCT`-Team4 | 11/11 PASS | Independent browser testing |
| External reviewer local setup | 6 NOT RUN | Local installation and build excluded |
| External reviewer assistance | None required | Reviewer-reported |
| External reviewer production RLS verification | NOT RUN | DATA-01 remains a separate security requirement |

Local, mocked, agent-assisted regression, and personal UI verification results do not replace live credentialed E2E or two-account security verification.

### Outstanding Release Gates (Reconciled)

| Release gate | Owner(s) | Current status |
|---|---|---|
| Live Supabase migration verification (`009`–`015`; `016` parity check) | Sumit Adhikari (`@adronnie`) / Nabin Khadka (`@liftupkhadka555-spec`) support | **EXECUTED — Mixed results; gate not satisfied.** 009/010/012 missing requirements; 011/013 scoped PASS; 014/015/016 partial; deployment history blocked. |
| Live two-account `DATA-01` RLS | Sumit Adhikari / Prince Karki / Prabin Rai | **PARTIALLY VERIFIED.** Targeted application and simulated authenticated task tests executed; direct authenticated API and broader private-table runtime verification NOT RUN. |
| Full credentialed live Playwright (24 core cases + applicable Week 13 checks) | Prabin Rai / Prince Karki | **NOT RUN** — only unauth/mocked runs recorded |
| Official course Vercel deployment (`team-5-capstone-design.vercel.app`) | Nabin Khadka (`@liftupkhadka555-spec`) / Issue #59 | **PENDING** — both active Vercel projects currently deploy from personal fork `liftupkhadka555-spec/Team-5-Capstone-Design`, not the official org repo |
| Exact deployed commit SHA | Nabin Khadka (`@liftupkhadka555-spec`) | **VERIFIED (`223ab15`, Nov 26, `Ready`, `Production`)** via Vercel Dashboard screenshots — lags behind `origin/main` (`804d41d`) |
| Independent UI-readability handoff retrial (`HANDOFF-UI-01`) | Prince Karki (`@princekark`) | **BLOCKED / NOT RUN** — independent personal execution and required access remain pending |
| Final release readiness | All Team 5 members | **NO-GO — Pending Live Security and Release Verification.** |

## Individual contribution entries — one row per student

Keep this section inside the single shared team report. Each student must enter their own row: one sentence describing the contribution and at least one evidence link.

| Student | What they did | Evidence link |
|---|---|---|
| Nabin Khadka (`liftupkhadka555-spec`) | Implemented four **post-MVP** enhancements (subject removal confirmation with rollback safety, sidebar navigation reordering, optional task descriptions, and manual Time Schedule with recurrence/conflict handling) merged via PRs #89–#91 (`f5dcc8c`) with historical agent-assisted local verification (`105/105` Vitest, `7/7` PGlite, `14/14` mocked Playwright, `12` screenshots on `9eb04d5`/`223ab15`), completed Week 13 documentation reconciliation separating post-MVP scope from the frozen MVP, documented verified Vercel Production deployment provenance (`223ab15`, Nov 26, `Ready`, from personal fork `liftupkhadka555-spec/Team-5-Capstone-Design` — lagging behind `origin/main` `804d41d` while org repo approval on Issue #59 remains pending), documented pending live migration parity (`009`–`015`/`016`), preserved the **NO-GO** release gate, updated the project `README.md` for Week 13 (PR #123), and created the beginner-friendly `docs/USER_GUIDE.md` with 9 application screenshots (PR #124). | [Vercel Deployments Proof](Evidence/vercel_deployment/vercel-deployments-production-223ab15.png); [Vercel Projects Proof](Evidence/vercel_deployment/vercel-projects-overview-223ab15.png); [User Guide](../USER_GUIDE.md); [PR #124](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/124); [README.md](../../README.md); [PR #123](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/123); [Feedback Response](NABIN_PROFESSOR_FEEDBACK_RESPONSE.md); [PR #91](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/91); [Feature Report](../time_schedule/IMPROVEMENTS_AND_TIME_SCHEDULE_REPORT.md); [Evidence](../time_schedule/Evidence/); [Migration 014](../../supabase/migrations/014_task_description.sql); [Migration 015](../../supabase/migrations/015_time_schedules.sql); [Issue #59](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/59) |
| Sumit Adhikari (`adronnie`) | Prepared the proposed AI Tutor database model, reported the dark-mode subject dropdown contrast issue and personally executed December 2 database and RLS verification on `8d01230076bbcea7c2e7fa3651bafa41f6013a6e` against Supabase Production / PostgreSQL 17.11, documenting missing requirements in 009/010/012, scoped PASS results for 011/013, tested task description and schedule functionality in 014/015, partial 016 reconciliation, blocked migration history and 13 targeted DATA-01 checks (11 screenshot-supported PASS, one limited-view observation and one tester-reported PASS), with direct authenticated API testing still NOT RUN and MVP release remaining NO-GO. | [DATABASE_RLS_VERIFICATION_REPORT](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/blob/23b25a12143237c31c7faaaa916cad542c493fd7/docs/week_13/DATABASE_RLS_VERIFICATION_REPORT.md); [Database and RLS Evidence](evidence/database_rls/PACKAGE_INDEX.md); [Reviewed commit 8d01230](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/commit/8d01230076bbcea7c2e7fa3651bafa41f6013a6e); [AI Tutor DB Model](../week_12/AI%20tutor%20DB%20model.md); [Issue #84](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/84); [Active AI Tutor Schema](../../supabase/migrations/013_ai_tutor.sql) |
| Prabin Rai (`RaiPrabin697`) | Assigned to independently review the Week 13 automated regression suites and execute live credentialed browser testing, with personal Week 13 execution evidence and results still pending confirmation. | [Previous Automation QA Report](../week_12/Prabin-Rai-Automation-Repair-Report.md); [Week 13 E2E Test Suite](../../tests/e2e/improvements-schedule.spec.js) |
| Prince Karki (`princekark`) | Reported Issue #101 concerning old overdue tasks incorrectly appearing in Upcoming Deadlines; on December 2, 2026, ChatGPT executed an agent-assisted bounded JavaScript and simulated DOM regression against source revision `719453b1a1aa6505eb7f1fa89606145edab00223`, achieving **12/12 PASS** for date-window boundaries, overdue and completed task exclusion, ordering, counter accuracy, and empty-state behavior, while personal live browser verification, deployment SHA confirmation, assigned task description, subject removal synchronization, and Time Schedule checks remain pending, and the independent UI-readability handoff retrial remains **BLOCKED / NOT RUN** pending personal execution using a private disposable account and browser; no additional application code changes or feature expansion were introduced, and the MVP release status remains **NO-GO**. | [Issue #101 — Regression Results](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/101#issuecomment-7335784676); [Issue #115 — Handoff Status](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/115#issuecomment-7335785480); [Tested Revision](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/commit/719453b1a1aa6505eb7f1fa89606145edab00223); [Previous Automated QA Report](../week_12/PRINCE_KARKI_AUTOMATED_QA_REPORT.md) |
| J.N. Taj Oli (`jn-oli`) | Create and update the setup guide documentation. Personally completed mobile and desktop UI/UX verification using Chrome DevTools on an ASUS Zenbook running Windows 11, verified navigation, responsive layouts, Light and Dark Mode readability, subject deselection and cancellation, task and quiz history preservation, Time Schedule creation, editing, completion, undo, deletion, refresh persistence, and conflict dialog interactions; documented the initial schedule subject validation failure and successful retest; reported and independently fixed the AI Tutor mobile placeholder clipping bug in `public/index.html`, completed 9/9 visual regression checks covering mobile Light Mode, mobile Dark Mode, and desktop Light Mode, captured post-fix evidence, obtained peer review approval from @adronnie, and merged the fix into `main` through PR #119. Independent UI-readability handoff retrial with Prince Karki remains pending. On November 28, 2026, independently reviewed another team's (Team 4) project, completed the original independent handoff trial and reported 22/22 manual PASS results. | [Setup guide](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/blob/ba2c5ae73fc7ec3a2576200da3adebd70d6dc651/docs/week_13/Setup_guide.md); [Issue #115 — Personal Verification](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/115); [Issue #116 — Schedule Subject Validation](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/116); [Issue #117 — AI Tutor Placeholder Fix](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/117); [Merged PR #119](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/119); [Issue #214 — Team 4](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/214) |

## Blockers or risks

| Blocker/risk | Owner | Next action |
|---|---|---|
| MVP release gate remains NO-GO | Team 5 | Complete outstanding live security and release verification before changing the release decision. |
| Migration 009 expected AI Quiz tables missing | Nabin / Sumit | Confirm cloud AI Quiz requirements and obtain approval before remediation and retest. |
| Migration 010 expected catalog additions missing (25/25) | Nabin / Sumit | Reconcile frontend catalog and obtain approval before remediation. |
| Migration 012 expected columns and indexes missing | Nabin / Sumit | Reconcile numbering and deployment requirements before approved remediation. |
| Migration history unavailable; 016 source reconciliation incomplete | Nabin / Sumit | Reconcile actual deployment records and additional schedule integrity objects. |
| Full DATA-01 security verification incomplete | Sumit / Prince / Prabin | Complete direct authenticated API tests and broader private-table runtime coverage; targeted simulated task tests already executed. |
| Full credentialed live Playwright verification remains NOT RUN | Prabin / Prince | Execute the required 24 core browser cases and applicable Week 13 feature tests. |
| Official course deployment and active commit SHA remain unconfirmed | Nabin | Confirm the official Vercel deployment, deployed commit, and deployment evidence through Issue #59. |
| Schedule creation initially rejected a reselected subject | Nabin / Sumit | Investigate possible enrollment synchronization behavior and perform regression testing under Issue #116. |
| AI Tutor displayed 30/30 requests despite a previously reported backend limit of 100 | Nabin / J.N. Taj Oli | Verify whether the displayed quota matches the active backend configuration and deployment. |
| Issue #101 personal browser regression remains NOT RUN | Prince | Retest the expected deadline window, actual displayed rows, deadline counter, empty state, and refresh behavior on an identified revision. Publish actual personal results and sanitized evidence in Issue #101. |
| Independent UI-readability handoff retrial remains BLOCKED / NOT RUN | Prince / J.N. Taj Oli | Provide the required private disposable account and browser access. Prince independently follows `HANDOFF-UI-01` and records actual results, feedback, assistance, and evidence in Issue #115. |
| Codebase ownership audit currency requires confirmation | Team 5 | Confirm that the ownership audit linked in this report reflects current responsibilities and update it if needed. |
| Final release sign-offs remain pending | All Team 5 members | Record final team approval after required verification is completed. |

## Decision record

Record only decisions that change scope, approach, ownership, or the next plan.

| Decision | Why we chose it | Owner | Evidence / Issue link |
|---|---|---|---|
| Introduce subject deselection confirmation | Prevent accidental subject removal and preserve existing student records. | Nabin | [PR #91](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/91) |
| Reorder sidebar navigation while retaining Dashboard as the default post-login route | Improve the academic workflow without changing the internal quiz experience. | Nabin | [Commit 223ab15](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/commit/223ab15) |
| Make task descriptions optional with a 1,000-character limit | Allow students to record additional task information without making task creation unnecessarily complicated. | Nabin | [Migration 014](../../supabase/migrations/014_task_description.sql) |
| Implement manual Time Schedule with recurring activities and conflict warnings | Support personal study planning while allowing students to decide whether overlapping activities are acceptable. | Nabin | [Time Schedule Report](../time_schedule/IMPROVEMENTS_AND_TIME_SCHEDULE_REPORT.md) |
| Retain the floating Save & Continue to Dashboard panel | The floating panel intentionally provides continuous access to the enrollment save action and no functional failure was confirmed. | J.N. Taj Oli | [Issue #115](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/115) |
| Track confirmed bugs in separate issues | Preserve the personal verification record while assigning confirmed defects their own investigation and regression testing requirements. | J.N. Taj Oli | [Issue #116](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/116); [Issue #117](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/117) |
| Keep personal verification and independent handoff retrial separate | Personal testing does not replace independent reviewer evidence. | J.N. Taj Oli / Prince | [Issue #115](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/115) |
| Retain the active AI Tutor schema instead of treating the proposed model as deployed | Avoid incorrectly claiming that an unapplied database proposal is part of the live application. | Sumit / Nabin | [Active AI Tutor Migration](../../supabase/migrations/013_ai_tutor.sql); [Proposed Model](../week_12/AI%20tutor%20DB%20model.md) |
| Preserve the Week 12 MVP NO-GO decision | Passing local, mocked, and personal UI tests does not establish live security or unconditional release readiness. | Team 5 | [Issue #59](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/59) |
| Keep Week 13 enhancements separate from the frozen MVP release gate | Avoid expanding the original MVP promise or claiming release readiness based on post-MVP improvements. | Team 5 | [Week 13 Feature PR #91](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/91) |
| Resolve AI Tutor mobile placeholder clipping through a focused frontend fix | Improve placeholder readability without negatively affecting the desktop input layout or introducing unnecessary feature changes. | J.N. Taj Oli | [Issue #117](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/117); [PR #119](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/119) |
| Require peer review and responsive regression verification before merging the AI Tutor fix | Confirm that the visual issue is resolved on mobile and desktop and that unrelated local commits are excluded from the pull request. | J.N. Taj Oli / Sumit | [Merged PR #119](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/119) |
| Keep Issue #101 regression separate from feature expansion | Verify the existing deadline bug fix without introducing additional features or unrelated application changes. | Prince | [Issue #101 — Regression Receipt](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/101#issuecomment-7335784676) |
| Distinguish agent-assisted regression from personal browser verification | The 12/12 controlled checks establish source-level filtering and simulated rendering behavior only; personal live execution remains pending. | Prince | [Issue #101](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/101#issuecomment-7335784676) |
| Retain independent handoff retrial as BLOCKED until personally executed | Do not claim an independent PASS without actual reviewer execution, required access, and evidence. | Prince / J.N. Taj Oli | [Issue #115 — Status Clarification](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/115#issuecomment-7335785480) |
| Preserve executed database findings without unapproved production changes | Missing migration requirements and scoped RLS results must remain distinct from release approval. | Sumit / Team 5 | [Database and RLS Verification Report](SUMIT_DATABASE_VERIFICATION_REPORT.md); [Database and RLS Evidence](evidence/database_rls/PACKAGE_INDEX.md) |

## Next week's bridge task

### Week 14 — Final Verification and Presentation Readiness

- Resolve or formally reconcile missing migration requirements in 009, 010 and 012.
- Reconcile migration deployment history and migration 016 source/production differences.
- Complete direct authenticated API-level DATA-01 and broader private-table runtime security tests.
- Execute the required live credentialed Playwright regression tests.
- Record actual PASS, FAIL, and NOT RUN results without treating mocked tests as live verification.
- Complete Prince Karki's personal Issue #101 browser retest on an identified revision.
- Verify the Issue #101 date window, displayed deadline rows, counter, empty-state behavior, and refresh results.
- Complete Prince Karki's independent UI-readability handoff retrial when required access is available.
- Record independent reviewer feedback and any assistance required.
- Investigate the schedule subject validation error in Issue #116.
- Verify the active AI Tutor request quota configuration.
- Confirm the official course Vercel deployment and exact tested commit SHA.
- Finalize README, Setup Guide, Architecture Sketch, and codebase ownership audit.
- Verify final handoff documentation and evidence links.
- Prepare the final presentation and application demonstration.
- Complete the final team demonstration rehearsal.
- Record the final team MVP approval decision based on actual verification results.
- Avoid introducing unnecessary new features before the final presentation.

### Completed Week 13 Independent Handoff

- [x] Independent external documentation review — 7/7 PASS.
- [x] Independent external live application verification — 11/11 PASS.
- [x] Independent reviewer feedback and screenshot evidence recorded.
- [x] No direct assistance required from Team 5.
- [x] Local setup limitation explicitly recorded — 6 NOT RUN.

**Reviewer:** `DevyanaCT` — Team 4  
**Completed:** December 2, 2026  
**Evidence:** [Independent Review Issue](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/118)

**Remaining boundary:** Independent local setup, Prince Karki's personal UI-readability handoff retrial, production RLS, outstanding migrations, credentialed E2E, and final release approval require separate verification.

**Bridge Goal:** Enter Week 14 with a stable demonstration build, accurate testing evidence, completed handoff verification, clearly documented limitations, and an evidence-based final release decision.

**Overall Week 13 Status:** Post-MVP implementation and documented verification activities completed within recorded scopes; Issue #101 agent-assisted regression completed with 12/12 PASS; Sumit executed database migration and targeted DATA-01 verification on December 2, with mixed migration results and 13 targeted task checks recorded. Personal browser retesting, independent handoff retrial, full authenticated security testing, migration reconciliation and final release approval remain outstanding.

**Final MVP Release Decision: NO-GO — Pending Live Security and Release Verification.**
