# Security, RLS, and Privacy Evidence

**Review date:** 2026-11-30  
**Release decision:** **NO-GO - Pending Live Security and Release Verification**

## Purpose

This package separates anonymous access, authenticated row isolation, migration identity, deployment identity, secret handling, screenshot privacy, and incident response into reviewable criteria.

No new security test is claimed by this documentation package.


## Current security status

| Gate | Status | Missing evidence |
|---|---|---|
| Anonymous access denial | **Pending** | Identified live-service run |
| Authenticated row isolation | **Not run** | Direct read/update/delete checks |
| Migration identity | **Pending** | Applied migration receipt |
| Deployed revision identity | **Unknown** | Build-to-SHA mapping |
| Secret and privacy audit | **Pending** | Dated reviewer receipt |


## Security evidence flow

```mermaid
flowchart LR
  E[Identified environment] --> M[Applied migrations]
  M --> A[Anonymous checks]
  A --> U[Authenticated user A]
  U --> B[Authenticated user B]
  B --> R[Read update delete checks]
  R --> I[Owner integrity recheck]
  I --> P[Privacy and secret audit]
```

UI separation does not replace direct authorization checks.


## Environment boundary

Every security receipt records URL, browser or client, source revision, deployed revision, Supabase project identity in a non-secret form, migration state, operator, reviewer, and date. Unknown build identity prevents a release-grade conclusion.


## Anonymous access criterion

Without an authenticated session, attempt only approved read and mutation checks for protected resources. Record endpoint or table boundary, response status, returned rows, and sanitized output. A redirected UI is not direct proof of database denial.


## Authenticated cross account read criterion

Create a disposable Account A record, then use Account B's ordinary authenticated session for an approved direct read check. Record the row identifier safely, response, and final owner recheck. Mark **Not run** if tokens cannot be handled without exposure.


## Authenticated update isolation criterion

Using Account B's approved authenticated boundary, attempt to modify one disposable Account A field. Record response status and affected-row count, then verify Account A's value is unchanged. UI controls hidden from B are not direct update-denial evidence.


## Authenticated delete isolation criterion

Using Account B's approved authenticated boundary, attempt to delete Account A's disposable record. Record response and affected rows, then recheck the record as A. Never test against non-disposable or teammate data.


## Migration inventory criterion

List repository migrations in intended order, identify prerequisites and dependencies, and distinguish files present in Git from migrations confirmed as applied. A migration filename is static evidence only.


## Applied migration receipt

A live receipt identifies project, timestamp, migration versions, execution result, and reviewer without exposing connection strings. Migrations 009, 010, and 012 remain unresolved until the target project confirms their applied state.


## Deployed revision identity

Record the public URL, hosting deployment identifier, source commit SHA, deployment timestamp, and method used to establish the mapping. A successful page load or repository branch name does not identify the deployed revision.


## Privileged key boundary

Service-role or equivalent privileged keys must never be shipped to the browser, committed, logged, or placed in screenshots. Client code uses only intended public configuration; privileged operations stay in controlled server-side boundaries.


## Browser configuration criterion

Record which public environment-variable names are present without recording values. Confirm missing configuration produces an explicit mode or safe failure. Local Preview must not be described as authenticated cloud behavior.


## Secret scanning criterion

Review tracked documentation and evidence for tokens, private keys, passwords, recovery links, cookies, connection strings, and private email addresses. Record tool or manual method, revision, date, reviewer, and findings without reproducing any secret.


## Screenshot privacy criterion

Inspect every image for private emails, account identifiers, browser profiles, notifications, recovery links, tokens, row keys, and unrelated tabs. Crop or redact before upload, then verify the rendered repository image again.


## Log privacy criterion

Sanitized outputs may include status codes, safe identifiers, and minimal response structure. Exclude request headers, authorization material, cookies, full provider payloads, and personal content. Link the receipt rather than pasting raw logs.


## Data minimization criterion

Use disposable accounts and synthetic records, retain only evidence needed for the criterion, and remove unnecessary identifiers. Do not broaden data collection merely to make a screenshot look complete.


## Incident response note

If sensitive material is exposed, stop the run, remove the public artifact, revoke or rotate the affected secret, inspect access history where available, and record a sanitized incident receipt. Never preserve a secret as evidence.


## Live security receipt template

| Field | Recorded value |
|---|---|
| Date, operator, reviewer | **Pending** |
| URL and client | **Pending** |
| Source and deployed revision | **Unknown** |
| Project and migration state | **Pending** |
| Anonymous checks | **Not run** |
| Cross-account read/update/delete | **Not run** |
| Owner integrity recheck | **Not run** |
| Secret, screenshot, and log audit | **Pending** |
| Sanitized proof | **Pending** |


## Security verification matrix

| ID | Criterion | Status |
|---|---|---|
| SEC-01 | Anonymous read and mutation denial | **Pending** |
| DATA-01 | Authenticated read isolation | **Not run** |
| DATA-02 | Authenticated update isolation | **Not run** |
| DATA-03 | Authenticated delete isolation | **Not run** |
| DATA-04 | Owner integrity after checks | **Not run** |
| MIG-01 | Required migrations applied | **Pending** |
| DEPLOY-01 | Deployed revision identified | **Unknown** |
| PRIV-01 | Secrets and evidence privacy audit | **Pending** |


## Security ownership matrix

| Area | Evidence owner | Operator | Reviewer | Next action |
|---|---|---|---|---|
| Anonymous checks | Security owner to confirm | **Pending** | Non-author reviewer | Run approved live checks |
| Authenticated isolation | Security owner to confirm | **Pending** | Non-author reviewer | Run read, update, delete, recheck |
| Migrations | Database owner to confirm | **Pending** | Team reviewer | Record applied versions |
| Deployment identity | Deployment owner to confirm | **Pending** | Team reviewer | Map build to source SHA |
| Privacy audit | Documentation lead | **Pending** | Team reviewer | Review images, logs, and links |


## Owner integrity criterion

After Account B read, update, and delete attempts, return to Account A and compare the disposable record with its captured pre-check state. Record title, ownership, status, and existence. Any unauthorized change is a failure requiring immediate defect tracking and containment.
