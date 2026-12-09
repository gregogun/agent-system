# agent-system builds the path for when the owner is away

When the owner is in the loop, they use Claude Code's Remote Control, and it works. agent-system does not rebuild it. A thread for a Claude Code conversation links to that conversation.

agent-system builds what Remote Control does not do: a job goes into a sandbox, through review, to a PR, and an agent babysits the PR until it is ready to merge. The owner merges. A merge policy may later let agent-system merge some kinds of PR, one kind at a time. It starts as "none".

Scheduled cloud tasks, such as the job scout, keep running in Claude's cloud. agent-system shows what they produce as threads and does not run them. A run may later happen in a cloud session as well as on a worker, so where a run happens is a choice with two options.
