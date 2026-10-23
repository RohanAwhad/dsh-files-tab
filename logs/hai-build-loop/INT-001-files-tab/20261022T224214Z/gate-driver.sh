cd /home/rohan/1_Projects/dsh_plugins/dsh-files-tab/.hai-worktrees/INT-001-files-tab
set -Eeuo pipefail
# Absolute by definition: G-7 dereferences "$RUN/..." from inside `cd` subshells (reviewer F-4-01).
export RUN="$(pwd -P)/logs/hai-build-loop/INT-001-files-tab/$(date -u +%Y%m%dT%H%M%SZ)"
mkdir -p "$RUN"
GATE=preamble
: > "$RUN/gates.exit-codes.txt"
trap 'code=$?; printf "%s FAIL exit=%s line=%s cmd=%s\n" "${GATE:-unknown}" "$code" "$LINENO" "$BASH_COMMAND" >> "$RUN/gates.exit-codes.txt"; exit "$code"' ERR
gate_ok() { printf '%s OK\n' "$GATE" >> "$RUN/gates.exit-codes.txt"; }
unit_tap_ok() { # G-2 acceptance criteria for one TAP log (reviewer F-3-03)
  local f=$1 n
  grep -q "^# fail 0$" "$f" || { echo "G-2 criteria: missing '# fail 0'" >&2; return 1; }
  grep -q "^# cancelled 0$" "$f" || { echo "G-2 criteria: missing '# cancelled 0'" >&2; return 1; }
  grep -q "^# skipped 0$" "$f" || { echo "G-2 criteria: missing '# skipped 0'" >&2; return 1; }
  grep -q "^# todo 0$" "$f" || { echo "G-2 criteria: missing '# todo 0'" >&2; return 1; }
  if grep -q "^# SKIP" "$f"; then echo "G-2 criteria: suite-level SKIP marker" >&2; return 1; fi
  if grep -qE "^ok [0-9]+ - .*# (SKIP|TODO)" "$f"; then echo "G-2 criteria: a top-level test was skipped or marked todo" >&2; return 1; fi
  n="$(sed -nE 's/^# pass ([0-9]+)$/\1/p' "$f")"
  if [ -z "$n" ] || [ "$n" -lt 16 ]; then echo "G-2 criteria: '# pass' is not >= 16 (got '${n:-none}')" >&2; return 1; fi
  if [ "$(grep -c '^ok ' "$f")" -lt 16 ]; then echo "G-2 criteria: fewer than 16 top-level ok lines" >&2; return 1; fi
  if [ "$(grep -cE '^ok [0-9]+ - T-U-[0-9]{2}( |$)' "$f")" -ne 16 ]; then echo "G-2 criteria: top-level T-U-* test count is not 16" >&2; return 1; fi
  for id in T-U-01 T-U-02 T-U-03 T-U-04 T-U-05 T-U-07 T-U-08 T-U-09 T-U-10 T-U-11 T-U-12 T-U-13 T-U-14 T-U-15 T-U-16 T-U-17; do
    grep -qE "^ok [0-9]+ - $id( |$)" "$f" || { echo "G-2 criteria: missing planned test $id" >&2; return 1; }
  done
  return 0
}
finalize() {
  local rc=$?
  set +e
  {
    if [ -f "$RUN/web.pid" ]; then
      pid="$(cat "$RUN/web.pid")"
      if kill -0 "$pid" 2>/dev/null; then kill "$pid" 2>/dev/null && echo "killed web.pid=$pid"; else echo "web.pid=$pid already gone"; fi
    else
      echo "no web.pid"
    fi
    rm -rf "$RUN/dsh-home" && echo "removed dsh-home"
  } > "$RUN/finalize.txt" 2>&1
  printf '{"exit":%s,"web_pid_file":%s,"dsh_home_absent":%s}\n' \
    "$rc" \
    "$( [ -f "$RUN/web.pid" ] && echo true || echo false )" \
    "$( [ -e "$RUN/dsh-home" ] && echo false || echo true )" > "$RUN/finalize.json"
  exit "$rc"
}
trap finalize EXIT
echo "$RUN"

# 1) G-0 gate instrumentation negative control
GATE=G-0
mkdir -p "$RUN/negative-control"
printf 'const x = ;\n' > "$RUN/negative-control/bad-syntax.js"
if node --check "$RUN/negative-control/bad-syntax.js" > "$RUN/negative-control/node-check.log" 2>&1; then
  echo "G-0 FAIL: node --check accepted invalid syntax" >&2; exit 1
fi
cat > "$RUN/negative-control/failing.test.mjs" <<'JS'
import { test } from 'node:test';
import assert from 'node:assert/strict';
test('deliberately fails', () => { assert.equal(1, 2); });
JS
if node --test --test-reporter=tap "$RUN/negative-control/failing.test.mjs" > "$RUN/negative-control/node-test.log" 2>&1; then
  echo "G-0 FAIL: node --test accepted a failing test" >&2; exit 1
fi
if bash -c 'set -euo pipefail; false 2>&1 | tee /dev/null'; then
  echo "G-0 FAIL: a failing left-hand pipeline did not fail the shell" >&2; exit 1
fi
cat > "$RUN/negative-control/unit-criteria.test.mjs" <<'JS'
import { test } from 'node:test';
const ids = ['T-U-01','T-U-02','T-U-03','T-U-04','T-U-05','T-U-07','T-U-08','T-U-09','T-U-10','T-U-11','T-U-12','T-U-13','T-U-14','T-U-15','T-U-16','T-U-17'];
const skip = process.env.CONTROL_SKIP === '1';
for (const id of ids) test(id + ' control', { skip }, () => {});
JS
node --test --test-reporter=tap "$RUN/negative-control/unit-criteria.test.mjs" > "$RUN/negative-control/unit-criteria-pass.log" 2>&1
CONTROL_SKIP=1 node --test --test-reporter=tap "$RUN/negative-control/unit-criteria.test.mjs" > "$RUN/negative-control/unit-criteria-skip.log" 2>&1
unit_tap_ok "$RUN/negative-control/unit-criteria-pass.log" || { echo "G-0 FAIL: criteria rejected a complete 16-test run" >&2; exit 1; }
if unit_tap_ok "$RUN/negative-control/unit-criteria-skip.log"; then
  echo "G-0 FAIL: criteria accepted a fully skipped run" >&2; exit 1
fi
{ echo "node --check: detected non-zero"; echo "node --test: detected non-zero"; echo "pipefail pipeline: detected non-zero"; echo "unit criteria: complete run accepted"; echo "unit criteria: fully skipped run rejected"; } | tee "$RUN/negative-control/summary.txt"
gate_ok

# 2) G-1 static contract
GATE=G-1
test -s package.json; test -s index.js; test -s cordis.patch.yml; test -s client.js
{ node --check client.js && node --check index.js && echo "syntax OK"; } 2>&1 | tee "$RUN/static.txt"
node -e 'const p=require("./package.json");const a=[];if(p.name!=="@local/dsh-files-tab")a.push("name");if(p.private!==true)a.push("private");if(p.type!=="module")a.push("type");if(p.exports?.["."]!=="./index.js")a.push("exports[.]");if(p.exports?.["./client"]!=="./client.js")a.push("exports[./client]");if(p.dsh?.bundle?.patch!=="./cordis.patch.yml")a.push("dsh.bundle.patch");if(p.dsh?.client?.platform!=="web")a.push("dsh.client.platform");if(p.workspaces!==undefined)a.push("workspaces");if(JSON.stringify(p).includes(".hai"))a.push(".hai reference");if(a.length){console.error("BAD",a);process.exit(1)};console.log("package.json OK")' 2>&1 | tee -a "$RUN/static.txt"
node -e 'const fs=require("fs");const s=fs.readFileSync("client.js","utf8");const req=[...s.matchAll(/require\(\s*[\x27"]([^\x27"]+)[\x27"]\s*\)/g)].map(m=>m[1]);const bad=req.filter(x=>x!=="react");if(bad.length){console.error("non-baseline require:",bad);process.exit(1)};if(/^[ \t]*(?:import|export)\b/m.test(s)){console.error("ESM syntax in client.js");process.exit(1)};console.log("client.js contract OK")' 2>&1 | tee -a "$RUN/static.txt"
{ grep -q "window.__ModuleLoader__.load" client.js && grep -q "export function apply" index.js && grep -q "@local/dsh-files-tab" cordis.patch.yml && echo "hooks OK"; } 2>&1 | tee -a "$RUN/static.txt"
{ ! grep -q "api/present" client.js && echo "no present routes"; } 2>&1 | tee -a "$RUN/static.txt"
{ ! grep -qE "fetch\(|XMLHttpRequest" client.js && echo "no HTTP"; } 2>&1 | tee -a "$RUN/static.txt"
{ grep -q "data-dsh-files-row" client.js && ! grep -q "data-dsh-files-menu" client.js && ! grep -q "data-dsh-files-action" client.js && echo "viewer-only DOM"; } 2>&1 | tee -a "$RUN/static.txt"
gate_ok

# 3) G-2 unit tests (skip-proof criteria)
GATE=G-2
node --test --test-reporter=tap "tests/**/*.test.mjs" 2>&1 | tee "$RUN/unit.txt"
unit_tap_ok "$RUN/unit.txt"
gate_ok

# 4) G-3 .hai integrity and authority snapshot
GATE=G-3
{ git status --porcelain -- .hai ':(exclude).hai/state.yaml' || true; } | tee "$RUN/hai-git-status.txt"
test ! -s "$RUN/hai-git-status.txt"
sha256sum .hai/state.yaml | tee "$RUN/hai-state.sha256"
grep -q "^fd260550420f5f04b2ae29fe72ddec49107b1119f5e60f40eab7d3796225f0c2  .hai/state.yaml$" "$RUN/hai-state.sha256"
( cd .hai && ./node_modules/.bin/tsx scripts/validate-state.ts state.yaml ) 2>&1 | tee "$RUN/hai-validate.txt"
grep -q "^valid: 3 intents, 10 decisions, 1 instructions, 7 research, 5 assumptions, 4 observations, 0 unapproved actions, 5 evidence, 0 open questions$" "$RUN/hai-validate.txt"
gate_ok

echo "M1 gates G-0 G-1 G-2 G-3 complete"
