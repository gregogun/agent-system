# Conventional Commits and changesets from the first commit

Every commit message follows Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `ci:`, `refactor:`, `test:`), and a commit-msg hook rejects a message that does not. Every pull request that changes what the owner would notice adds a changeset. Changesets set the version and write `CHANGELOG.md`.

The package starts at version `0.0.1`. It is not published to npm, so `package.json` sets `"private": true`, and the changesets config versions and tags private packages.
