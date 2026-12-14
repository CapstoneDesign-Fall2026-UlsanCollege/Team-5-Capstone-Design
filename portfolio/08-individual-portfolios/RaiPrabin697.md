# Prabin Rai | Smart Study Companion

**Role:** Software QA and evidence documentation · [GitHub](https://github.com/RaiPrabin697) · [Team portfolios](README.md)

I added automated coverage for task creation and organized the evidence teammates use to review and demonstrate Team 5's study planner.

**Three-minute review:** [Task test receipt](../../docs/week_10/Task-create-test-pass.md) · [Week 15 readiness review](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/134) · [Final portfolio](../README.md).

## Task Creation and Validation

A student should be able to save a valid task, and an empty title should be rejected. I added task creation tests and recorded the local `npm test` run. My receipt lists **31 passing tests across six files**, including three in the task creation test file. The receipt dates the run November 10. The shared report lists November 11, and the evidence register flags the discrepancy. The reported count applies to that recorded run.

Evidence: [test commit](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/commit/5778c17) · [test output and receipt](../../docs/week_10/Task-create-test-pass.md) · [date reconciliation](../../docs/week_11/EVIDENCE_REGISTER.md).

## Technical Walkthrough | Save and Reload

1. On a documented build, create a disposable task with a unique title, subject, and deadline. Expect one new task with the entered fields.
2. Submit a blank title and compare the list before and after submission. Expect the list to stay the same.
3. Reload and compare each saved field. Record the environment, actual result, and sanitized proof.

In the November 14 assisted browser run, I handled sign-ins privately and the assistant operated the browser. The task title appeared, blank submission added no row, and the title remained visible after reload. The deployed revision was unknown, screenshots were unavailable, and saved fields and server-side isolation remained unverified. [Assisted browser receipt](../../docs/week_11/RAI_LIVE_TEST_RECEIPT.md)

## Final Readiness and Handoff

- **Week 15:** I organized the report and presentation links, then added a shared place for rehearsal timing, both demo fallbacks, and individual results. Rehearsal outcome and switch times require a dated receipt. [Report and index PR](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/132) · [Readiness PR](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/134)
- **Portfolio:** I assembled the reviewer navigation. A teammate can go from the product walkthrough to the QA index and open the original receipt for a result. [Portfolio PR](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/133) · [QA index](../05-qa-and-stabilization/README.md)

**What I learned:** I now record the build and compare saved field values before calling a persistence check complete. Seeing a title after refresh is a useful checkpoint. Confirming where it was stored requires evidence from the backing service.
