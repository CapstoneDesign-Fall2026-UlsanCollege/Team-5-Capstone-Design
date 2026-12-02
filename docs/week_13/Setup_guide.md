# Setup Guide

**Project:** Smart Study Companion — Team 5  
**Last updated:** December 2, 2026

## What this project does

Smart Study Companion is a browser-based study management application that helps university students organize subjects, manage study tasks and deadlines, practice quizzes, and track academic progress.

The project uses HTML, CSS, and JavaScript for the frontend, with Supabase Auth and PostgreSQL for authentication and cloud data management. It also provides a Local Preview environment for development and testing.

## Requirements

### For viewing the public application

- A computer or mobile device.
- A modern web browser, preferably Google Chrome.
- An internet connection.
- A student test account for authenticated features.

### For local development and testing

- Node.js 18 or newer.
- npm package manager.
- Git.
- Visual Studio Code or another code editor.
- Python 3 for Python-based system checks.
- Playwright for automated browser testing.
- A disposable Supabase project for cloud integration testing.
- Supabase project URL and anonymous key.

## How to run or view the project

### Option 1 — View the public application

1. Open the [Smart Study Companion application](https://capstonedesign-fall2026-ulsancollege.github.io/Team-5-Capstone-Design/public/index.html).
2. Sign in using an existing test account or create a new account.
3. Complete the subject selection and academic onboarding process if required.
4. Explore the Dashboard, Study Tasks, Quiz Practice, and Analytics features.
5. Check that the application interface and navigation work correctly.

### Option 2 — Run the project locally

1. Clone the GitHub repository:

```bash
git clone https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design.git
```

2. Open the project directory:

```bash
cd Team-5-Capstone-Design
```

3. Open the project in Visual Studio Code:

```bash
code .
```

4. Install the required dependencies:

```bash
npm install
```

5. Start the development server:

```bash
npm run dev
```

6. Open the following address in your browser:

http://localhost:3000/auth/login.html

7. Check that the application loads and the sign-in page appears.

### Option 3 — Configure Supabase

This option is required when testing cloud authentication, database persistence, and account isolation.

1. Create or obtain authorized access to a disposable Supabase project.
2. Locate the `.env.example` file in the repository.
3. Create a local `.env` file using `.env.example` as a reference.
4. Configure the following environment variables:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

5. Review the database setup and migration instructions before applying SQL.
6. Configure the Supabase Auth Site URL and redirect allow-list for the selected application environment.
7. Restart the development server.
8. Test authentication, task creation, and data persistence after refreshing the browser.

**Important:** Never commit passwords, service-role keys, private tokens, or sensitive credentials to GitHub. Do not apply all SQL scripts blindly without checking the existing migration history.

For more information, see the [Setup and Deployment Handoff](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/blob/main/docs/SETUP_DEPLOYMENT_HANDOFF.md).

## How to test/check the project

### Manual testing checklist

A new teammate or independent reviewer should perform the following checks:

- [ ] Open the application successfully.
- [ ] Create a test account.
- [ ] Sign in using valid credentials.
- [ ] Complete academic onboarding.
- [ ] Select subjects.
- [ ] Create a study task with a deadline.
- [ ] Edit an existing study task.
- [ ] Mark a task as completed.
- [ ] Delete a study task.
- [ ] Check dashboard and analytics updates.
- [ ] Complete a quiz and view the results.
- [ ] Refresh the browser and check session persistence.
- [ ] Check light and dark mode.
- [ ] Check the mobile layout.
- [ ] Sign out successfully.

### Automated testing

Run the following commands from the project root.

| Test | Command |
|---|---|
| Unit tests | `npm test` |
| Python system checks | `python3 tests/run_tests.py` |
| AI quiz schema checks | `python3 tests/test_ai_quiz.py` |
| E2E contract tests | `npm run test:e2e` |
| Playwright browser tests | `npm run test:e2e:playwright` |
| Production build | `npm run build` |

Windows users may need to use `python` instead of `python3`.


### December 2 — Independent Documentation and Live Application Review

**Independent Reviewer:** DevyanaCT — Team 4 (CampusVibes)  
**Project Reviewed:** Smart Study Companion — Team 5  
**Review Date:** December 2, 2026  
**Environment:** Windows 11 / Google Chrome  
**Testing Scope:** Documentation and live application verification  
**Status:** COMPLETED — PASS within reviewed scope

| Verification Area | Result |
|---|---|
| Documentation Review | 7/7 PASS |
| Live Application Verification | 11/11 PASS |
| Local Setup Verification | 6 NOT RUN |
| Automated Test Execution | NOT RUN |
| Production Supabase RLS Verification | NOT RUN |

The independent reviewer successfully reviewed the README, Setup Guide, Reviewer Guide, Architecture and Data Flow documentation, AI Use and Code Ownership Audit, support contacts, and current limitations.

The live application verification covered registration, sign-in, onboarding, Dashboard navigation, task creation/editing/completion/deletion, Analytics updates, quiz completion and results, session persistence, theme switching, simulated mobile responsiveness, and logout.

**Assistance required:** None.  
**Observed documentation issues:** None within the reviewed scope.  
**Observed live application failures:** None reported.

The reviewer submitted screenshots supporting the documentation review and live application testing.

**Evidence:** [Independent Reviewer Issue](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/118)

**Verification boundary:** This review does not establish independent local setup readiness, successful automated test execution, production Supabase account isolation, or full MVP release approval.


### Existing testing evidence

**Check 1 — Independent Playwright browser testing**

- **Date:** November 22, 2026
- **Tester:** Prince Karki (`princekark`)
- **Environment:** Local Vite preview
- **Method:** Execute planned automated browser test cases.
- **Expected result:** All 24 planned browser test cases pass.
- **Actual result:** 15 of 24 cases executed, with 7 reported PASS, 8 FAIL, and 9 unconfirmed.
- **Proof:** [Playwright E2E Report](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/blob/main/docs/week_12/PLAYWRIGHT_E2E_REPORT.md)

**Check 2 — Agent-assisted Playwright regression testing**

- **Date:** November 25, 2026
- **Environment:** Local Vite production preview, desktop and mobile Chromium.
- **Expected result:** Available browser tests execute successfully, with unavailable live tests explicitly identified.
- **Actual result:** 6 of 24 planned cases passed. The remaining 18 live cases were not run because disposable student credentials were unavailable.
- **Additional result:** 6 of 6 separate mocked UI regression cases passed.
- **Verification status:** Independent review remains pending.
- **Proof:** [Week 12 Playwright Evidence](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/tree/main/docs/week_12/Evidence/Playwright-Fixes)

**Check 3 — Live two-account RLS verification**

- **Method:** Use two separate authenticated student accounts to verify data isolation.
- **Expected result:** One student cannot read, update, or delete another student's private data.
- **Actual result:** NOT RUN.
- **Next action:** Execute the live DATA-01 test using two authorized disposable student accounts.
- **Proof reference:** [MVP Verification Matrix](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/blob/main/docs/week_12/MVP_VERIFICATION_MATRIX.md)

Local Preview, mocked tests, and successful builds must not be presented as proof of live Supabase persistence or server-side account isolation.

## Where to find code areas and checks

### Main code areas

| Code area | File or directory | Purpose |
|---|---|---|
| Frontend interface | `public/` | Application pages and styling |
| Application logic | `public/app.js` | Dashboard, tasks, quizzes, and analytics |
| Authentication pages | `public/auth/` | Login, signup, and password recovery |
| Authentication protection | `src/auth-guard.js` | Protected application access |
| Supabase configuration | `src/lib/supabase.js` | Supabase client connection |
| Application services | `src/services/` | Study and data services |
| Database setup | `supabase/setup_all.sql` | Database setup SQL |
| Database migrations | `supabase/migrations/` | Versioned database changes |
| Backend functions | `supabase/functions/` | Supabase Edge Functions |
| Automated testing | `tests/` | Unit, system, and browser tests |
| Documentation | `docs/` | Reports, evidence, and handoff documentation |
| Build configuration | `vite.config.js` | Vite development and build settings |
| Deployment configuration | `vercel.json` | Vercel deployment settings |

### Current area map / AI Use and Code Ownership Audit

- [Existing AI Use and Code Ownership Audit](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/blob/08b7099487496444714f665fae7068c196858b2e/docs/week_10/AI_USE_AND_CODE_OWNERSHIP_AUDIT.md)
- [Architecture and Data Flow Register](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/blob/main/docs/CURRENT_ARCHITECTURE_AND_DATA_FLOW.md)
- [Contribution Ledger](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/blob/main/docs/CONTRIBUTION_LEDGER.md)
- [Testing Strategy and Environments](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/blob/main/docs/TESTING_STRATEGY_AND_ENVIRONMENTS.md)

### Which check should a new teammate or maintainer run first?

A new teammate should first install the dependencies, start the local development server, and confirm that the sign-in page loads.

After confirming basic application access, run:

```bash
npm test
npm run build
```

Then follow the manual testing checklist and relevant automated browser tests. Live database and account-isolation checks must be recorded separately.

### Who can help with a handoff if the relevant steward is unavailable?

The following Team 5 members are available as project contact references.

| Team member | GitHub username |
|---|---|
| Nabin Khadka | `liftupkhadka555-spec` |
| Sumit Adhikari | `adronnie` |
| Prince Karki | `princekark` |
| Prabin Rai | `RaiPrabin697` |
| J.N. Taj Oli | `jn-oli` |

Refer to the current ownership audit and contribution ledger to identify the appropriate steward or backup contact for each area.

Project documentation, setup instructions, and testing evidence should remain accessible through the shared team repository. The handoff should not depend on exclusive access to one student's computer, personal files, or account.

## Known problems

| Problem | Severity | Workaround or plan |
|---|---|---|
| Live two-account RLS verification remains incomplete | Blocker | Execute and document the DATA-01 security test using two disposable student accounts. |
| Live Supabase migrations `009`, `010`, and `012` remain unverified | Major | Verify migration history and database schema in the authorized Supabase environment. |
| Live `generate-ai-quiz` Edge Function remains unverified | Major | Verify function deployment, configuration, and live question generation. |
| Official course Vercel deployment SHA remains unknown | Major | Confirm the organization deployment and record the corresponding commit SHA. |
| 18 authenticated Playwright cases remain not run | Major | Obtain disposable credentials and independently execute the remaining cases. |
| Feature freeze is not approved by all five members | Major | Obtain and record the remaining team approvals. |
| Local Preview stores data in browser storage | Limitation | Use a verified Supabase-backed environment for cloud persistence testing. |
| AI Tutor remains outside the frozen MVP verification scope | Deferred | Keep separate from MVP acceptance until independently verified and approved. |
| Independent documentation and live application handoff review | COMPLETED — December 2, 2026 | External reviewer `DevyanaCT` from Team 4 reported 7/7 documentation PASS and 11/11 live application PASS, with no assistance required and no observed documentation issues. Local setup, automated execution, and production security verification remain outside the reviewed scope. |


**Current recorded release status:** NO-GO — Pending Live Security and Release Verification.

## Demo link or screenshots

- [Public Smart Study Companion Application](https://capstonedesign-fall2026-ulsancollege.github.io/Team-5-Capstone-Design/public/index.html)
- [Student Sign-in Page](https://capstonedesign-fall2026-ulsancollege.github.io/Team-5-Capstone-Design/public/auth/login.html)
- [GitHub Repository](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design)
- [Week 13 Handoff Hub](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/tree/main/docs/week_13)
- [Reviewer Guide](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/blob/main/docs/REVIEWER_GUIDE.md)
- [Evidence Register and Screenshot Catalog](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/blob/main/docs/EVIDENCE_REGISTER_AND_SCREENSHOT_CATALOG.md)
- [Playwright Testing Screenshots and Evidence](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/tree/main/docs/week_12/Evidence/Playwright-Fixes)

---


**Documentation Status:** REVIEWED — Independent Documentation and Live Application Handoff Completed (December 2, 2026).

External reviewer `DevyanaCT` from Team 4 completed 7/7 documentation checks and 11/11 live application checks successfully, with no assistance required and no documentation problems observed within the selected scope.

The reviewer did not perform local setup, automated test execution, or live Supabase RLS verification.

**Independent Review Evidence:** [Reviewer Report and Screenshots](PASTE_GITHUB_ISSUE_URL_HERE)

**Overall MVP Release Status:** NO-GO — Live security, migration, authenticated E2E, deployed revision, and other release conditions remain unresolved.

