# StudioBook

**A photography studio booking and rental app for Benx Artistic.** Customers request a shoot or studio rental; staff review deposits, manage bookings and payments, and check income reports.

`Sangwabeni` · `Student ID 28969` · `Group C` · `TypeScript` · `Oracle SQL and PL/SQL`

## Project overview

StudioBook is a seven-phase capstone project. The [Project Phases Guide](docs/PHASES.md) tracks the current status and outstanding deliverables. Statuses reflect the latest workspace review and should be updated as work is completed.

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
| I | Business process and project proposal | Not assessed |
| II | Data sourcing and logical design | Partial |
| III | Oracle PDB creation and setup | Missing |
| IV | Tables, data loading, and validation | Partial |
| V | PL/SQL programming and SQL analysis | Missing |
| VI | Triggers, security, auditing, and tracing | Missing |
| VII | Final documentation, presentation, and application | Partial |

**Current picture:** Phase II, IV, and VII have some deliverables in place but still need work. Phase III, V, and VI are missing their required implementation/evidence deliverables. Phase I has not been assessed in this review.

See [docs/PHASES.md](docs/PHASES.md) for the detailed checklist and suggested file locations.

## Repository structure

```text
.
├── app/                 # Web application
├── data/                # Dataset and data-sourcing materials
├── database/            # Oracle setup, schema, loading, tests, and security
├── docs/                # Proposal, business process, design, and phase guide
├── local-demo/          # Lightweight local demonstration
├── plsql/               # PL/SQL business logic, analytics, triggers, and audit
├── queries/             # SQL reports and analysis
├── presentation/        # Final presentation
├── screenshots/         # Genuine project and database evidence
└── trace/               # Database tracing documentation
```

## Run locally

Use Node.js 22+ and an Oracle database with the StudioBook schema and required PL/SQL objects installed. Copy the example environment file, then enter your Oracle connection details and admin password.

```sh
cd app
npm install
cp .env.example .env
npm run build
npm start
```

Open [http://localhost:8000](http://localhost:8000). Keep `.env` private.

## Progress and evidence

The phase status is a workspace assessment, not proof of successful execution. Database setup, data loading, PL/SQL, security, and application claims should be supported by repeatable scripts, test output, and genuine screenshots. Do not mark a deliverable complete just because its folder exists.
