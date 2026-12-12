# StudioBook

**A photography studio booking and rental app for Benx Artistic.** Customers request a shoot or studio rental; staff review deposits, manage bookings and payments, and check income reports.

`Sangwabeni` · `Student ID 28969` · `Group C` · `TypeScript` · `Oracle SQL and PL/SQL`

## Project overview

StudioBook is developed as a seven-phase capstone project. The work is grouped by phase in the [Project Phases Guide](docs/PHASES.md), while the actual source files remain organized by technical responsibility.

## Business process

**1. Studio booking overview**

![Studio booking overview](docs/business_process/bpmn.png)

[Editable diagram](docs/business_process/bpmn.drawio) · [Process notes](docs/business_process/booking_lifecycle.md)

**2. Deposit review and payment**

![Deposit review and payment](docs/proposal/portal_booking.png)

[Editable diagram](docs/proposal/portal_booking.drawio)

## Capstone phases

| Phase | Focus | Main project locations |
| --- | --- | --- |
| I | Business process and proposal | `docs/business_process/`, `docs/proposal/` |
| II | Data sourcing and logical design | `data/`, `docs/design/` |
| III | Oracle database setup | `database/setup/`, `screenshots/` |
| IV | Tables, data loading, and validation | `database/ddl/`, `database/dml/`, `database/tests/` |
| V | PL/SQL features and SQL analysis | `plsql/`, `queries/` |
| VI | Business rules, security, auditing, and tracing | `plsql/audit/`, `trace/`, `screenshots/` |
| VII | TypeScript web application | `app/`, `local-demo/` |

See [docs/PHASES.md](docs/PHASES.md) for each phase's purpose, deliverables, and evidence checklist.

## Repository structure

```text
.
├── app/                 # TypeScript web application
├── data/                # Dataset information and raw-data location
├── database/            # Oracle setup, DDL, DML, and tests
├── docs/                # Proposal, business process, design, and phase guide
├── local-demo/          # Lightweight local demonstration
├── plsql/               # PL/SQL packages, analytics, and auditing
├── queries/              # SQL reports and analysis
├── screenshots/         # Project and database evidence
└── trace/                # Database tracing documentation
```

## Run locally

Use Node.js 22+ and an Oracle database with the StudioBook schema and PL/SQL packages installed. Copy the example environment file, then enter your Oracle connection details and admin password.

```sh
cd app
npm install
cp .env.example .env
npm run build
npm start
```

Open [http://localhost:8000](http://localhost:8000). Keep `.env` private.

## Project status

The phase guide describes where work belongs; it does not mark work complete based only on the presence of files. Add genuine database execution evidence and any remaining dataset or setup deliverables as they are completed.
