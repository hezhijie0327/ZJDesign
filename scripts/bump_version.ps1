# Bump the package version. Source of truth: package.json (repo root).
#
#   powershell -ExecutionPolicy Bypass -File scripts/bump_version.ps1 [-Bump <X>]
#   # -Bump: major|minor|patch|X.Y.Z, default patch
#
# The baseline moves only here — pushing to main stamps the release as
# <next>+<short-sha> and publishes it (release.yml, OIDC trusted publishing):
#   git add package.json && git commit -m "chore(release): bump baseline to <next>"
#   git push origin main
#
# Shell twin: bump_version.sh - keep the two in sync.

param(
    [string]$Bump = "patch"
)

$ErrorActionPreference = "Stop"

# absolute paths: .NET IO resolves against the process working directory,
# which Set-Location does not move; the script lives in scripts/, so the
# package.json is one level up
$pkg = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot "../package.json"))

$current = ""
foreach ($line in Get-Content $pkg) {
    if ($line -match '"version": "([^"]+)"') { $current = $Matches[1]; break }
}
if (-not $current) { Write-Error "no version field found in $pkg"; exit 1 }

switch ($Bump) {
    "major" { $next = "$([int]$current.Split('.')[0] + 1).0.0" }
    "minor" { $next = "$($current.Split('.')[0]).$([int]$current.Split('.')[1] + 1).0" }
    "patch" { $next = "$($current.Split('.')[0]).$($current.Split('.')[1]).$([int]$current.Split('.')[2] + 1)" }
    default {
        $next = $Bump
        if ($next -notmatch '^\d+\.\d+\.\d+$') {
            Write-Error "not a version: $next (expected major|minor|patch|X.Y.Z)"
            exit 1
        }
    }
}

if ($next -eq $current) { Write-Host "version is already $current - nothing to do"; exit 0 }

# byte-exact .NET IO: PowerShell's own redirection re-encodes (UTF-16/BOM),
# and a BOM would break node/biome on the json
$utf8NoBom = [Text.UTF8Encoding]::new($false)

$content = [IO.File]::ReadAllText($pkg)
$content = $content.Replace("`"version`": `"$current`"", "`"version`": `"$next`"")
if (-not $content.Contains("`"version`": `"$next`""))) { Write-Error "package.json update did not land"; exit 1 }
[IO.File]::WriteAllText($pkg, $content, $utf8NoBom)

Write-Host "bumped: $current -> $next"
Write-Host "  $pkg"
Write-Host ""
Write-Host "release:"
Write-Host "  git add package.json && git commit -m `"chore(release): bump baseline to $next`""
Write-Host "  git push origin main   # CI stamps $next+<sha> and publishes"
