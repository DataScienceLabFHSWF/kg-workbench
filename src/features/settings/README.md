# Settings

Displays workspace settings and the microservice health matrix backed by the `system_services` registry.

## Structure

- `components/settings-shell/` — Page layout wrapper for `/settings`.
- `components/services-section/` — Service health cards and Docker Compose profile commands.
- `server/queries/get-system-services.ts` — Loads live heartbeat statuses from PostgreSQL with offline fallbacks.
