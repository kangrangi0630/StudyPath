"""문제 은행 파일의 문제를 통째로 바꾼다: replace.py <은행 파일> <새 문제들이 든 파일>"""
import re, sys

path, new = sys.argv[1], open(sys.argv[2]).read()
text = open(path).read()
for block in re.split(r"^(?=@)", new, flags=re.M)[1:]:
    key = block.split()[0]
    text, n = re.subn(
        re.escape(key) + r" .*?(?=\n@|\n`;)", lambda _: block.strip() + "\n", text, flags=re.S
    )
    assert n == 1, key
open(path, "w").write(text)
