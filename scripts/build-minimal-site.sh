#!/usr/bin/env bash
# Builds a small site that sets only what a new user would. Every warning fails.
set -euo pipefail

theme="$(cd "$(dirname "$0")/.." && pwd)"
site="$(mktemp -d)"
trap 'rm -rf "$site"' EXIT

mkdir -p "$site/themes" "$site/content/posts"
ln -s "$theme" "$site/themes/blowfish"

cat > "$site/hugo.toml" <<'EOF'
baseURL = "https://example.org/"
title = "Minimal"
theme = "blowfish"

[outputs]
  home = ["HTML", "RSS", "JSON"]

[params]
  enableSearch = true

[params.homepage]
  showRecent = true

[params.article]
  showRelatedContent = true
  showTableOfContents = true
EOF

for i in 1 2 3; do
  cat > "$site/content/posts/post-$i.md" <<EOF
---
title: "Post $i"
date: 2026-01-0$i
tags: ["example"]
---

Some text.

## A section

\`\`\`go
func main() {}
\`\`\`
EOF
done

hugo version
hugo --source "$site" --destination "$site/public" --panicOnWarning
test -s "$site/public/index.html"
test -s "$site/public/posts/post-1/index.html"
