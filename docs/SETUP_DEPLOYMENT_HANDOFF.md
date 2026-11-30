# Setup and Deployment Handoff

**Review date:** 2026-11-30  
**Repository baseline:** `73748d9942a1780049c6927f49a1600f1fb74bc8`  
**Release decision:** **NO-GO - Pending Live Security and Release Verification**

## Purpose

This guide gives a maintainer distinct routes for local setup, Local Preview, Supabase-backed work, GitHub Pages, and Vercel. It records what each route can demonstrate and what remains unverified.

## Read first

1. [Current architecture and data flow](CURRENT_ARCHITECTURE_AND_DATA_FLOW.md)
2. [Testing strategy and environments](TESTING_STRATEGY_AND_ENVIRONMENTS.md)
3. [Project status and roadmap register](STATUS_AND_ROADMAP_REGISTER.md)
3. [Existing setup instructions](week5/SETUP_INSTRUCTIONS.md#current-application-setup-2026-11-14)
4. [Week 13 handoff package](week_13/README.md)
5. [Historical Week 12 release package](week_12/README.md)

## Evidence boundary

Following setup steps does not itself prove deployment identity, live migration state, credentialed E2E, or RLS isolation. A completed reproduction receipt must identify the environment, revision, operator, date, expected result, actual result, and sanitized proof.

## Prerequisites

- Git and a current Node.js runtime suitable for the repository lockfile and build tooling.
- A browser for local review and evidence capture.
- Repository access appropriate to the intended role.
- A Supabase project only for the live-service route.
- Separate disposable accounts only when running credentialed isolation checks.

Do not place passwords, access tokens, service-role keys, recovery links, or private account identifiers in documentation or screenshots.

## Environment variables

Record variable **names** and purpose without recording values:

- `VITE_SUPABASE_URL`: public project endpoint used by the browser client.
- `VITE_SUPABASE_ANON_KEY`: public anonymous client key, still handled through environment configuration.
- Provider or function variables required by deployed server-side features must stay in the hosting or function secret store.

A populated environment does not prove that the intended project, migrations, or policies are active.

## Clean local setup route

1. Clone the intended repository revision.
2. Confirm the revision with `git rev-parse HEAD`.
3. Install dependencies using the repository lockfile.
4. Create local environment configuration from approved variable names only.
5. Start the documented development command.
6. Record the local URL and visible startup result.
7. Run the route-specific smoke checks below.

Do not reuse an unexplained existing working directory as a clean-setup receipt.

## Local Preview route

Use Local Preview when live service configuration is intentionally absent or unavailable. Record that mode visibly in the receipt.

This route can support layout, navigation, browser-local validation, and localStorage continuity checks. It cannot support claims about cloud persistence, email delivery, multi-device sync, live migrations, Edge Functions, or RLS isolation.

## Supabase-backed route

1. Select the approved test project and record a non-sensitive project label.
2. Configure only the browser-safe environment variables through the local environment.
3. Confirm the migration state separately before functional claims.
4. Start the app and record the exact source revision and local URL.
5. Use disposable accounts for credentialed checks.
6. Capture expected and actual results without credentials.

A signed-in UI is evidence of the observed session only; it is not proof that all database operations or policies are correct.

## Migration order

Treat migration filenames as an ordered history. Before applying changes:

1. inventory the target project's recorded migration state;
2. compare it with `supabase/migrations/` at the selected revision;
3. review pending SQL for dependencies and destructive operations;
4. apply only through the approved project workflow; and
5. record the applied identifiers and result without exposing connection details.

The current release gates specifically require live-state evidence for migrations `009`, `010`, and `012`.

## Safe post-migration check

After an approved migration run, use non-sensitive metadata and disposable records to confirm:

- expected tables and columns are present;
- required policies are enabled;
- an authenticated owner can complete the intended operation;
- an unrelated authenticated account receives the expected denial; and
- cleanup leaves no shared test data behind.

Repository SQL or dashboard screenshots alone do not satisfy the direct authenticated behavior check.

## Authentication smoke check

Record these as separate criteria:

1. valid sign-up request;
2. invalid input rejection;
3. email verification state when applicable;
4. valid sign-in;
5. invalid sign-in handling;
6. session restoration after reload;
7. logout; and
8. recovery request, delivery, completed reset, and old-password rejection.

Acknowledgement of a recovery request is not proof of delivery or reset completion.

## Task smoke check

Create a uniquely named task with a subject and deadline. Record its fields before and after reload. Then use a second disposable account to check ordinary UI separation and, separately, authenticated read, update, and delete denial. Return to Account A and confirm the task is unchanged.

UI separation alone does not satisfy `DATA-01`; direct denial results and the final owner recheck are required.

## Quiz smoke check

Record the quiz source, expected question count, attempt state, selected answers, completion result, retake behavior, and history or analytics update. Reload and identify whether the result was read from live storage or Local Preview.

A visible quiz does not establish live AI generation or secure scoring. Live Edge Function use and trusted scoring remain separate gates.

## GitHub Pages route

Use the repository's configured Pages workflow and public URL as a browser-delivery route. Record the workflow run, source branch or revision, artifact result, and final URL.

A loaded Pages screen proves that static assets were delivered. It does not prove Supabase configuration, cloud save/read, credentialed E2E, or RLS isolation. Check the active mode before describing any behavior.

## Vercel route

Use the repository's Vercel configuration with the intended team project, environment class, and source revision. Record the project context without private identifiers, the deployment URL, immutable build reference when available, and result.

A personal-fork preview and an organization deployment are different evidence contexts. Neither should be presented as the other.

## Deployment revision identity

Before a public URL is used as release evidence, connect it to one immutable source identifier:

- hosting provider commit metadata;
- a build artifact manifest;
- an exposed non-sensitive build label; or
- a workflow run that records the commit SHA.

If the mapping cannot be established, record **Unknown**. Visual similarity is not revision evidence.

## Clean setup reproduction receipt

| Field | Result |
|---|---|
| Date and operator | **Pending** |
| Source revision | **Pending** |
| Environment and browser | **Pending** |
| Setup route | **Pending** |
| Dependency installation | **Not run** |
| App startup | **Not run** |
| Auth smoke check | **Not run** |
| Task smoke check | **Not run** |
| Quiz smoke check | **Not run** |
| Evidence links | **Pending** |
| Blocker and next action | Assign a non-author maintainer and record the first uncoached run |

This template is intentionally incomplete until a genuine clean setup is performed.

## Troubleshooting route

When setup fails, record the first failing step, exact non-sensitive message, environment, revision, and whether the problem reproduces after a clean restart. Check in this order:

1. selected revision and dependency state;
2. missing variable names without exposing values;
3. active Local Preview versus Supabase-backed mode;
4. migration compatibility;
5. browser console and network errors with secrets removed; and
6. hosting build logs with private data removed.

Do not convert a workaround into a pass without rerunning the original criterion.

## Recovery and rollback

For documentation-only failures, restore the last reviewed instructions and record the correction. For deployment or migration failures, use the owning platform's approved rollback path and preserve the failed receipt.

Never delete failed evidence or claim that a rollback proved the original change. Record the restored revision, remaining data impact, operator, date, and next validation step.

## Secret and evidence hygiene

- Keep environment values out of Markdown, screenshots, issue comments, and browser history.
- Redact private email addresses, tokens, recovery links, project references, and account identifiers.
- Use disposable test data that does not identify a person.
- Capture only the application area needed to prove the criterion.
- Review every image before publishing it.
- Revoke or rotate exposed credentials through the owning service; editing a screenshot is not sufficient remediation.

## Operator handoff

A non-author maintainer should be able to:

1. select the intended setup route;
2. identify the source revision;
3. configure variable names through an approved private channel;
4. start the application without verbal coaching;
5. run the matching smoke checks;
6. identify the active backing mode; and
7. record friction, help received, and the final result.

Any coaching received must be recorded so the run is not mislabeled as independent.

## Setup and deployment acceptance matrix

| Gate | Acceptance evidence | Current status | Owner role | Next action |
|---|---|---|---|---|
| Clean local setup | Uncoached receipt from clone through startup | **Not run** | Handoff owner | Assign non-author operator |
| Supabase-backed setup | Identified project class, revision, and smoke results | **Pending** | Integration owner | Run with disposable credentials |
| Live migrations | Ordered applied identifiers and safe checks | **Pending** | Database owner | Verify `009`, `010`, and `012` |
| GitHub Pages identity | Workflow run tied to source SHA | **Pending** | Deployment owner | Record immutable mapping |
| Vercel identity | Team deployment tied to source SHA | **Pending** | Deployment owner | Distinguish team and fork contexts |
| Account isolation | Direct authenticated denial plus owner recheck | **Not run** | Security owner | Complete `DATA-01` |
| Team acceptance | Explicit member sign-offs | **Pending** | Team | Review receipts after gates pass |
