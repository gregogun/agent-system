agent-system is the owner's view of all their work across domains, projects and machines, and the system that runs agent work while the owner is away. It shows what is waiting on the owner in one line per thread, and it takes a job from a ticket to a PR that is ready to merge.

`agent-system` is a placeholder name.

## Ground rules

- Use the terms in [GLOSSARY.md](GLOSSARY.md) exactly.
- Settled decisions live in [docs/adr/](docs/adr/). Follow them, or propose a new ADR that replaces one.
- Code is organised in verticals, one folder per thing the code does, with its public interface in `index.ts`. The web app lives in `web/` and follows the same rule (ADR 0005).
- Commits follow Conventional Commits, and every change that users would notice gets a changeset (ADR 0006).
- ktchn is parked (ADR 0001). Copy code from it when a part is needed. Don't change ktchn.
