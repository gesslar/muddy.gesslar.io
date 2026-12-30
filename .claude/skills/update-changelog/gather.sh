#!/usr/bin/env bash
# Print what went into muddy releases, as source material for the Changelog
# page and for updating the docs pages a release affects.
#
#   ./gather.sh            every release without a heading in changelog.md
#   ./gather.sh v3.5.0 …   these releases, whether or not they have one
set -euo pipefail

repo=gesslar/muddy
changelog=$(cd "$(dirname "$0")/../../.." && pwd)/src/content/docs/changelog.md

tags=()
while IFS= read -r tag; do
  tags+=("$tag")
done < <(gh release list -R "$repo" -L 1000 --exclude-drafts --exclude-pre-releases \
  --json tagName -q '.[].tagName' | sort -V)
((${#tags[@]})) || { echo "No releases found in $repo" >&2; exit 1; }

for tag in "$@"; do
  [[ " ${tags[*]} " == *" $tag "* ]] || { echo "No release $tag in $repo" >&2; exit 1; }
done

previous=
found=0
for tag in "${tags[@]}"; do
  before=$previous
  previous=$tag
  if (($#)); then
    [[ " $* " == *" $tag "* ]] || continue
  elif [[ -e $changelog ]] && grep -qxF "## ${tag#v}" "$changelog"; then
    continue
  fi
  found=1

  release=$(gh release view "$tag" -R "$repo" --json publishedAt,body)
  printf '\n######## %s  (date: %s, after %s)\n' "$tag" \
    "$(jq -r '.publishedAt[:10]' <<<"$release")" "${before:-nothing}"

  if [[ $before ]]; then
    compare=$(gh api "repos/$repo/compare/$before...$tag")
    printf '\n== Commits\n'
    jq -r '.commits[].commit.message | split("\n")[0] | "* " + .' <<<"$compare"
    printf '\n== Source files changed\n'
    jq -r '.files[] | select(.filename | startswith("src/")) | "\(.status)\t\(.filename)"' <<<"$compare"
    printf '\n== README changes\n'
    jq -r '.files[] | select(.filename == "README.md") | .patch // empty' <<<"$compare" | { grep '^[+-]' || true; }
  fi

  # Dependency bumps say nothing a reader would notice, and review bots append
  # their own summaries to the descriptions; leave both out.
  for number in $(jq -r '[.body | split("\n")[] | select(test("dependabot") | not)
      | scan("/pull/([0-9]+)")[0] | tonumber] | unique[]' <<<"$release"); do
    printf '\n== Pull request %s: ' "$number"
    gh pr view "$number" -R "$repo" --json title,body -q '.title + "\n" + .body' |
      tr -d '\r' | sed '/<!-- greptile_/,$d' | cat -s
  done
done

((found)) || echo "Every release has an entry."
