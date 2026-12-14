#!/bin/sh
# Upload build/ to the server named in .deploy (git-ignored), lines "SSH: ssh user@host", "FOLDER: /path", "URL: https://…"
set -eu
cd "$(dirname "$0")/.."

fail() { echo "deploy: $1" >&2; exit 1; }

[ -f .deploy ] || fail ".deploy is missing"
TARGET=$(sed -n 's/^SSH: *ssh *//p' .deploy)
FOLDER=$(sed -n 's/^FOLDER: *//p' .deploy)
URL=$(sed -n 's/^URL: *//p' .deploy)
[ -n "$TARGET" ] && [ -n "$FOLDER" ] || fail ".deploy needs SSH and FOLDER lines"
[ -d build/assets ] || fail "build/ is missing, run npm run build first"

cd build

# the server has no rsync: stream a tarball (without macOS metadata) over ssh
COPYFILE_DISABLE=1 tar --no-xattrs --no-mac-metadata --exclude='.DS_Store' -czf - . \
    | ssh "$TARGET" "cd '$FOLDER' && tar -xzf - --no-same-owner"

# asset names are hashed: remove the ones older builds left behind
KEEP=$(ls assets | tr '\n' ' ')
ssh "$TARGET" "cd '$FOLDER/assets' && for f in *; do case ' $KEEP ' in *\" \$f \"*) ;; *) rm -f -- \"\$f\" ;; esac; done"

echo "Deployed. Open ${URL:-the site} and check the browser console."
