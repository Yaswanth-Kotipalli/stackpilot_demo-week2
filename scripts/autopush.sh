#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────
# autopush.sh — Watch for file changes and auto-commit + push
# Usage:  bash scripts/autopush.sh
#         bash scripts/autopush.sh --interval 60   (push every 60s)
# ─────────────────────────────────────────────────────────────────

set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
INTERVAL="${2:-120}"   # default: push every 120 seconds if there are changes
BRANCH="main"

echo "🚀  StackPilot Auto-Push"
echo "   Repo: $REPO_DIR"
echo "   Branch: $BRANCH"
echo "   Interval: every ${INTERVAL}s"
echo "─────────────────────────────────"

cd "$REPO_DIR"

push_if_dirty() {
  # Stage all changes (new files, modifications, deletions)
  git add -A

  # Check if there's anything to commit
  if git diff --cached --quiet; then
    echo "[$(date '+%H:%M:%S')] ✓ Nothing to commit — workspace is clean."
    return
  fi

  # Build a meaningful commit message
  CHANGED=$(git diff --cached --name-only | head -8 | tr '\n' ', ' | sed 's/,$//')
  FILE_COUNT=$(git diff --cached --name-only | wc -l | tr -d ' ')
  MSG="chore: auto-commit ${FILE_COUNT} file(s) — ${CHANGED}"

  git commit -m "$MSG"
  git push origin "$BRANCH"
  echo "[$(date '+%H:%M:%S')] ✅  Pushed: $MSG"
}

echo "[$(date '+%H:%M:%S')] Starting auto-push loop (Ctrl+C to stop)..."
echo ""

# Run once immediately
push_if_dirty

# Then loop
while true; do
  sleep "$INTERVAL"
  push_if_dirty
done
