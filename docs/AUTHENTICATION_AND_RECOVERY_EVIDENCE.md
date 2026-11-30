# Authentication and Recovery Evidence

**Review date:** 2026-11-30  
**Repository baseline:** `1593a205f4f7edb936776d6884ed10d5813df3b6`  
**Release decision:** **NO-GO - Pending Live Security and Release Verification**

## Purpose

This package separates signup, verification, sign-in, session restoration, logout, recovery request, email delivery, completed reset, and old-password rejection into independently reviewable criteria.

## Read with

- [Evidence register and screenshot catalog](EVIDENCE_REGISTER_AND_SCREENSHOT_CATALOG.md)
- [Testing strategy and environments](TESTING_STRATEGY_AND_ENVIRONMENTS.md)
- [Setup and deployment handoff](SETUP_DEPLOYMENT_HANDOFF.md)
- [Historical Week 12 authentication and SMTP verification](week_12/AUTH_SMTP_VERIFICATION.md)

## Current boundary

Repository files and historical receipts show substantial implementation and local evidence. They do not establish a fresh credentialed run on an identified deployed revision. Account-dependent criteria remain pending unless a dated receipt proves them.

## Current status snapshot

| Criterion group | Current status | Missing evidence |
|---|---|---|
| Signup and verification | **Pending** | Current identified-build receipt |
| Sign-in and refresh restoration | **Pending** | Credentialed deployed-build run |
| Logout and protected-route recheck | **Not run** | Current same-session receipt |
| Recovery request and delivery | **Pending** | Same-account delivery receipt |
| Reset and old-password rejection | **Not run** | Complete same-account sequence |

No row is upgraded by this documentation package.

## Criterion dependency diagram

```mermaid
flowchart LR
  S[Valid signup request] --> V[Verification state]
  V --> L[Valid sign-in]
  L --> R[Refresh restoration]
  R --> O[Logout and route recheck]
  L --> Q[Recovery request]
  Q --> D[Email delivery]
  D --> P[Completed reset]
  P --> X[Old password rejected]
  X --> N[New password accepted]
```

A later criterion does not retroactively prove an earlier one unless the same receipt records both.

## Environment and account boundary

Every receipt names the URL, source and deployed revision, browser, active Supabase or Local Preview mode, operator, and date. Use disposable Account A and Account B roles while keeping private identifiers outside the repository.

The user enters passwords, verification codes, and recovery links privately. If deployed revision identity is unavailable, record **Unknown**.

## Signup evidence checklist

- valid required fields submit;
- invalid email and missing fields reject;
- password policy and confirmation behave as implemented;
- duplicate-account handling is neutral;
- post-signup verification state matches project policy; and
- proof excludes credentials and private account identifiers.

Client rejection supports UI validation only; provider responses require a live-service receipt.

## Verification evidence checklist

Record the configured verification requirement, post-signup state, delivery result, verification action, and resulting account state as separate fields.

A displayed "check your email" message proves request acknowledgement only. Do not store the verification link or code. Delivery and activation remain incomplete until observed with the disposable account.

## Sign-in evidence checklist

- valid verified account reaches the intended authenticated route;
- incorrect credentials receive a safe rejection;
- empty or malformed input is handled clearly;
- messages avoid revealing whether an account exists; and
- visible signed-in state is captured without account identifiers.

A successful screen does not prove refresh restoration, logout, or database authorization.

## Session restoration checklist

1. Sign in to the identified environment.
2. Record the authenticated route and backing mode.
3. Reload the page.
4. Wait for session initialization.
5. Confirm the same authenticated state.
6. Record any flash, redirect, or failure.

This supports refresh restoration only; new-browser, expired-session, and multi-device behavior are separate.

## Logout evidence checklist

**Expected:** logout ends the active browser session, returns the user to the intended unauthenticated route, and prevents protected content from remaining usable after reload.

Record the visible transition and protected-route recheck. Clearing only local UI state is not a complete pass when a provider session remains active.

## Recovery request checklist

Use a disposable verified account. Submit the request privately and record the environment, time window, neutral acknowledgement, and sanitized result.

Request acknowledgement does not establish delivery, link validity, reset completion, or old-password rejection. Unknown-account handling should avoid disclosing account existence.

## Recovery delivery checklist

Record whether a message arrives within the agreed window, the receiving test-mailbox role without its address, and the timestamp. Do not capture recipient details, token, code, or full link.

Delivery proves receipt by the test mailbox only. It does not prove link validity, reset completion, or credential invalidation.

## Completed reset checklist

The user opens the recovery link privately, enters a new disposable password, submits the reset, and records only the visible completion state. Then sign out and sign in with the new password.

A loaded reset form or success toast without a new-password sign-in check is incomplete. Do not save disposable credentials in the browser.

## Credential invalidation checklist

After the same receipt's confirmed reset and sign-out:

1. attempt sign-in with the old password privately;
2. record the expected rejection;
3. sign in with the new password; and
4. record the expected success.

An old-password failure caused by a different account or input error is not valid invalidation evidence.

## Provider boundary

Supabase Auth is the intended live identity provider. Repository configuration and UI paths establish design intent; only an identified live session establishes provider behavior.

Provider availability, email delivery, token validity, expiration, single-use links, and session invalidation are distinct criteria. Service dashboards or static configuration screenshots do not replace user-path receipts.

## UI and service distinction

| Observation | What it supports | What it does not prove |
|---|---|---|
| Form rejects missing field | Browser validation | Provider rejection |
| Signup acknowledgement | Request handling | Delivery or activation |
| Signed-in dashboard | Visible session state | Reload restoration or RLS |
| Recovery acknowledgement | Request accepted or safely neutral | Email delivery |
| Reset success message | Visible completion state | Old-password invalidation |
| Empty protected view | UI state | Direct authorization denial |

## Local Preview distinction

Local Preview can demonstrate form layout, browser validation, navigation, and simulated state. It cannot establish Supabase account creation, provider email delivery, live session restoration, password reset, token invalidation, or protected database access.

Every receipt must identify Local Preview, mocked authentication, or live Supabase explicitly.


## Authentication privacy safeguards

- Never record passwords, verification codes, recovery links, tokens, cookies, private email addresses, or secret values.
- Use disposable accounts and redact account identifiers from screenshots and output.
- Capture only the minimum UI and metadata needed to establish the criterion.
- If a secret is exposed, stop the run, remove the artifact, and rotate or revoke the credential before continuing.


## Live authentication receipt template

| Field | Recorded value |
|---|---|
| Run date and operator | **Pending** |
| Source revision | **Unknown** |
| Deployed revision | **Unknown** |
| URL and browser | **Pending** |
| Service mode | **Pending** |
| Signup and verification | **Not run** |
| Login | **Not run** |
| Session restoration and logout | **Not run** |
| Recovery request and delivery | **Not run** |
| Reset and old-password rejection | **Not run** |
| Sanitized proof | **Pending** |
| Next action | Run the complete credentialed sequence on one identified deployed revision. |


## Authentication evidence matrix

| Evidence ID | Criterion | Status | Evidence needed |
|---|---|---|---|
| AUTH-01 | Signup and validation | **Pending** | Identified-build request and validation receipt |
| AUTH-02 | Verification state | **Pending** | Same-account verification receipt |
| AUTH-03 | Sign-in | **Pending** | Valid and invalid sign-in results |
| AUTH-04 | Session restoration | **Not run** | Refresh and protected-route recheck |
| AUTH-05 | Logout | **Not run** | Session removal and route denial |
| AUTH-06 | Recovery request and delivery | **Pending** | Request plus same-account delivery evidence |
| AUTH-07 | Reset and old-password rejection | **Not run** | Completed reset sequence |


## Authentication ownership matrix

| Area | Evidence owner | Operator | Reviewer | Next action |
|---|---|---|---|---|
| Signup and verification | Team to confirm | **Pending** | Non-author teammate | Run disposable-account flow |
| Sign-in | Team to confirm | **Pending** | Non-author teammate | Record valid and invalid results |
| Session and logout | Team to confirm | **Pending** | Non-author teammate | Refresh, logout, and recheck routes |
| Recovery delivery | Team to confirm | **Pending** | Non-author teammate | Confirm provider delivery safely |
| Reset and invalidation | Team to confirm | **Pending** | Non-author teammate | Complete reset and old-password check |
| Evidence review | Documentation lead | **Pending** | Team reviewer | Reconcile receipts without upgrading gaps |
