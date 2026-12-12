# StudioBook Project Phases

This document groups the StudioBook capstone work into seven clear phases. The source folders remain organized by file type and technical responsibility; this phase guide shows where each phase's work lives without moving or duplicating application and database files.

## Phase I — Business Process and Project Proposal

**Purpose:** Define the studio-booking workflow, business rules, scope, and proposed solution.

**Project files**
- `docs/business_process/` — BPMN diagram and booking lifecycle.
- `docs/proposal/` — proposal scope and portal workflow diagram.

**Evidence to keep here:** approved process diagrams, requirements, scope decisions, and workflow explanations.

## Phase II — Data Sourcing and Database Design

**Purpose:** Document the source data, data requirements, normalization, and logical database design.

**Project files**
- `data/` — dataset information and raw-data location.
- `docs/design/` — ERD, data dictionary, and normalization notes.

**Evidence to keep here:** source-data description, cleaning notes, normalization steps, ERD, and data dictionary.

## Phase III — Oracle Database Environment Setup

**Purpose:** Record the Oracle environment and the steps required to prepare the database for StudioBook.

**Project files**
- `database/setup/` — database setup instructions.
- `screenshots/` — database setup evidence.

**Evidence to keep here:** environment configuration guidance and screenshots from your own setup.

## Phase IV — Database Implementation and Data Validation

**Purpose:** Create the relational schema, constraints, indexes, views, sample data, and validation checks.

**Project files**
- `database/ddl/` — tables and database objects.
- `database/dml/` — sample data scripts.
- `database/tests/` — integrity and validation scripts.

**Evidence to keep here:** execution output, validation results, and screenshots from your own database runs.

## Phase V — PL/SQL Programming and SQL Analysis

**Purpose:** Implement the database business logic and provide useful operational and analytical queries.

**Project files**
- `plsql/packages/` — core StudioBook package.
- `plsql/analytics/` — reporting package.
- `queries/` — booking, revenue, and reporting queries.
- `plsql/00_run_all.sql` — main PL/SQL execution script.

**Evidence to keep here:** package specifications and bodies, query results, and test output.

## Phase VI — Business Rules, Security, Auditing, and Tracing

**Purpose:** Enforce important business rules and make database activity traceable.

**Project files**
- `plsql/audit/` — audit package and triggers.
- `trace/` — tracing notes and evidence.
- `database/tests/` — relevant validation scripts.
- `screenshots/` — implementation and execution evidence.

**Evidence to keep here:** audit demonstrations, rule-validation results, and trace screenshots.

## Phase VII — TypeScript Web Application

**Purpose:** Provide the StudioBook booking interface and administration workflow.

**Project files**
- `app/src/` — TypeScript application source and tests.
- `app/static/` — browser interface and styles.
- `app/package.json` — application scripts and dependencies.
- `local-demo/` — separate lightweight local demonstration.

**Evidence to keep here:** build/test output and screenshots of the working application.

---

## Submission and evidence checklist

- [ ] Keep each deliverable in its existing project folder listed above.
- [ ] Use descriptive, numbered filenames for SQL scripts and screenshots.
- [ ] Add screenshots only when they show genuine execution or application evidence.
- [ ] Do not commit passwords, private environment files, customer information, or real payment evidence.
- [ ] Update the main [README](../README.md) when setup instructions or project structure change.

**Organization note:** These phases are a guide to the project workflow. They do not claim that a phase is complete merely because its folder or documentation exists.
