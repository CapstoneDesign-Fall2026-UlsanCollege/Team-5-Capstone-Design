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
- [Week 12 authentication checklist](week_12/AUTHENTICATION_TEST_CHECKLIST.md)

## Current boundary

Existing repository files and historical receipts show substantial implementation and local evidence. They do not establish a fresh credentialed run on an identified deployed revision. Account-dependent criteria remain pending unless a dated receipt proves them.

## Environment boundary

Every authentication receipt names the URL, source and deployed revision, browser, active Supabase or Local Preview mode, operator, and date. If deployed revision identity is unavailable, record **Unknown**.

A form rendered on a public URL proves asset delivery only. Authentication acceptance requires the relevant live or explicitly mocked criterion to be observed in the named environment.

## Disposable account rule

Use purpose-created accounts with non-sensitive test data. The user enters passwords, verification codes, and recovery links privately. Evidence must not include private email addresses, passwords, tokens, cookies, provider project identifiers, or full recovery URLs.

Account A and Account B roles should remain stable within a receipt while their private identifiers stay outside the repository.

## AUTH-01 valid signup

**Expected:** valid required fields submit successfully and the UI presents the correct next state for the configured verification policy.

**Record:** input category without private values, environment, revision, visible response, verification policy, and sanitized proof.

**Boundary:** a successful request does not prove email delivery, account activation, sign-in, or profile creation unless those criteria are separately checked.

## AUTH-02 invalid signup

Test invalid email format, missing required fields, weak or mismatched password according to the implemented policy, and duplicate-account handling as separate cases.

Record the expected validation source and actual message. A client-side rejection supports UI validation only; a server-side duplicate or policy response requires a live-service receipt.

## AUTH-03 verification state

Record whether the configured project requires email verification, the post-signup state, delivery result, verification action, and resulting account state.

Do not store the verification link or code. A displayed "check your email" message is request acknowledgement, not proof that the message arrived or that verification completed.

## AUTH-04 valid sign-in

**Expected:** a verified disposable account can sign in and reach the intended authenticated route.

Record the precondition, URL, build identity, visible authenticated state, and result without exposing credentials or account identifiers. A single successful screen does not prove refresh restoration, logout, or database authorization.

## AUTH-05 invalid sign-in

Test a syntactically valid but incorrect credential pair and, where safe, malformed or empty input. Record whether the rejection occurs before or after the service request and whether the message avoids revealing account existence.

Do not publish the attempted value. Rate-limit or lockout behavior requires separate, controlled approval and evidence.

## AUTH-06 session restoration

1. sign in to the identified environment;
2. record the authenticated route;
3. reload the page;
4. wait for session initialization;
5. confirm the same authenticated state; and
6. record any flash, redirect, or failure.

A reload within one tab supports refresh restoration only. New browser, expired-session, and multi-device behavior are separate criteria.

## AUTH-07 logout

**Expected:** logout ends the active browser session and returns the user to the intended unauthenticated route. Protected views should not remain usable after reload.

Record the visible transition and a protected-route recheck. Clearing only local UI state without invalidating or removing the active session is not a complete pass.

## AUTH-08 recovery request

Use a disposable verified account. Submit the recovery request privately and record only the environment, time window, visible acknowledgement, and sanitized result.

A neutral acknowledgement may be the correct security behavior even for unknown accounts. It proves only request handling, not delivery, link validity, reset completion, or old-password rejection.

## AUTH-09 recovery email delivery

Record whether a recovery message arrives within the agreed window, the receiving test mailbox context without its address, and the timestamp. Do not capture the message's private recipient, token, code, or full link.

Delivery proves the provider message reached the test mailbox. It does not prove the link opens, the reset succeeds, or the old password stops working.

## AUTH-10 completed password reset

The user opens the recovery link privately, enters a new disposable password, submits the reset, and records only the visible completion state. Then sign out and sign in with the new password.

A loaded reset form or success toast without a new-password sign-in check is incomplete. Browser password managers must not store the disposable credentials as part of the test.

## AUTH-11 old-password rejection

After a confirmed reset and sign-out, attempt sign-in with the old password privately. The expected result is rejection without revealing sensitive account state. Then confirm the new password still signs in.

This criterion must occur after the same receipt's completed reset. An old-password failure caused by an unrelated account or typo is not valid evidence.

## Recovery security and privacy

- Never record credentials, links, tokens, codes, cookies, or private email addresses.
- Use disposable accounts and non-sensitive profile data.
- Capture only neutral acknowledgement and final state.
- Record expiration or single-use behavior only through an approved, controlled check.
- Keep account enumeration messages neutral.
- If sensitive data is exposed, remove the artifact from publication and rotate or revoke the underlying secret through the owning service.

## Local Preview distinction

Local Preview can demonstrate form layout, browser validation, navigation, and simulated state. It cannot establish Supabase account creation, provider email delivery, live session restoration, password reset, token invalidation, or protected database access.

Every authentication screenshot or receipt must state whether Local Preview, mocked auth, or live Supabase was active.

## Live authentication receipt template

| Field | Result |
|---|---|
| Date and operator | **Pending** |
| Source and deployed revision | **Unknown** |
| URL and browser | **Pending** |
| Service mode | **Pending** |
| Disposable account roles | Account A / Account B; identifiers private |
| Signup and verification | **Not run** |
| Valid and invalid sign-in | **Not run** |
| Refresh restoration and logout | **Not run** |
| Recovery request and delivery | **Not run** |
| Completed reset and old-password rejection | **Not run** |
| Proof links | **Pending** |
| Limitation and next action | Assign credentialed operator on identified build |

## Current evidence matrix

| Criterion | Repository support | Current result boundary | Status |
|---|---|---|---|
| Signup UI and validation | Present and historically tested | Current deployed-build receipt missing | **Pending** |
| Sign-in UI | Present with assisted/historical observations | Credentialed revision identity missing | **Pending** |
| Session reload | Written route and partial observations | Fresh identified live run missing | **Not run** |
| Logout | Implementation/test support | Current protected-route recheck missing | **Not run** |
| Recovery request | UI and service paths exist | Delivery and completion are separate | **Pending** |
| Delivery, reset, old-password rejection | Design and partial records | Complete same-account receipt missing | **Not run** |

## Defects and blockers

Authentication failures should link to one existing issue when they share a root cause. A new issue requires a distinct, reproduced symptom with environment, revision, steps, expected result, actual result, severity, and sanitized proof.

Credential unavailability, verification delay, provider outage, unknown deployment revision, or missing live configuration should be recorded as **Blocked** with an owner and next check, not converted into a product failure without reproduction.

## Ownership and next actions

| Evidence area | Primary role | Support role | Next action |
|---|---|---|---|
| Signup and verification | Auth owner | Credentialed operator | Run disposable-account path on identified build |
| Valid/invalid sign-in | Auth owner | Non-author tester | Record live expected/actual results |
| Session and logout | Session owner | Browser tester | Reload and protected-route recheck |
| Recovery delivery | Auth/provider owner | Disposable-mailbox operator | Record delivery without message secrets |
| Reset and invalidation | Auth owner | Non-author tester | Complete reset, old rejection, and new sign-in |
| Evidence review | Documentation lead | Security reviewer | Check privacy, links, and criterion boundaries |

Roles coordinate evidence and do not infer acceptance or completion.
