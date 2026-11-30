# Week 13 — Feature Improvements & Manual Time Schedule Hub

**Project:** Smart Study Companion — Team 5 (Ulsan College)  
**Repository:** https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design  
**Code on `main`:** merged from `feature/manual-time-schedule-and-improvements` in [pull request #91](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/91) (`f5dcc8c`). Sidebar order follows `223ab15`.  
**Updated:** November 30, 2026

---

## Release & Branch Status Boundary

- **Frozen Core Release Status (`main`):** Preserved at **`NO-GO — Pending Live Security and Release Verification`** from Week 12 (live `DATA-01` RLS, live migrations `009`/`010`/`012`/`013`, Edge Functions, course Vercel SHA, credentialed live Playwright rerun, and `5/5` sign-offs remain open).
- **Week 13 code on `main`:** The four usability and planning upgrades are in the repository, with local unit, PostgreSQL WASM (`PGlite`), Python, and mocked Playwright verification recorded on the feature branch. Live Supabase Cloud deployment of `014` and `015` remains **`NOT RUN`**.

---

## Quick Verification Commands (Local Non-Cloud)

| Check Scope | Command | Recorded Result |
|---|---|---|
| **1. Production Bundle & Mirrors** | `npm run build && diff -rq src public/src && diff -rq src/lib Backend/lib && diff -rq src/services Backend/services` | **PASS** (`172ms`, `0` mirror diffs) |
| **2. Unit & Pure Schedule Engine** | `npx vitest run` | **105 / 105 PASS** across `13` test files |
| **3. Local PostgreSQL RLS & Rollbacks** | `node --test tests/db/ai-tutor.db.test.js tests/db/time-schedule.db.test.js` | **7 / 7 PASS** (PGlite WASM; not live cloud apply) |
| **4. Python Integrity Suites** | `python3 tests/run_tests.py && python3 tests/test_ai_quiz.py` | **11 / 11** + **4 / 4 PASS** |
| **5. Mocked Browser E2E (Desktop & Mobile)** | `./node_modules/.bin/playwright test tests/e2e/ui-regression-mocked.spec.js tests/e2e/improvements-schedule.spec.js --project="Desktop Chrome"` & `improvements-schedule.spec.js --project="Mobile Chrome (Pixel 5)"` | **10 / 10 PASS** (`Desktop Chrome`), **4 / 4 PASS** (`Mobile Chrome`) |
| **6. Live Cloud Migration & 2-Account E2E** | Apply `014`–`015` live + run credentialed Playwright `DATA-01` / `E2E` | **NOT RUN** (pending live Supabase deployment) |

---

## Week 13 Documents & Evidence

1. **[Week 13 Shared Weekly Report](./weekly-report.md)** — Goals, completed features (`014` & `015`), honest test/security tables, member contributions, risks, and bridge tasks.
2. **[Improvements & Manual Time Schedule Report](../time_schedule/IMPROVEMENTS_AND_TIME_SCHEDULE_REPORT.md)** — Full implementation specification coverage, schema details, and before/after gallery index.
3. **[Visual Evidence (`docs/time_schedule/Evidence/`)](../time_schedule/Evidence/)** — `3` baseline before captures and `9` verified after captures covering Light/Dark modes and Desktop/Mobile viewports.
4. **[Updated Contribution Ledger](../CONTRIBUTION_LEDGER.md)** — Week 13 entries reconciled alongside Week 12–Week 6 history.

---

## App routes

Desktop and the mobile drawer use the same `.side-nav` in [`public/index.html`](../../public/index.html). After sign-in, the default view is Dashboard. Unfinished onboarding opens Subjects.

1. `Subjects & University` (`#subjects`)
2. `Dashboard` (`#dashboard`) — default post-login route
3. `Study Tasks` (`#tasks`)
4. `Study Analytics` (`#analytics`)
5. `Quiz Practice & Results` (`#quiz`)
6. `Time Schedule` (`#schedule`)
7. `AI Tutor` (`#ai-tutor`)

This order matches `tests/unit/feature-improvements.test.js` and `tests/e2e/improvements-schedule.spec.js`.

## Database handoff

The app does not use the proposed AI Tutor tables `ai_conversations`, `ai_messages`, `ai_usage_quotas`, and `ai_saved_notes`. Those remain a proposal in [`docs/week_12/AI tutor DB model.md`](../week_12/AI%20tutor%20DB%20model.md) and are **not applied**.

For a clean Supabase project, run these files in order:

1. [`supabase/setup_all.sql`](../../supabase/setup_all.sql) — migrations `001` through `010`, including subjects, tasks, quizzes, universities, and AI Quiz tables.
2. [`011_study_streak_analytics.sql`](../../supabase/migrations/011_study_streak_analytics.sql)
3. [`012_quiz_difficulty_and_repetition.sql`](../../supabase/migrations/012_quiz_difficulty_and_repetition.sql)
4. [`013_ai_tutor.sql`](../../supabase/migrations/013_ai_tutor.sql) — `ai_tutor_conversations`, `ai_tutor_messages`, `ai_tutor_learning_sessions`, `ai_tutor_usage_quotas`
5. [`014_task_description.sql`](../../supabase/migrations/014_task_description.sql)
6. [`015_time_schedules.sql`](../../supabase/migrations/015_time_schedules.sql)

Live application of `009`, `010`, `012`, `013`, `014`, `015`, and the two-account `DATA-01` check remain **NOT RUN** until a linked Supabase result exists. AI Tutor replies also need the `ai-tutor-chat` Edge Function and the `GEMINI_API_KEY` secret. Issue #84 was reported by Sumit Adhikari (`adronnie`). The dropdown contrast change was implemented by Nabin Khadka.
