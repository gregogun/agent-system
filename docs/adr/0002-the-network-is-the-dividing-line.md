# The network is the dividing line

The hub runs first on the Windows desktop, because the owner leaves that machine on and it has the memory for sandboxes. The owner may move the hub to the cloud later, so nothing may depend on where the hub runs:

- Workers, hooks and the phone reach the hub only by its URL. Each machine keeps that URL in one config value.
- Workers ask the hub for work. The hub never connects to a worker, so no machine opens a port.
- The hub stores project names, never file paths. Each worker maps a project name to its own path.
- The hub keeps all its state in one database, and it is the only process that writes to it.

To move the hub, run it somewhere else, move the database and change the URL on each machine.
