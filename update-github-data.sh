#!/bin/bash

# Fetches the sponsors and contributors shown on the home page, using the gh CLI.
# A list that cannot be fetched keeps the data it had.
# Usage: ./update-github-data.sh

set -euo pipefail

REPO_OWNER="nunocoracao"
REPO_NAME="blowfish"
DATA_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/data"
TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

fetch_sponsors() {
  gh api graphql --paginate --slurp -f query='
    query($endCursor: String) {
      user(login: "'"$REPO_OWNER"'") {
        sponsorshipsAsMaintainer(first: 100, activeOnly: true, after: $endCursor) {
          pageInfo { hasNextPage endCursor }
          nodes {
            sponsorEntity {
              ... on User { login avatarUrl url }
              ... on Organization { login avatarUrl url }
            }
          }
        }
      }
    }' | jq -eS '[.[].data.user.sponsorshipsAsMaintainer.nodes[].sponsorEntity | select(.login) | {
      username: .login,
      avatar_url: (.avatarUrl + "&s=128"),
      profile_url: .url
    }]'
}

# The API returns contributors with the most contributions first.
fetch_contributors() {
  gh api --paginate --slurp "repos/$REPO_OWNER/$REPO_NAME/contributors?per_page=100" |
    jq -eS 'add | map({
      username: .login,
      avatar_url: (.avatar_url + "&s=80"),
      profile_url: .html_url,
      contributions: .contributions
    }) | sort_by(-.contributions) | if length > 0 then . else error("no contributors") end'
}

status=0
for name in sponsors contributors; do
  if "fetch_$name" > "$TMP_DIR/$name.json"; then
    cp "$TMP_DIR/$name.json" "$DATA_DIR/$name.json"
    echo "$name: $(jq length "$DATA_DIR/$name.json")"
  else
    echo "::warning::Could not fetch $name, keeping the current data" >&2
    [ "$name" = sponsors ] || status=1
  fi
done
exit "$status"
