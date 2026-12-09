# Senior AI Workforce — Command & Control Centre

A central workspace for portfolio oversight and end-to-end application development intake.

## Current foundation

- Responsive browser dashboard and installable PWA shell.
- Initial inventory snapshot of 22 repositories visible to the connected `demtaiwo1-eng` GitHub account.
- New-application intake workflow covering brief, requirements, technical plan, platforms and delivery governance.
- Local progress report view. New projects are explicitly marked **Planning / Unassessed**.
- No fabricated green states: repository health and release readiness remain unassessed until evidence is connected.

## Run locally

Serve this directory with any static HTTP server, for example:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Important current limitations

This is the first frontend foundation, not yet a fully connected multi-user command platform. Project intake is currently saved in the browser's local storage. The repository inventory is an initial snapshot, not live background synchronisation. GitHub OAuth, secure server-side token handling, shared database persistence, automated issue/PR/workflow/deployment ingestion, scheduled notifications, evidence attachments and real build execution still need backend implementation and configuration.

Never put GitHub tokens, OAuth client secrets, Supabase service-role keys, payment secrets or other credentials in browser code or in the intake form. The form accepts secret *names* only.

## Intended architecture

- **Web client:** responsive PWA dashboard.
- **API service:** GitHub App/OAuth integration, repository discovery, workflow/PR/release ingestion, command queue, audit log and report generation.
- **Database:** PostgreSQL/Supabase adapter for users, applications, requirements, milestones, evidence, runs, blockers, notifications and report snapshots.
- **Workers:** scheduled repository sync, CI/build observation, test orchestration and notification delivery.
- **Evidence model:** distinguish planned, implemented, tested and production-ready states. A project-specific weighted acceptance matrix determines verified progress; platform targets are assessed only when applicable.

## Project workflow stages

1. Intake and product brief.
2. Requirements, user roles, flows and acceptance criteria.
3. Architecture, repository, integrations, data and security plan.
4. Milestones, implementation and pull-request review.
5. Automated QA, browser/device tests, security and performance checks.
6. Release builds and deployment validation.
7. Evidence-backed progress report and post-release monitoring.

## Next implementation gates

1. Add secure server-side GitHub authentication and live repository sync.
2. Add Supabase schema, migrations, row-level security and shared persistence.
3. Add repository-specific project profiles and weighted acceptance matrices.
4. Ingest GitHub Actions, checks, PRs, issues, releases and deployments.
5. Add approval-gated command execution, audit trail and notification rules.
6. Add platform-specific build/test runners and release evidence.

## Repository

https://github.com/demtaiwo1-eng/senior-ai-workforce
