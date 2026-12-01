# One-time install: point git at the repo's hooks directory.
# Shell twin: scripts/install-hooks.sh - keep the two in sync.
git config core.hooksPath .githooks
Write-Host "hooks installed: .githooks -> core.hooksPath"
