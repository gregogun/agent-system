# Code is organised in vertical slices

Each domain module owns one folder under `src/`: `threads/`, `projects/`, `runs/`, `review/`, `sandbox/`, `harness/`, `tracker/` and `schedule/`. A module's folder holds everything for that module: its types, its pure decisions, its database tables and queries, its HTTP routes and its tests. There are no folders for layers, such as `services/`, `controllers/`, `models/` or `db/`.

A module uses another module only through what that module exports from its `index.ts`. It never imports another module's internal files or queries another module's tables. Code that every module needs, such as the event log and the database connection, lives in `src/core/`, and `core/` imports no module.

Layer folders spread one change across many folders and invite code to reach across modules. With slices, a change to runs stays in `runs/`, and an agent working on runs reads one folder.
