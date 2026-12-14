#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# OwnWise Academy - one-command deployment to GitHub Pages
#
# Usage:
#   GITHUB_TOKEN=ghp_xxxxxxxx bash scripts/deploy.sh
#
# The token needs the "repo" scope (classic) or Contents + Pages write
# (fine-grained). Never commit the token. Never run this with a token in a
# shared terminal history that other people can read.
# ---------------------------------------------------------------------------
set -euo pipefail

REPO_OWNER="mbuyiselon39"
REPO_NAME="OWNWISE"
REMOTE="https://github.com/${REPO_OWNER}/${REPO_NAME}.git"
BRANCH="main"

say() { printf '\n\033[1;32m%s\033[0m\n' "$1"; }
warn() { printf '\n\033[1;33m%s\033[0m\n' "$1"; }

say "1/6 Checking tooling"
command -v git >/dev/null || { echo "git is required"; exit 1; }
command -v npm >/dev/null || { echo "npm is required"; exit 1; }
node --version
npm --version

say "2/6 Installing dependencies"
npm install

say "3/6 Type checking and building"
npx tsc --noEmit
npm run build
touch dist/.nojekyll
printf 'Built: %s\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" > dist/build-info.txt

say "4/6 Preparing the repository"
if [ ! -d .git ]; then
  git init
  git branch -M "$BRANCH"
fi
git add -A
if git diff --cached --quiet; then
  echo "No changes to commit."
else
  git -c user.name="OwnWise Academy" -c user.email="deploy@ownwise.og365capital.co.za" \
      commit -m "Deploy OwnWise Academy library"
fi
git remote remove origin >/dev/null 2>&1 || true
git remote add origin "$REMOTE"

say "5/6 Pushing source to ${REPO_OWNER}/${REPO_NAME}"
if [ -n "${GITHUB_TOKEN:-}" ]; then
  git push "https://x-access-token:${GITHUB_TOKEN}@github.com/${REPO_OWNER}/${REPO_NAME}.git" "$BRANCH"
else
  warn "GITHUB_TOKEN is not set. Attempting an interactive push."
  warn "If the repository does not exist, create it first, then rerun with a token."
  git push -u origin "$BRANCH"
fi

say "6/6 Enabling GitHub Pages"
if [ -n "${GITHUB_TOKEN:-}" ]; then
  # Ask GitHub Pages to build from Actions.
  curl -sS -X POST \
    -H "Authorization: Bearer ${GITHUB_TOKEN}" \
    -H "Accept: application/vnd.github+json" \
    "https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/pages" \
    -d '{"build_type":"workflow"}' >/dev/null 2>&1 \
    && echo "Pages configured to deploy from GitHub Actions." \
    || echo "Pages may already be configured. Check repository Settings > Pages."
else
  echo "Open Settings > Pages and set Source to 'GitHub Actions'."
fi

say "Done"
cat <<EOF
Repository : https://github.com/${REPO_OWNER}/${REPO_NAME}
Actions    : https://github.com/${REPO_OWNER}/${REPO_NAME}/actions
Live site  : https://${REPO_OWNER,,}.github.io/${REPO_NAME}/

The workflow in .github/workflows/deploy.yml rebuilds and redeploys on every
push to ${BRANCH}. The first deployment usually takes two to four minutes.
EOF
