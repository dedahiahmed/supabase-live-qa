#!/usr/bin/env bash
# Jump to a demo checkpoint and reset the local database to match it.
#   scripts/demo.sh 05      -> checks out tag 05-realtime
#   scripts/demo.sh list    -> shows every checkpoint
# Your current changes are kept in `git stash list`, never deleted.
set -euo pipefail

step="${1:-}"
if [[ -z "$step" || "$step" == "list" ]]; then
  git tag --list '0*' --format='%(refname:short)  %(subject)'
  exit 0
fi

tag=$(git tag --list "${step}-*" | head -1)
if [[ -z "$tag" ]]; then
  echo "No checkpoint starting with '${step}'. Try: scripts/demo.sh list"
  exit 1
fi

if [[ -n "$(git status --porcelain)" ]]; then
  git stash push --include-untracked --message "demo: work before ${tag}" >/dev/null
  echo "Saved your current changes in git stash."
fi

git checkout --quiet --detach "$tag"
npx supabase db reset

echo ""
echo "Now on ${tag}. If 'npm run dev' was running, it picks up the changes on its own."
