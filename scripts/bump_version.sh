#!/usr/bin/env bash
# Bump the package version. Source of truth: package.json (repo root).
#
#   scripts/bump_version.sh [major|minor|patch|X.Y.Z]   # default: patch
#
# The baseline moves only here — pushing to main stamps the release as
# $next+<short-sha> and publishes it (release.yml, OIDC trusted publishing):
#   git add package.json && git commit -m "chore(release): bump baseline to $next"
#   git push origin main
#
# PowerShell twin: bump_version.ps1 - keep the two in sync.

set -euo pipefail

# the script lives in scripts/; package.json is at the repo root
cd "$(dirname "$0")/.."

pkg=package.json

current=$(sed -n 's/.*"version": "\([^"]*\)".*/\1/p' "$pkg" | head -1)
if [ -z "$current" ]; then
  echo "error: no \"version\" field found in $pkg" >&2
  exit 1
fi

bump=${1:-patch}
case "$bump" in
  major|minor|patch)
    IFS=. read -r a b c <<EOF
$current
EOF
    case "$bump" in
      major) next="$((a + 1)).0.0" ;;
      minor) next="$a.$((b + 1)).0" ;;
      patch) next="$a.$b.$((c + 1))" ;;
    esac
    ;;
  *)
    next=$bump
    if ! printf '%s' "$next" | grep -Eq '^[0-9]+\.[0-9]+\.[0-9]+$'; then
      echo "error: not a version: $next (expected major|minor|patch|X.Y.Z)" >&2
      exit 1
    fi
    ;;
esac

if [ "$next" = "$current" ]; then
  echo "version is already $current - nothing to do"
  exit 0
fi

# no sed -i: BSD and GNU disagree on the backup argument; temp+mv is portable
sed "s|\"version\": \"$current\"|\"version\": \"$next\"|" "$pkg" > "$pkg.tmp"
mv "$pkg.tmp" "$pkg"
grep -q "\"version\": \"$next\"" "$pkg" || {
  echo "error: package.json update did not land" >&2
  exit 1
}

echo "bumped: $current -> $next"
echo "  $pkg"
echo ""
echo "release:"
echo "  git add package.json && git commit -m \"chore(release): bump baseline to $next\""
echo "  git push origin main   # CI stamps $next+<sha> and publishes"
