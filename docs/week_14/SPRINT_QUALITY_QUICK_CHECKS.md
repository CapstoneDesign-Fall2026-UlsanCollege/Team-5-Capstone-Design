# Sprint Quality Quick Checks — Week 14 Update

**Project:** Smart Study Companion (SSC)  
**Team:** Team 5 (Ulsan College — Capstone Design Fall 2026)  
**Repository:** https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design  
**Document Date:** December 9, 2026  
**Active `origin/main` Revision:** `de058c0` (`docs/week_14/Script_presentation.md`)  
**Current MVP Release Decision:** **NO-GO — Pending Live Security and Release Verification**

> This document updates the course Sprint Quality Quick Checks across Sprints 0–4 using verified repository evidence, GitHub issues/PRs, test outputs, and deployment records. Historical [`docs/week7/sprint-quality-quick-checks.md`](../week7/sprint-quality-quick-checks.md) and [`docs/week_11/SPRINT_QUALITY_REVIEW.md`](../week_11/SPRINT_QUALITY_REVIEW.md) are preserved unchanged.

---

## Sprint 0 — Launch and Scope (Week 3)

- [x] **Repository and project board access:** All 5 members (`@liftupkhadka555-spec`, `@adronnie`, `@princekark`, `@RaiPrabin697`, `@jn-oli`) confirmed GitHub access and signed the team agreement on `2026-09-08` ([`docs/week1/project_agreement.md`](../week1/project_agreement.md)).
- [x] **Project purpose and target users:** Defined for university students managing multi-subject coursework, deadlines, quizzes, and analytics ([`docs/week1/Launch report.md`](../week1/Launch%20report.md), [`docs/week2/design-doc-v1.md`](../week2/design-doc-v1.md)).
- [x] **Scope definition:** Initial MVP boundaries and architecture sketch documented in [`docs/week3/architecture-sketch.md`](../week3/architecture-sketch.md) and [`docs/week3/sprint-0-report.md`](../week3/sprint-0-report.md).
- [x] **Team agreement:** Signed by all 5 members on `2026-09-08` with KakaoTalk/Messenger cadence, Wednesday meetings, and escalation rules ([`docs/week1/project_agreement.md`](../week1/project_agreement.md)).
- [x] **Issue ownership and Definition of Done:** Working rule established requiring an Issue, owner, DoD, and linked proof before merging substantial changes ([`docs/week1/project_agreement.md`](../week1/project_agreement.md)).
- [x] **Privacy and security requirements:** Baseline rule prohibiting personal data, API secrets, or unapproved real-user data in shared evidence ([`docs/week1/project_agreement.md`](../week1/project_agreement.md), [`docs/week7/sprint-quality-quick-checks.md`](../week7/sprint-quality-quick-checks.md)).

**Sprint 0 Status:** **COMPLETED** (historical baseline verified).

---

## Sprint 1 — Vertical Slice (Week 7)

- [x] **Core end-to-end user journey:** Candidate vertical slice (sign-in → subjects → dashboard → task creation → quiz flow) documented in [`docs/week3/candidate-vertical-slice.md`](../week3/candidate-vertical-slice.md) and Week 6/7 reports.
- [x] **Authentication:** Supabase Auth + Local Preview fallback implemented in [`public/src/services/auth.js`](../../public/src/services/auth.js) and [`public/auth/`](../../public/auth/).
- [x] **Dashboard and primary functionality:** Core task, quiz, and dark-mode views captured in Week 3/6 screenshots ([`docs/week3/`](../week3/), [`docs/Week6/`](../Week6/)).
- [x] **Setup instructions:** Initial setup and architecture instructions published in [`docs/week5/ARCHITECTURE_AND_SETUP.md`](../week5/ARCHITECTURE_AND_SETUP.md) and root [`README.md`](../../README.md).
- [ ] **Error handling and recovery (at Week 7 checkpoint):** Incomplete at Week 7 (`[ ]` in [`docs/week7/sprint-quality-quick-checks.md`](../week7/sprint-quality-quick-checks.md)); password recovery (`Brevo SMTP`, commit `1783981`) and quiz/AI error handling were subsequently addressed in Week 10–12.
- [x] **Supporting screenshots and test evidence:** Recorded in [`docs/Week6/tested-by-notes.md`](../Week6/tested-by-notes.md), [`docs/week3/prabin-state-flow-test.md`](../week3/prabin-state-flow-test.md), and [`docs/week7/sprint-quality-quick-checks.md`](../week7/sprint-quality-quick-checks.md).

**Sprint 1 Status:** **COMPLETED WITH HISTORICAL GAPS** (vertical slice demonstrated; error/recovery gaps carried into Sprint 2).

---

## Sprint 2 — MVP and Freeze (Week 11)

- [x] **Frozen MVP scope:** Defined in [`docs/FINAL_ROADMAP.md`](../FINAL_ROADMAP.md) and [`docs/week_11/FEATURE_FREEZE_DECISION.md`](../week_11/FEATURE_FREEZE_DECISION.md) (authentication & recovery, academic hierarchy/subjects, study tasks & deadlines, analytics, curated/AI quiz practice, and two-student RLS isolation). Later Week 13 additions were formally separated as **Post-MVP** ([`docs/week_13/NABIN_PROFESSOR_FEEDBACK_RESPONSE.md`](../week_13/NABIN_PROFESSOR_FEEDBACK_RESPONSE.md)).
- [x] **Candidate revision and deployment:** Vercel frontend deployment recorded in [`docs/week_11/VERCEL_DEPLOYMENT_REPORT.md`](../week_11/VERCEL_DEPLOYMENT_REPORT.md) and Week 13 provenance screenshots (`223ab15`, Nov 26, `Ready`, personal fork `liftupkhadka555-spec/Team-5-Capstone-Design`); official org repo deployment ([Issue #59](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/59)) remains **PENDING**.
- [ ] **Core feature verification (full live scope):** Partial. Local/mocked Vitest (`105/105`), Python (`11/11`, `4/4`), and mocked Playwright (`10/10` + `4/4`) passed on historical commits (`9eb04d5`/`223ab15`), and password recovery passed manually (`W12-01`–`W12-06`, Prince Karki); however, **full credentialed live Playwright (18 authenticated cases of 24)** remains **NOT RUN**.
- [ ] **Supabase database and migration verification:** **NOT SATISFIED** — Sumit Adhikari's Dec 2 review (`8d01230`, PostgreSQL 17.11) confirmed migrations `009`, `010`, and `012` **FAIL** (missing in live DB), `011` and `013` scoped **PASS**, `014` and `015` **PARTIAL**, `016` **PARTIAL** (file absent from `origin/main`), and migration history tracking **BLOCKED** (`42P01`) ([`docs/week_13/SUMIT_DATABASE_VERIFICATION_REPORT.md`](../week_13/SUMIT_DATABASE_VERIFICATION_REPORT.md)).
- [ ] **Security and RLS verification (`DATA-01`):** **PARTIAL / INCOMPLETE** — 13 targeted checks (simulated authenticated SQL identities + UI accounts) recorded by Sumit on Dec 2, but direct authenticated client-JWT API tests and broader private-table runtime checks remain **NOT RUN**.
- [x] **Known bugs and outstanding release conditions:** Logged in [`docs/week_11/DEFECT_AND_RISK_REGISTER.md`](../week_11/DEFECT_AND_RISK_REGISTER.md) and [`docs/week_12/RELEASE_VERIFICATION_REPORT.md`](../week_12/RELEASE_VERIFICATION_REPORT.md).
- [x] **Recorded team release decision:** Explicitly recorded as **NO-GO — Pending Live Security and Release Verification** ([`docs/week_12/RELEASE_VERIFICATION_REPORT.md`](../week_12/RELEASE_VERIFICATION_REPORT.md), [`docs/week_13/weekly-report.md`](../week_13/weekly-report.md)).

**Sprint 2 Status:** **INCOMPLETE / RELEASE GATE `NO-GO`** (scope frozen, defects tracked, but live migrations, `DATA-01` API RLS, and credentialed live E2E remain incomplete).

---

## Sprint 3 — QA and Handoff (Week 14)

- [x] **Completed functional testing (within recorded scopes):**
  - Core & Post-MVP UI flows verified personally by J.N. Taj Oli in Chrome DevTools at `1440×900` and `390×844` ([Issue #115](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/115), [`docs/week_13/weekly-report.md`](../week_13/weekly-report.md)).
  - Automated local/mocked regression suite updated and passing on Dec 9 (`fix/127-ai-quiz-generation` @ `e0a7df0`): Vite build (`187ms`), Vitest **117/117 PASS** (15 files), Python **11/11** + **4/4 PASS**, Desktop Chrome mocked Playwright **6/6 PASS** (`UI-REG-01`..`06`).
- [x] **Dashboard, Tasks, Subjects, Analytics, and Quiz verification:**
  - Verified in local/mocked automated suites (`UI-REG-01`..`06`, `quiz-engine.test.js`, `backend-services.test.js`) and Team 4's independent live UI check (`11/11 PASS`, [Issue #118](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/118)).
  - *Exception:* Three bug fixes (Issues `#96`, `#97`, `#101`) merged on `main` via PR #121 (`719453b`), but Vercel Production (`223ab15`) predates `719453b`, and Prince Karki's personal browser retest of Issue `#101` remains **NOT RUN**.
- [ ] **AI Quiz Generator and AI Tutor verification:** **PARTIAL / ISSUE #127 OPEN ON `main`:**
  - **Issue #127 (AI Quiz Generation Fails for Data Science & Analytics — Easy, 5 Questions):**
    - **Root Cause Confirmed (Dec 9, 2026):** (1) Live Supabase Edge Function `https://bcwwnjtmrcxggbaallon.supabase.co/functions/v1/generate-ai-quiz` returns HTTP **`404 NOT_FOUND`** (not deployed, causing `Failed to send a request to the Edge Function`), and (2) `data-science` in `data/quiz-bank.json` and `academic-catalog.js` had **0** questions tagged `difficulty: "easy"`, causing the honest curated fallback to fail with `AI_UNAVAILABLE`.
    - **Fix Progress:** Minimal curated fallback fix (5 beginner-level `easy` statistics questions + `tests/unit/issue-127-ai-quiz-fallback.test.js`, `6/6 PASS` mocked) committed and pushed to branch `fix/127-ai-quiz-generation` (`e0a7df0`).
       - **Status:** **FIX MERGED — LIVE RETEST PENDING.** PR #128 was merged into `main` on December 9, 2026 (`d090397`). Updated deployment confirmation and live Supabase AI generation verification remain assigned to Nabin Khadka.
      - **Prince Karki — Week 14 QA Verification:** Completed AI-assisted source and repository review of Issue #127 and PR #128 with **7/7 PASS**, supported by developer-reported **6/6 mocked regression tests PASS**.
    - **Personal Browser Verification (Dec 9, 2026):** Recorded **6/6 successful observations** of the Data Structures quiz results workflow, including score (3/5), accuracy (60%), answer indicators and feedback. Evidence: [Individual QA Report](PRINCE_KARKI_WEEK_14_QA_REPORT.md).
    - **Limitations:** Exact Issue #127 browser retest remains **NOT RUN**. Deployed revision remains **UNVERIFIED**. Live Supabase AI verification and Chrome security warning investigation are assigned to Nabin Khadka..
  - **AI Tutor:** Mobile placeholder clipping fixed and merged (Issue `#117` / PR #119, `9/9` visual checks PASS by J.N. Taj Oli); live quota discrepancy (`30/30` displayed vs `100` reported in docs) remains open for verification ([`docs/week_13/weekly-report.md`](../week_13/weekly-report.md)).
- [x] **Study Schedule functionality:** Manual Time Schedule (Daily/Weekly views, recurrence, conflict detection) tested locally (`time-schedule.db.test.js`, `improvements-schedule.spec.js`), via J.N. Taj Oli's personal UI verification (Issue #115, #116 retest PASS), and Sumit's Dec 2 Supabase 015 checks (partial scope PASS).
- [x] **Light and Dark Mode & Mobile responsiveness:** Verified in `UI-REG-04` and `UI-REG-06` (7 viewports Light/Dark, zero horizontal overflow, Desktop Chrome **PASS**), J.N. Taj Oli's `390×844` checks (Issue #115, #117), and Team 4's external review (Issue #118). Prince Karki's independent `HANDOFF-UI-01` retrial remains **BLOCKED / NOT RUN**.
- [x] **Independent peer testing:** Completed by `DevyanaCT` (Team 4 — CampusVibes) on Dec 2, 2026: **7/7** documentation + **11/11** live UI = **18/18 PASS** with zero Team 5 assistance ([Issue #118](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/118), [`docs/week_13/Peer-Test-Notes.md`](../week_13/Peer-Test-Notes.md)). Local setup (`6` checks), automated tests, and production RLS were **NOT RUN** by the external reviewer.
- [x] **Documentation and Setup Guide review:** [`README.md`](../../README.md) (PR #123), [`docs/USER_GUIDE.md`](../USER_GUIDE.md) (PR #124, 9 screenshots), [`docs/week_13/Setup_guide.md`](../week_13/Setup_guide.md), [`docs/week_14/Script_presentation.md`](Script_presentation.md), and Week 13 reconciliation docs completed.
- [x] **Bug reports, fixes, and retests:** PR #119 (Issue #117) and PR #121 (Issues #96, #97, #101) merged to `main`; Issue #116 retested PASS by J.N. Taj Oli; Issue #127 fix pushed on `fix/127-ai-quiz-generation` (`e0a7df0`, mocked unit tests PASS, live retest/merge pending).
- [ ] **Outstanding Major or Blocker issues:**
  - **Issue #127 (Major):** Live `generate-ai-quiz` Edge Function `404 NOT_FOUND`; curated fallback fix on `fix/127-ai-quiz-generation` awaiting merge & live retest.
  - **Issue #101 (Pending personal retest):** Prince Karki's live browser retest on identified revision `719453b+` still **NOT RUN**.
  - **Issue #115 (`HANDOFF-UI-01`):** Prince Karki's independent UI-readability retrial **BLOCKED / NOT RUN**.
  - **Issue #59:** Official course-org Vercel repo deployment **PENDING** (active Vercel `223ab15` deploys from personal fork).
  - **Live DB / RLS:** Migrations `009`, `010`, `012` **FAIL**; `016` file missing from `origin/main`; direct JWT `DATA-01` **NOT RUN**; credentialed live Playwright **NOT RUN**.

**Sprint 3 Status:** **IN PROGRESS (QA & DOCS SUBSTANTIAL; LIVE SECURITY & DEPLOYMENT GATES OPEN).**

---

## Sprint 4 — Final Readiness (Week 15 — Future Checklist)

All Sprint 4 activities are **PENDING** as of Week 14 (December 9, 2026), except draft script preparation (`Script_presentation.md`):

- [ ] **Final team rehearsal:** Complete full 5–7 minute timed run-through of [`docs/week_14/Script_presentation.md`](Script_presentation.md) including coordinated live demonstration (Nabin Khadka + J.N. Taj Oli) and offline/local backup demo switch. — **PENDING**
- [ ] **Exact deployment revision:** Merge approved fixes (including `fix/127-ai-quiz-generation` after review), sync official course-org Vercel deployment ([Issue #59](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/59)), and record the exact deployed Production commit SHA. — **PENDING**
- [ ] **Final presentation roles:** Draft roles recorded in [`docs/week_14/Script_presentation.md`](Script_presentation.md) (Nabin Khadka: Full-Stack Developer & Live Demonstrator; J.N. Taj Oli: UI/UX & Frontend Developer & Computer Controller; Sumit Adhikari: Database Developer & Manager; Prince Karki: Tester; Prabin Rai: Tester) — final team sign-off **PENDING**.
- [ ] **Backup demonstration plan:** Prepare pre-verified local `vite preview` / Local Preview fallback tab in case classroom network or live Supabase/Gemini API fails during presentation. — **PENDING**
- [ ] **Security verification:** Execute direct authenticated client-JWT `DATA-01` two-account RLS verification and reconcile migrations `009`, `010`, `012`, `016` on live Supabase. — **PENDING**
- [ ] **Individual code ownership confirmation:** Each of the 5 members completes and signs off code explain-back and AI-use confirmation (see [`AI_USE_AND_CODE_OWNERSHIP_AUDIT.md`](AI_USE_AND_CODE_OWNERSHIP_AUDIT.md)). — **PENDING**
- [ ] **Outstanding bugs:** Verify Issue #127 after merge/deploy, complete Prince Karki's Issue #101 live browser retest and Issue #115 `HANDOFF-UI-01` retrial, and close or formally document any remaining non-blocking items. — **PENDING**
- [ ] **Final APPROVE or HOLD decision:** Record formal Week 15 team release sign-off (`APPROVE` or `HOLD / NO-GO`) based strictly on verified live evidence. — **PENDING (currently `NO-GO`)**

---

## Overall Sprint Quality Summary

| Sprint | Completion Status | Verified Evidence | Outstanding Requirements |
| :--- | :--- | :--- | :--- |
| **Sprint 0 — Launch & Scope (Week 3)** | **COMPLETED** | [`docs/week1/project_agreement.md`](../week1/project_agreement.md) (all 5 signatures, `2026-09-08`), [`docs/week3/architecture-sketch.md`](../week3/architecture-sketch.md), [`docs/week3/sprint-0-report.md`](../week3/sprint-0-report.md) | None |
| **Sprint 1 — Vertical Slice (Week 7)** | **COMPLETED (historical gaps closed later)** | [`docs/week3/candidate-vertical-slice.md`](../week3/candidate-vertical-slice.md), [`docs/Week6/`](../Week6/), [`docs/week7/sprint-quality-quick-checks.md`](../week7/sprint-quality-quick-checks.md) | Week 7 error/recovery gaps addressed in Weeks 10–12 |
| **Sprint 2 — MVP & Freeze (Week 11)** | **INCOMPLETE — Gate `NO-GO`** | [`docs/FINAL_ROADMAP.md`](../FINAL_ROADMAP.md), [`docs/week_11/FEATURE_FREEZE_DECISION.md`](../week_11/FEATURE_FREEZE_DECISION.md), [`docs/week_12/RELEASE_VERIFICATION_REPORT.md`](../week_12/RELEASE_VERIFICATION_REPORT.md), [`docs/week_13/SUMIT_DATABASE_VERIFICATION_REPORT.md`](../week_13/SUMIT_DATABASE_VERIFICATION_REPORT.md) | Live migrations `009`/`010`/`012`/`016`, direct JWT `DATA-01` RLS, credentialed live Playwright, official Vercel deployment ([Issue #59](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/59)) |
| **Sprint 3 — QA & Handoff (Week 14)** | **IN PROGRESS** | PR #119, PR #121, PR #123–#126, [Issue #118](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/118) (`18/18 PASS` external review), Dec 9 local/mocked checks (`117/117` Vitest, `6/6` Desktop Chrome Playwright), `fix/127-ai-quiz-generation` (`e0a7df0`) | Merge & live-retest Issue #127; deploy `generate-ai-quiz` + `GEMINI_API_KEY`; Prince Issue #101 live retest & Issue #115 `HANDOFF-UI-01`; AI Tutor quota check (`30/30` vs `100`) |
| **Sprint 4 — Final Readiness (Week 15)** | **PENDING** | Draft script [`docs/week_14/Script_presentation.md`](Script_presentation.md) (`de058c0`) | Rehearsal, synced production SHA, backup demo check, live RLS & ownership sign-offs, final `APPROVE`/`HOLD` decision |
