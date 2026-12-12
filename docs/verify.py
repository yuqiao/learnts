"""从任意工作目录运行 python3 docs/verify.py，依赖 markdown-it-py。"""

import hashlib
import re
import tarfile
from collections import Counter
from functools import lru_cache
from pathlib import Path
from urllib.parse import unquote, urlsplit

from markdown_it import MarkdownIt

DOCS = Path(__file__).resolve().parent
SOURCE = DOCS / "original"
ZH = DOCS / "zh"
EXPECTED = {"book": 16, "courses": 65, "mdn": 40, "node": 6, "project": 1, "typescript": 25}
COURSES = {
    "total-typescript-book": (925, 176),
    "pro-essentials-workshop": (807, 151),
    "beginners-typescript-tutorial": (59, 18),
    "error-messages-tutorial": (59, 10),
}


def check(ok, message):
    if not ok:
        raise SystemExit(f"核对失败　{message}")


def blocks(text):
    """保留围栏、语言标记和缩进，也检查引用块和 HTML 注释中的示例。"""
    result = []
    fence = None
    for line in text.splitlines():
        if fence:
            buffer.append(line)
            if re.fullmatch(r"\s*(?:>\s*)?" + fence + r"\s*", line):
                result.append("\n".join(buffer))
                fence = None
        elif match := re.match(r"^\s*(?:>\s*)?(`{3,}|~{3,})", line):
            fence, buffer = match[1], [line]
    check(not fence, f"代码围栏未闭合 {buffer[0] if fence else ''}")
    return result


def check_pairs():
    counts = Counter()
    total = 0
    duplicate = SOURCE / "book/README.md"
    check(duplicate.read_bytes() == (SOURCE / "courses/total-typescript-book/book-content/readme.md").read_bytes(), duplicate)
    for src in sorted(SOURCE.rglob("*.md")):
        if src in (SOURCE / "README.md", duplicate) or src.name == "LICENSE.md":
            continue
        rel = src.relative_to(SOURCE)
        dest = ZH / rel
        if rel.parts[0] == "mdn":
            paired = ZH / "mdn-aligned" / src.relative_to(SOURCE / "mdn")
            if paired.exists():
                dest = paired
        check(dest.is_file(), dest)
        text = dest.read_text(encoding="utf-8")
        check(re.search(r"[一-龥]", text), dest)
        original = blocks(src.read_text(encoding="utf-8"))
        check(original == blocks(text), f"代码不一致 {rel}")
        total += len(original)
        counts[rel.parts[0]] += 1
    check(counts == EXPECTED, counts)
    for root in (SOURCE, ZH):
        sample = (root / "courses/sample/chapter-4.md").read_text(encoding="utf-8")
        pages = re.findall(r"^## 第 (\d+) 页", sample, re.M)
        check(pages == list(map(str, range(1, 44))), root / "courses/sample")
    print(f"原文与中文稿 {sum(counts.values())} 对，代码块 {total} 个，样章 43 页")


def check_courses():
    for name, expected in COURSES.items():
        problems = (ZH / "courses" / name / "problems.md").read_text(encoding="utf-8")
        labels = re.findall(r"^## P(.+)$", problems, re.M)
        with tarfile.open(SOURCE / "courses" / (name + ".tar.gz")) as archive:
            files = {m.name.split("/", 1)[1]: m for m in archive if m.isfile()}
            tasks = set()
            for path, member in files.items():
                if path.startswith("src/") and ".problem" in path:
                    tasks.add(path.split(".problem")[0])
                    if path.endswith((".ts", ".tsx", ".js", ".mts", ".cts")):
                        code = archive.extractfile(member).read().decode().rstrip()
                        check(code in problems and path in problems, path)
                if path.endswith(".md") and not path.endswith("LICENSE.md"):
                    local = SOURCE / "courses" / name / path
                    if path.startswith("book-content/chapters/"):
                        local = SOURCE / "book" / Path(path).name
                    check(local.read_bytes() == archive.extractfile(member).read(), local)
        check((len(files), len(tasks)) == expected, name)
        check(len(labels) == len(set(labels)) == len(tasks), name)
        print(f"{name}　{len(files)} 个文件，{len(tasks)} 个练习条目")


@lru_cache(None)
def anchors(path):
    headings = re.findall(r"^#+ (.+)$", path.read_text(encoding="utf-8"), re.M)
    return {re.sub(r"[^\w\s-]", "", h.lower()).replace(" ", "-") for h in headings}


def check_links():
    parser = MarkdownIt("commonmark").enable("table")
    count = 0
    for page in [*DOCS.glob("*.md"), SOURCE / "README.md", *ZH.rglob("*.md")]:
        for token in parser.parse(page.read_text(encoding="utf-8")):
            for child in token.children or []:
                if child.type not in ("link_open", "image"):
                    continue
                href = child.attrGet("src" if child.type == "image" else "href")
                url = urlsplit(href)
                if url.scheme or url.netloc:
                    continue
                dest = (page.parent / unquote(url.path)).resolve() if url.path else page
                check(dest.exists(), f"{page} → {href}")
                if dest.suffix == ".md" and url.fragment:
                    check(unquote(url.fragment) in anchors(dest), f"{page} → {href}")
                count += 1
    print(f"目录与中文文档中的本地 Markdown 链接和图片 {count} 处")


if __name__ == "__main__":
    for line in (SOURCE / "SHA256SUMS").read_text(encoding="utf-8").splitlines():
        digest, rel = line.split("  ", 1)
        check(hashlib.sha256((SOURCE / rel).read_bytes()).hexdigest() == digest, rel)
    check_pairs()
    check_courses()
    check_links()
