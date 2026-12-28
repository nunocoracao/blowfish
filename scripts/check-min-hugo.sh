#!/usr/bin/env bash
# Prints the theme's minimum Hugo version, and fails if the READMEs, the agent
# skill or the installation docs name another one.
set -euo pipefail
cd "$(dirname "$0")/.."

min="$(sed -nE 's/^min = "([0-9.]+)"/\1/p' config.toml)"
[[ -n "$min" ]] || { echo "No minimum Hugo version in config.toml" >&2; exit 1; }

status=0
for file in README*.md .claude/skills/blowfish/SKILL.md exampleSite/content/docs/{installation,quick-start}/index*.md; do
  if ! grep -qF "$min" "$file"; then
    echo "$file does not name the minimum Hugo version $min" >&2
    status=1
  fi
done

echo "$min"
exit "$status"
