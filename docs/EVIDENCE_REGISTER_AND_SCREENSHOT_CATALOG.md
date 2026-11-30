# Evidence Register and Screenshot Catalog

**Review date:** 2026-11-30  
**Repository baseline:** `dd005630ff5749d2da968d6dcfdb55285be59846`  
**Release decision:** **NO-GO - Pending Live Security and Release Verification**

## Purpose

This register gives each current claim a stable identifier and a consistent route to its environment, revision, operator, expected result, actual result, proof, and limitation. It also defines how historical screenshots and outputs remain traceable without becoming new evidence.

## Read with

- [Testing strategy and environments](TESTING_STRATEGY_AND_ENVIRONMENTS.md)
- [Authentication and recovery evidence](AUTHENTICATION_AND_RECOVERY_EVIDENCE.md)
- [Task, deadline, and persistence evidence](TASK_DEADLINE_PERSISTENCE_EVIDENCE.md)
- [Current architecture and data flow](CURRENT_ARCHITECTURE_AND_DATA_FLOW.md)
- [Setup and deployment handoff](SETUP_DEPLOYMENT_HANDOFF.md)
- [Project status and roadmap register](STATUS_AND_ROADMAP_REGISTER.md)
- [Week 12 verification matrix](week_12/MVP_VERIFICATION_MATRIX.md)

## Current boundary

This package catalogs evidence rules and known gaps. It does not create a fresh test, screenshot, deployment mapping, live migration result, or team approval.

## Stable identifier families

- `AUTH-##`: signup, sign-in, session, logout, and recovery.
- `TASK-##`: task validation, save, read, edit, completion, delete, and reload.
- `DATA-##`: database, migration, ownership, and RLS behavior.
- `QUIZ-##`: quiz content, attempt, timer, scoring, retake, history, and analytics.
- `AI-##`: AI quiz, tutor, Edge Function, validation, and fallback behavior.
- `DEPLOY-##`: build, URL, revision identity, and hosting checks.
- `HANDOFF-##`: independent reproduction, coaching, friction, and acceptance.

Identifiers remain stable when a result changes; dated receipts record each run.

## Claim record fields

Each register entry must contain:

| Field | Requirement |
|---|---|
| Identifier and criterion | One observable acceptance statement |
| Run date | Date and time zone |
| Source and deployed revision | SHA or **Unknown** |
| Environment | URL, browser/runtime, and backing mode |
| Operator and reviewer | Distinct roles where applicable |
| Steps | Repeatable and ordered |
| Expected and actual | Written separately |
| Result | Pass, Fail, Blocked, or Not run |
| Proof | Readable link to screenshot, output, or receipt |
| Limitation | What remains unverified |
| Owner and next action | Named role and concrete follow-up |

## Evidence types

- **Unit test:** isolated executable result.
- **Static inspection:** repository or configuration observation.
- **Mocked browser:** UI behavior with controlled dependencies.
- **Local E2E:** real browser against a local build.
- **UI observation:** visible state without direct service proof.
- **Live-service response:** identified provider or database behavior.
- **Independent reproduction:** non-author follows the written route uncoached.
- **Approval record:** explicit reviewer or team decision.

Every proof link must name its type.

## Result rules

- **Pass** requires every criterion in the entry to be observed.
- **Fail** preserves the differing actual result and linked defect.
- **Blocked** names the unavailable prerequisite and next action.
- **Not run** states that no valid execution occurred.

When a receipt contains both observed and missing criteria, split the entry or keep the overall result non-passing. Do not use "mostly complete" as a substitute for a result.

## Current and historical evidence

Current evidence identifies the active review window, environment, and source revision. Historical evidence keeps its original date, context, operator, and limitations.

A historical screenshot may explain progress but cannot prove the current build. When a newer run supersedes an older result, link both and state what changed rather than deleting the earlier record.

## Screenshot naming

Use a predictable, sortable filename:

`YYYY-MM-DD_<identifier>_<environment>_<step>_<result>.png`

Example: `2026-11-30_TASK-03_test-supabase_reload_pass.png`.

The filename supports navigation but does not replace the receipt. Avoid names, emails, account IDs, tokens, or secrets in filenames.

## Screenshot caption standard

Each image caption states:

1. identifier and criterion;
2. date, environment, and revision;
3. operator role;
4. visible behavior;
5. result label; and
6. explicit limitation.

Example limitation: "Shows Account B's empty task list after reload; does not prove direct authenticated read, update, or delete denial."

## Automated output receipts

Store or link output with:

- command or workflow name;
- source revision;
- runtime and environment;
- test filter or suite scope;
- pass, fail, skip, and total counts;
- start or completion date;
- operator; and
- relevant limitations.

A count copied into Markdown without the underlying output or run link is a summary, not complete proof.

## Authentication identifiers

| ID | Criterion | Current evidence boundary | Next proof |
|---|---|---|---|
| `AUTH-01` | Valid signup request | Historical UI and implementation evidence | Identified current build receipt |
| `AUTH-02` | Invalid signup rejected | Mixed historical/local evidence | Repeatable current result |
| `AUTH-03` | Valid sign-in and refresh restoration | Assisted and historical observations | Credentialed deployed-build run |
| `AUTH-04` | Logout ends the session | Repository and test evidence | Current browser receipt |
| `AUTH-05` | Recovery request, delivery, reset, and old-password rejection | Partial criteria only | Complete disposable-account flow |

## Task identifiers

| ID | Criterion | Current evidence boundary | Next proof |
|---|---|---|---|
| `TASK-01` | Blank required title rejected | Unit/UI support exists | Identified build result |
| `TASK-02` | Valid task stores expected fields | Repository and limited browser evidence | Live save response and field receipt |
| `TASK-03` | Same fields survive reload | Assisted/historical UI observations | Confirmed live backing mode |
| `TASK-04` | Edit and completion persist | Automated and historical evidence | Current live read-back |
| `TASK-05` | Delete removes only the selected task | Repository/test support | Current live result and owner check |

## Data and RLS identifiers

| ID | Criterion | Current evidence boundary | Next proof |
|---|---|---|---|
| `DATA-01` | Account B cannot read, update, or delete Account A's task | UI separation is not direct denial | Run three authenticated actions and recheck A |
| `DATA-02` | Anonymous access follows intended policy | Static and automated support | Identified live project receipt |
| `DATA-03` | Required migrations are applied in order | Repository files exist | Record live state for `009`, `010`, and `012` |
| `DATA-04` | Browser/service fields match schema | Static reviews exist | Live save/read contract receipt |

## Quiz identifiers

| ID | Criterion | Current evidence boundary | Next proof |
|---|---|---|---|
| `QUIZ-01` | Quiz initializes expected content | Unit/mocked evidence | Current identified browser run |
| `QUIZ-02` | Attempt state and timer behave correctly | Automated/local evidence | Browser receipt on candidate build |
| `QUIZ-03` | Completion and score display correctly | Client-side evidence exists | Confirm stored attempt boundary |
| `QUIZ-04` | Retake starts a clean attempt | Issue-linked historical evidence | Current regression check |
| `QUIZ-05` | History and analytics persist | Repository/test support | Live read-back after reload |

## AI identifiers

| ID | Criterion | Current evidence boundary | Next proof |
|---|---|---|---|
| `AI-01` | AI quiz request reaches deployed function | Function source exists | Deployed revision and live response |
| `AI-02` | Generated content passes validation | Static/mocked support | Sanitized live validation receipt |
| `AI-03` | Provider failure uses safe fallback | Planned or local paths | Controlled current failure check |
| `AI-04` | Tutor request and response preserve scope | Repository documentation | Live function evidence |
| `AI-05` | Correct answers are not exposed beyond accepted boundary | Current limitation is documented | Trusted scoring design and test |

## Deployment identifiers

| ID | Criterion | Current evidence boundary | Next proof |
|---|---|---|---|
| `DEPLOY-01` | Public URL maps to immutable source revision | Public UI is known; mapping unresolved | Provider or workflow SHA receipt |
| `DEPLOY-02` | Candidate build loads required assets | Historical hosting evidence | Current build smoke receipt |
| `DEPLOY-03` | Candidate build uses intended service mode | Mode may fall back locally | Record safe configuration class and observed mode |
| `DEPLOY-04` | Team deployment is distinct from personal fork | Context is documented | Identify team-owned candidate URL |

## Handoff identifiers

| ID | Criterion | Current evidence boundary | Next proof |
|---|---|---|---|
| `HANDOFF-01` | Non-author follows core route without coaching | Historical peer trial exists | Fresh identified candidate-build run |
| `HANDOFF-02` | Clean setup completes from written guide | Receipt template exists | Assign non-author maintainer |
| `HANDOFF-03` | Reviewer can trace each release claim in three minutes | Navigation package exists | Timed reviewer trial |
| `HANDOFF-04` | Team members explicitly approve release decision | No inferred sign-offs | Record individual decisions |

## Limitation language

Use direct, criterion-specific wording:

- "Shows the UI result; does not establish the backing service."
- "Confirms repository implementation; does not establish deployment."
- "Confirms Account B's visible list; does not establish direct RLS denial."
- "Confirms request acknowledgement; does not establish email delivery."
- "Confirms local execution; does not establish production behavior."
- "Tester received coaching, so the run is not independent."

Avoid vague phrases such as "fully working" when only part of the path is evidenced.

## Evidence update workflow

1. Select the stable identifier and criterion.
2. Create a dated receipt before changing its status.
3. Record revision, environment, operator, and steps.
4. Attach sanitized proof and a precise caption.
5. Compare expected and actual results.
6. Assign Pass, Fail, Blocked, or Not run.
7. Link a distinct observed failure to an existing or new issue.
8. Update the summary register without erasing prior runs.
9. Request non-author review when the gate requires it.
10. Change release status only through the owning decision record.

## Reviewer audit route

A reviewer should be able to answer, in order:

1. What exact behavior is claimed?
2. Which stable identifier owns it?
3. Which build and environment were used?
4. Who operated and who reviewed it?
5. What was expected and what actually happened?
6. Is the proof readable and sanitized?
7. What does the proof not establish?
8. Does the linked issue or release gate match the result?
9. Who owns the next action?

If any answer is missing, the claim remains incomplete.

## Evidence ownership and next actions

| Register family | Primary role | Review role | Current next action |
|---|---|---|---|
| `AUTH` | Auth owner | Non-author tester | Complete credentialed recovery and session receipts |
| `TASK` | Task owner | QA reviewer | Repeat named-field save/read/reload on identified build |
| `DATA` | Database/security owner | Two-account operator | Complete `DATA-01` and migration receipts |
| `QUIZ` | Quiz owner | Non-author tester | Recheck retake and live persistence |
| `AI` | AI owner | Security/reliability reviewer | Record live function and fallback evidence |
| `DEPLOY` | Deployment owner | Documentation reviewer | Map candidate URL to immutable revision |
| `HANDOFF` | Handoff owner | Designated teammate | Perform uncoached setup and core route |

Ownership coordinates the next receipt and does not infer acceptance.
