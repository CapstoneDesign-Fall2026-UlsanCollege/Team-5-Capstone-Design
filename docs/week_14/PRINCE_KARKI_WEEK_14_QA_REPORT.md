# Week 14 — Individual QA and Fix Verification Report

## Project Information

- **Project:** Smart Study Companion (SSC)
- **Team:** Team 5
- **Institution:** Ulsan College
- **Student:** Prince Karki
- **GitHub:** @princekark
- **Role:** Software Tester
- **Week:** 14
- **Date:** December 9, 2026
- **Sprint:** Sprint 3 — QA and Handoff

## 1. Objective

Review the resolution of Issue #127, verify the curated fallback question implementation, reconcile the available regression evidence, and support preparation for the final capstone demonstration.

## 2. Issue #127 — AI Quiz Generator Failure

The AI Quiz Generator previously failed to generate questions for Data Science & Analytics because the live Supabase Edge Function request failed and no suitable curated Easy difficulty questions were available.

The issue was classified as Major and assigned to Nabin Khadka.

## 3. Fix Verification

Nabin Khadka implemented a curated fallback fix and merged it into the main branch through PR #128 on December 9, 2026.

| Revision information | Details |
|---|---|
| Issue | #127 |
| Pull Request | #128 |
| Fix branch | `fix/127-ai-quiz-generation` |
| Fix commit | `e0a7df0` |
| Merge commit | `d090397` |
| Reviewed main revision | `ac33562` |
| Repository status | MERGED |

The updated implementation contains five Easy difficulty Data Science & Analytics questions covering fundamental statistics, including arithmetic mean, median, mode and the influence of outliers.

## 4. Verification Results

| Test ID | Verification activity | Result |
|---|---|---|
| PK-W14-01 | Confirm the fix exists in the repository | PASS — Source review |
| PK-W14-02 | Verify five curated Data Science questions | PASS — Source review |
| PK-W14-03 | Verify Easy difficulty classification | PASS — Source review |
| PK-W14-04 | Verify mathematical answer accuracy | PASS — Source review |
| PK-W14-05 | Verify answer options and explanations | PASS — Source review |
| PK-W14-06 | Confirm regression test implementation | PASS — Source review |
| PK-W14-07 | Confirm successful merge into main | PASS — Repository review |

**Source and repository review summary:** 7/7 PASS — AI-assisted verification.

**Developer-reported regression testing:** 6/6 PASS — Mocked environment.

## 5. Original Quiz Configuration

| Parameter | Value |
|---|---|
| Academic Subject | Data Science & Analytics |
| Quiz Topic | Basic Statistics: Mean, Median, and Mode |
| Difficulty | Easy (Fundamentals) |
| Number of Questions | 5 |

The configuration is retained for independent browser regression testing after confirmation of the updated deployment.

## 6. Responsibility and Verification Boundaries

| Verification area | Responsible member | Status |
|---|---|---|
| Curated fallback implementation | Nabin Khadka | MERGED |
| Repository and source review | Prince Karki — AI-assisted | PASS |
| Developer mocked regression tests | Nabin Khadka | 6/6 PASS |
| Live Supabase AI generation | Nabin Khadka | Separate verification pending |
| Updated deployment confirmation | Nabin Khadka | UNVERIFIED |
| Independent personal browser retest | Prince Karki | NOT RUN |

Live Supabase Edge Function deployment, API configuration and live AI-generated question verification are assigned to Nabin Khadka and are outside the scope of this source-review report.

The successful implementation of curated fallback questions does not independently establish successful live AI generation.

## 7. Previous QA Contribution

- Reported Issue #101 concerning outdated overdue tasks appearing in Upcoming Deadlines.
- Recorded agent-assisted source and DOM regression verification with 12/12 PASS on revision `719453b`.
- Previously completed six password-recovery QA checks.
- Maintained the distinction between automated, mocked, source-review and personal browser evidence.

These historical results are retained separately from Week 14 verification.

## 8. Final Presentation Responsibilities

Assigned presentation responsibilities include:

- Project introduction.
- Problem statement.
- Project objectives.
- Project outcomes and future direction.
- Final conclusion.
- Supporting software testing-related questions.

Personal rehearsal evidence remains pending confirmation.

## 9. Evidence References

- [Issue #127](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/127)
- [Merged PR #128](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/128)
- [Fix commit e0a7df0](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/commit/e0a7df0c590058ecead120b1c52b502e8518aff7)
- [Updated Quiz Bank](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/blob/ac33562d56d6c7cb6b3a600f23ecc2e97c0a972d/data/quiz-bank.json)
- [Regression Test Source](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/blob/ac33562d56d6c7cb6b3a600f23ecc2e97c0a972d/tests/unit/issue-127-ai-quiz-fallback.test.js)
- [Final Presentation Script](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/blob/main/docs/week_14/Script_presentation.md)

## 10. AI Use Disclosure

ChatGPT assisted with repository inspection, source-code review, mathematical answer verification, revision reconciliation and preparation of QA documentation.

The source-review results are explicitly classified as AI-assisted. No independently executed browser testing or automated test execution is claimed.

## 11. Conclusion

The Week 14 repository review confirmed that the curated fallback fix for Issue #127 has been successfully implemented and merged into the main branch. All seven scoped source and repository verification checks passed, supported by six developer-reported mocked regression tests.

Live Supabase AI generation and deployment verification remain the responsibility of Nabin Khadka. Independent personal browser verification remains a separate QA requirement.

**Final Status: MERGED — SOURCE REVIEW PASS — PERSONAL BROWSER RETEST PENDING.**
