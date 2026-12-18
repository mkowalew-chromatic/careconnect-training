# Local training workspaces

Each teammate runs a separate SQLite database so exercises can be repeated without changing anyone else's data. The API holds sessions in memory, which makes restarting the server a simple way to revoke every login. This design assumes a single local server process.

A shared token package keeps web and native design values aligned. Each platform owns its rendering details. Application teams maintain isolated workflow stories, which keeps clinic data and network calls out of shared controls.

Nx uses npm workspaces and local caches. CI installs once and selects affected build tasks for pull requests. Publishing and deployment are outside this repository's training workflow.
