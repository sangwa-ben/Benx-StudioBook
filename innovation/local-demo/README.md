# Benx Artistic StudioBook — Local Demo

A standalone Node.js booking and studio-rental demo. Customers choose a service and package, select an available date and time, enter contact details, and upload a 50% deposit screenshot. Staff review requests and update their status in the admin page.

## Requirements

- Node.js 22 or newer
- No npm packages are required

## Run

From the repository root:

```sh
cd innovation/local-demo
cp .env.example .env
# Optional: edit .env to change ADMIN_PASSWORD
npm start
```

Open http://localhost:8000. The admin page is at http://localhost:8000/admin.html.

Default local demo password: `ChangeThisPassword123!`

The app stores bookings and uploaded proofs locally under `data/`. Those runtime files and `.env` are excluded from version control.

This is a local JSON demo and is not connected to the repository's Oracle schema or PL/SQL packages. The Oracle-connected TypeScript app remains in the parent `innovation/` folder.
