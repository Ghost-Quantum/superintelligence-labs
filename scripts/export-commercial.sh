#!/usr/bin/env bash
# Export a clean commercial zip from HEAD (committed files only:
# no secrets, DB, venv, cache, logs), then scan the zip again.
set -eu
cd "$(dirname "$0")/.."

mkdir -p dist
OUT="dist/superintelligence-labs-clean.zip"
rm -f "$OUT"
git archive --format=zip --prefix=superintelligence-labs/ -o "$OUT" HEAD

echo "exported: $OUT ($(du -h "$OUT" | cut -f1), $(unzip -l "$OUT" | tail -1 | awk '{print $2}') files)"

PATTERN='sk-[A-Za-z0-9_-]{20,}|ghp_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----'
BAD_NAMES='(^|/)(\.env|providers\.env|keys[^/]*\.json|[^/]*\.key|[^/]*\.db(-wal|-shm)?|[^/]*\.sqlite3?)$|__pycache__|\.venv|node_modules|(^|/)logs/'

bad_names=$(unzip -Z1 "$OUT" | grep -E "$BAD_NAMES" | grep -v '\.env\.example$' || true)
if [ -n "$bad_names" ]; then
  echo "ZIP SCAN FINDING (filenames):"
  echo "$bad_names"
  exit 1
fi
# Content scan without printing values: list matching member names.
matches=$(python3 - "$OUT" "$PATTERN" <<'PY'
import re, sys, zipfile
pattern = re.compile(sys.argv[2].encode())
with zipfile.ZipFile(sys.argv[1]) as zf:
    for name in zf.namelist():
        if name.endswith("scripts/secret-scan.sh"):
            continue
        try:
            data = zf.read(name)
        except Exception:
            continue
        if pattern.search(data):
            print(name)
PY
)
if [ -n "$matches" ]; then
  echo "ZIP SCAN FINDING (secret patterns in):"
  echo "$matches"
  exit 1
fi
echo "zip scan: CLEAN"
