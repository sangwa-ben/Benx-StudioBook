# StudioBook Project Phases

This guide maps the files from the **Initial clean StudioBook project** baseline into the seven capstone phases and tracks the deliverables still outstanding. It is an organization guide, not a claim that every script has been executed or every phase has been accepted.

**Baseline commit:** [Initial clean StudioBook project](https://github.com/sangwa-ben/Benx-StudioBook/commit/dbf761b6e865dcd5924f4768b00d93c3e0308d36)

## Progress overview

| Phase | Focus | Status |
| --- | --- | --- |
| I | Business process and project proposal | Partial |
| II | Data sourcing and database design | Partial |
| III | Oracle PDB creation and environment setup | Missing |
| IV | Tables, data loading, and validation | Partial |
| V | PL/SQL programming and SQL analysis | Partial |
| VI | Triggers, security, auditing, and tracing | Partial |
| VII | Final documentation, presentation, and application | Partial |

Statuses are based on the files present in the baseline commit and the outstanding items identified in the project review. Presence of source code does not prove successful execution or submission evidence.

## Phase I — Business Process and Project Proposal

**Status: Partial**

**Purpose:** Define the studio-booking workflow, business rules, scope, and proposed solution.

**Baseline files**
- `docs/business_process/booking_lifecycle.md`
- `docs/business_process/bpmn.drawio` and `bpmn.png`
- `docs/proposal/portal_scope.md`
- `docs/proposal/portal_booking.drawio` and `portal_booking.png`

**Still to verify/add**
- [ ] Check the business process and scope against every requirement in the official Phase I brief.
- [ ] Add any required proposal sections, approval evidence, or written justification not covered by the existing documents.

## Phase II — Data Sourcing and Database Design

**Status: Partial**

**Purpose:** Document the source dataset, data requirements, normalization, and logical database design.

**Baseline files**
- `data/dataset_card.md` — template exists, but its source details and quality results are still marked pending.
- `data/raw/.gitkeep` — placeholder only; no actual raw dataset is included.
- `docs/design/erd.md` and `erd.png`
- `docs/design/data_dictionary.md`
- `docs/design/normalization.md`

**Still required**
- [ ] Add the actual source dataset under `data/raw/` (preserve an untouched original).
- [ ] Complete the dataset card with source link, licence, format, size, collection date, record count, and record definition.
- [ ] Record reproducible quality counts: total rows, missing values by field, duplicates, inconsistent labels, and invalid formats/types.
- [ ] Show real source-row examples through UNF, 1NF, 2NF, and 3NF.
- [ ] Map each raw source field to its destination table and column.

**Suggested additions**
- `data/quality-report.md`
- `docs/design/raw_field_mapping.md`
- Extend the existing normalization notes with real before-and-after rows.

## Phase III — Oracle PDB Creation and Environment Setup

**Status: Missing**

**Purpose:** Demonstrate creation and configuration of the required project Oracle Pluggable Database (PDB), not merely connect to an existing PDB.

**Baseline file**
- `database/setup/README.md` — documents use of the existing `FREEPDB1` and creation of the `STUDIOBOOK` application user. It explicitly says it does not create the project-specific PDB.

**Still required**
- [ ] Numbered PDB creation script and documented PDB name.
- [ ] Separate administrator-user creation and privilege setup.
- [ ] Dedicated tablespace creation and configuration.
- [ ] Archive-log mode configuration or documented DBA procedure, as required by the course environment.
- [ ] Verification scripts for PDB state, users, tablespace, and archive mode.
- [ ] Genuine screenshots showing setup and verification.

**Suggested files**
- `database/setup/01_create_pdb.sql`
- `database/setup/02_create_admin_user.sql`
- `database/setup/03_create_tablespace.sql`
- `database/setup/04_archive_mode.sql`
- `database/setup/05_verify_environment.sql`
- `screenshots/phase-iii/`

**Safety note:** Archive-mode changes may require CDB-level DBA privileges and a database restart. Do not run setup scripts against a shared or production database without authorization.

## Phase IV — Tables, Data Loading, and Validation

**Status: Partial**

**Purpose:** Create the relational schema, load source data safely, and demonstrate integrity and validation rules.

**Baseline files**
- `database/ddl/01_create_tables.sql`
- `database/ddl/02_constraints.sql`
- `database/ddl/03_indexes.sql`
- `database/ddl/04_views.sql`
- `database/ddl/05_upgrade_existing_bookings.sql`
- `database/ddl/06_audit_log.sql`
- `database/ddl/08_add_deposit_approval.sql`
- `database/dml/01_sample_data.sql`
- `database/tests/01_data_integrity.sql`

**Still required**
- [ ] Staging-table creation and source import scripts.
- [ ] Data-cleaning and transformation scripts.
- [ ] Parent-first loading scripts that respect foreign-key dependencies.
- [ ] Demonstrations of constraints and delete rules, including allowed and rejected operations.
- [ ] Expected-versus-actual row-count validation for each load.
- [ ] Genuine PDB and script-execution screenshots.

**Suggested additions**
- `database/staging/`
- `database/cleaning/`
- Ordered load scripts under `database/dml/`
- Expanded tests under `database/tests/`
- `screenshots/phase-iv/`

## Phase V — PL/SQL Programming and SQL Analysis

**Status: Partial**

**Purpose:** Implement and test database business logic and analytical SQL.

**Baseline files**
- `plsql/00_run_all.sql` — installation/run script for the PL/SQL objects.
- `plsql/packages/01_pkg_studiobook.pks`
- `plsql/packages/02_pkg_studiobook.pkb`
- `plsql/analytics/01_pkg_reports.pks`
- `plsql/analytics/02_pkg_reports.pkb`
- `queries/01_booking_reports.sql`
- `queries/02_revenue_analytics.sql`
- `database/tests/02_plsql_validation.sql`

**Still required**
- [ ] Verify that all required procedures and functions from the course brief are implemented and compile successfully.
- [ ] Add explicit cursor and bulk-processing examples if required by the brief; a `SYS_REFCURSOR` interface alone does not demonstrate every cursor/bulk requirement.
- [ ] Confirm the window-function queries cover the required analyses.
- [ ] Add written answers to the PL/SQL/design questions.
- [ ] Add feature-level tests for procedures, functions, package behavior, error cases, and transaction outcomes.
- [ ] Capture genuine execution output and screenshots.

**Suggested additions**
- `plsql/procedures/`, `plsql/functions/`, `plsql/cursors/`, and `plsql/tests/`
- `docs/design/plsql_design_answers.md`
- Keep the existing package and query files in their current locations unless a move is necessary.

## Phase VI — Triggers, Security, Auditing, and Tracing

**Status: Partial**

**Purpose:** Enforce database rules and demonstrate secure, auditable database operations.

**Baseline files**
- `database/ddl/06_audit_log.sql` — audit-log table structure.
- `plsql/audit/01_pkg_audit.pks`
- `plsql/audit/02_pkg_audit.pkb`
- `plsql/audit/03_trg_booking_audit.sql`
- `plsql/audit/04_trg_payment_audit.sql`
- `plsql/audit/05_trg_audit_log_guard.sql`
- `queries/03_audit_log.sql`
- `trace/README.md` — placeholder instructions only.

**Still required**
- [ ] Verify trigger behavior with repeatable insert, update, and delete tests.
- [ ] Add role/user access-control scripts and privilege verification.
- [ ] Add a safe SQL-injection demonstration and show the parameterized-query mitigation.
- [ ] Add tests proving access restrictions and audit records.
- [ ] Complete tracing scripts/output and capture genuine evidence.
- [ ] Check all Phase VI requirements against the official instructor brief (a separate Phase VI brief was not among the materials reviewed).

**Suggested additions**
- `database/security/`
- `database/tests/phase-vi/`
- `screenshots/phase-vi/`
- Add trace scripts and actual run output under `trace/`.

## Phase VII — Final Documentation, Presentation, and Application

**Status: Partial**

**Purpose:** Deliver a reproducible project, explain its implementation, and demonstrate the working application.

**Baseline files**
- `README.md`
- `innovation/src/client.ts`, `db.ts`, `domain.ts`, `domain.test.ts`, and `server.ts`
- `innovation/static/index.html` and `styles.css`
- `innovation/package.json`, `innovation/package-lock.json`, and `innovation/tsconfig.json`
- `innovation/local-demo/` — separate lightweight local demonstration.
- Phase I/II diagrams and design documents listed above.

**Still required**
- [ ] Document the actual project PDB name, Oracle environment, and dataset provenance/details.
- [ ] Provide a complete numbered end-to-end run order covering PDB setup, data pipeline, DDL, loading, PL/SQL, security, and application startup.
- [ ] Summarize the implemented PL/SQL and security/auditing features.
- [ ] Document the pipeline from raw source through staging, cleaning, and final tables.
- [ ] Explain challenges and solutions.
- [ ] Add future-work recommendations.
- [ ] Add APA-formatted references.
- [ ] Prepare the final presentation.
- [ ] Add genuine application, database, and execution screenshots.
- [ ] Document the project's innovation and what distinguishes the solution.

**Suggested additions**
- `docs/final-report.md`
- `docs/pipeline.md`
- `docs/innovation.md`
- `presentation/`
- `screenshots/phase-vii/`

## Recommended repository organization

The baseline already contains most of the core folders. Keep existing files where they are; add the missing subfolders and deliverables as the phases progress.

```text
data/
  raw/
  dataset_card.md
  quality-report.md
database/
  setup/
  staging/
  cleaning/
  ddl/
  dml/
  tests/
  security/
docs/
  business_process/
  design/
  proposal/
  final-report.md
  pipeline.md
  innovation.md
plsql/
  packages/
  analytics/
  audit/
  procedures/
  functions/
  cursors/
  tests/
queries/
presentation/
screenshots/
  phase-iii/
  phase-iv/
  phase-vi/
  phase-vii/
trace/
innovation/
  local-demo/
```

## Submission and evidence checklist

- [ ] Keep original source data unchanged; work on copies for cleaning.
- [ ] Use descriptive, numbered filenames for SQL scripts and screenshots.
- [ ] Record expected and actual results for validation scripts.
- [ ] Add screenshots only when they show genuine execution or application evidence.
- [ ] Do not commit passwords, private environment files, customer information, or real payment evidence.
- [ ] Recheck every status against the official course brief before submission.

**Status rule:** A phase remains Partial or Missing until its required deliverables and genuine evidence are present. Existing source files are mapped to their relevant phases above, but files alone do not prove successful execution or completion.
