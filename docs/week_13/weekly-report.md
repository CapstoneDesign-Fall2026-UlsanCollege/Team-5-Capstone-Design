# Weekly Report

**Team:** Team 5 — Smart Study Companion  
**Week:** 13  
**Date:** November 26, 2026  
**Last Updated:** December 2, 2026

**Repository:** [Team-5-Capstone-Design](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design)

**MVP Core Gate:** NO-GO — Pending Live Security and Release Verification.

**Week 13 Feature Status:** Merged into `main` through PR #91 (`f5dcc8c`). Additional AI Tutor mobile placeholder readability fix completed, verified, peer reviewed, and merged through PR #119.

## This week's goal

What did your team try to improve this week?

> Improve Smart Study Companion's usability, navigation, study task management, and manual study planning while strengthening testing evidence, documentation, and independent handoff readiness.
>
> Complete personal verification of the current application without changing the existing MVP release gate or claiming unverified live database and security results.

## What we committed to do

### Feature Development

- [x] Implement subject deselection confirmation to prevent accidental removal.
- [x] Preserve existing task and quiz history during subject deselection.
- [x] Reorder sidebar navigation for improved usability.
- [x] Keep Dashboard as the default post-login page.
- [x] Add optional Task Description / Details with a 1,000-character limit.
- [x] Support task description creation, editing, display, and search.
- [x] Implement manual Time Schedule and Study Planner.
- [x] Implement Daily and Weekly schedule views.
- [x] Implement schedule creation, editing, deletion, completion, and undo.
- [x] Implement recurring schedule functionality.
- [x] Implement schedule conflict detection and confirmation.
- [x] Support responsive Light Mode and Dark Mode layouts.
- [x] Prepare database migrations and rollback scripts for new features.
- [x] Merge Week 13 feature improvements into `main`.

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
- [ ] Complete full credentialed live Playwright verification.
- [ ] Complete live two-account DATA-01 RLS verification.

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

- [x] Prepare `014_task_description.sql` and rollback script.
- [x] Prepare `015_time_schedules.sql` and rollback script.
- [x] Verify local database constraints and RLS behavior using PGlite.
- [x] Verify local two-student data isolation.
- [x] Verify local schedule subject ownership validation.
- [x] Verify local schedule exception cascading.
- [ ] Reconcile live Supabase migration application with deployment evidence.
- [ ] Complete live database security verification.
- [ ] Confirm official course Vercel deployment and active commit SHA.
- [ ] Collect final team release sign-offs.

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
| Existing codebase area map / ownership audit | [Current AI_use-and-code-ownership-audit](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/blob/08b7099487496444714f665fae7068c196858b2e/docs/week_10/AI_USE_AND_CODE_OWNERSHIP_AUDIT.md)|
| AI Tutor placeholder readability fix | [Merged PR #119](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/119) |
| AI Tutor placeholder bug and regression results | [Issue #117](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/117) |
| Independent handoff retrial | PENDING — Reviewer results not yet recorded |
| Independent cross-team documentation and live application review | [DevyanaCT — December 2 Review, 18/18 PASS](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/118) |
| Independent cross-team peer test note | [Peer test notes](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/blob/ba2c5ae73fc7ec3a2576200da3adebd70d6dc651/docs/week_13/Peer-Test-Notes.md) |


### Testing Results Summary

| Verification | Result | Scope |
|---|---|---|
| Vite production build | PASS | Production bundle |
| Code mirror synchronization | PASS — 0 differences | Source mirrors |
| Vitest | 105/105 PASS | Unit and mocked service testing |
| PGlite database tests | 7/7 PASS | Local PostgreSQL WASM |
| Python structure and schema tests | 11/11 PASS | Static verification |
| Python AI Quiz tests | 4/4 PASS | Static verification |
| Desktop Chrome Playwright | 10/10 PASS | Mocked Supabase environment |
| Mobile Chrome Playwright | 4/4 PASS | Mocked Supabase environment |
| Feature screenshot evidence | 12 PNGs | Before-and-after verification |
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
| Live Supabase migration verification | Pending evidence reconciliation | Live cloud |
| Live credentialed Playwright | NOT RUN | Full live E2E suite |
| Live two-account DATA-01 | NOT RUN | Live RLS isolation |
| Independent UI-readability handoff retrial | PENDING | Prince Karki |
| Official deployment commit SHA | PENDING | Release verification |
| External documentation review — `DevyanaCT`-Team4 | 7/7 PASS | Independent documentation review — December 2 |
| External live application review — `DevyanaCT`-Team4 | 11/11 PASS | Independent browser testing |
| External reviewer local setup | 6 NOT RUN | Local installation and build excluded |
| External reviewer assistance | None required | Reviewer-reported |
| External reviewer production RLS verification | NOT RUN | DATA-01 remains a separate security requirement |

Local, mocked, and personal UI verification results do not replace live credentialed E2E or two-account security verification.

## Individual contribution entries — one row per student

Keep this section inside the single shared team report. Each student must enter their own row: one sentence describing the contribution and at least one evidence link.

| Student | What they did | Evidence link |
|---|---|---|
| Nabin Khadka (`liftupkhadka555-spec`) | Designed and implemented the four Week 13 feature improvements covering subject removal confirmation with Supabase rollback safety, reordered navigation, optional task descriptions, and manual Time Schedule with recurrence and conflict handling, prepared migrations and rollback scripts, authored automated tests achieving 105/105 Vitest, 7/7 PGlite, and 14/14 mocked Playwright passes, captured 12 visual evidence screenshots, and merged the feature implementation into main. | [PR #91](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/91); [Feature Report](../time_schedule/IMPROVEMENTS_AND_TIME_SCHEDULE_REPORT.md); [Evidence](../time_schedule/Evidence/); [Migration 014](../../supabase/migrations/014_task_description.sql); [Migration 015](../../supabase/migrations/015_time_schedules.sql) |
| Sumit Adhikari (`adronnie`) | Prepared the proposed AI Tutor database model and reported the dark-mode subject dropdown contrast issue, while review of the new database migrations and live two-account security verification remain pending; the proposed database model is not the schema currently used by the application. | [AI Tutor DB Model](../week_12/AI%20tutor%20DB%20model.md); [Issue #84](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/84); [Active AI Tutor Schema](../../supabase/migrations/013_ai_tutor.sql) |
| Prabin Rai (`RaiPrabin697`) | Assigned to independently review the Week 13 automated regression suites and execute live credentialed browser testing, with personal Week 13 execution evidence and results still pending confirmation. | [Previous Automation QA Report](../week_12/Prabin-Rai-Automation-Repair-Report.md); [Week 13 E2E Test Suite](../../tests/e2e/improvements-schedule.spec.js) |
| Prince Karki (`princekark`) | Assigned to independently verify live task descriptions, subject removal synchronization, Time Schedule interactions, and the unfinished UI-readability handoff retrial, with independent Week 13 results and supporting evidence still pending confirmation. | [Previous Automated QA Report](../week_12/PRINCE_KARKI_AUTOMATED_QA_REPORT.md); [Issue #115 — Independent Handoff Retrial](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/115) |
| J.N. Taj Oli (`jn-oli`) | Create and update the setup guide documentation. Personally completed mobile and desktop UI/UX verification using Chrome DevTools on an ASUS Zenbook running Windows 11, verified navigation, responsive layouts, Light and Dark Mode readability, subject deselection and cancellation, task and quiz history preservation, Time Schedule creation, editing, completion, undo, deletion, refresh persistence, and conflict dialog interactions; documented the initial schedule subject validation failure and successful retest; reported and independently fixed the AI Tutor mobile placeholder clipping bug in `public/index.html`, completed 9/9 visual regression checks covering mobile Light Mode, mobile Dark Mode, and desktop Light Mode, captured post-fix evidence, obtained peer review approval from @adronnie, and merged the fix into `main` through PR #119. Independent UI-readability handoff retrial with Prince Karki remains pending..On November 28, 2026, independently review another team's(team4) project, I completed the original independent handoff trial and reported 22/22 manual PASS results.| [Setup guide](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/blob/ba2c5ae73fc7ec3a2576200da3adebd70d6dc651/docs/week_13/Setup_guide.md); [Issue #115 — Personal Verification](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/115); [Issue #116 — Schedule Subject Validation](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/116); [Issue #117 — AI Tutor Placeholder Fix](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/117); [Merged PR #119](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/119); [Issue #214-team4](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/214) |

## Blockers or risks

| Blocker/risk | Owner | Next action |
|---|---|---|
| MVP release gate remains NO-GO | Team 5 | Complete outstanding live security and release verification before changing the release decision. |
| Live application status of migrations 009, 010, 012, 013, 014, and 015 requires evidence reconciliation | Nabin / Sumit | Record actual migration application status and supporting live database evidence. |
| Live two-account DATA-01 RLS verification remains NOT RUN | Sumit / Prince / Prabin | Verify that two separate student accounts cannot access or modify each other's data. |
| Full credentialed live Playwright verification remains NOT RUN | Prabin / Prince | Execute the required 24 core browser cases and applicable Week 13 feature tests. |
| Official course deployment and active commit SHA remain unconfirmed | Nabin | Confirm the official Vercel deployment, deployed commit, and deployment evidence through Issue #59. |
| Schedule creation initially rejected a reselected subject | Nabin / Sumit | Investigate possible enrollment synchronization behavior and perform regression testing under Issue #116. |
| AI Tutor displayed 30/30 requests despite a previously reported backend limit of 100 | Nabin / J.N. Taj Oli | Verify whether the displayed quota matches the active backend configuration and deployment. |
| Independent UI-readability handoff retrial remains incomplete | Prince / J.N. Taj Oli | Prince independently performs the retrial and records actual results and feedback in Issue #115. |
| Current codebase ownership audit link is missing from this report | Team 5 | Add the current ownership audit link and update it if responsibilities changed. |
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


## Next week's bridge task

### Week 14 — Final Verification and Presentation Readiness

- Reconcile the live Supabase migration records with actual deployment evidence.
- Complete outstanding live two-account DATA-01 RLS verification.
- Execute the required live credentialed Playwright regression tests.
- Record actual PASS, FAIL, and NOT RUN results without treating mocked tests as live verification.
- Complete Prince Karki's independent UI-readability handoff retrial.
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

**Remaining boundary:** Independent local setup, production RLS, outstanding migrations, credentialed E2E, and final release approval require separate verification.

**Bridge Goal:** Enter Week 14 with a stable demonstration build, accurate testing evidence, completed handoff verification, clearly documented limitations, and an evidence-based final release decision.
