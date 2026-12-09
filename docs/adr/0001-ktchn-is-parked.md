# ktchn is parked; agent-system copies its parts

ktchn stops as of 2026-12-09 and stays as a reference. agent-system does not grow out of ktchn and does not share a package with it. When agent-system needs a part that ktchn has, it copies the code: the sandbox, review, the run state machine, the ledger, the clone and handoff, and opening the PR. ktchn has no code for classification, only ADR 0009, so agent-system writes classification fresh.

The first part of agent-system, the thread view, needs none of this code. Copying later avoids extracting parts on a guess about what agent-system will need.
