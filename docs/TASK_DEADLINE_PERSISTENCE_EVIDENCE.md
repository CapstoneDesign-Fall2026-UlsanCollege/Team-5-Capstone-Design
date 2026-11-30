# Task, Deadline, and Persistence Evidence

**Review date:** 2026-11-30  
**Release decision:** **NO-GO - Pending Live Security and Release Verification**

## Purpose

This package separates task validation, field fidelity, deadline behavior, completion, edit, delete, reload persistence, two-account UI separation, and direct authorization checks into independently reviewable criteria.

No new product test is claimed by this documentation package.


## Current status snapshot

| Criterion | Status | Missing evidence |
|---|---|---|
| Valid task creation | **Pending** | Identified-build receipt |
| Blank-title rejection | **Pending** | Expected and actual result |
| Field fidelity and reload | **Pending** | Before/after comparison |
| Account B UI separation | **Pending** | Current two-account run |
| Direct read/update/delete denial | **Not run** | Authenticated service checks |


## Task evidence flow

```mermaid
flowchart LR
  I[Validated input] --> S[Save request]
  S --> R[Read task]
  R --> D[Display fields]
  D --> P[Reload page]
  P --> C[Compare saved fields]
  C --> B[Account B UI check]
  B --> A[Direct authorization checks]
  A --> F[Account A final recheck]
```

A later UI state does not retroactively establish a direct authorization result.


## Environment boundary

Every receipt records the date, operator, URL, browser, source revision, deployed revision, and active data mode. Unknown revisions remain **Unknown**. Local Preview, mocked storage, and live Supabase are named explicitly and are not treated as interchangeable.


## Valid task creation criterion

1. Sign in with a disposable Account A.
2. Enter a unique title, selected subject, and deadline.
3. Submit once and observe the resulting task.
4. Record expected and actual title, subject, deadline, status, and count.
5. Link sanitized proof or mark the criterion **Not run**.


## Blank-title rejection criterion

Submit a task with the title empty while keeping the remaining fields unchanged. Record the visible validation message, whether the task count changes, and whether any blank record appears after reload. A missing task alone does not prove server rejection unless the request boundary is observed.


## Field fidelity criterion

Compare the entered and displayed title, subject, deadline, completion state, and any identifier visible in a safe receipt. Record each field separately; a matching task count is not sufficient evidence of field fidelity.


## Deadline criterion

Use a known future deadline and record its input value, displayed date and time, relative deadline label, and time zone. Note any conversion or truncation. Deadline presentation does not by itself prove the stored database value.


## Completion criterion

Record the task before completion, perform the completion action once, and compare status, counts, analytics, and persisted fields after reload. A changed visual style without reload remains UI-only evidence.


## Edit criterion

Change one field at a time, record the previous and updated value, reload, and compare the same task. Preserve the task identifier where safely observable. If edit is unavailable or fails, record **Fail** or **Blocked** with the exact next check.


## Delete criterion

Delete a uniquely named disposable task, confirm its removal, reload, and confirm it does not return. Recheck counts and related views. A disappearance before reload does not establish persistence of deletion.


## Reload persistence criterion

Capture the task fields immediately before reload and again after a full reload. Compare title, subject, deadline, completion state, and count. State whether persistence is browser-local, mocked, or live-service backed.


## Account B UI separation criterion

Sign out of Account A, sign in privately as Account B, reload the task view, and search for Account A's unique task. Record what B sees without exposing account identifiers. This UI observation does not establish direct database denial.


## Direct read criterion

Using Account B's ordinary authenticated session, attempt the approved direct read check for Account A's task identifier. Record request boundary, response status, returned row count, operator, and sanitized output. If this cannot be executed safely, mark **Not run**.


## Direct update and delete criteria

Attempt only approved Account B update and delete checks against Account A's disposable task. Record each operation independently. A UI-hidden task is not evidence that update or delete was denied. Never place tokens or session material in documentation.


## Account A final recheck

Return to Account A after all Account B checks, reload, and confirm that the original task and each recorded field remain unchanged. This closes the test sequence but does not replace evidence for any skipped direct operation.


## Local Preview distinction

Local Preview can demonstrate input validation, task rendering, simulated completion, and browser-local reload behavior. It cannot establish authenticated Supabase persistence, row ownership, RLS read denial, update denial, or delete denial.


## Task evidence privacy safeguards

- Use disposable task content without personal or academic secrets.
- Exclude emails, passwords, tokens, cookies, row keys, and private account identifiers.
- Redact unrelated browser tabs, notifications, and account details.
- Capture only the minimum evidence needed for the criterion.
- Remove an exposed artifact and rotate any affected secret before continuing.


## Live task receipt template

| Field | Recorded value |
|---|---|
| Date and operator | **Pending** |
| URL and browser | **Pending** |
| Source revision | **Unknown** |
| Deployed revision | **Unknown** |
| Data mode | **Pending** |
| Unique task title | **Pending** |
| Valid and blank-title creation | **Not run** |
| Fields, deadline, completion | **Not run** |
| Reload comparison | **Not run** |
| Account B UI check | **Not run** |
| Direct read/update/delete | **Not run** |
| Account A final recheck | **Not run** |
| Sanitized proof | **Pending** |


## Task evidence matrix

| ID | Criterion | Status |
|---|---|---|
| TASK-01 | Valid creation | **Pending** |
| TASK-02 | Blank-title rejection | **Pending** |
| TASK-03 | Field fidelity and deadline | **Pending** |
| TASK-04 | Completion, edit, and delete | **Pending** |
| TASK-05 | Reload persistence | **Pending** |
| DATA-01 | Account B UI separation | **Pending** |
| DATA-02 | Direct read denial | **Not run** |
| DATA-03 | Direct update denial | **Not run** |
| DATA-04 | Direct delete denial | **Not run** |
| DATA-05 | Account A final integrity | **Not run** |


## Task evidence ownership

| Area | Evidence owner | Operator | Reviewer | Next action |
|---|---|---|---|---|
| Creation and validation | Team to confirm | **Pending** | Non-author teammate | Run valid and blank-title checks |
| Fields and deadlines | Team to confirm | **Pending** | Non-author teammate | Compare entered and displayed values |
| Completion, edit, delete | Team to confirm | **Pending** | Non-author teammate | Run each mutation independently |
| Reload persistence | Team to confirm | **Pending** | Non-author teammate | Compare all fields after reload |
| Account separation | Team to confirm | **Pending** | Security reviewer | Run UI and direct checks separately |
| Evidence reconciliation | Documentation lead | **Pending** | Team reviewer | Preserve unresolved boundaries |
