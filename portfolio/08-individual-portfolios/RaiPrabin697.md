# Prabin Rai - Final Individual Portfolio

**Role:** Software QA and evidence documentation · [GitHub](https://github.com/RaiPrabin697) · [Team portfolios](README.md)

## Executive Summary

I authored automated checks for valid task creation, whitespace-only title rejection, and immediate storage readback. I also organized the evidence teammates use to review and demonstrate Team 5's study planner.

## Quick Review

| Review area | Evidence |
|---|---|
| Authored task tests | [Task-testing commit `5778c17`](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/commit/5778c17) |
| Recorded results | [Historical test receipt: 31 passed, including three task creation tests](../../docs/week_10/Task-create-test-pass.md) |
| Week 15 readiness | [Rehearsal, fallback, and member evidence tracking](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/134) |
| Final handoff | [Portfolio and reviewer navigation](../README.md) |

## 1. My Role

My responsibilities covered task validation tests, functional QA receipts, and final presentation and handoff documentation.

## 2. My Strongest Contributions

### Task Creation and Validation

A student should be able to save a valid task, and an empty title should be rejected. I added task creation tests and recorded the local `npm test` run. My receipt lists **31 passing tests across six files**, including three in the task creation test file. The receipt dates the run November 10. The shared report lists November 11, and the evidence register flags the discrepancy. The reported count applies to that recorded run.

Evidence: [test commit](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/commit/5778c17) · [test output and receipt](../../docs/week_10/Task-create-test-pass.md) · [date reconciliation](../../docs/week_11/EVIDENCE_REGISTER.md).

### Case Study | Final Readiness and Handoff

Reviewers needed one route from the presentation materials to the rehearsal record and the evidence behind each claim.

- **Week 15:** I organized the report and presentation links, then added a shared place for rehearsal timing, both demo fallbacks, and individual results. Rehearsal outcome and switch times require a dated receipt. [Report and index PR](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/132) · [Readiness PR](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/134)
- **Portfolio:** I assembled the reviewer navigation. A teammate can go from the product walkthrough to the QA index and open the original receipt for a result. [Portfolio PR](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/133) · [QA index](../05-qa-and-stabilization/README.md)

All three linked PRs were merged. Use the [shared readiness report](../../docs/week_15/weekly-report.md) for the current rehearsal and fallback record.

## 3. Technical Area I Can Explain | Save and Reload

The [task creation tests](../../tests/unit/task-create.test.js) call
`createTask` with an in-memory `localStorage` stand-in and a mocked Supabase
client. The diagram follows the assertions in those tests.

```mermaid
flowchart LR
    Input["Task test input"] --> Create["createTask"]
    Create --> Title{"Title accepted?"}
    Title -->|Valid title| Save["Save to in-memory localStorage"]
    Save --> Read["Read back the stored list"]
    Read --> Assert["Assert one task with the expected title"]
    Title -->|Whitespace only| Reject["Return a validation error"]
    Reject --> Empty["Assert the stored list stays empty"]
```

| Check | Input | Expected behavior | Assertion |
|---|---|---|---|
| Valid creation | Title `Finish lab report`, subject, and deadline | Creation succeeds and stores the task | No error, returned title matches, and stored titles include it |
| Blank-title rejection | The same task with a whitespace-only title | Validation rejects the input | No task returned, title validation error, and stored list remains empty |
| Immediate storage readback | One valid creation with empty storage at test start | One task is available to read back | Stored list has exactly one entry with the expected title |

### Reproduce the Unit Checks

On a clean checkout with Node.js 18 or newer, run:

```sh
git switch --detach 5778c1733e2019f8bcba3635d73320bb7db0bfa5
npm install
npm test -- tests/unit/task-create.test.js
```

The December 16, 2026 isolated rerun at `5778c17` passed **3 of 3 focused
tests** in one file using Node.js 24.14.1, npm 11.11.0, and Vitest 2.1.9.
The historical full-suite count and its date discrepancy are recorded above.
[Historical run receipt](../../docs/week_10/Task-create-test-pass.md)

### Why In-Memory Storage

The test clears the store before each case, so the result depends on the input
and the task service instead of pre-existing records or a live connection.
The assisted browser run adds an observation after refresh. To verify
live persistence, record the deployed revision and match the saved task fields
to a sanitized backend response and subsequent read on that build.

### Browser Follow-Up

1. On a documented build, create a disposable task with a unique title, subject, and deadline. Expect one new task with the entered fields.
2. Submit a blank title and compare the list before and after submission. Expect the list to stay the same.
3. Reload and compare each saved field. Record the environment, actual result, and sanitized proof.

## 4. One Problem I Solved

Task creation needed repeatable coverage for valid input and invalid titles. I added focused unit cases and linked the suite output. The test receipt lists live persistence as a follow-up.

## 5. AI Use and Human Verification

In the November 14 assisted browser run, I handled sign-ins privately and the assistant operated the browser. The task title appeared, blank submission added no row, and the title remained visible after reload. The deployed revision was unknown, screenshots were unavailable, and saved fields and server-side isolation remained unverified. [Assisted browser receipt](../../docs/week_11/RAI_LIVE_TEST_RECEIPT.md)

## 6. Representative Commits and PRs

- [`5778c17`](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/commit/5778c17) — automated task testing.
- [PR #132](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/132) — Week 15 index and report.
- [PR #133](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/133) — team portfolio.
- [PR #134](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/134) — readiness and fallback tracking.

## 7. Five Best Evidence Links

1. [Task test receipt](../../docs/week_10/Task-create-test-pass.md)
2. [Evidence register](../../docs/week_11/EVIDENCE_REGISTER.md)
3. [Assisted browser receipt](../../docs/week_11/RAI_LIVE_TEST_RECEIPT.md)
4. [Week 15 weekly report](../../docs/week_15/weekly-report.md)
5. [Final presentation materials](../07-final-presentation/README.md)

## 8. Technical Questions I Can Answer

- **Why test a whitespace-only title?** It checks that a title containing only spaces is rejected and leaves storage empty.
- **What does the storage assertion prove?** In the unit harness, one valid task with the expected title is present in the in-memory store immediately after creation.
- **What did the browser run establish?** The assistant observed the title after reload. Confirming server-side persistence requires a dated service receipt on an identified build. Account isolation requires its own evidence. [Assisted browser receipt](../../docs/week_11/RAI_LIVE_TEST_RECEIPT.md)

## 9. Limitations and Deferred Work

The assisted run had an unknown deployed revision and no sanitized screenshot. Saved fields and server-side isolation remained unverified. Week 15 rehearsal outcomes and fallback switch times require a dated receipt.

## 10. Reflection

**What I learned:** I now record the build and compare saved field values before calling a persistence check complete. Seeing a title after refresh is a useful checkpoint. Confirming where it was stored requires evidence from the backing service.

## 60-Second Technical Defense

I tested the task service with a valid title and a whitespace-only title. I
checked that valid input returns the expected task, invalid input leaves
storage empty, and one successful creation leaves exactly one matching task
in memory. The focused rerun passed all three checks. In the assisted browser
run, the title stayed visible after refresh. My next check would identify the
deployed revision and compare the saved fields with a sanitized service
response and subsequent read.

## Navigation

[Team portfolios](README.md) · [Final portfolio](../README.md)
