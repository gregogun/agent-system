agent-system is the owner's view of all their work across domains, projects and machines, and the system that runs agent work while the owner is away. It shows what is waiting on the owner in one line per thread, and it takes a job from a ticket to a PR that is ready to merge.

`agent-system` is a placeholder name.

## Ground rules

- Use the terms in [GLOSSARY.md](GLOSSARY.md) exactly.
- Settled decisions live in [docs/adr/](docs/adr/). Follow them, or propose a new ADR that replaces one.
- Code is organised in verticals, one folder per thing the code does, with its public interface in `index.ts`. The web app lives in `web/` and follows the same rule (ADR 0005).
- Commits follow Conventional Commits, and every change that users would notice gets a changeset (ADR 0006).
- ktchn is parked (ADR 0001). Copy code from it when a part is needed. Don't change ktchn.

## Checks

The commit hook (`lefthook.yml`) and CI run the same checks. Run any of them by hand with the command below.

| Check          | Command                                                                                                    | Commit hook | CI workflow                                                |
| -------------- | ---------------------------------------------------------------------------------------------------------- | ----------- | ---------------------------------------------------------- |
| Format         | `pnpm format:check`                                                                                        | yes         | Checks                                                     |
| Lint           | `pnpm lint`                                                                                                | yes         | Checks                                                     |
| Type-check     | `pnpm types:check`                                                                                         | yes         | Checks                                                     |
| Tests          | `pnpm test`                                                                                                | yes         | Checks                                                     |
| Dead code      | `pnpm knip`                                                                                                | no          | Checks                                                     |
| Secret scan    | `gitleaks git --staged --redact --no-banner` (staged files), `gitleaks git --redact --no-banner` (history) | yes         | Security                                                   |
| Commit message | `pnpm exec commitlint --edit <file>`                                                                       | yes         | none                                                       |
| Changeset      | `pnpm changeset`                                                                                           | no          | Checks, only when a PR changes code under `src/` or `web/` |

Install gitleaks with `brew install gitleaks`. A PR that touches `src/` or `web/` must add a new file in `.changeset/`. Docs and setup PRs need none.
