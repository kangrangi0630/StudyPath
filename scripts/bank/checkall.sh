#!/bin/bash
# SQL을 다시 만들고 전체 검사를 돌린다. 하나라도 실패하면 0이 아닌 값으로 끝난다.
cd "$(dirname "$0")/../.." || exit 1
LOG=/tmp/studypath-llm
mkdir -p $LOG
npm run db:build >$LOG/build.log 2>&1 || { tail -20 $LOG/build.log; exit 1; }
npx prettier --write packages/exam-content/mock-forms.ts packages/exam-content/seed packages/exam-content/__tests__ scripts/bank scripts/build-sql.mjs >/dev/null
failed=0
run() {
  if "${@:2}" >"$LOG/$1.log" 2>&1; then echo "통과 $1"; else echo "실패 $1 ($LOG/$1.log)"; failed=1; fi
}
run jest npx jest
run tsc npx tsc --noEmit
run lint npx expo lint
run dbcheck npm run db:check
run testdb npm run test:db
grep -h '●' $LOG/jest.log | sort -u | head -20
exit $failed
