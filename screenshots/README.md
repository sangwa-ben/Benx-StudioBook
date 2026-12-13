# Database evidence screenshots

This folder is reserved for **real evidence captured from the StudioBook Oracle database**.
Do not use mock results or screenshots generated from source code as proof of execution.

## Capture checklist

Save screenshots from SQL Developer with the worksheet, executed SQL, and result/output pane visible.

| Suggested filename | Evidence to capture | Source |
| --- | --- | --- |
| `01-create-pdb.png` | PDB creation and open/read-write status | DBA connection; Phase III setup is not yet present in the repository |
| `01-create-tablespaces.png` | Tablespace creation result | DBA connection |
| `01-create-user.png` | StudioBook database user and grants | DBA connection; hide password |
| `01-tablespaces.png` | Tablespace details | DBA connection |
| `04-create-tables.png` | StudioBook tables created | `database/ddl/01_create_tables.sql` |
| `04-constraints.png` | Primary, foreign-key, unique and check constraints | `database/ddl/02_constraints.sql` and table DDL |
| `04-indexes.png` | Indexes created | `database/ddl/03_indexes.sql` |
| `04-staging.png` | Staging/sample data load and row counts | `database/dml/01_sample_data.sql` |
| `05-create.png` | PL/SQL package compilation | `plsql/00_run_all.sql` |
| `test-functions.png`, `test-package.png`, `test-procedures.png` | Actual PL/SQL execution and output | `database/tests/02_plsql_validation.sql` and package calls |
| `test-results.png`, `test-transaction.png` | Actual test output and transaction behavior | Run relevant tests in SQL Developer |
| `p06-create-triggers.png` | Audit trigger compilation | `plsql/audit/` |
| `p06-quest-user.png` | Restricted/guest user access test | Capture using the intended test account |
| `p06-test_sql_injection.png` | Safe SQL-injection validation test | Capture the actual application/database test; do not use destructive payloads |
| `p6-audit-log.png` | Audit rows after a real booking/payment change | `queries/03_audit_log.sql` |
| `p6-login-test.png` | Successful and rejected login test | Capture actual application test results |

## Capture helper

Run `capture_evidence.sql` in SQL Developer after connecting as the StudioBook schema owner. It prints the current schema, tables, constraints, indexes, PL/SQL objects and row counts. It does not create a PDB, create tablespaces/users, or claim that any test passed unless the database returns that result.

## Important

The current repository's `database/setup/README.md` connects to an existing Oracle PDB. It explicitly says that project-specific PDB creation scripts and their screenshots still need to be added. Capture that part from a DBA connection separately.

Never include passwords, connection strings containing credentials, private customer information, or real payment screenshots in this folder.
