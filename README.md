# Senior AI Workforce — Command & Control Centre

A responsive project portfolio dashboard for repository inventory, application intake, evidence submission and progress reporting.

## Live dashboard

The static dashboard is designed for deployment as a Render Static Site from the `main` branch. It requires no build step; publish the repository root.

## Current working features

- Responsive dashboard navigation and project portfolio.
- 22-repository seed inventory for the `demtaiwo1-eng` account.
- Optional live refresh of public GitHub repositories through the unauthenticated GitHub public API.
- Multi-step application intake with project-specific acceptance gates.
- Evidence register for test runs, pull requests, audits and deployments.
- Evidence submissions and local review records; these do not earn verified completion.
- Progress scores count only evidence with the `provider-verified` state, which this static version does not set.
- JSON export/import for local workspace backup.
- PWA manifest and service-worker shell.

## Important limitations

This is a **single-browser local workspace**, not yet a shared multi-user application. Project intake, evidence and settings are stored in browser localStorage. Clearing browser data or changing devices will not automatically transfer records; export a backup.

Public GitHub repository refresh is live when the user clicks Sync. Private repository inventory, GitHub Actions, PR checks and release monitoring still require a secure backend and GitHub credentials.

Supabase and Render account inventories were discovered through connected ChatGPT integrations, but the static website does not have independent provider credentials. Direct Supabase project monitoring, Render service/deploy monitoring, shared database persistence, scheduled sync and notifications remain pending secure backend configuration. No credentials or secrets are stored in this frontend.

## Run locally

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Deploy

Create a Render Static Site connected to this repository:
- Branch: `main`
- Build command: `echo "Static site — no build step required"`
- Publish directory: `.`
- Plan: Free static site

## Evidence policy

Submitted or locally reviewed evidence is not verified completion. Completion remains at zero unless an external provider independently validates the result. Do not report a project as production-ready from a local review or a static syntax check.

## Source

https://github.com/demtaiwo1-eng/senior-ai-workforce
