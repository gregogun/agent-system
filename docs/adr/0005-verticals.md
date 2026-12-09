# Code is organised in verticals

agent-system groups code by what it does, not by what kind of code it is. This follows TkDodo's [The Vertical Codebase](https://github.com/TkDodo/blog/blob/main/content/posts/the-vertical-codebase/index.mdx). Here a vertical means a folder of code grouped by what it does. It does not mean a vertical slice in the tracer-bullet sense, which is a thin end-to-end piece of work.

Each vertical is one folder under `src/`, such as `threads/`, `projects/`, `runs/`, `review/`, `sandbox/`, `harness/`, `tracker/` and `schedule/`. A vertical's folder holds everything for it: its types, its pure decisions, its tables and queries, its HTTP routes, the pages that show it, and its tests. No folder groups code by kind, such as `components/`, `hooks/`, `services/`, `utils/`, `types/` or `db/`.

Code that several verticals use becomes a vertical of its own, named for what it does. For example, the event log is `src/event-log/`. No `core/`, `shared/` or `common/` folder exists, because such a folder fills with unrelated code.

Each vertical's public interface is its `index.ts`. Another vertical imports only from that file and never reaches into a vertical's other files or its tables. eslint-plugin-boundaries enforces this from the pull request that adds the first two verticals, so a deep import fails lint. Files that the browser loads never import files that need Node, and the same lint config enforces that too.

Code that changes together then lives together. A change to runs stays in `runs/`, and an agent working on runs reads one folder.
