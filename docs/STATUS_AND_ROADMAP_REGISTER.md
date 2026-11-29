# Status and Roadmap Register

**Project:** Smart Study Companion - Team 5  
**Current review date:** 2026-11-30  
**Current integration package:** Week 13  
**Release decision:** **NO-GO - Pending Live Security and Release Verification**

## Purpose

This register separates repository state, deployment state, verification state, ownership, and next actions. It does not replace the owning weekly reports or evidence receipts.

Use **Merged**, **Deployed**, **Pass**, **Fail**, **Blocked**, **Not run**, **Pending**, and **Historical** only within their stated boundaries.

## Current Repository State

| Area | Recorded state | Evidence boundary |
|---|---|---|
| Week 13 feature work | **Merged** through PRs #89-#91 | Repository integration only |
| Reviewer entry package | **Merged** through PR #102 | Documentation navigation only |
| Local automated checks | **Historical Pass records** | Named local and mocked environments |
| Selected deployed revision | **Unknown** | No confirmed source-to-site mapping |
| Live Supabase migration set | **Not run / unresolved** | Repository SQL is not application proof |
| Authenticated two-account RLS | **Not run** | UI separation is not server-side denial |
| Team release approval | **Pending** | Merges do not imply approval |

## Merged Work

Merged work is present on `main` and reviewable in repository history. It may include source, tests, documentation, and migrations. A merge establishes integration into the default branch; it does not establish that the same revision is deployed, configured, or verified against live services.

Current merged packages include the Week 13 feature set and the reviewer-entry documentation package. Consult their PRs and owning reports for exact scope.

## Deployment State

A deployment claim requires the tested URL, provider, date, operator, source revision, and deployed revision. Until that mapping is recorded, the deployed SHA remains **Unknown**.

GitHub Pages reachability, a personal-fork Vercel preview, and an organization deployment are distinct routes. A visible interface confirms reachability only; it does not prove cloud saves, migration state, email delivery, or account isolation.

## Verification State

Verification results belong to the environment and revision recorded in each receipt. Current records include static inspection, unit tests, local database-WASM checks, mocked browser checks, UI observations, and historical peer trials.

Live migration application, credentialed live E2E, direct authenticated RLS read/update/delete checks, and current independent reproduction remain unresolved unless a dated receipt explicitly says otherwise.

## Historical State

Older weekly records remain available as dated project history. Their result labels describe the build, environment, and evidence available at that time. A newer merge or document does not erase an earlier failure, and an earlier pass does not automatically transfer to a newer build.

When a result is superseded, retain the original record and link the newer receipt instead of rewriting the old outcome.

## Status Reading Order

1. [Reviewer guide](REVIEWER_GUIDE.md).
2. [Week 13 hub](week_13/README.md).
3. [Week 13 shared report](week_13/weekly-report.md).
4. [Project status](PROJECT_STATUS.md).
5. [Documentation roadmap](DOCS_ROADMAP.md).
6. This register for current gates, owners, and next actions.

Use owning evidence records for detailed results.

## Status Flow

```mermaid
flowchart LR
    A[Work proposed] --> B[Implemented on branch]
    B --> C[Merged to main]
    C --> D{Deployed revision known?}
    D -->|No| E[Deployment pending]
    D -->|Yes| F[Run environment-specific checks]
    F --> G{Acceptance criteria met?}
    G -->|Yes| H[Candidate for approval]
    G -->|No| I[Gap, owner, next action]
```

The flow prevents **Merged** from being used as a synonym for **Deployed** or **Pass**.

## Roadmap Horizons

| Horizon | Purpose | Rule |
|---|---|---|
| Now | Resolve evidence needed for the current release decision | No new scope should hide an unresolved release gate |
| Next | Improve reproducibility, setup, and independent verification | Start only with an owner and acceptance criterion |
| Later | Deferred enhancements and optional extensions | Keep outside current release claims |
| Historical | Preserve dated decisions and results | Never relabel as fresh evidence |

A roadmap horizon is prioritization, not a completion claim.

## Current Gate Summary

| Gate ID | Gate | Status |
|---|---|---|
| DEPLOY-01 | Identify the active deployed revision | **Unknown** |
| DATA-01 | Verify authenticated two-account data isolation | **Not run** |
| MIG-01 | Confirm the live ordered migration state | **Not run / unresolved** |
| E2E-01 | Run credentialed browser scenarios | **Not run** |
| HANDOFF-01 | Complete a current uncoached reproduction | **Blocked** |
| APPROVAL-01 | Record five explicit team decisions | **Pending** |

The release decision stays unchanged while required gates remain open.

## Gate Dependency Map

```mermaid
flowchart TD
    A[DEPLOY-01 revision identity] --> B[E2E-01 credentialed browser run]
    C[MIG-01 live migration state] --> B
    B --> D[DATA-01 two-account isolation]
    E[HANDOFF-01 independent reproduction] --> F[APPROVAL-01 team decisions]
    D --> F
    A --> F
```

The map shows evidence dependencies only. It does not report that any open gate has passed.

## Gate Evidence Requirements

Each gate receipt must include its ID, criterion, run date, source revision, deployed revision when applicable, environment, operator, reviewer, expected result, actual result, proof link, result label, limitation, owner, and next action.

Unknown fields remain **Unknown**. Missing execution remains **Not run**. A plan or checklist is not a test result.

## DEPLOY-01 Boundary

**Acceptance:** the selected public site is mapped to a specific source revision using a stable deployment record or equivalent provider evidence.

**Current status:** **Unknown**. Existing public links and screenshots do not establish which commit is active.

**Next evidence:** URL, provider, deployment timestamp, source SHA, deployed SHA, operator, and a sanitized provider or application receipt.

## MIG-01 Boundary

**Acceptance:** the required migration set is identified, applied in the documented order to a disposable live project, and checked without exposing secrets.

**Current status:** **Not run / unresolved** for the live project. SQL files and local database-WASM checks establish repository intent and local behavior only.

**Next evidence:** migration inventory, order, operator, project type, timestamps, safe output, and rollback or recovery notes.

## E2E-01 Boundary

**Acceptance:** the selected deployed build is exercised with private disposable accounts across the required authenticated browser routes, with expected and actual results recorded.

**Current status:** **Not run** for the credentialed live set. Local and mocked Playwright results remain valid within their recorded environments.

**Next evidence:** tested URL and revisions, browser, account roles, operator, scenario results, sanitized proof, failures, and skipped cases.

## DATA-01 Boundary

**Acceptance:** Account B cannot read, update, or delete Account A's private task through an ordinary authenticated session, and Account A's task remains unchanged after the checks.

**Current status:** **Not run** for direct authenticated denial. A zero-item Account B UI or separate task list is useful observation but not server-side RLS proof.

**Next evidence:** unique task fields, A reload result, B UI result, direct action results, final A recheck, operator, environment, revision, and sanitized proof.

## HANDOFF-01 Boundary

**Acceptance:** a designated non-author follows the written route without verbal coaching and records environment, revision, help received, expected result, actual result, friction, proof, and result label.

**Current status:** **Blocked** for the designated Week 13 retrial. The historical `jn-oli` trial remains evidence for its date and scope.

**Next evidence:** the completed `princekark` receipt or an honest blocker with owner and next attempt.

## APPROVAL-01 Boundary

**Acceptance:** all five current team members review the candidate evidence and record an explicit approve, reject, or needs-more-evidence decision.

**Current status:** **Pending**. Contribution rows, merged PRs, and silence do not count as approval.

**Next evidence:** dated decisions linked to the reviewed candidate revision and unresolved-gate summary.

## Gate Ownership Matrix

| Gate | Primary role | Support role | Acceptance owner |
|---|---|---|---|
| DEPLOY-01 | Deployment maintainer | Documentation lead | Team reviewer |
| MIG-01 | Database owner | Setup reviewer | Database reviewer |
| E2E-01 | QA operator | Account holder | Independent reviewer |
| DATA-01 | Database and QA owners | Evidence recorder | Security reviewer |
| HANDOFF-01 | Designated non-author | Documentation coordinator | Handoff reviewer |
| APPROVAL-01 | All five members | Evidence lead | Team collectively |

Exact personal assignments remain pending until the responsible member confirms them in the owning record.

## Next-Action Quality Check

Every open roadmap item must include:

- one named owner or role;
- one observable action;
- the target environment;
- the acceptance criterion;
- the required proof;
- any dependency; and
- a date or scheduling state when known.

Do not close a gate because a document exists. Close it only when its acceptance evidence is linked and reviewed.
