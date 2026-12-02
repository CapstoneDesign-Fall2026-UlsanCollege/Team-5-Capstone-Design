# Week 13 — Nabin Khadka Professor Feedback Response & Release Reconciliation

- **Project:** Smart Study Companion — Team 5
- **Contributor:** Nabin Khadka (`@liftupkhadka555-spec`)
- **Repository:** [CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design)
- **Date:** December 2, 2026
- **Branch:** `docs/week13-nabin-feedback-reconciliation` (branched from `origin/main` @ `719453b`)
- **Document Role:** Supporting evidence and documentation reconciliation document (not a separate weekly report).
- **Final Release Decision:** **NO-GO — Pending Live Security and Release Verification.**

---

## 1. Professor Feedback Addressed

1. **Scope discipline:** Week 13 feature additions must be clearly separated from the approved frozen MVP final-demo promise, with further feature expansion paused.
2. **Revision provenance:** Tested, merged, handoff, current `main`, and active Vercel deployed revisions must be explicitly distinguished instead of treated as identical or assumed from a live URL.
3. **Evidence boundaries:** Previously reported local builds, unit tests, PGlite checks, mocked Playwright runs, and screenshots must be labeled as historical agent-assisted/local evidence and clearly separated from personal execution and live Supabase/security proof.
4. **Live migration & release gate accuracy:** Live Supabase migration verification (`009`, `010`, `012`, `013`, `014`, `015`, and the `016` discrepancy) must be reconciled honestly with Sumit Adhikari's database verification status, and all outstanding release gates must retain accurate `PENDING`, `NOT RUN`, `UNKNOWN`, or `NO-GO` statuses.

---

## 2. Actions Taken (Documentation Only)

- **Zero code, test, migration, or configuration modifications:** No HTML, CSS, JavaScript, Python, SQL migration, RLS policy, automated test, Supabase, or Vercel configuration files were edited, and no live migration or deployment was triggered.
- Updated [`docs/week_13/weekly-report.md`](weekly-report.md) to:
  - Classify all four Week 13 enhancements as **Post-MVP** and explicitly state that further feature expansion is paused.
  - Add a **Revision Reconciliation** table distinguishing original implementation, historical tested commits, PR #91 merge commit, handoff source revision, current `main`, and `UNKNOWN` deployed Vercel SHA.
  - Label historical local/mocked verification metrics accurately and distinguish agent-assisted runs from personal execution evidence.
  - Add a reconciled **Outstanding Release Gates** table preserving team role boundaries and the **NO-GO** release gate.
  - Revise Nabin Khadka's individual contribution row without modifying teammates' rows.
- Updated [`docs/time_schedule/IMPROVEMENTS_AND_TIME_SCHEDULE_REPORT.md`](../time_schedule/IMPROVEMENTS_AND_TIME_SCHEDULE_REPORT.md) to mark all four features explicitly as **Post-MVP**, reconcile the finalized PR #91 (`f5dcc8c`) sidebar order, and clarify historical local/mocked evidence limits.
- Created this supporting reconciliation document (`docs/week_13/NABIN_PROFESSOR_FEEDBACK_RESPONSE.md`).

---

## 3. Post-MVP Feature Classification

Against the approved final-demo promise in [`docs/FINAL_ROADMAP.md`](../FINAL_ROADMAP.md) (authentication, academic hierarchy/subjects, study tasks and deadlines with `#analytics`, curated/AI quiz practice with persisted history, and two-student RLS isolation), the four Week 13 enhancements are classified as **Post-MVP**:

| Enhancement | Classification | Repository Status | Frozen MVP Gate Impact |
|---|---|---|---|
| Subject removal confirmation and rollback | **Post-MVP** | Retained in codebase (PR #89 `df712c5`) | Excluded from frozen MVP gate |
| Sidebar navigation reordering | **Post-MVP** | Retained in codebase (PR #91 `f5dcc8c` / `223ab15`) | Excluded from frozen MVP gate |
| Optional task description (1,000-char limit) | **Post-MVP** | Retained in codebase (`014_task_description.sql`, PR #89 `df712c5`) | Excluded from frozen MVP gate |
| Manual Time Schedule, recurrence and conflict handling | **Post-MVP** | Retained in codebase (`015_time_schedules.sql`, PR #89 `df712c5`) | Excluded from frozen MVP gate |

**Freeze Statement:** Further feature expansion is **paused**. Existing merged implementations are preserved in the repository, and no features were added or removed.

---

## 4. Tested, Current, and Deployed Revision Comparison

Verified via read-only Git commands (`git status`, `git branch --show-current`, `git rev-parse HEAD`, `git rev-parse origin/main`, `git log`):

| Revision Category | Exact Commit SHA | Short SHA | Date | Notes |
|---|---|---|---|---|
| Original feature implementation revision | `d7a80af3c9846d9e06b2164c5d3422d43bf8867e` / `bb866c45136880b65c5a35a5c663624a8c43a3c4` (merged via PR #89 `df712c512a5beddc7fc87029350a3e4cf323cf36`) | `d7a80af`, `bb866c4` → `df712c5` | 2026-11-26 | Initial implementation of `014`/`015` and the four post-MVP enhancements on `feature/manual-time-schedule-and-improvements`. |
| Exact revision used for historical reported local tests | `9eb04d5f62819ded317c75fdb3bd80c4cbe9ae3a` (initial 4-feature suite) & `223ab15434c74b8e1ef4c11ebdf9b3988f62c763` (sidebar reorder re-test) | `9eb04d5` / `223ab15` | 2026-11-26 | Historical local/mocked runs (`105/105` Vitest, `7/7` PGlite, `11/11` Python, `4/4` AI Quiz, `10/10` Desktop + `4/4` Mobile mocked Playwright, `12` screenshots). **Not** assigned to current `main` (`719453b`). |
| PR #91 merged revision | `f5dcc8c5d93e284c378d746a9a7a7fae327c3d1f` | `f5dcc8c` | 2026-11-26 | Merge of PR #91 (final sidebar navigation order) into `main`. |
| Handoff source revision (`HANDOFF-UI-01`) | `f5dcc8c5d93e284c378d746a9a7a7fae327c3d1f` | `f5dcc8c` | 2026-11-26 | Recorded in [`docs/week_13/HANDOFF_ROUTE.md`](HANDOFF_ROUTE.md) for Prince Karki's uncoached retrial (**Blocked — awaiting retrial**). |
| Current `main` branch revision | `719453b1a1aa6505eb7f1fa89606145edab00223` | `719453b` | 2026-12-02 | Includes PR #112–#114, PR #119 (`2e80402`), Week 13 doc updates, and PR #121 (`fead819` / `3a40804` fixing Issues #96, #97, #101). |
| Active Vercel deployed revision | `223ab15434c74b8e1ef4c11ebdf9b3988f62c763` | `223ab15` | 2026-11-26 | Verified via sanitized Vercel Dashboard screenshots ([Deployments](Evidence/vercel_deployment/vercel-deployments-production-223ab15.png), [Projects](Evidence/vercel_deployment/vercel-projects-overview-223ab15.png)): both `team-5-capstone-design.vercel.app` and `team-5-capstone-design-761v.vercel.app` deploy from personal fork `liftupkhadka555-spec/Team-5-Capstone-Design` (`main`, `Ready`, `Production`), lagging behind `origin/main` (`804d41d`). Official course org repo connection ([Issue #59](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/59)) remains **PENDING**. |

---

## 5. Previously Reported Testing Evidence and Its Limitations

The table below preserves historical reported results from commits `9eb04d5` / `223ab15` without claiming they were re-executed on current `main` (`719453b`) or against live Supabase:

| Verification | Historical Reported Result | Scope | Execution Attribution |
|---|---|---|---|
| Vite production build | PASS | Local build (`dist/`) | Agent-assisted local execution (`9eb04d5`/`223ab15`) |
| Vitest | 105/105 PASS | Local unit & mocked service testing | Agent-assisted local execution (`9eb04d5`/`223ab15`) |
| PGlite database tests | 7/7 PASS | Local PostgreSQL WASM emulation | Agent-assisted local execution (`9eb04d5`) |
| Python structure and schema tests | 11/11 PASS | Static file/schema verification | Agent-assisted local execution (`9eb04d5`/`223ab15`) |
| Python AI Quiz tests | 4/4 PASS | Static AI quiz verification | Agent-assisted local execution (`9eb04d5`/`223ab15`) |
| Desktop Playwright | 10/10 PASS | Mocked browser testing (`Desktop Chrome`) | Agent-assisted mocked execution (`223ab15`) |
| Mobile Playwright | 4/4 PASS | Mocked browser testing (`Pixel 5`) | Agent-assisted mocked execution (`223ab15`) |
| Before-and-after screenshots | 12 screenshots | Local/mocked feature evidence (`docs/time_schedule/Evidence/`) | Agent-assisted local capture (`9eb04d5`/`223ab15`) |

**Explicit Limitations:**
- Local builds, Vitest mocks, static Python checks, mocked Playwright runs, screenshots, and local PGlite WASM tests do **not** establish live Supabase Cloud behavior, live migration parity, authenticated two-student RLS enforcement (`DATA-01`), or production deployment readiness.
- Agent-assisted test runs above are explicitly distinguished from Nabin's personal manual execution evidence and from independent teammate verification (e.g., J.N. Taj Oli's personal UI checks in Issue #115, DevyanaCT's external review in Issue #118, and Sumit/Prince/Prabin's pending live database, RLS, and credentialed E2E checks).

---

## 6. Live Database Migration Verification Status

Coordinated with Sumit Adhikari (`@adronnie`) per [`SUMIT_DATABASE_VERIFICATION_REPORT.md`](SUMIT_DATABASE_VERIFICATION_REPORT.md), [`LIVE_CLOUD_MIGRATION_AND_QA_REPORT.md`](LIVE_CLOUD_MIGRATION_AND_QA_REPORT.md), and [`docs/week_12/MVP_VERIFICATION_MATRIX.md`](../week_12/MVP_VERIFICATION_MATRIX.md). No migration SQL or database-changing operation was executed during this documentation reconciliation.

| Migration Filename | Reviewed Source Commit | Database Environment | Existing Application Evidence | Actual Verification Performed | Current Result | Remaining Access / Verification Requirements |
|---|---|---|---|---|---|---|
| `supabase/migrations/009_ai_quiz_tables.sql` | `4c2ca55` (2026-11-09) | Live Supabase Cloud (`bcwwnjtmrcxggbaallon.supabase.co`) | Nov 25 live PostgREST probe returned `404 PGRST205` (not applied); not covered in Nov 30 manual SQL run | Read-only git/file & report inspection only | **PENDING** | Authorized DB owner (`@adronnie`) confirms live application & schema query proof |
| `supabase/migrations/010_complete_universities.sql` | `ec6bd38` (2026-11-10) | Live Supabase Cloud | Nov 25 live probe returned `[]` (`UNVERIFIED`); not covered in Nov 30 manual SQL run | Read-only git/file & report inspection only | **PENDING** | Authorized DB owner verifies row count & live table state in Supabase |
| `supabase/migrations/012_quiz_difficulty_and_repetition.sql` | `a1a7825` (2026-11-20) | Live Supabase Cloud | Nov 25 live probe returned `400` (`UNVERIFIED`); not covered in Nov 30 manual SQL run | Read-only git/file & report inspection only | **PENDING** | Authorized DB owner verifies live columns/constraints & schema parity |
| `supabase/migrations/013_ai_tutor.sql` | `70ef2e8` (2026-11-22) | Live Supabase Cloud | Nov 30 report records manual SQL Editor execution (`ai_tutor_*` tables); Dec 2 Sumit report marks formal migration history & independent review **Pending** | Read-only git/file & report inspection only | **PENDING** | Formal migration history reconciliation, independent review (`@adronnie`), and live `DATA-01` RLS check |
| `supabase/migrations/014_task_description.sql` | `d7a80af` (2026-11-26) | Local PGlite + Live Supabase Cloud | Local PGlite `7/7 PASS` (historical); Nov 30 report records manual SQL Editor apply & `tasks.description` query (`PASS`); Dec 2 Sumit report marks independent review & boundary checks **Pending / NOT RUN** | Read-only git/file & report inspection only | **PENDING** | Independent review (`@adronnie`), formal migration history reconciliation, and edit/length-limit verification |
| `supabase/migrations/015_time_schedules.sql` | `d7a80af` (2026-11-26) | Local PGlite + Live Supabase Cloud | Local PGlite `7/7 PASS` (historical); Nov 30 report records manual SQL Editor apply (`study_schedules`, `study_schedule_exceptions`, 8 RLS policies); Dec 2 Sumit report marks independent review **Pending** & live RLS **NOT RUN** | Read-only git/file & report inspection only | **PENDING** | Independent review (`@adronnie`), formal migration history reconciliation, and live two-account `DATA-01` RLS verification |
| `016_study_schedule_integrity.sql` *(discrepancy noted)* | **Not present on `origin/main` (`719453b`)** | Referenced in Nov 30 & Dec 2 reports only | Nov 30 and Dec 2 reports mention `016` as reported manually applied, but no `016_*.sql` file exists in `supabase/migrations/` on `origin/main` | Read-only directory & git inspection only | **BLOCKED / PENDING** | Authorized DB owner (`@adronnie`) must reconcile live schema against `origin/main` migrations before claiming `016` parity |

---

## 7. Outstanding Release Gates

| Release Gate | Owner(s) | Current Status |
|---|---|---|
| Live Supabase migration verification | Sumit Adhikari (`@adronnie`), Nabin Khadka (`@liftupkhadka555-spec`) support | **PENDING** — formal migration history & independent verification incomplete |
| Live two-account `DATA-01` RLS | Sumit Adhikari / Prince Karki / Prabin Rai | **NOT RUN** — no live authenticated cross-account proof recorded |
| Full credentialed live Playwright | Prabin Rai (`@RaiPrabin697`) / Prince Karki (`@princekark`) | **NOT RUN** — only unauth/mocked runs exist |
| Official course Vercel deployment | Nabin Khadka (`@liftupkhadka555-spec`) / Issue #59 | **PENDING** — both active projects currently deploy from personal fork `liftupkhadka555-spec/Team-5-Capstone-Design` rather than the official org repo |
| Exact deployed commit SHA | Nabin Khadka (`@liftupkhadka555-spec`) | **VERIFIED (`223ab15`, Nov 26, `Ready`, `Production`)** via Vercel Dashboard screenshots — lags behind `origin/main` (`804d41d`) |
| Independent handoff retrial (`HANDOFF-UI-01`) | Prince Karki (`@princekark`) | **PENDING / BLOCKED** — awaiting independent uncoached retrial |
| Final release readiness | All Team 5 members | **NO-GO — Pending Live Security and Release Verification.** |

---

## 8. Evidence Links

- Shared Week 13 Weekly Report: [`docs/week_13/weekly-report.md`](weekly-report.md)
- Week 13 Handoff Route (`HANDOFF-UI-01`): [`docs/week_13/HANDOFF_ROUTE.md`](HANDOFF_ROUTE.md)
- Post-MVP Feature Report: [`docs/time_schedule/IMPROVEMENTS_AND_TIME_SCHEDULE_REPORT.md`](../time_schedule/IMPROVEMENTS_AND_TIME_SCHEDULE_REPORT.md)
- Historical Feature Screenshots (12 PNGs): [`docs/time_schedule/Evidence/`](../time_schedule/Evidence/)
- Sumit's Database Verification Report: [`docs/week_13/SUMIT_DATABASE_VERIFICATION_REPORT.md`](SUMIT_DATABASE_VERIFICATION_REPORT.md)
- Live Cloud Migration & QA Report (Nov 30): [`docs/week_13/LIVE_CLOUD_MIGRATION_AND_QA_REPORT.md`](LIVE_CLOUD_MIGRATION_AND_QA_REPORT.md)
- Week 11 Deployment Verification: [`docs/week_11/DEPLOYMENT_VERIFICATION.md`](../week_11/DEPLOYMENT_VERIFICATION.md)
- Week 12 Deployment Verification: [`docs/week_12/DEPLOYMENT_VERIFICATION.md`](../week_12/DEPLOYMENT_VERIFICATION.md)
- Week 12 MVP Verification Matrix: [`docs/week_12/MVP_VERIFICATION_MATRIX.md`](../week_12/MVP_VERIFICATION_MATRIX.md)
- Week 12 `DATA-01` RLS Procedure: [`docs/week_12/DATA-01-RLS-VERIFICATION.md`](../week_12/DATA-01-RLS-VERIFICATION.md)
- Final Demo Roadmap: [`docs/FINAL_ROADMAP.md`](../FINAL_ROADMAP.md)
- AI Use & Code Ownership Audit: [`docs/week_10/AI_USE_AND_CODE_OWNERSHIP_AUDIT.md`](../week_10/AI_USE_AND_CODE_OWNERSHIP_AUDIT.md)
- Merged PR #91 (`f5dcc8c`): [PR #91](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/91)
- Official Course Deployment Tracking: [Issue #59](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/59)
- Vercel Production Deployments Screenshot (`223ab15`, Nov 26, `Ready`): [`vercel-deployments-production-223ab15.png`](Evidence/vercel_deployment/vercel-deployments-production-223ab15.png)
- Vercel Projects Overview Screenshot (`liftupkhadka555-spec` fork): [`vercel-projects-overview-223ab15.png`](Evidence/vercel_deployment/vercel-projects-overview-223ab15.png)
- Vercel Observability Live Traffic Screenshot (Last 12h: `154` requests on `team-5-capstone-design-761v`, `2` on `team-5-capstone-design`): [`vercel-observability-traffic.png`](Evidence/vercel_deployment/vercel-observability-traffic.png)

---

## 9. Remaining Blockers

1. **Live `DATA-01` Two-Account RLS (`NOT RUN`):** Requires two authorized disposable student accounts and authenticated REST/UI read, update, and delete denial evidence led by `@adronnie` / `@princekark` / `@RaiPrabin697`.
2. **Live Migration Parity & `016` Discrepancy (`PENDING` / `BLOCKED`):** Live verification of `009`, `010`, `012`, independent confirmation of `013`–`015`, and reconciliation of `016` (referenced in reports but absent from `origin/main`) remain pending authorized DB owner inspection.
3. **Official Course Vercel Deployment Provenance (`UNKNOWN`):** Requires organization GitHub App approval on [Issue #59](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/59) and authorized Vercel deployment SHA capture.
4. **Full Credentialed Live Playwright (`NOT RUN`):** Requires `@RaiPrabin697` and `@princekark` to run the 24 core cases against live credentials.
5. **Independent Handoff Retrial (`PENDING / BLOCKED`):** Awaiting `@princekark`'s uncoached execution of [`HANDOFF_ROUTE.md`](HANDOFF_ROUTE.md).

---

## 10. Final Release Decision

**NO-GO — Pending Live Security and Release Verification.**
