# Testing Strategy and Environments

**Review date:** 2026-11-30  
**Repository baseline:** `29e6646f736636b01fb0adcf285281da1b633346`  
**Release decision:** **NO-GO - Pending Live Security and Release Verification**

## Purpose

This strategy defines what each test type can establish, the metadata required for a trustworthy result, and the boundaries between local, mocked, live-service, and independent evidence.

## Core rule

A test result is valid only for the identified criterion, environment, revision, operator, and evidence. A stronger-sounding label must never replace a missing check.

## Read with

- [Current architecture and data flow](CURRENT_ARCHITECTURE_AND_DATA_FLOW.md)
- [Setup and deployment handoff](SETUP_DEPLOYMENT_HANDOFF.md)
- [Evidence register and screenshot catalog](EVIDENCE_REGISTER_AND_SCREENSHOT_CATALOG.md)
- [Project status and roadmap register](STATUS_AND_ROADMAP_REGISTER.md)
- [Week 12 verification matrix](week_12/MVP_VERIFICATION_MATRIX.md)
- [Week 12 Playwright report](week_12/PLAYWRIGHT_E2E_REPORT.md)

## Result labels

- **Pass:** every stated acceptance criterion was observed in the identified environment.
- **Fail:** at least one criterion produced a repeatable result different from expected.
- **Blocked:** the check could not proceed because a named prerequisite or external dependency was unavailable.
- **Not run:** no valid execution occurred.

A partial observation must list the satisfied criterion and keep every unverified criterion explicit.

## Required test metadata

Every current receipt should record:

- stable claim or test identifier;
- date and time zone;
- source revision and deployed revision when applicable;
- URL or local route;
- browser, runtime, and active backing mode;
- operator and reviewer roles;
- repeatable steps;
- expected and actual results;
- result label;
- sanitized proof; and
- limitation, owner, and next action.

Unknown revision or environment fields must say **Unknown**, not disappear.

## Unit tests

Unit tests isolate functions, components, or state transitions using controlled inputs. They can establish deterministic behavior for the tested code at the recorded revision.

They do not prove browser integration, deployment configuration, live Supabase responses, email delivery, migration state, RLS enforcement, or independent usability. Passing counts must be tied to their command, revision, and output receipt.

## Static inspection

Static inspection traces files, schemas, policies, configuration, and call paths without executing the system. It is useful for identifying intended contracts, mismatches, missing setup steps, and security questions.

It cannot confirm runtime reachability, active configuration, applied migrations, returned data, or authorization behavior. Static findings should be phrased as repository observations until reproduced.

## Mocked browser tests

Mocked browser tests exercise UI behavior while replacing selected services, network responses, or identity state. They can verify rendering, navigation, validation, state transitions, and controlled error handling.

They do not establish live provider availability, real session behavior, cloud persistence, email delivery, production schema compatibility, or RLS denial. The mocked dependency and fixture must be named.

## Local end-to-end tests

Local E2E tests drive a real browser against a locally served build. They can establish integration across browser routes, DOM interaction, local runtime services, and the configured local environment.

The receipt must name whether services are mocked, Local Preview, or connected to a test project. Local E2E does not automatically establish the production deployment revision or production service behavior.

## Live-service checks

Live-service checks use an identified deployed or local build connected to the intended test service. They should record the service context without secrets, active revision, disposable data, request path, visible result, and returned or stored fields where safe.

A live UI observation is still criterion-specific. Cloud save/read does not automatically prove cross-account denial, and a successful request does not prove every policy or migration.

## Independent reproduction

Independent verification requires a non-author to follow written steps without verbal coaching. The receipt must record the tester login, environment, revision, help received, expected result, actual result, friction, and decision.

A documentation author or assistant-operated run may support evidence preparation but cannot be relabeled as independent teammate reproduction.

## Environment matrix

| Environment | Typical purpose | Can establish | Cannot establish by itself |
|---|---|---|---|
| Unit runner | Isolated logic | Tested function behavior | Browser or live services |
| Static repository | Contract review | Intended structure and risks | Runtime results |
| Mocked browser | UI integration | Controlled browser behavior | Real provider behavior |
| Local Preview | Recovery demonstration | Browser-local continuity | Cloud, sync, or RLS |
| Local plus test Supabase | Integration QA | Identified test-project behavior | Production deployment identity |
| Public deployment | Release candidate review | Behavior of mapped build | Unchecked policies or services |
| Independent run | Handoff quality | Reproducibility of written route | Criteria not included in the route |

## Evidence strength ladder

1. **Design intent:** architecture or plan only.
2. **Static support:** implementation or configuration inspected.
3. **Automated local result:** output tied to a revision and environment.
4. **Browser observation:** visible behavior with repeatable steps.
5. **Live-service result:** identified provider response or stored data.
6. **Independent reproduction:** non-author repeats the criterion uncoached.
7. **Accepted release evidence:** required criteria reviewed and explicitly approved.

Higher levels do not erase lower-level failures or expand beyond the tested criterion.

## Authentication strategy

Test valid and invalid signup, verification state, valid and invalid sign-in, refresh restoration, logout, recovery request, delivery, completed reset, and old-password rejection as separate criteria.

Use disposable accounts and private credential entry. A request acknowledgement is not delivery, a signed-in page is not session restoration, and a reset form is not proof that the old password was invalidated.

## Task strategy

Use a unique task title and record subject, deadline, completion state, and other supported fields. Test required-field rejection, save, read, display, edit, completion, delete, and reload as distinct criteria.

Compare named fields, not only counts. Identify whether persistence came from Local Preview or live storage, and retain failures after any workaround.

## RLS and account-isolation strategy

Account A creates a uniquely identified row. Account B then checks ordinary UI separation and separately attempts authenticated read, update, and delete access through an approved test method. Account A finally confirms the row is unchanged.

Only the direct denial results plus the owner recheck can satisfy `DATA-01`. A zero-item UI or hidden control is not server-side denial evidence.

## Quiz strategy

Record content source, question count, attempt initialization, answer selection, timing where applicable, completion, score display, retake state, history, analytics, and reload persistence as separate checks.

Client-visible correct answers and client scoring must remain disclosed. Secure scoring requires a trusted boundary and its own live evidence.

## AI service strategy

For AI quiz or tutor checks, record the deployed function revision, request category without private content, response class, validation outcome, fallback behavior, latency where relevant, and sanitized proof.

Mocked responses and repository function files do not establish live provider availability. Provider errors must remain visible and must not be converted into generated-content passes.

## Deployment verification strategy

A deployment check begins by mapping the public URL to an immutable source or build identifier. Then record asset loading, active backing mode, configuration class without values, core smoke results, and any service-specific checks.

A reachable page or successful hosting workflow is not proof of Supabase configuration, current migrations, cloud persistence, live functions, or account isolation.

## Defect handling

When a check fails:

1. preserve the original receipt and proof;
2. reduce the failure to repeatable steps;
3. search existing issues before opening a new one;
4. link the defect to its evidence identifier;
5. record severity, owner, and next check; and
6. rerun the exact criterion after a fix.

A related pass must not close a defect unless its Definition of Done is satisfied.

## Screenshot and output rules

- Capture the smallest complete view that proves the criterion.
- Include enough surrounding context to identify the route and state.
- Remove credentials, emails, tokens, recovery links, and private identifiers.
- Caption what the image proves and what it does not prove.
- Link automated output to its command, revision, and environment.
- Keep historical images dated and separate from current-window evidence.

A filename without a readable artifact is not proof.

## Ownership and next actions

| Evidence area | Primary role | Independent support | Next action |
|---|---|---|---|
| Unit and mocked browser | Feature owner | Reviewer | Preserve command, revision, and output |
| Local E2E | QA owner | Feature owner | Identify backing mode and fixtures |
| Live auth and recovery | Auth owner | Non-author tester | Complete credentialed criteria privately |
| Task and DATA-01 | Task/security owners | Two-account operator | Run direct denial and owner recheck |
| Quiz and AI services | Quiz/AI owners | Non-author tester | Separate mocked, live, and secure-scoring evidence |
| Deployment identity | Deployment owner | Documentation reviewer | Map URL to immutable revision |
| Independent handoff | Handoff owner | Designated teammate | Repeat written route without coaching |

Roles coordinate evidence; they do not imply member acceptance or completed sign-off.
