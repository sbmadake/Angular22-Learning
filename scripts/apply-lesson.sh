#!/usr/bin/env bash
# Usage: ./scripts/apply-lesson.sh <lesson-number e.g. 04> <path-to-angular-app>
set -euo pipefail
NUM="${1:?lesson number, e.g. 04}"
APP="${2:?path to your Angular app}"
SRC=$(ls -d "$(dirname "$0")"/../lessons/${NUM}-* | head -n1)
NAME=$(basename "$SRC")
DEST="$APP/src/app/lessons/$NAME"
mkdir -p "$DEST"
cp -r "$SRC/code/." "$DEST/"
echo "Copied $NAME -> $DEST"
echo "Next: read $SRC/README.md and import the demo component into src/app/app.ts"
