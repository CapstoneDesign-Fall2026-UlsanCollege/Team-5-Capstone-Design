# Smart Study Companion

**Plan your study. Track the work. See what is verified.**

Smart Study Companion helps university students organize subjects, study tasks, deadlines, quizzes, and progress in one browser-based workspace. Team 5 is building a vanilla JavaScript frontend with Supabase Auth and PostgreSQL services. The repository also retains a separate Local Preview path for development; a working screen alone does not establish that data reached Supabase.

[![Open app](https://img.shields.io/badge/Open_app-0F766E?style=for-the-badge)](https://capstonedesign-fall2026-ulsancollege.github.io/Team-5-Capstone-Design/public/index.html) [![Week 13 Handoff](https://img.shields.io/badge/Week_13_Handoff-C2410C?style=for-the-badge)](docs/week_13/README.md) [![Documentation hub](https://img.shields.io/badge/Documentation_hub-8B6F10?style=for-the-badge)](docs/README.md)

[Open the public app](https://capstonedesign-fall2026-ulsancollege.github.io/Team-5-Capstone-Design/public/index.html) · [Sign in](https://capstonedesign-fall2026-ulsancollege.github.io/Team-5-Capstone-Design/public/auth/login.html) · [User Guide](docs/USER_GUIDE.md) · [Week 13 Handoff](docs/week_13/README.md) · [Week 13 Report](docs/week_13/weekly-report.md) · [Reviewer Guide](docs/REVIEWER_GUIDE.md) · [Documentation hub](docs/README.md)

## On This Page

[Overview](#overview) · [Quick Links](#quick-links) · [Student Workflow](#student-workflow) · [Architecture](#architecture) · [Current Capabilities](#current-capabilities) · [Local Setup](#local-setup) · [Verification](#verification) · [Team](#team) · [Limitations](#limitations)

## Overview

The first browser prototype used local storage. The current repository adds Supabase-backed authentication, data services, versioned SQL migrations, a Vite build, and automated checks. These are implementation facts, not a blanket claim that every deployed feature or security boundary has passed a live end-to-end test.

For a short current review path, start with the [reviewer guide](docs/REVIEWER_GUIDE.md), then read the [Week 13 handoff hub](docs/week_13/README.md) and [Week 13 shared report](docs/week_13/weekly-report.md). Use the historical [Week 12 verification matrix](docs/week_12/MVP_VERIFICATION_MATRIX.md) for the release-gate baseline. These records distinguish merged work and dated local results from deployment, live-service, and independent checks that remain pending.

## Quick Links

| Destination | Use |
|---|---|
| [Dashboard and study workspace](https://capstonedesign-fall2026-ulsancollege.github.io/Team-5-Capstone-Design/public/index.html) | Public GitHub Pages interface |
| [Sign up](https://capstonedesign-fall2026-ulsancollege.github.io/Team-5-Capstone-Design/public/auth/signup.html) / [sign in](https://capstonedesign-fall2026-ulsancollege.github.io/Team-5-Capstone-Design/public/auth/login.html) | Student account entry points |
| [Forgot password](https://capstonedesign-fall2026-ulsancollege.github.io/Team-5-Capstone-Design/public/auth/forgot-password.html) / [reset password](https://capstonedesign-fall2026-ulsancollege.github.io/Team-5-Capstone-Design/public/auth/reset-password.html) | Recovery interfaces; delivery and completion need separate verification |
| [User Guide](docs/USER_GUIDE.md) | Beginner-friendly step-by-step walkthrough of every feature with screenshots |
| [Reviewer guide](docs/REVIEWER_GUIDE.md) | Current three-minute route through status, evidence, setup, and limitations |
| [Week 13 Handoff Hub](docs/week_13/README.md) | Current integration, handoff, and unresolved-gate status |
| [Week 13 Setup Guide](docs/week_13/Setup_guide.md) | Step-by-step setup, Supabase migration order, and environment guide |
| [Week 13 Shared Weekly Report](docs/week_13/weekly-report.md) | Post-MVP scope separation, revision reconciliation, team contributions, and blockers |
| [Week 13 Professor Feedback Response](docs/week_13/NABIN_PROFESSOR_FEEDBACK_RESPONSE.md) | Scope, revision provenance, migration parity, and release-gate reconciliation |
| [Week 13 Three Bug Fix Report](docs/week_13/THREE_BUG_FIX_REPORT.md) | Fixes and before/after evidence for Issues #96, #97, and #101 (PR #121) |
| [Sumit's Database Verification Report](docs/week_13/SUMIT_DATABASE_VERIFICATION_REPORT.md) | Database migration review and pending `DATA-01` RLS status |
| [Independent External Review (Team 4)](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/118) | December 2 cross-team documentation (7/7) and live UI (11/11) handoff review (`DevyanaCT`) |
| [Week 12 Verification Hub](docs/week_12/README.md) | Historical release-readiness baseline |
| [Documentation hub](docs/README.md) | Current guidance and historical records |
| [Project status](docs/PROJECT_STATUS.md) / [contribution ledger](docs/CONTRIBUTION_LEDGER.md) | Open work and member evidence |
| [Week 12 report](docs/week_12/weekly-report.md) / [Week 12 matrix](docs/week_12/MVP_VERIFICATION_MATRIX.md) / [Release audit](docs/week_12/RELEASE_VERIFICATION_REPORT.md) | Expected versus actual results and proof boundaries |

The public URL confirms that the interface is reachable. To assess cloud saves, email delivery, or account isolation, use the linked test receipts rather than the URL alone.

## Student Workflow

```mermaid
flowchart LR
    A[Sign in] --> B[Choose subjects]
    B --> C[Create tasks and deadlines]
    C --> D[Complete tasks]
    D --> E[Practice quizzes]
    E --> F[Review progress]
    classDef student fill:#D9F3EC,stroke:#0F766E,color:#123B35
    classDef work fill:#FFF0DF,stroke:#C2410C,color:#532710
    classDef insight fill:#FFF5C7,stroke:#8B6F10,color:#44350A
    class A,B student
    class C,D work
    class E,F insight
```

Teal marks entry and setup; coral marks study work; gold marks practice and progress.

The task and quiz flows have recorded browser and unit-test evidence in the [matrix](docs/week_11/MVP_VERIFICATION_MATRIX.md). An assisted [November 14 task receipt](docs/week_11/RAI_LIVE_TEST_RECEIPT.md) adds UI-only observations; it is not an independent or server-side isolation test.

## Architecture

For the current reviewer-oriented trace, see the [Architecture and Data Flow Register](docs/CURRENT_ARCHITECTURE_AND_DATA_FLOW.md). It separates intended routes, repository evidence, verified behavior, and unresolved live-service gates.

```mermaid
flowchart LR
    H[GitHub Pages public UI] --> B[Browser: HTML, CSS, JavaScript]
    V[Vite build / Vercel preview path] --> B
    B --> S{Configured service path?}
    S -->|Supabase| A[Supabase Auth]
    S -->|Local Preview| L[Browser localStorage]
    A --> T[Task, subject, and quiz services]
    T --> D[Supabase PostgreSQL with RLS policies]
    classDef interface fill:#D9F3EC,stroke:#0F766E,color:#123B35
    classDef cloud fill:#FFF0DF,stroke:#C2410C,color:#532710
    classDef local fill:#FFF5C7,stroke:#8B6F10,color:#44350A
    class H,V,B,S interface
    class A,T,D cloud
    class L local
```

Teal is the browser interface; coral is the configured Supabase path; gold is browser-only Local Preview.

The source includes [Supabase client configuration](src/lib/supabase.js), [service modules](src/services/), and [SQL migrations](supabase/migrations/). GitHub Pages is the public link above. The repository also contains a [Vite build](vite.config.js), [Vercel configuration](vercel.json), and a [deployment decision](docs/week_11/FRONTEND_DEPLOYMENT_DECISION.md); a personal-fork Vercel preview is not the same as a confirmed deployment from the team organization.

The Local Preview branch stores data in this browser. It cannot demonstrate multi-device sync or server-side RLS. Even when Supabase is configured, an authenticated two-account read/update/delete denial still requires a recorded live check.

## Current Capabilities

| Area | Scope | In the repository | Evidence boundary |
|---|---|---|---|
| Student accounts | Frozen MVP | Sign-up, sign-in, verification, and recovery pages under [`public/auth/`](public/auth/) | Recovery email receipt and completed reset are not established by the interface alone. |
| Study planning | Frozen MVP | Subject selection, task creation, deadlines, dashboard search/upcoming-deadline filtering, completion, and analytics in [`public/app.js`](public/app.js) and [`src/services/`](src/services/) | Task UI and test results are itemized in the [Week 12 matrix](docs/week_12/MVP_VERIFICATION_MATRIX.md) and [Three Bug Fix Report](docs/week_13/THREE_BUG_FIX_REPORT.md); exact environment matters. |
| Quiz practice | Frozen MVP | Curated quiz, retake flow, and attempt services, plus AI quiz schema/service files | Check [Week 12 matrix](docs/week_12/MVP_VERIFICATION_MATRIX.md) and [Sumit's Database Report](docs/week_13/SUMIT_DATABASE_VERIFICATION_REPORT.md) before claiming AI tables are live. |
| Post-MVP enhancements *(expansion paused)* | Post-MVP | Subject removal confirmation & rollback, sidebar navigation order (`PR #91`), optional task descriptions (`014`), manual Time Schedule (`015`), and AI Tutor (`013`) | Retained in codebase outside the frozen MVP gate; further feature expansion is **paused**. See [Post-MVP Feature Report](docs/time_schedule/IMPROVEMENTS_AND_TIME_SCHEDULE_REPORT.md) and [Feedback Reconciliation](docs/week_13/NABIN_PROFESSOR_FEEDBACK_RESPONSE.md). |
| Data model | Frozen MVP + Post-MVP | [`supabase/setup_all.sql`](supabase/setup_all.sql) and [versioned migrations `001`–`015`](supabase/migrations/) (plus rollbacks `011`–`015`) | Repository SQL does not prove that every migration is applied to the live project. |
| Protection | Frozen MVP | RLS policies in the SQL files and an auth guard in [`src/auth-guard.js`](src/auth-guard.js) | Authenticated two-account cross-student API denial (`DATA-01`) remains **NOT RUN** in live Supabase. |

## Local Setup

Use the [Week 13 Setup Guide](docs/week_13/Setup_guide.md) and [Setup and Deployment Handoff](docs/SETUP_DEPLOYMENT_HANDOFF.md) for distinct local, Local Preview, Supabase, GitHub Pages, and Vercel routes with evidence boundaries.

1. Install Node.js 18 or newer, then run `npm install` and `npm run dev` from the repository root. Vite opens the sign-in page at `http://localhost:3000/auth/login.html`.
2. For a Supabase-backed setup, create a disposable project and configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` using [`.env.example`](.env.example). Never place a service-role key, password, or token in a frontend file or commit.
3. Inspect [Sumit's Database Verification Report](docs/week_13/SUMIT_DATABASE_VERIFICATION_REPORT.md) and [`docs/week_13/README.md`](docs/week_13/README.md#database-handoff) before applying SQL. For a clean Supabase project, apply [`supabase/setup_all.sql`](supabase/setup_all.sql) (`001`–`010`) followed by `011` through `015` in order; do not assume the live project already has every versioned migration applied.
4. Configure the project's Auth Site URL and redirect allow-list for the chosen local or deployed origin before testing verification and recovery links. Check sign-in, task save/read after reload, and a second account using the [independent verification procedure](docs/week_11/INDEPENDENT_VERIFICATION.md) and [DATA-01 RLS procedure](docs/week_12/DATA-01-RLS-VERIFICATION.md).

The frontend source is in [`public/`](public/) and [`src/`](src/). `npm run build` writes the Vite output to `dist/` as configured in [`vite.config.js`](vite.config.js). A local build is not a live-service test.

### Project Directory

```text
Smart Study Companion/
├── public/             # Browser pages, styles, app controller, and auth views
│   ├── auth/           # Sign-in, sign-up, verification, and recovery
│   └── wireframes/     # Design reference views
├── src/                # Supabase client, route guard, and study services
│   ├── lib/
│   └── services/
├── supabase/           # Setup SQL, migrations, functions, and rollbacks
│   ├── migrations/
│   └── functions/
├── tests/              # Unit, database, E2E contract, and browser specs
├── docs/               # Reports, decisions, verification, and handoff
├── .env.example
├── package.json
├── vite.config.js
└── vercel.json
```

## Verification

Use the [Testing Strategy and Environments](docs/TESTING_STRATEGY_AND_ENVIRONMENTS.md) to distinguish unit, static, mocked browser, local E2E, live-service, and independent evidence. Use the [Evidence Register and Screenshot Catalog](docs/EVIDENCE_REGISTER_AND_SCREENSHOT_CATALOG.md) to trace current claims, proof, and limitations by stable identifier. Use the [Authentication and Recovery Evidence](docs/AUTHENTICATION_AND_RECOVERY_EVIDENCE.md) package for signup, session, logout, recovery, and reset boundaries.

| Check | Command or record | What it does not prove |
|---|---|---|
| Unit tests | `npm test` | A live Supabase save or browser session |
| Python system checks | `python3 tests/run_tests.py` | Authenticated two-account isolation |
| AI quiz schema checks | `python3 tests/test_ai_quiz.py` | Live AI quiz table availability |
| E2E contract runner | `npm run test:e2e` | Authenticated multi-page Playwright flows |
| Playwright browser E2E | `npm run test:e2e:playwright` | Live multi-student login flows when `E2E_STUDENT_A_*` / `E2E_STUDENT_B_*` credentials are omitted |
| Production bundle | `npm run build` | A successful organization deployment |

See the [Week 12 verification matrix](docs/week_12/MVP_VERIFICATION_MATRIX.md), the [Week 11 matrix](docs/week_11/MVP_VERIFICATION_MATRIX.md), the [evidence register](docs/week_11/EVIDENCE_REGISTER.md), the [Week 12 Release Verification Report](docs/week_12/RELEASE_VERIFICATION_REPORT.md), and the [Playwright E2E Report](docs/week_12/PLAYWRIGHT_E2E_REPORT.md) for dated operators, proof scopes, and limitations.

**Historical Browser Testing Baseline (November 22, 2026 — `princekark`):**
> Independent browser testing on November 22, 2026, executed 15 of 24 planned Playwright cases on local Vite preview, resulting in 7 reported passes, 8 failures and 9 unconfirmed cases. Failure classification and regression retesting are in progress.

**Updated Agent-Assisted Browser Run (November 25, 2026 — merged `PR #87` / `032e6cd` on `main`):**
- **Environment:** Local Vite production preview (`http://localhost:4173`), Chromium (`Desktop Chrome` + `Mobile Chrome Pixel 5`), pending independent review by `RaiPrabin697` and `princekark`.
- **Original 24 Planned Cases:** **6 passed** (`E2E-AUTH-01..05` and live anonymous `E2E-RLS-02` = 12 passing Chrome desktop/mobile runs), **0 failed**, **0 blocked**, and **18 not run / unconfirmed** in live mode (skipped explicitly because disposable `E2E_STUDENT_A_*` / `E2E_STUDENT_B_*` credentials were unavailable: `E2E-ONB-01..04`, `E2E-TASK-01..04`, `E2E-ANLY-01..03`, `E2E-QUIZ-01..03`, `E2E-MOB-01..03`, `E2E-RLS-01`).
- **Separate Non-Cloud & Extra Regression Checks (Counted Separately from the 24-Case Baseline):** `UI-REG-01..06` mocked UI regression suite passed **6 / 6** (**12 / 12** Chrome desktop/mobile runs, including the 7-viewport `320px–1440px` Light/Dark Quiz sweep and `#84` dark-mode dropdown check), while extra live-gated specs (`E2E-QUIZ-04`, `E2E-MOB-04`) were skipped pending credentials.
- Do not present local Playwright or mocked UI regression checks as proof of official Vercel deployment, live database migrations, or authenticated two-student RLS. See [Playwright E2E Report](docs/week_12/PLAYWRIGHT_E2E_REPORT.md) and [Week 12 Evidence](docs/week_12/Evidence/Playwright-Fixes/).

**Week 13 Verification Highlights (November 26 – December 2, 2026):**
- **Post-MVP Local & Mocked Verification (`9eb04d5`/`223ab15` → PR #91 `f5dcc8c`, agent-assisted historical results):** `105/105` Vitest, `7/7` local PGlite DB tests, `11/11` Python structure + `4/4` AI Quiz checks, `10/10` Desktop + `4/4` Mobile mocked Playwright, and `12` before/after screenshots ([Week 13 Weekly Report](docs/week_13/weekly-report.md)).
- **Targeted Bug Fixes (`PR #119` `2e80402` & `PR #121` `719453b` / `fead819`):** AI Tutor mobile placeholder readability fix (Issue #117, `9/9` manual visual checks by `jn-oli`) and Dashboard search / major subject preservation / upcoming deadlines fixes (Issues #96, #97, #101: `111/111` Vitest across `14` files, `5/5` Desktop + `5/5` Mobile Playwright in `three-bug-fixes.spec.js`, `10/10` existing mocked regressions, `181ms` Vite build; [Three Bug Fix Report](docs/week_13/THREE_BUG_FIX_REPORT.md)).
- **Independent External Handoff Review (December 2, 2026 — `DevyanaCT`, Team 4):** `7/7` documentation PASS + `11/11` live application PASS (`18/18` within selected scope, `0` FAIL, no Team 5 assistance required; `6` local setup checks, automated test execution, and live `DATA-01` RLS were `NOT RUN`; [Issue #118](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/118)).

## Team

| Student | GitHub login |
|---|---|
| Nabin Khadka | `liftupkhadka555-spec` |
| Sumit Adhikari | `adronnie` |
| Prince Karki | `princekark` |
| Prabin Rai | `RaiPrabin697` |
| J.N. Taj Oli | `jn-oli` |

The [Week 13 shared report](docs/week_13/weekly-report.md), [contribution ledger](docs/CONTRIBUTION_LEDGER.md), and [AI Use & Code Ownership Audit](docs/week_10/AI_USE_AND_CODE_OWNERSHIP_AUDIT.md) link each member's recorded work. Authorship, agent-assisted local runs, personal browser operation, and independent testing are tracked separately.

## Limitations

- **Overall Release Decision:** **NO-GO — Pending Live Security and Release Verification.**
- **Scope Boundary:** Post-MVP enhancements (subject removal confirmation, sidebar reordering, optional task descriptions `014`, manual Time Schedule `015`, and AI Tutor `013`) remain outside the frozen MVP release gate, and further feature expansion is **paused**.
- **Open Release Gates:**
  - Live two-account `DATA-01` RLS verification remains **NOT RUN**.
  - Live Supabase migration parity (`009`, `010`, `012`, independent verification of `013`–`015`, and reconciling `016` referenced in Nov 30 / Dec 2 reports vs `main`) remains **PENDING / BLOCKED**.
  - Full credentialed live Playwright execution (the 18 authenticated cases in the 24-case core suite) remains **NOT RUN**.
  - Official course Vercel deployment and exact deployed commit SHA ([Issue #59](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/59)) remain **PENDING / UNKNOWN**.
  - Independent UI-readability handoff retrial ([`HANDOFF-UI-01`](docs/week_13/HANDOFF_ROUTE.md)) and formal 5/5 team release approvals remain **PENDING / BLOCKED**.
- Local Preview data stays in browser storage. A GitHub Pages screen, personal fork URL, or local/mocked screenshot cannot by itself prove live cloud persistence, deployed SHA provenance, or multi-account isolation.
