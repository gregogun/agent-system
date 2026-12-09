# Code is organised in verticals

agent-system groups code by what it does, not by what kind of code it is. This follows TkDodo's [The Vertical Codebase](https://github.com/TkDodo/blog/blob/main/content/posts/the-vertical-codebase/index.mdx).

The code that runs on Node lives in `src/`, and each vertical is one folder in it, such as `threads/`, `projects/`, `runs/`, `review/`, `sandbox/`, `harness/`, `tracker/` and `schedule/`. A vertical's folder holds everything for it: its types, its pure decisions, its tables and queries, its HTTP routes and its tests. No folder groups code by kind, such as `components/`, `hooks/`, `services/`, `utils/`, `types/` or `db/`.

The web app lives in its own top-level folder, `web/`, so it can be read as one whole. It is organised in verticals the same way, such as `web/threads/` for the thread list, and it grows new verticals as it grows. The web app reaches the hub only over HTTP. It may import types from a vertical's `index.ts` in `src/`, and nothing else from `src/`.

Code that several verticals use becomes a vertical of its own, named for what it does. For example, the event log is `src/event-log/`. No `core/`, `shared/` or `common/` folder exists, because such a folder fills with unrelated code.

Each vertical's public interface is its `index.ts`. Another vertical imports only from that file and never reaches into a vertical's other files or its tables. eslint-plugin-boundaries enforces these rules from the pull request that adds the first two verticals, so a deep import, or a runtime import from `web/` into `src/`, fails lint.

Code that changes together then lives together. A change to runs stays in `src/runs/`, and an agent working on runs reads one folder.
