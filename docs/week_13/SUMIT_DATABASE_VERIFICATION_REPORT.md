**Project:** Smart Study Companion  
**Team:** Team 5  
**Database Reviewer:** Sumit Adhikari (`@adronnie`)  
**Role:** Database Management, Schema and RLS Verification  
**Date:** December 2, 2026  
**Overall Status:** PARTIALLY COMPLETED — Independent Verification Pending

## 1. Objective

Review the Smart Study Companion database model, verify database migrations, examine data persistence and security policies, and identify the remaining database verification requirements before the final project submission.

## 2. Completed Work

### 2.1 Database Model Preparation

- Prepared the proposed PostgreSQL database model for the AI Tutor feature.
- Defined the proposed database structure for AI Tutor conversations, messages, learning sessions, and usage tracking.

**Status:** COMPLETED — Proposed model.

**Limitation:** The proposed model was not applied to the live database. The application uses the separate `013_ai_tutor.sql` migration.

### 2.2 Database Migration Implementation — Team-Level Work

| Migration | Purpose | Recorded status |
|---|---|---|
| `013_ai_tutor.sql` | AI Tutor database structure | Reported applied manually |
| `014_task_description.sql` | Optional study task descriptions | Reported applied manually |
| `015_time_schedules.sql` | Study schedule management | Reported applied manually |
| `016_study_schedule_integrity.sql` | Schedule integrity and security improvements | Reported applied with 015 |

The November 30 live cloud verification report records the manual execution of these migrations through the Supabase SQL Editor.

However, exact migration parity, formal migration history, and my independent verification still require confirmation.

### 2.3 Task Description Verification

The following results were recorded in the team's live cloud verification report.

| Verification | Result |
|---|---|
| Task description column added | Reported PASS |
| Task created with a description | PASS |
| Description retained after page refresh | PASS |
| Description stored in Supabase | PASS |
| SQL query returned the saved description | PASS |
| Description editing | NOT RUN |
| Maximum description length validation | NOT RUN |

SQL query recorded in the existing report:

```sql
SELECT title, description, deadline, created_at
FROM public.tasks
ORDER BY created_at DESC
LIMIT 5;
```

The query returned the test task named `week13 database verification` with its stored description.

**Status:** PASS for the recorded creation and persistence scenario.

### 2.4 Time Schedule Database Verification

The team reported the creation of the following database tables:

- `study_schedules`
- `study_schedule_exceptions`

The team also reported enabling Row Level Security and identifying eight associated security policies.

| Verification | Result |
|---|---|
| Schedule database tables created | Reported completed |
| Schedule RLS enabled | Reported PASS |
| Security policies present | Reported PASS |
| Local PGlite database tests | 7/7 PASS |
| Independent migration review | Pending |
| Live cross-account security verification | NOT RUN |

Local database test results do not establish that live Supabase security policies correctly prevent unauthorized access.

## 3. Independent Database Verification Status

I performed database model testing on December 1, 2026. However, the original screenshots and exact SQL execution results must be attached to this report before individual test outcomes can be confirmed.

| Verification | Current status |
|---|---|
| Proposed AI Tutor database model preparation | COMPLETED |
| December 1 database model testing | Reported performed — evidence pending |
| Migration 014 independent review | Pending confirmation |
| Migration 015 independent review | Pending confirmation |
| Migration 016 independent review | Pending confirmation |
| Exact tested commit SHA | Not recorded |
| Independent SQL execution evidence | Pending attachment |
| Live migration history reconciliation | Pending |
| Live DATA-01 verification | NOT RUN |

## 4. Remaining Database Work

### Priority 0 — Database and Security Verification

- [ ] Attach screenshots from the December 1 database model testing.
- [ ] Record the exact database environment used during testing.
- [ ] Record the exact tested Git commit SHA.
- [ ] Record the SQL queries personally executed and their actual results.
- [ ] Independently verify migration `014_task_description.sql`.
- [ ] Independently verify migration `015_time_schedules.sql`.
- [ ] Independently verify migration `016_study_schedule_integrity.sql`.
- [ ] Verify earlier migrations 009, 010 and 012.
- [ ] Confirm the active migration 013 AI Tutor schema.
- [ ] Reconcile the live database schema with repository migration files.
- [ ] Complete live two-account DATA-01 RLS verification.

### Priority 1 — Additional Functional Verification

- [ ] Verify task description editing.
- [ ] Verify optional and maximum-length task description validation.
- [ ] Independently verify schedule recurrence and exceptions.
- [ ] Verify schedule integrity constraints.
- [ ] Confirm database behavior for invalid data.

### Priority 2 — Documentation and Evidence

- [ ] Upload personal database verification screenshots.
- [ ] Link the tested migrations and commit SHA.
- [ ] Update the database and RLS verification documentation.
- [ ] Update the MVP Verification Matrix.
- [ ] Update my individual contribution in the Week 13 Weekly Report.
- [ ] Record the final database verification decision.

## 5. DATA-01 — Two-Account RLS Verification

**Current status:** NOT RUN  
**Priority:** P0 — Release Blocker

The purpose of DATA-01 is to verify that one authenticated student cannot access or modify another student's private database records.

| Test case | Expected result | Actual result |
|---|---|---|
| Student A creates a study task | Record saved successfully | Pending |
| Student A reads their own task | Access allowed | Pending |
| Student B attempts to read Student A's task | No unauthorized record returned | Pending |
| Student B attempts to update Student A's task | Unauthorized modification prevented | Pending |
| Student B attempts to delete Student A's task | Unauthorized deletion prevented | Pending |
| Student A confirms the original record is unchanged | Record remains intact | Pending |

**Requirements:**

- Two authorized disposable student accounts.
- A verified Supabase-backed testing environment.
- Authenticated database or API requests.
- Screenshots or execution logs showing the actual results.

If the necessary access is unavailable, this verification will be recorded as BLOCKED with the required access identified.

## 6. Current Problems and Limitations

| Problem | Severity | Status |
|---|---|---|
| Live two-account RLS verification incomplete | Blocker | NOT RUN |
| Earlier migration verification incomplete | Major | Pending |
| Exact live migration parity unconfirmed | Major | Pending |
| Independent migration review evidence incomplete | Major | Pending |
| Tested commit SHA missing | Major | Pending |
| December 1 personal testing screenshots not attached | Documentation | Pending |
| Task description boundary validation incomplete | Minor | NOT RUN |

The team's existing reports contain inconsistent migration verification statuses. The November 30 live cloud report records manual migration execution, while other documentation still lists live verification as pending.

These records must be reconciled using the actual database schema, migration history, and execution evidence.

## 7. Evidence and References

- [Team 5 GitHub Repository](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design)
- [Database Migration Files](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/tree/main/supabase/migrations)
- [Week 13 Documentation](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/tree/main/docs/week_13)
- November 30 Live Cloud Migration and QA Verification Report
- December 1 independent database testing screenshots — pending attachment
- Personal database verification issue — pending link
- Tested commit SHA — pending confirmation

## 8. Response to Professor's Feedback

The database review assignment has been identified, and existing team-level database implementation and testing results have been reviewed.

My remaining responsibility is to provide evidence of the exact migrations, environment, commit, SQL queries, and verification checks that I personally executed.

I will record only verified results as PASS. Any incomplete or inaccessible checks will remain pending, NOT RUN, or BLOCKED as appropriate.

## 9. Final Status

| Area | Status |
|---|---|
| Proposed database model preparation | COMPLETED |
| Team-level database implementation | Reported completed for migrations 013–016 |
| Task description creation and persistence | Recorded PASS |
| Local automated database tests | 7/7 PASS |
| Independent database migration verification | PARTIALLY COMPLETED — Evidence pending |
| Live database security verification | NOT RUN |
| Final database approval | Pending |
| Overall release readiness | NO-GO — Pending Live Security and Release Verification |

**Conclusion:** Database implementation and initial functional verification have progressed. However, independent migration verification, personal evidence submission, and live RLS security verification must be completed before claiming full database readiness.

**Prepared by:** Sumit Adhikari (`@adronnie`)  
**Team:** Team 5 — Smart Study Companion
