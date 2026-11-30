# Quiz, Analytics, and AI Evidence

**Review date:** 2026-11-30  
**Release decision:** **NO-GO - Pending Live Security and Release Verification**

## Purpose

This package separates quiz interaction, timer, scoring, retake, history, analytics, AI quiz generation, AI Tutor, answer visibility, trusted scoring, and live Edge Function evidence.

No new product test is claimed by this documentation package.


## Current status snapshot

| Area | Status | Missing evidence |
|---|---|---|
| Core quiz interaction | **Pending** | Identified-build receipt |
| Timer, score, retake, history | **Pending** | End-to-end comparison |
| Analytics update | **Pending** | Source and result trace |
| AI quiz and tutor | **Pending** | Live-service receipt |
| Trusted scoring and answer privacy | **Not run** | Server-side verification |


## Evidence flow

```mermaid
flowchart LR
  Q[Quiz request] --> C[Question content]
  C --> A[Answer selection]
  A --> T[Timer and submit]
  T --> S[Score result]
  S --> H[History and analytics]
  Q --> G[AI generation path]
  G --> V[Response validation]
  V --> F[Fallback or accepted quiz]
```

A visible result does not by itself prove trusted scoring or live AI execution.


## Environment boundary

Every receipt names the date, operator, URL, browser, source revision, deployed revision, data mode, AI service mode, and test account role. Mocked output, Local Preview, repository inspection, and live Edge Function responses remain distinct evidence types.


## Quiz start criterion

Record the selected subject, quiz source, question count, start action, and first visible question. State whether content is seeded, local, mocked, database-backed, or generated. A rendered quiz does not establish its source.


## Answer selection criterion

Select and change an answer where supported. Record the selected state, navigation behavior, validation, and whether the answer persists between questions. Exclude answer content from screenshots when disclosure would weaken the assessment boundary.


## Timer criterion

Record the initial timer, observed countdown, expiry behavior, manual submission behavior, and any pause or navigation effect. Use timestamps where useful. A static timer screenshot does not prove countdown or expiry logic.


## Scoring criterion

Record answered count, expected score, displayed score, review state, and stored attempt where observable. Distinguish client-calculated results from trusted server-side scoring.


## Retake criterion

Complete one quiz, invoke Retake Quiz, and record whether a fresh attempt opens, answers reset, timer resets, and history preserves the previous attempt. Update an existing retake defect instead of creating duplicate tracking.


## Quiz history criterion

Record the attempt date, subject, score, question count, and ordering before and after reload. A visible history row does not establish account isolation or database persistence without the matching service boundary.


## Analytics criterion

Identify the quiz event expected to update analytics, record the pre-state and post-state, and compare totals, trends, and subject breakdown. State whether analytics are calculated locally, from stored attempts, or from a live query.


## Answer visibility boundary

Record whether correct answers are delivered to the browser before submission, visible in network or stored data, or revealed only after scoring. Repository inspection may identify a risk, but a live exposure claim requires a dated receipt.


## Trusted scoring boundary

Trusted scoring requires answer evaluation in a controlled server-side boundary that does not expose answer keys to an untrusted client. Until that path is identified and exercised, trusted scoring remains **Not run** regardless of visible score correctness.


## AI quiz request criterion

Record the user input, subject context, request boundary, authenticated function or provider used, source and deployed revision, and sanitized response metadata. Do not record prompts containing private student data or provider secrets.


## AI response validation criterion

Validate question count, required fields, option count, answer index, explanation shape, content safety, and schema compatibility before accepting generated content. Record rejected responses separately from successful fallback.


## AI fallback criterion

Trigger only a safe, known failure mode and record timeout, malformed response, unavailable service, or validation rejection. Confirm the user receives a clear fallback without treating fallback content as live AI success.


## AI Tutor boundary

Record tutor entry point, context supplied, provider route, response validation, error handling, and whether the session is stored. A visible assistant message does not establish live Edge Function execution or safe data handling.


## Edge Function criterion

A live Edge Function receipt identifies function name, deployed revision when known, authenticated request, response status, latency, schema validation, and sanitized output. Repository code or deployment instructions alone are static evidence.


## Local Preview distinction

Local Preview can demonstrate quiz layout, selection, navigation, seeded scoring, fallback UI, and analytics presentation. It cannot establish live AI generation, provider delivery, database persistence, account isolation, or trusted scoring.


## Quiz and AI privacy safeguards

- Exclude credentials, tokens, private emails, provider keys, and recovery data.
- Use synthetic prompts and disposable quiz content.
- Avoid publishing answer keys before an assessment boundary allows disclosure.
- Caption screenshots with what they show and what they do not prove.
- Remove exposed artifacts and rotate any affected secret.


## Live quiz and AI receipt template

| Field | Recorded value |
|---|---|
| Date and operator | **Pending** |
| URL and browser | **Pending** |
| Source and deployed revision | **Unknown** |
| Data and AI service mode | **Pending** |
| Quiz start, answer, timer, score | **Not run** |
| Retake, history, analytics | **Not run** |
| Answer visibility and trusted scoring | **Not run** |
| AI quiz, validation, fallback | **Not run** |
| AI Tutor and Edge Function | **Not run** |
| Sanitized proof | **Pending** |


## Quiz, analytics, and AI matrix

| ID | Criterion | Status |
|---|---|---|
| QUIZ-01 | Start and answer selection | **Pending** |
| QUIZ-02 | Timer and submission | **Pending** |
| QUIZ-03 | Score and retake | **Pending** |
| QUIZ-04 | History and analytics | **Pending** |
| QUIZ-05 | Answer visibility review | **Pending** |
| QUIZ-06 | Trusted scoring | **Not run** |
| AI-01 | AI quiz request and validation | **Pending** |
| AI-02 | AI fallback | **Pending** |
| AI-03 | AI Tutor live path | **Not run** |
| AI-04 | Edge Function live response | **Not run** |


## Ownership and next actions

| Area | Evidence owner | Operator | Reviewer | Next action |
|---|---|---|---|---|
| Core quiz | Team to confirm | **Pending** | Non-author teammate | Run identified-build quiz path |
| History and analytics | Team to confirm | **Pending** | Non-author teammate | Compare pre-state and post-state |
| Answer visibility and scoring | Security owner to confirm | **Pending** | Security reviewer | Inspect and run trusted boundary |
| AI quiz and fallback | AI owner to confirm | **Pending** | Non-author teammate | Run live validated request |
| AI Tutor and Edge Function | AI owner to confirm | **Pending** | Non-author teammate | Identify deployed function and run |
| Evidence reconciliation | Documentation lead | **Pending** | Team reviewer | Preserve gaps and source attribution |


## Package audit and pull request receipt

- Pull request: [#111](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/pull/111)
- Program position: quiz, analytics, and AI evidence, PR 9 of 12
- Commit count: exactly 25 focused documentation commits
- Scope: documentation only; no product or test code
- Audit: quiz interaction, analytics, AI, trusted scoring, and Edge Function claims remain separated
- Status audit: unperformed live checks remain **Pending** or **Not run**
- Privacy audit: no credentials, provider secrets, private emails, or answer keys added
- Release effect: none; **NO-GO - Pending Live Security and Release Verification** remains unchanged
- Signature rule: report Verified only after GitHub displays each badge
