#!/usr/bin/env bash
# Build (when needed) and serve the project in the foreground on PORT (default 3000).
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(cd -- "${PROJECT_DIR:-$SCRIPT_DIR}" && pwd)"
PORT="${PORT:-${APP_PORT:-3000}}"
WEB_DIR="${OPENCODE_WEB_DIR:-${RUNNER_TEMP:-/tmp}/omgithub-web}"
DIST_DIR="$PROJECT_DIR/dist"

# Per-command timing: every build/serve command is wrapped in `/usr/bin/time -p`.
# Diagnostics go to stderr so they never contaminate redirected metadata files.
timed() {
  printf '\n[start] $ %s\n' "$*" >&2
  /usr/bin/time -p "$@"
}

cd "$PROJECT_DIR"
echo "[start] project=$PROJECT_DIR port=$PORT"

# 1) Install dependencies and build when the project is a package project.
if [[ -f package.json ]]; then
  if [[ -f package-lock.json ]]; then
    timed npm ci --no-audit --no-fund
  else
    timed npm install --no-audit --no-fund
  fi
  if node -e 'process.exit((require("./package.json").scripts || {}).build ? 0 : 1)'; then
    timed npm run build
  fi
fi

# 2) Produce the static deployment directory inside PROJECT_DIR.
if [[ -f index.html ]]; then
  timed mkdir -p "$DIST_DIR"
  if command -v rsync >/dev/null 2>&1; then
    timed rsync -a --delete \
      --exclude 'dist/' --exclude 'node_modules/' \
      --exclude '.git/' --exclude '.github/' --exclude '.omgithub/' \
      --exclude '.agents/' --exclude '.agentsweb/' --exclude '.opencode/' \
      --exclude 'screenshots/' --exclude 'scripts/' \
      --exclude '*.log' --exclude '*.pid' \
      --exclude 'start.sh' --exclude 'capture.sh' --exclude 'startup.sh' \
      --exclude '*.md' --exclude '.gitignore' \
      "$PROJECT_DIR"/ "$DIST_DIR"/
  else
    timed rm -rf "$DIST_DIR"
    timed mkdir -p "$DIST_DIR"
    timed cp -a "$PROJECT_DIR/index.html" "$DIST_DIR"/
    for dir in css js vendor fonts; do
      if [[ -d "$PROJECT_DIR/$dir" ]]; then timed cp -a "$PROJECT_DIR/$dir" "$DIST_DIR"/; fi
    done
  fi
fi

# Framework builds may emit to a directory other than dist/.
if [[ ! -f "$DIST_DIR/index.html" ]]; then
  for candidate in dist build public out; do
    if [[ -f "$PROJECT_DIR/$candidate/index.html" ]]; then DIST_DIR="$PROJECT_DIR/$candidate"; break; fi
  done
fi
if [[ ! -f "$DIST_DIR/index.html" ]]; then
  echo "[start] no index.html found in $DIST_DIR (or dist/build/public/out)" >&2
  exit 1
fi

# 3) Publish deployment metadata for the controller.
timed mkdir -p "$WEB_DIR"
DEPLOY_PAYLOAD="{\"project\":\"$PROJECT_DIR\",\"directory\":\"$DIST_DIR\"}"
printf '\n[start] $ write %s\n' "$WEB_DIR/deployment-output.json" >&2
# Redirect inside the timed command so the file receives only the JSON payload.
/usr/bin/time -p sh -c 'printf %s "$1" > "$2"' _ "$DEPLOY_PAYLOAD" "$WEB_DIR/deployment-output.json"
echo "[start] deployment-output.json -> $DIST_DIR" >&2

# 4) Serve the built directory in the foreground.
export PORT DIST_DIR
timed node "$PROJECT_DIR/scripts/serve-static.mjs"
