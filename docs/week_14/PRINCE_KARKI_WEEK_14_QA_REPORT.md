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

Review the resolution of Issue #127, verify the curated fallback question implementation, reconcile the available regression evidence, perform personal browser verification of the quiz workflow, and support preparation for the final capstone demonstration.

## 2. Issue #127 — AI Quiz Generator Failure

The AI Quiz Generator previously failed to generate questions for Data Science & Analytics because the live Supabase Edge Function request failed and no suitable curated Easy difficulty questions were available.

The issue was classified as Major and assigned to Nabin Khadka.

## 3. Fix Verification

Nabin Khadka implemented a curated fallback fix and merged it into the main branch through PR #128 on December 9, 2026.

| Revision Information | Details |
|---|---|
| Issue | #127 |
| Pull Request | #128 |
| Fix branch | `fix/127-ai-quiz-generation` |
| Fix commit | `e0a7df0` |
| Merge commit | `d090397` |
| Reviewed main revision | `ac33562` |
| Repository status | MERGED |

The updated implementation contains five Easy difficulty Data Science & Analytics questions covering fundamental statistics, including arithmetic mean, median, mode and the influence of outliers.

## 4. Source and Repository Verification Results

| Test ID | Verification Activity | Result |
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

These results confirm the presence and correctness of the curated fallback implementation at source level. Independent automated test execution is not claimed.

## 5. Original Issue #127 Quiz Configuration

| Parameter | Value |
|---|---|
| Academic Subject | Data Science & Analytics |
| Quiz Topic | Basic Statistics: Mean, Median, and Mode |
| Difficulty | Easy (Fundamentals) |
| Number of Questions | 5 |

This configuration is retained for exact independent browser regression testing after confirmation of the updated deployment.

## 6. Personal Browser Verification

### Testing Environment

- **Tester:** Prince Karki (@princekark)
- **Test Date:** December 9, 2026
- **Testing Method:** Personal manual browser testing
- **Operating Environment:** Desktop Windows
- **Browser:** Google Chrome
- **Browser Version:** Not recorded
- **Theme:** Light Mode
- **Deployment URL:** https://team-5-capstone-design-761v.vercel.app
- **Deployed Revision:** UNVERIFIED
- **Feature:** Quiz Practice & Results
- **Observed Topic:** Data Structures

### Testing Scope

The personal browser verification focused on the quiz completion and results workflow, including score presentation, percentage calculation, correct and incorrect answer indicators, and answer feedback.

### Actual Observations

The application successfully displayed the completed quiz results with a score of 3 out of 5 and an accuracy percentage of 60%.

The results interface differentiated correct and incorrect answers, displayed the correct answer for an incorrectly answered question, and provided answer feedback.

The observed results demonstrate that the quiz completion and results workflow was functional within the tested scope.

### Browser Verification Results

| Test ID | Verification Activity | Actual Observation | Result |
|---|---|---|---|
| PK-W14-B01 | Quiz Practice & Results page | Results interface displayed successfully | PASS |
| PK-W14-B02 | Quiz completion | Quiz complete message displayed | PASS |
| PK-W14-B03 | Score display | Marks displayed as 3/5 | PASS |
| PK-W14-B04 | Percentage calculation | Correctly displayed 60% | PASS |
| PK-W14-B05 | Answer indicators | Correct and incorrect answers visually differentiated | PASS |
| PK-W14-B06 | Answer feedback | Correct answer and feedback displayed | PASS |

**Personal browser verification summary: 6/6 PASS within the observed scope.**

The six checks represent observations from the completed quiz results workflow, not six separate end-to-end test executions.

### Screenshot Evidence

**Screenshot 1 — Personal Quiz Completion and Results Verification**
<img width="964" height="958" alt="image" src="https://github.com/user-attachments/assets/22472ba3-ab40-47ce-a129-e5180e4dad63" />

![Personal Browser Quiz Verification](prince-week14-quiz-result.png)


### Observed Security Concern

Google Chrome displayed a Dangerous website warning for the deployment URL during the browser verification.

The warning requires investigation by the deployment owner, Nabin Khadka. Its underlying cause has not been independently confirmed.

Further authenticated testing should only continue after the deployment's safety has been confirmed.

### Testing Limitations

- The active Vercel deployment revision was not verified.
- The observed quiz covered Data Structures rather than the exact Data Science & Analytics configuration reported in Issue #127.
- The screenshot establishes successful quiz completion and results presentation but does not establish whether the questions were generated by live AI or obtained from a curated fallback.
- The exact Issue #127 independent browser regression test remains NOT RUN.
- Live Supabase AI generation requires separate verification by Nabin Khadka.

## 7. Responsibility and Verification Boundaries

| Verification Area | Responsible Member | Status |
|---|---|---|
| Curated fallback implementation | Nabin Khadka | MERGED |
| Repository and source review | Prince Karki — AI-assisted | 7/7 PASS |
| Developer mocked regression tests | Nabin Khadka | 6/6 PASS |
| Personal quiz results browser verification | Prince Karki | 6/6 PASS — Observed scope |
| Live Supabase AI generation | Nabin Khadka | Separate verification pending |
| Updated deployment confirmation | Nabin Khadka | UNVERIFIED |
| Chrome security warning investigation | Nabin Khadka — Deployment owner | Investigation required |
| Exact Issue #127 personal browser retest | Prince Karki | NOT RUN |

Live Supabase Edge Function deployment, API configuration and live AI-generated question verification are assigned to Nabin Khadka.

The successful implementation of curated fallback questions and the observed quiz results workflow do not independently establish successful live AI generation.

## 8. Previous QA Contributions

- Reported Issue #101 concerning outdated overdue tasks appearing in Upcoming Deadlines.
- Recorded agent-assisted source and DOM regression verification with 12/12 PASS on revision `719453b`.
- Previously completed six password-recovery QA checks.
- Maintained the distinction between automated, mocked, source-review and personal browser evidence.

These historical results are retained separately from Week 14 verification.

The personal browser retest of Issue #101 and the independent UI-readability retrial (`HANDOFF-UI-01`) remain outstanding.

## 9. Documentation Contributions

The following Week 14 documentation activities were completed:

- Updated the AI Use and Code Ownership Audit with Issue #127 verification evidence.
- Updated the Week 14 Weekly Report with individual QA contributions.
- Updated Sprint Quality Quick Checks with the merged fix status and source verification results.
- Prepared the individual Week 14 QA report.
- Posted a verification follow-up comment on Issue #127.
- Collected personal browser screenshot evidence of the quiz results workflow.
- Documented AI assistance and verification limitations.

## 10. Final Presentation Responsibilities

Assigned presentation responsibilities include:

- Project introduction.
- Problem statement.
- Project objectives.
- Project outcomes and future direction.
- Final conclusion.
- Supporting software testing-related questions.

Personal rehearsal evidence remains pending confirmation.

## 11. Evidence References

- [Issue #127 — AI Quiz Generator Failure](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/127)
- [Merged PR #128](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/128)
- [Fix commit e0a7df0](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/commit/e0a7df0c590058ecead120b1c52b502e8518aff7)
- [Merge commit d090397](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/commit/d090397305f123e4bee0266481a4aba624f7d235)
- [Updated Quiz Bank](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/blob/ac33562d56d6c7cb6b3a600f23ecc2e97c0a972d/data/quiz-bank.json)
- [Regression Test Source](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/blob/ac33562d56d6c7cb6b3a600f23ecc2e97c0a972d/tests/unit/issue-127-ai-quiz-fallback.test.js)
- [Final Presentation Script](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/blob/main/docs/week_14/Script_presentation.md)
- [Week 14 Weekly Report](weekly-report.md)
- [AI Use and Code Ownership Audit](AI_USE_AND_CODE_OWNERSHIP_AUDIT.md)
- [Sprint Quality Quick Checks](SPRINT_QUALITY_QUICK_CHECKS.md)
- Personal browser screenshot — December 9, 2026.

## 12. AI Use Disclosure

ChatGPT assisted with repository inspection, source-code review, mathematical answer verification, revision reconciliation, screenshot interpretation and preparation of QA documentation.

The source-review results are explicitly classified as AI-assisted.

Personal browser verification of the Quiz Practice & Results workflow was performed separately by Prince Karki and documented through screenshot evidence.

Independent automated test execution, exact Issue #127 browser regression testing and live Supabase AI generation verification are not claimed as completed.

## 13. Overall Verification Summary

| Verification Category | Result |
|---|---|
| AI-assisted source and repository verification | 7/7 PASS |
| Developer-reported mocked regression tests | 6/6 PASS |
| Personal browser quiz results observations | 6/6 PASS |
| Exact Issue #127 browser retest | NOT RUN |
| Live Supabase AI generation | Assigned to Nabin — Verification pending |
| Active deployment revision | UNVERIFIED |
| Browser security warning | Investigation required |
| Individual QA documentation | COMPLETED |
| Presentation rehearsal | PENDING |

The verification categories are recorded separately because they represent different testing methods and evidence scopes.

## 14. Remaining Responsibilities

- Coordinate with Nabin Khadka to confirm the updated deployment revision and investigate the Chrome security warning.
- Independently repeat the exact Issue #127 reproduction steps on a confirmed safe deployment containing the fix.
- Complete the outstanding Issue #101 personal browser retest.
- Complete the independent `HANDOFF-UI-01` retrial.
- Rehearse the introduction and conclusion for the final presentation.
- Complete the formal individual ownership and explain-back confirmation.

## 15. Conclusion

During Week 14, the curated fallback fix for Issue #127 was reviewed and confirmed to have been successfully implemented and merged into the main branch through PR #128. All seven scoped AI-assisted source and repository verification checks passed, supported by six developer-reported mocked regression tests.

Additionally, personal browser verification of the Data Structures quiz results workflow recorded six successful observations. The application displayed quiz completion, a score of 3/5, 60% accuracy, correct and incorrect answer indicators, and answer feedback.

The verification results provide evidence of functional quiz completion and results presentation within the observed scope. Live Supabase AI generation and deployment verification remain the responsibility of Nabin Khadka.

The exact Issue #127 browser regression test remains outstanding, and the observed Chrome security warning requires investigation.

The existing team release decision remains unchanged until all outstanding release and security requirements are satisfied.

**Final Individual QA Status: FIX MERGED — SOURCE REVIEW 7/7 PASS — PERSONAL BROWSER OBSERVATIONS 6/6 PASS — EXACT ISSUE #127 RETEST PENDING.**
