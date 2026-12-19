#!/usr/bin/env bash
# Build the site for https://web.stanford.edu/~arnavsgl/ and upload it to AFS.
#
#   npm run deploy:stanford
#
# You will be asked for your SUNet password and a Duo approval once.
# The upload goes to a fresh folder first and only replaces the live site
# after every file has arrived, so a failed upload leaves the old site up.
set -euo pipefail

SUNET="${SUNET:-arnavsgl}"
HOST="rice.stanford.edu"
# AFS home: /afs/ir/users/<first letter>/<second letter>/<sunet>
AFS_HOME="/afs/ir/users/${SUNET:0:1}/${SUNET:1:1}/${SUNET}"
OUT="dist-stanford"

cd "$(dirname "$0")/.."

echo "Building for /~${SUNET}/ ..."
BASE_PATH="/~${SUNET}/" npx vite build --outDir "$OUT" --emptyOutDir

echo "Uploading to ${HOST} (enter your SUNet password, then approve Duo) ..."
COPYFILE_DISABLE=1 tar -C "$OUT" -cf - . | ssh "${SUNET}@${HOST}" "
  set -e
  aklog 2>/dev/null || true
  H='${AFS_HOME}'
  rm -rf \"\$H/WWW.new\" \"\$H/WWW.old\"
  mkdir \"\$H/WWW.new\"
  fs setacl \"\$H/WWW.new\" system:www-servers rl
  tar -xf - -C \"\$H/WWW.new\"
  if [ -d \"\$H/WWW\" ]; then mv \"\$H/WWW\" \"\$H/WWW.old\"; fi
  mv \"\$H/WWW.new\" \"\$H/WWW\"
  rm -rf \"\$H/WWW.old\"
  echo 'Files now live:'
  ls \"\$H/WWW\"
"

echo "Done: https://web.stanford.edu/~${SUNET}/"
