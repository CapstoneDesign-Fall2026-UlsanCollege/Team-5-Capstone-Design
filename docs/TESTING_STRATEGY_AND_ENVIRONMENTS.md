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
- [Project status and roadmap register](STATUS_AND_ROADMAP_REGISTER.md)
- [Week 12 verification matrix](week_12/MVP_VERIFICATION_MATRIX.md)
- [Week 12 Playwright report](week_12/PLAYWRIGHT_E2E_REPORT.md)
