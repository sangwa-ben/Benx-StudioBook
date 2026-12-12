# StudioBook Project Phases

This guide tracks the seven capstone phases against the deliverables currently identified in the workspace. Status labels describe available project files and evidence; a folder or guide alone does not count as completed work.

## Progress overview

| Phase | Focus | Status |
| --- | --- | --- |
| I | Business process and project proposal | Not assessed |
| II | Data sourcing and database design | Partial |
| III | Oracle PDB creation and environment setup | Missing |
| IV | Tables, data loading, and validation | Partial |
| V | PL/SQL programming and SQL analysis | Missing |
| VI | Triggers, security, auditing, and tracing | Missing |
| VII | Final documentation, presentation, and application | Partial |

## Phase I — Business Process and Project Proposal

**Status: Not assessed in the latest deliverables review.**

**Purpose:** Define the studio-booking workflow, business rules, scope, and proposed solution.

**Project files**
- `docs/business_process/` — BPMN diagram and booking lifecycle.
- `docs/proposal/` — proposal scope and portal workflow diagram.

**Evidence:** Review the proposal and process requirements against the official Phase I brief before assigning a completion status.

## Phase II — Data Sourcing and Database Design

<badge color="warning">Partial</badge>

**Purpose:** Document the source dataset, data requirements, normalization, and logical database design.

**Already present**
- ERD.
- Data dictionary.
- Normalization notes covering five tables.

**Still required**
- [ ] Add the source dataset under `data/raw/`.
- [ ] Create a dataset card describing source, purpose, fields, format, and provenance.
- [ ] Record data-quality counts (such as total rows, missing values, duplicates, and invalid values).
- [ ] Show real source-row examples through UNF, 1NF, 2NF, and 3NF.
- [ ] Provide a raw-source-field to normalized-table/column mapping.

**Suggested locations**
- `data/raw/` — original dataset; preserve an untouched source copy.
- `data/dataset-card.md` — dataset description and provenance.
- `data/quality-report.md` — reproducible quality counts and findings.
- `docs/design/` — ERD, data dictionary, normalization examples, and field mapping.

## Phase III — Oracle PDB Creation and Environment Setup

<badge color="danger">Missing</badge>

**Purpose:** Demonstrate creation and configuration of the required Oracle Pluggable Database (PDB), not merely use of the pre-existing `FREEPDB1`.

**Still required**
- [ ] Numbered PDB creation script and documented PDB name.
- [ ] Separate administrator-user creation and privilege setup.
- [ ] Dedicated tablespace creation and configuration.
- [ ] Archive-log mode configuration or documented DBA procedure, as required by the course environment.
- [ ] Verification scripts for PDB state, users, tablespace, and archive mode.
- [ ] Genuine screenshots showing setup and verification.

**Suggested locations**
- `database/setup/01_create_pdb.sql`
- `database/setup/02_create_admin_user.sql`
- `database/setup/03_create_tablespace.sql`
- `database/setup/04_archive_mode.sql`
- `database/setup/05_verify_environment.sql`
- `screenshots/phase-iii/`

**Note:** Archive-mode changes may require CDB-level DBA privileges and a database restart. Do not run these scripts against a shared or production database without authorization.

## Phase IV — Tables, Data Loading, and Validation

<badge color="warning">Partial</badge>

**Purpose:** Create the relational schema, load source data safely, and demonstrate integrity and validation rules.

**Already present**
- Table DDL, constraints, indexes, and views.
- Sample data.
- One integrity-check script.

**Still required**
- [ ] Staging-table creation and import scripts.
- [ ] Data-cleaning/transformation scripts.
- [ ] Parent-first loading scripts that respect foreign-key dependencies.
- [ ] Demonstrations of constraints and delete rules (including relevant allowed and rejected operations).
- [ ] Expected-versus-actual row-count validation.
- [ ] Genuine PDB and script-execution screenshots.

**Suggested locations**
- `database/staging/` — staging table DDL and raw imports.
- `database/cleaning/` — cleaning and transformation scripts.
- `database/dml/` — ordered production-table loads.
- `database/tests/` — constraint, delete-rule, and row-count checks.
- `screenshots/phase-iv/`

## Phase V — PL/SQL Programming and SQL Analysis

<badge color="danger">Missing</badge>

**Purpose:** Implement and test database business logic and analytical SQL.

**Still required**
- [ ] Create the `plsql/` directory and organize procedures and functions.
- [ ] Implement the required package specification and package body.
- [ ] Demonstrate explicit cursor and bulk-processing techniques.
- [ ] Add required analytical queries using window functions.
- [ ] Answer the PL/SQL/design questions in the course brief.
- [ ] Add repeatable tests and execution evidence.

**Suggested locations**
- `plsql/procedures/`
- `plsql/functions/`
- `plsql/packages/`
- `plsql/cursors/`
- `plsql/analytics/`
- `plsql/tests/`
- `plsql/00_run_all.sql`

## Phase VI — Triggers, Security, Auditing, and Tracing

<badge color="danger">Missing</badge>

**Purpose:** Enforce database rules and demonstrate secure, auditable database operations.

**Still required**
- [ ] Trigger implementations for the required business rules.
- [ ] Audit table and audit-logging implementation.
- [ ] Role/user access-control scripts and privilege verification.
- [ ] Safe SQL-injection demonstration and parameterized-query mitigation.
- [ ] Tests showing trigger behavior, audit records, and access restrictions.
- [ ] Tracing instructions and genuine execution screenshots.

**Suggested locations**
- `plsql/triggers/`
- `plsql/audit/`
- `database/security/`
- `database/tests/phase-vi/`
- `trace/`
- `screenshots/phase-vi/`

**Brief note:** No separate Phase VI brief was included in the materials reviewed. Confirm exact trigger, security, audit, and tracing requirements against the instructor's official brief before implementation.

## Phase VII — Final Documentation, Presentation, and Application

<badge color="warning">Partial</badge>

**Purpose:** Deliver a reproducible project, explain its implementation, and demonstrate the working application.

**Already present**
- README.
- Business-process diagrams.
- ERD.
- Python web application.

**Still required**
- [ ] Document the actual PDB name, Oracle environment, and dataset provenance/details.
- [ ] Provide a complete, numbered end-to-end run order.
- [ ] Summarize the PL/SQL implementation and security/auditing features once implemented.
- [ ] Document the data pipeline from raw source through staging, cleaning, and final tables.
- [ ] Explain challenges and solutions.
- [ ] Add future-work recommendations.
- [ ] Add APA-formatted references.
- [ ] Prepare the final presentation.
- [ ] Add genuine application, database, and execution screenshots.
- [ ] Document the project's innovation and what distinguishes the solution.

**Suggested locations**
- `README.md` — concise overview, prerequisites, and run order.
- `docs/final-report.md` — full technical report and references.
- `docs/pipeline.md` — data pipeline.
- `docs/innovation.md` — innovation statement.
- `presentation/` — final presentation.
- `screenshots/phase-vii/` — genuine final evidence.

## Recommended repository layout

Keep existing source files in place. Add only the missing directories and deliverables as they are produced.

```text
data/
  raw/
  dataset-card.md
  quality-report.md
database/
  setup/
  staging/
  cleaning/
  ddl/
  dml/
  tests/
  security/
plsql/
  procedures/
  functions/
  packages/
  cursors/
  analytics/
  triggers/
  audit/
  tests/
docs/
  design/
  business_process/
  proposal/
  final-report.md
  pipeline.md
  innovation.md
presentation/
screenshots/
  phase-iii/
  phase-iv/
  phase-vi/
  phase-vii/
trace/
```

## Submission and evidence checklist

- [ ] Keep original source data unchanged; work on copies for cleaning.
- [ ] Use descriptive, numbered filenames for SQL scripts and screenshots.
- [ ] Record expected and actual results for validation scripts.
- [ ] Add screenshots only when they show genuine execution or application evidence.
- [ ] Do not commit passwords, private environment files, customer information, or real payment evidence.
- [ ] Recheck each status against the official course brief before submission.

**Status rule:** A phase remains Partial or Missing until its required deliverables and genuine evidence are present. This guide is a progress tracker, not a claim that unimplemented work has been completed.
