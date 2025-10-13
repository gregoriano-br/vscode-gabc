#!/usr/bin/env bash
set -euo pipefail

BRANCH="refactor/nabc-consolidation"
COMMIT_FILE="COMMIT_MSG.md"
PR_BODY_FILE="PR.md"

if [ ! -f "$COMMIT_FILE" ] || [ ! -f "$PR_BODY_FILE" ]; then
  echo "Required files $COMMIT_FILE or $PR_BODY_FILE not found."
  exit 1
fi

# Create branch
git checkout -b "$BRANCH"

# Stage changes
git add -A

# Commit
git commit -F "$COMMIT_FILE"

# Push
git push -u origin "$BRANCH"

# Open PR if gh is available
if command -v gh >/dev/null 2>&1; then
  gh pr create --title "$(head -n1 $PR_BODY_FILE)" --body-file "$PR_BODY_FILE" --base main
else
  echo "Branch pushed to origin/$BRANCH."
  echo "Install GitHub CLI (gh) to open a PR automatically, or create a PR from the repository web UI using branch $BRANCH."
fi
