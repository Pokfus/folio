#!/bin/bash
# apply-flag-background.sh <dir> fl-052 [fl-053 …] — write each Flags background patch (<dir>/fl-NNN.json,
# {id, answerDate, abstract, sources}) through add-card.js --replace, then copy the same answer side onto
# its Draw twin fd-NNN. See .claude/flag-background-brief.md and docs/flags-card-plan.md. Not part of the site.
set -e
D="$1"; shift
cd "$(dirname "$0")/.."
for id in "$@"; do
  node .claude/add-card.js "$D/$id.json" --replace 2>&1 | grep -v "audit lead" | tail -3
  fd="fd-${id#fl-}"
  node -e "const d=require('$D/$id.json');require('fs').writeFileSync('$D/$fd.json',JSON.stringify({id:'$fd',answerDate:d.answerDate,abstract:d.abstract,sources:d.sources},null,2))"
  node .claude/add-card.js "$D/$fd.json" --replace 2>&1 | grep -v "audit lead\|WARNING" | tail -3
done
