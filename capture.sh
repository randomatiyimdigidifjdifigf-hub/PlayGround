#!/usr/bin/env bash
# Capture desktop and mobile screenshots of a running deployment.
# CAPTURE_URL: exact URL to open. CAPTURE_DIR: output directory (outside source).
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"

# Per-command timing for the capture run.
timed() {
  printf '\n[capture] $ %s\n' "$*"
  /usr/bin/time -p "$@"
}

: "${CAPTURE_URL:?CAPTURE_URL must be set}"
: "${CAPTURE_DIR:?CAPTURE_DIR must be set}"

timed mkdir -p "$CAPTURE_DIR"
timed node "$SCRIPT_DIR/scripts/capture.mjs"
