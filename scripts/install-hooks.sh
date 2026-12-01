#!/bin/sh
# One-time install: point git at the repo's hooks directory.
git config core.hooksPath .githooks
echo "hooks installed: .githooks → core.hooksPath"
