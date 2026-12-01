#!/bin/sh
# One-time install: point git at the repo's hooks directory.
# PowerShell twin: scripts/install-hooks.ps1 - keep the two in sync.
git config core.hooksPath .githooks
echo "hooks installed: .githooks -> core.hooksPath"
