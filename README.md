# StudioBook

**A photography studio booking and rental app for Benx Artistic.** Customers request a shoot or studio rental; staff review deposits, manage bookings and payments, and check income reports.

`Sangwabeni` · `Student ID 28969` · `Group C` · `TypeScript` · `Oracle SQL and PL/SQL`

## Project overview

StudioBook is organized as a seven-phase capstone project. The [Project Phases Guide](docs/PHASES.md) maps the files from the [Initial clean StudioBook project baseline](https://github.com/sangwa-ben/Benx-StudioBook/commit/dbf761b6e865dcd5924f4768b00d93c3e0308d36) into the correct phases and lists the remaining work.

## Business process

**1. Studio booking overview**

![Studio booking overview](docs/business_process/bpmn.png)

[Editable diagram](docs/business_process/bpmn.drawio) · [Process notes](docs/business_process/booking_lifecycle.md)

**2. Deposit review and payment**

![Deposit review and payment](docs/proposal/portal_booking.png)

[Editable diagram](docs/proposal/portal_booking.drawio)

## Capstone phase status

| Phase | Focus | Status |
| --- | --- | --- |
| I | Business process and project proposal | Partial |
| II | Data sourcing and logical design | Partial |
| III | Oracle PDB creation and setup | Missing |
| IV | Tables, data loading, and validation | Partial |
| V | PL/SQL programming and SQL analysis | Partial |
| VI | Triggers, security, auditing, and tracing | Partial |
| VII | Final documentation, presentation, and application | Partial |

**Current picture:** The baseline contains business-process diagrams, design documents, schema and sample-data scripts, PL/SQL packages, audit triggers, and a TypeScript application. Several phases remain partial because required source data, PDB setup, loading demonstrations, feature tests, security work, and final submission evidence are still outstanding.

See [docs/PHASES.md](docs/PHASES.md) for the file-by-file phase mapping and detailed checklist.

## Repository structure

```text
.
├── innovation/         # Oracle-connected TypeScript app and local demo
│   └── local-demo/      # Standalone JSON-based local demonstration
├── data/                # Dataset card and raw-data location
├── database/            # Oracle setup, schema, sample data, tests, and security
├── docs/                # Proposal, business process, design, and phase guide
├── plsql/               # Business packages, analytics, and audit triggers
├── queries/             # SQL reports and analysis
├── screenshots/         # Genuine project and database evidence
└── trace/               # Database tracing documentation
```

## Run locally

Use Node.js 22+ and an Oracle database with the StudioBook schema and required PL/SQL objects installed. Copy the example environment file, then enter your Oracle connection details and admin password.

```sh
cd innovation
npm install
cp .env.example .env
npm run build
npm start
```

Open [http://localhost:8000](http://localhost:8000). Keep `.env` private.

## Progress and evidence

The phase status is a workspace assessment, not proof of successful execution. Database setup, data loading, PL/SQL, security, and application claims should be supported by repeatable scripts, test output, and genuine screenshots. Do not mark a deliverable complete just because its folder exists.
