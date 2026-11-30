# Current Architecture and Data Flow

**Review date:** 2026-11-30  
**Repository baseline:** `bf31004ffc32478d307c8696c2c5401bada26b9f`  
**Release decision:** **NO-GO - Pending Live Security and Release Verification**

## Purpose

This register gives reviewers one current route through the browser, authentication, service, storage, migration, deployment, and Local Preview boundaries. It links to owning documents instead of replacing them.

## Evidence boundary

Repository presence establishes intended structure only. It does not prove the active deployed revision, live migration state, credentialed browser behavior, multi-account isolation, or production RLS enforcement. Those claims remain pending until a dated receipt identifies the environment, revision, operator, expected result, actual result, and proof.

## Read with

- [Reviewer guide](REVIEWER_GUIDE.md)
- [Project status and roadmap register](STATUS_AND_ROADMAP_REGISTER.md)
- [Week 13 handoff package](week_13/README.md)
- [Historical Week 12 release package](week_12/README.md)
- [Backend architecture record](week_10/backend-architecture.md)
- [Setup and deployment handoff](SETUP_DEPLOYMENT_HANDOFF.md)
- [Historical setup instructions](week5/SETUP_INSTRUCTIONS.md)

## Browser entry points

The repository exposes multiple browser surfaces with different purposes:

- `public/index.html` and its bundled scripts represent the current public application route.
- `Frontend/index.html` is retained as historical prototype material and must not be used as proof of the current full-stack path.
- Authentication pages initiate user-facing session actions, while application views render subjects, tasks, quizzes, analytics, and supporting tools.
- A rendered page proves only that browser assets loaded. It does not identify the deployed commit or confirm live service access.

## Supabase Auth boundary

Supabase Auth is the intended identity boundary for signup, sign-in, session restoration, logout, and recovery. The browser may hold an authenticated session and pass its access context to data services.

A successful form message or visible signed-in screen does not by itself prove email delivery, recovery completion, session restoration after a new browser launch, or authorization for database rows. Credentialed receipts must record those criteria separately.

## Service layer boundary

Modules under `src/services/` and browser service adapters are intended to translate UI actions into authenticated data operations. They should own field mapping, request construction, response handling, and user-safe errors.

Static inspection can confirm that a function or mapping exists in the repository. Only an identified runtime receipt can confirm that the deployed browser called the expected service with the expected result.

## PostgreSQL and RLS boundary

PostgreSQL is the intended durable store for profiles, subjects, tasks, quiz content, attempts, and related records. Row Level Security policies are intended to bind user-owned rows to the authenticated identity.

Policy text in a migration is repository evidence, not production enforcement evidence. `DATA-01` remains unresolved until ordinary authenticated Account B read, update, and delete attempts are recorded and Account A's row is rechecked unchanged.

## Migration boundary

Files under `supabase/migrations/` define ordered schema and policy changes. A migration can be merged while the target project remains on an earlier state.

For live acceptance, a receipt must identify the target project without exposing secrets, list the applied migration identifiers in order, record the operator and date, and show a safe post-migration smoke check. Migrations `009`, `010`, and `012` remain live-state gates in the current status register.

## Local Preview boundary

Local Preview is a browser-only recovery route that can use local storage when live service configuration is unavailable. It is valuable for demonstrating layout and local interaction continuity.

Local Preview cannot establish cloud persistence, multi-device sync, email delivery, Supabase session behavior, database field mapping, or RLS isolation. Every receipt must name this mode explicitly when it is active.

## Deployment routes

The repository contains public-hosting and Vercel-oriented routes. A reachable URL confirms availability of a rendered build only.

A deployment receipt must connect the URL to a repository revision or immutable build identifier, record its environment configuration class without values, and distinguish deployment success from live Supabase verification. The active deployed revision is currently **Unknown** in the review package.

## Architecture context

```mermaid
flowchart LR
  U[Student browser] --> R{Configured route}
  R -->|Local Preview| L[Browser localStorage]
  R -->|Supabase-backed| A[Supabase Auth]
  A --> S[Application services]
  S --> D[(PostgreSQL)]
  D --> P[RLS policies]
  M[Ordered migrations] --> D
  B[Deployment build] --> U
```

The diagram shows intended boundaries. It does not assert that the active deployment uses the latest revision or that the live project has every migration and policy applied.

## Task input validation

The intended task path begins in the browser with a selected subject, non-blank title, deadline, and optional supporting fields. Client validation should reject missing required values before a persistence request is sent.

A UI observation that no new task appears after a blank submission supports only the visible validation outcome. It does not establish which code path rejected the input or whether a direct service call enforces the same rule.

## Task save path

1. The student submits validated task fields.
2. The browser maps those fields into the task service contract.
3. The authenticated service sends the request with the active user context.
4. PostgreSQL stores the row if schema, constraints, and RLS permit it.
5. The service returns either the saved record or a handled failure.

Repository inspection can trace these intended steps. A live save claim requires the request environment, deployed revision, returned fields, and sanitized proof.

## Task read and display path

After a save or page entry, the service should query rows visible to the authenticated user, map database fields to the UI model, and render the task title, subject, deadline, completion state, and other supported fields.

Task count alone is insufficient evidence. A receipt must compare the named task's expected fields with the actual rendered fields and state whether the source was live Supabase or Local Preview.

## Task reload path

A reload check should close the gap between transient UI state and a subsequent read:

1. record the uniquely named task and its fields;
2. reload the identified browser route;
3. wait for session and data initialization;
4. locate the same task;
5. compare every recorded field; and
6. identify the backing mode.

Survival in Local Preview proves browser-local continuity only. Cloud persistence requires a confirmed Supabase-backed environment and source revision.

## Task evidence boundary

| Criterion | Repository support | Current evidence boundary | Remaining gate |
|---|---|---|---|
| Required-field validation | UI and service paths are inspectable | Historical and assisted UI observations exist | Identified deployed-build receipt |
| Save and read | Service and schema paths exist | Browser observations do not identify the backing store conclusively | Live request/response receipt |
| Reload persistence | Written steps and prior observations exist | Deployed revision and mode remain uncertain | Repeat on identified live build |
| Account isolation | RLS intent exists in migrations | UI separation is not direct denial evidence | `DATA-01` read/update/delete checks |

## Quiz content path

Quiz content may come from curated repository data or an AI-assisted generation route. The browser should receive only the fields needed to present a question and accepted choices.

The source of each demonstrated quiz must be identified. A rendered quiz does not prove that a live Edge Function ran, that content was newly generated, or that correct answers were protected from the client.

## Quiz attempt path

The intended attempt flow records the selected answer, progression, timing where applicable, completion state, and history or analytics update. Retake should create a clean attempt state without corrupting prior results.

Unit and mocked browser checks can support state transitions. Live persistence requires an identified Supabase-backed run with the stored attempt read back after reload.

## Quiz scoring boundary

Client-visible scoring is suitable for prototype interaction but does not provide a trusted scoring boundary when correct answers are delivered to the browser. A stronger design keeps answer keys away from ordinary clients and evaluates responses in trusted server-side logic.

Current documentation must therefore distinguish visible scoring behavior from secure scoring. No secure server-side scoring claim is made here.

## AI quiz boundary

AI quiz generation depends on the configured request route, deployed function availability, provider configuration, response validation, and safe fallback behavior. Repository files and schema establish design intent only.

Until a dated live-service receipt identifies the deployed function revision and sanitized response, AI-generated content remains an unresolved live-service claim. Static or mocked results must stay labeled with their actual environment.

## Intended and verified matrix

| Area | Intended route | Repository evidence | Verified now | Explicit gap |
|---|---|---|---|---|
| Authentication | Browser to Supabase Auth | Auth UI, config, and service paths | Local and historical checks only | Current credentialed deployed-build receipt |
| Tasks | UI to service to PostgreSQL | UI, service, schema, and migrations | Unit/static plus limited browser observations | Live save/read/reload and direct isolation |
| Quiz | Content to attempt to history | Quiz UI, services, data, tests | Unit/mocked evidence exists | Live persistence and trusted scoring boundary |
| AI quiz | Browser to deployed function | Function and supporting documentation | Repository presence only for current review | Live function revision and response receipt |
| Local Preview | Browser to localStorage | Fallback path is documented | Suitable for local interaction evidence | Cannot satisfy cloud or RLS gates |
| Deployment | Build to public browser route | Hosting configuration exists | Public UI has been observed historically | Active deployed revision identity |

## Ownership and next actions

| Boundary | Primary role | Review support | Next evidence action |
|---|---|---|---|
| Deployment identity | Deployment owner | Documentation lead | Record URL, immutable revision, date, and environment class |
| Live migrations | Database owner | Security reviewer | Record ordered applied migrations and safe smoke check |
| Task save/read | Task owner | Non-author tester | Repeat named-field save and reload on identified live build |
| RLS isolation | Database/security owner | Two-account operator | Run authenticated read, update, and delete checks, then recheck Account A |
| Quiz persistence | Quiz owner | Non-author tester | Read the stored attempt after reload in a confirmed live session |
| AI quiz service | AI feature owner | Reviewer | Record deployed function revision and sanitized live response |

These are role assignments for evidence coordination, not inferred member acceptance. Team sign-off remains pending until recorded by each member.
