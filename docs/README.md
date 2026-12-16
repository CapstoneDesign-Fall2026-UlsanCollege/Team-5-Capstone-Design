# Smart Study Companion Documentation

[Project closeout and maintainer handoff](PROJECT_CLOSEOUT.md)

[Final project portfolio](../portfolio/README.md)

## Current review - Week 13

Prepared through 2026-11-28. Week 13 feature work is merged through PRs #89-#91, while the release decision remains **`NO-GO - Pending Live Security and Release Verification`**. Merged code does not establish deployed revision identity, live migrations, `DATA-01`, credentialed E2E, or team sign-off.

**Read first:** [Reviewer guide](REVIEWER_GUIDE.md) -> [Week 13 hub](week_13/README.md) -> [Week 13 shared report](week_13/weekly-report.md) -> [Handoff route](week_13/HANDOFF_ROUTE.md) -> [Peer test notes](Peer%20test%20note.md) -> [Ownership ledger](CONTRIBUTION_LEDGER.md).

**Current architecture package:** [Architecture and data-flow register](CURRENT_ARCHITECTURE_AND_DATA_FLOW.md) - intended routes, repository evidence, verification boundaries, and unresolved live-service gates.

### Project Review

[Reviewer guide](REVIEWER_GUIDE.md), [current architecture and data flow](CURRENT_ARCHITECTURE_AND_DATA_FLOW.md), [Week 13 hub](week_13/README.md), [Week 13 shared report](week_13/weekly-report.md), [Feature and schedule report](time_schedule/IMPROVEMENTS_AND_TIME_SCHEDULE_REPORT.md), and the historical [Week 12 release hub](week_12/README.md).

### Testing and Evidence

[Testing strategy and environments](TESTING_STRATEGY_AND_ENVIRONMENTS.md), [evidence register and screenshot catalog](EVIDENCE_REGISTER_AND_SCREENSHOT_CATALOG.md), [authentication and recovery evidence](AUTHENTICATION_AND_RECOVERY_EVIDENCE.md), [task, deadline, and persistence evidence](TASK_DEADLINE_PERSISTENCE_EVIDENCE.md), [quiz, analytics, and AI evidence](QUIZ_ANALYTICS_AI_EVIDENCE.md), [security, RLS, and privacy evidence](SECURITY_RLS_PRIVACY_EVIDENCE.md), [Handoff route](week_13/HANDOFF_ROUTE.md), [Peer test notes](Peer%20test%20note.md), [Week 12 matrix](week_12/MVP_VERIFICATION_MATRIX.md), and [Week 12 Playwright report](week_12/PLAYWRIGHT_E2E_REPORT.md). Local, mocked, UI-observation, live-service, and independent results have different proof boundaries.

### Setup and Handoff

[Setup and deployment handoff](SETUP_DEPLOYMENT_HANDOFF.md), [current setup](week5/SETUP_INSTRUCTIONS.md#current-application-setup-2026-11-14), [architecture](CURRENT_ARCHITECTURE_AND_DATA_FLOW.md), [Week 13 uncoached route](week_13/HANDOFF_ROUTE.md), and [demo roadmap](week9/FINAL_DEMO_ROADMAP.md).

```mermaid
flowchart LR
  A[Student signs in] --> B[Select subject]
  B --> C[Create valid task]
  C --> D[Read and reload]
  D --> E[Check completion and deadline]
  D --> F[Check second account access]
```

```mermaid
flowchart LR
  A[Claim and criterion] --> B[Run with environment and revision]
  B --> C[Sanitized receipt and proof]
  C --> D[Non-author reproduction]
  D --> E{Criterion met?}
  E -->|Yes| F[Review freeze approval]
  E -->|No or unknown| G[Record gap and next action]
```

The diagrams describe the intended workflow and review process, not completed tests.

## Historical navigation snapshot

The original hub below is retained. Its dates and "current" labels describe its historical snapshot; use the Week 13 routes above for the present review.

**Team:** Team 5  
**Term:** Fall 2026  **Last updated:** 2026-11-04

This folder is the project documentation hub. It keeps weekly records, testing evidence, decision notes, demo planning, and handoff material in one place.

## Start Here

| Document | Use it for |
|---|---|
| [Project status](PROJECT_STATUS.md) | Current ready, pending, blocked, and out-of-scope items |
| [Final roadmap](FINAL_ROADMAP.md) | Master Week 11–16 roadmap with Brevo SMTP, Vercel/Render hosting, and AI Chat Assistant |
| [Documentation roadmap](DOCS_ROADMAP.md) | Week 1-16 documentation plan |
| [Contribution ledger](CONTRIBUTION_LEDGER.md) | Member rows and evidence links |
| [Testing documentation](tests/README.md) | Manual testing strategy and proof checklist |
| [Week 6 evidence package](Week6/README.md) | Tested-by note, screenshots, report, and next actions |
| [Week 6 midterm demo path](Week6/MIDTERM_DEMO_PATH.md) | Rehearsal path and fallback proof |
| [Week 6 issue status update](Week6/ISSUE_STATUS_UPDATE.md) | Suggested issue and Definition of Done updates |

## Weekly Records

| Week | Focus | Key links |
|---|---|---|
| Week 1 | Project launch and agreement | [Week 1 index](week1/README.md) |
| Week 2 | Scope, user flow, research receipts | [Week 2 index](week2/README.md) |
| Week 3 | Candidate vertical slice and wireframes | [Week 3 index](week3/README.md) |
| Week 4 | Checkpoint and stack decision | [Week 4 index](week4/README.md) |
| Week 5 | Vertical-slice worklist and test planning | [Week 5 index](week5/README.md) |
| Week 6 | Tested-by evidence package and midterm readiness | [Week 6 index](Week6/README.md) |
| Week 8 | Post-midterm lesson and personal evidence update | [Week 8 weekly report](week8/weekly-report.md) |
| Week 8 | Login/signup feature proposal | [Login & Signup Feature Suggestions](week8/login_signup_feature_suggestions.md) |
| Week 9 | Supabase migration, QA matrix, and demo roadmap | [Week 9 weekly report](week9/weekly-report.md) |
| Week 10 | Own a Slice, Steward an Area & Study Task Analytics | [Week 10 weekly report](week_10/weekly-report.md) · [Week 10 Slice.md](week_10/Slice.md) · [Full-Stack Changes Model](week_10/FULL_STACK_CHANGES_MODEL.md) |
| Week 11 | MVP Verification and Goal Freeze Gate | [Week 11 weekly report](week_11/weekly-report.md) · [Feature Freeze Decision](week_11/FEATURE_FREEZE_DECISION.md) · [Repository Audit](week_11/REPOSITORY_AUDIT.md) · [E2E Test Results](week_11/E2E_TEST_RESULTS.md) |
| Week 12 | P0/P1 Stabilization, Brevo SMTP & Final QA Audit | [Week 12 hub](week_12/README.md) · [Week 12 weekly report](week_12/weekly-report.md) · [MVP Matrix](week_12/MVP_VERIFICATION_MATRIX.md) |
| Week 13 | Usability Upgrades, Task Descriptions (`014`) & Manual Time Schedule (`015`) | [Week 13 hub](week_13/README.md) · [Week 13 weekly report](week_13/weekly-report.md) · [Feature & Schedule Report](time_schedule/IMPROVEMENTS_AND_TIME_SCHEDULE_REPORT.md) |

## Current Evidence Trail

| Evidence type | Current link | Status |
|---|---|---|
| Runnable prototype | [Frontend prototype](../Frontend/index.html) | Available locally |
| Wireframes | [Wireframe index](../Frontend/wireframes/index.html) | Available locally |
| Manual testing strategy | [Testing docs](tests/README.md) | Prepared |
| Week 6 tested-by note | [Tested-by note](Week6/tested-by-notes.md) | Tested with screenshot proof; theme issue open |
| Week 6 weekly report | [Weekly report](Week6/WEEKLY_REPORT.md) | Updated for evidence review |
| Midterm demo path | [Midterm demo path](Week6/MIDTERM_DEMO_PATH.md) | Ready for rehearsal |
| Contribution tracking | [Contribution ledger](CONTRIBUTION_LEDGER.md) | Ready for weekly updates |

## Documentation Rules

- Record only evidence that exists in the repository, a commit, a pull request, an issue, or an attached proof link.
- Keep pending work marked as pending until the test or proof is actually complete.
- If a test is not run, write `Not run` and explain what is missing.
- Use the root [README](../README.md) for the public project summary and this file for deeper navigation.



## Week 9 evidence and demo planning

| Document | Use it for |
|---|---|
| [Week 9 shared report](week9/weekly-report.md) | Current documented artifacts, test boundaries, blockers, and RaiPrabin697’s personal documentation record |
| [Week 9 QA Evidence Matrix](week9/QA_EVIDENCE_MATRIX.md) | Result labels and repeatable auth, task-persistence, browser, and isolation checks; unrun cases remain marked |
| [Week 9 Final Demo Roadmap](week9/FINAL_DEMO_ROADMAP.md) | Demo journey, acceptance evidence, and fallback criteria |

The new Week 9 matrix and roadmap are planning/evidence documents; they do not indicate that a fresh live test has been performed.

## Post-MVP Feature Branch (2026-11-26)

| Document | Use it for |
|---|---|
| [Improvements & Time Schedule Report](time_schedule/IMPROVEMENTS_AND_TIME_SCHEDULE_REPORT.md) | Feature branch (`feature/manual-time-schedule-and-improvements`) details for Subject Removal Confirmation, Navigation Order, Task Description/Details (`014`), and Manual Time Schedule (`015`), isolated from the frozen Week 12 MVP gate. |
