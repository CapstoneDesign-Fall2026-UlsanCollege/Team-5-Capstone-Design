# Reviewer Guide

**Project:** Smart Study Companion - Team 5  
**Current review package:** Week 13  
**Release decision:** **NO-GO - Pending Live Security and Release Verification**

## Purpose

This guide gives reviewers a short route through the current project record without replacing the evidence in its owning documents. It separates repository integration, local verification, deployed behavior, live-service checks, and independent reproduction so that one kind of evidence is not mistaken for another.

Use the linked source documents for full results. Missing or unverified checks remain **Pending**, **Blocked**, or **Not run**.

## Read First

1. [Week 13 hub](week_13/README.md) for the current integration and handoff status.
2. [Week 13 shared report](week_13/weekly-report.md) for dated work, evidence, and member rows.
3. [Week 13 handoff route](week_13/HANDOFF_ROUTE.md) for the uncoached UI reproduction path.
4. [Week 12 verification matrix](week_12/MVP_VERIFICATION_MATRIX.md) for the latest release-gate baseline.
5. [Contribution ledger](CONTRIBUTION_LEDGER.md) for ownership and evidence links.

Read these in order. Historical weekly records remain available, but they do not override a newer dated result.

## Current Release Boundary

- PRs #89-#91 are merged into `main`; this establishes repository integration only.
- Local unit, database-WASM, and mocked browser results remain dated local evidence.
- The deployed revision is **Unknown** until the selected site is mapped to a source SHA.
- Live migrations, credentialed browser E2E, and authenticated two-account RLS remain unresolved.
- Team approval is not inferred from merged code or documentation updates.

The current decision remains **NO-GO - Pending Live Security and Release Verification**.

## Status Vocabulary

| Label | Meaning |
|---|---|
| **Pass** | Every stated criterion was executed and met in the recorded environment. |
| **Fail** | The check ran and at least one stated criterion was not met. |
| **Blocked** | A required account, environment, permission, dependency, or operator was unavailable. |
| **Not run** | No execution occurred. |
| **Pending** | Evidence, review, ownership confirmation, or a follow-up action is still required. |
| **Historical** | A valid dated record that is retained but is not a fresh result for the current build. |

A partial observation must name the unverified criterion; it must not be summarized as a full Pass.

## Project Review Route

Use this route to understand what the project is, what is integrated, and what remains open:

1. [Root README](../README.md) - public project summary and architecture boundary.
2. [Week 13 hub](week_13/README.md) - current merged feature and handoff status.
3. [Week 13 report](week_13/weekly-report.md) - dated team record.
4. [Project status](PROJECT_STATUS.md) - unresolved release gates and historical snapshots.

A merged feature is repository evidence. It is not automatically deployment or live-service evidence.

## Testing and Evidence Route

Use this route to inspect what was tested and where the proof stops:

1. [Week 12 MVP verification matrix](week_12/MVP_VERIFICATION_MATRIX.md).
2. [Week 12 Playwright report](week_12/PLAYWRIGHT_E2E_REPORT.md).
3. [Week 11 evidence register](week_11/EVIDENCE_REGISTER.md).
4. [Week 13 peer test notes](Peer%20test%20note.md).

Compare the recorded environment, revision, operator, expected result, actual result, proof, and limitation before accepting a claim.

## Setup and Handoff Route

Use this route when reproducing the project or handing it to another teammate:

1. [Current setup guidance](week5/SETUP_INSTRUCTIONS.md#current-application-setup-2026-11-14).
2. [Current task architecture boundary](week_10/backend-architecture.md#week-11-current-task-boundary).
3. [Week 13 handoff route](week_13/HANDOFF_ROUTE.md).
4. [Final demo roadmap](week9/FINAL_DEMO_ROADMAP.md).

Environment variable names may be documented. Values, passwords, tokens, recovery links, and private account identifiers must not be committed.

## Historical Route

Weekly folders preserve the project record from prototype scope through current handoff work. Treat their dates and status words as historical unless a newer current document explicitly adopts the same result.

- Weeks 1-6: scope, prototype, and midterm evidence.
- Weeks 7-10: post-midterm planning, account work, and slice ownership.
- Week 11: verification and proposed freeze baseline.
- Week 12: stabilization and release-readiness evidence.
- Week 13: current integration and handoff package.

Historical failures and unresolved findings remain visible; they are not rewritten as fresh passes.

## Reviewer Workflow

```mermaid
flowchart LR
    A[Choose a current claim] --> B[Open its owning record]
    B --> C[Check environment and revision]
    C --> D[Compare expected and actual]
    D --> E[Inspect sanitized proof]
    E --> F{All criteria supported?}
    F -->|Yes| G[Accept within stated boundary]
    F -->|No| H[Record gap, owner, and next action]
```

The workflow requires a documented gap when proof is missing. It never turns absence of evidence into a Pass.

## Claim-to-Evidence Checklist

A current claim is reviewable only when its record identifies:

- a stable claim or case identifier;
- the exact behavior and acceptance criterion;
- expected and actual results;
- result label;
- test date and operator;
- environment and revision;
- proof link; and
- known limitation or unverified criterion.

If a field is unknown, write **Unknown** rather than guessing.

## Evidence Metadata

Every fresh receipt should record the following metadata near its result:

| Field | Required value |
|---|---|
| Run date | Local date and time |
| Source revision | Full or short commit SHA, or **Unknown** |
| Deployed revision | Confirmed SHA, or **Unknown** |
| Environment | Local Preview, local Supabase-backed, GitHub Pages, Vercel, or other named route |
| Operator | Exact GitHub login or clearly identified assisted operator |
| Reviewer | Independent login, or **Pending** |
| Proof | Stable sanitized repository link |

Authorship, operation, and independent review are separate roles.

## Environment Boundaries

| Environment | What it can establish | What it cannot establish alone |
|---|---|---|
| Static inspection | Files, schema, and intended logic | Runtime behavior |
| Unit or mocked test | Isolated logic under controlled inputs | Live service configuration |
| Local Preview | Browser-only UI behavior | Cloud persistence or RLS |
| Local Supabase-backed run | Behavior against the named test project | Production deployment identity |
| Public page load | Reachability of that URL | Cloud save, email delivery, or account isolation |
| Live two-account check | Observed behavior for the recorded accounts and revision | Broader security assurance beyond tested actions |

The environment named in the receipt controls the scope of the conclusion.

## Revision Boundaries

A result belongs to the source and deployed revisions recorded at test time. When the deployed SHA is unknown:

1. Keep the deployment identity **Unknown**.
2. Do not transfer a local result to the public site.
3. Do not describe a page load as proof that a particular commit is deployed.
4. Retest after the deployment revision is established.

A merged commit and an active deployment can diverge; both identifiers matter.

## Screenshot Boundaries

A screenshot caption must state both the visible behavior and the proof boundary. Before linking an image:

- remove or obscure private email addresses, account identifiers, tokens, recovery links, and secrets;
- show the relevant control, state, or result clearly;
- identify date, environment, operator, and revision in the receipt;
- avoid using an old screenshot as proof of a fresh run; and
- state when the image shows UI separation but not server-side denial.

A filename is an index entry, not a substitute for expected and actual results.

## Unresolved Gate Ownership

| Gate | Current status | Owner or coordinator | Next action |
|---|---|---|---|
| Deployed revision identity | **Unknown** | Deployment owner / Team 5 | Record the active site and matching SHA. |
| Live migrations | **Not run / unresolved** | Database owners | Confirm ordered application on a disposable project and attach a safe receipt. |
| Credentialed browser E2E | **Not run** | QA owners | Run with private disposable accounts and publish sanitized outcomes. |
| Authenticated two-account RLS | **Not run** | Database and QA owners | Check read, update, and delete denial; recheck Account A data. |
| Independent handoff retrial | **Blocked** | `princekark`, coordinated by `RaiPrabin697` | Complete the written route without coaching and record the actual result. |
| Team release approval | **Pending** | All five members | Review evidence and record explicit decisions. |

Ownership identifies the next responsible role; it does not imply the check was completed.

## Reproduction Checklist

A non-author reviewer should be able to reproduce a selected route without verbal coaching:

1. Open the owning procedure and named environment.
2. Confirm prerequisites without exposing credentials.
3. Follow the written steps in order.
4. Record any help received.
5. Compare each expected result with the observation.
6. Save sanitized proof in the documented evidence location.
7. Record Pass, Fail, Blocked, or Not run.
8. Link any observed defect to an existing issue or create one only when distinct and reproduced.

A coached demonstration is useful context but is not independent reproduction.

## Reviewer Decision Record

For every reviewed claim, capture a short decision:

| Field | Entry |
|---|---|
| Claim ID | Stable identifier |
| Reviewer | Exact GitHub login |
| Evidence inspected | Links |
| Decision | Accept, reject, or needs more evidence |
| Boundary | What the decision covers |
| Gap | Missing criterion, if any |
| Owner | Responsible person or role |
| Next action | Reproducible follow-up |
| Date | Local date |

The decision record supplements the source receipt; it does not rewrite its result.

## Next-Action Register

A useful next action is concrete enough for another teammate to execute. Each unresolved item should say:

- **Owner:** exact login or named team role;
- **Action:** one observable check or document update;
- **Environment:** where it must occur;
- **Acceptance:** the criterion that closes the gap;
- **Evidence:** the receipt or proof expected; and
- **Dependency:** any account, permission, deployment, or migration prerequisite.

Avoid vague actions such as “test everything” or “finish documentation.”

## Reviewer Handoff Notes

Before handing the package to another reviewer:

- identify the current hub and report;
- name the candidate source and deployed revisions;
- list unresolved gates without hiding failed results;
- provide one written reproduction route;
- identify the evidence owner and independent reviewer;
- state whether any assistance was provided; and
- leave the release decision unchanged unless the acceptance criteria are genuinely met.

The Week 13 dropdown route is a UI handoff check. It does not replace live task persistence or RLS verification.

## Privacy and Publication Check

Before committing or linking evidence, confirm that it contains no:

- passwords, one-time codes, tokens, API keys, or service-role values;
- private email addresses or recovery URLs;
- account identifiers that are unnecessary for the result;
- browser history, unrelated tabs, or personal notifications;
- fabricated, relabeled, or out-of-date screenshots; or
- unsupported claims of deployment, cloud persistence, security denial, or independent testing.

Use exact GitHub logins only where attribution is required. Keep disposable account credentials private.
