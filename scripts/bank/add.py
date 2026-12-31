"""새 은행 파일을 등록하고 테스트의 문제 수를 고친다: add.py math-11 (여러 개 가능, 한 번만 실행)"""
import re, sys

BANK = "packages/exam-content/seed/bank"
TEST = "packages/exam-content/__tests__/seed.test.ts"
index, test = open(f"{BANK}/index.ts").read(), open(TEST).read()
for name in sys.argv[1:]:
    part, const = name.split("-")[0], name.upper().replace("-", "_")
    assert part in ("math", "rw") and f"./{name}.ts" not in index, f"{name}: 이미 등록했거나 이름이 다르다"
    count = len(re.findall(r"^@sat-", open(f"{BANK}/{name}.ts").read(), re.M))
    index = index.replace("import { MOCK_4_MATH }", f"import {{ {const} }} from './{name}.ts';\nimport {{ MOCK_4_MATH }}", 1)
    index = index.replace("  parseBank('math', MOCK_4_MATH)", f"  parseBank('{part}', {const}),\n  parseBank('math', MOCK_4_MATH)", 1)
    label, section = ("Math", "sat.math") if part == "math" else ("R&W", "sat.rw")
    bump = lambda m: m[1] + str(int(m[2]) + count)
    for pattern in (rf"('R&W .*?{label} )(\d+)" if part == "math" else r"('R&W )(\d+)",
                    r"(toHaveLength\()(\d{4})", rf"('{re.escape(section)}': )(\d+)"):
        test, n = re.subn(pattern, bump, test, count=1)
        assert n == 1, pattern
    print(f"{name}: {count}문제 등록")
open(f"{BANK}/index.ts", "w").write(index)
open(TEST, "w").write(test)
