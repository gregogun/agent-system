# agent-system

## Language

**Owner**:
The human whose work agent-system shows and runs.
_Avoid_: user, operator

**Domain**:
An area of the owner's work with its own skills and concerns, such as engineering, game dev, music or career. Domains come from `domains/` in the Home repo.
_Avoid_: area, category, workspace

**Project**:
A codebase or folder of work that belongs to one domain and lives on one or more machines.
_Avoid_: repo, workspace

**Thread**:
Anything that may need the owner: a Claude Code conversation, a run, a PR, a ticket, an idea or the output of a scheduled cloud task. It has a one-line summary, a state, a project and a machine.
_Avoid_: session, item, task

**Hub**:
The one process that holds agent-system's state and serves its pages. Everything else reaches it by its URL.
_Avoid_: server, backend

**Worker**:
A process on one machine that asks the hub for work and runs it there.
_Avoid_: agent, runner, node

**Job**:
A piece of work the owner hands to agent-system.
_Avoid_: task, order

**Run**:
One attempt at a job, from start until its PR is ready to merge, it fails, or the owner cancels it.
_Avoid_: execution, session

**Merge policy**:
The rule that says which kinds of PR agent-system may merge without the owner. It starts as "none".
_Avoid_: auto-merge rules, gate
