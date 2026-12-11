"""为每个页面生成 OG 分享图（1200x630）并把 lead 写进 frontmatter description。
用法：python3 scripts/og_pages.py   （需要本机 Google Chrome）"""
import re, html, pathlib, subprocess, tempfile
ROOT = pathlib.Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"; OUT = DOCS / "public" / "og"; OUT.mkdir(parents=True, exist_ok=True)
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
SECTION = {"guide": "开始", "path": "学习路径", "method": "13 步方法论", "case": "贯穿案例", "templates": "模板", "resources": "资源"}

def slug(rel):  # docs/method/01-prioritize.md -> method-01-prioritize ; index.md -> index
    s = rel.with_suffix("").as_posix().replace("/index", "").replace("/", "-")
    return s or "index"

def parse(md):
    t = md.read_text()
    fm = re.match(r"^---\n(.*?)\n---\n", t, re.S)
    body = t[fm.end():] if fm else t
    h1 = re.search(r"^# (.+)$", body, re.M)
    lead = re.search(r'<p class="lead">(.*?)</p>', body, re.S)
    return t, fm, (h1.group(1).strip() if h1 else None), (re.sub(r"<[^>]+>", "", lead.group(1)).strip() if lead else None)

def set_desc(md, t, fm, desc):
    d = desc.replace('"', "'")
    if fm:
        block = fm.group(1)
        block = re.sub(r"^description:.*$\n?", "", block, flags=re.M).rstrip("\n")
        t = f"---\n{block}\ndescription: \"{d}\"\n---\n" + t[fm.end():]
    else:
        t = f"---\ndescription: \"{d}\"\n---\n\n" + t
    md.write_text(t)

TPL = (ROOT / "scripts" / "og_page.html").read_text()
with tempfile.TemporaryDirectory() as tmp:
    for md in sorted(DOCS.rglob("*.md")):
        rel = md.relative_to(DOCS)
        if rel.as_posix() == "index.md":
            continue  # 首页用 public/og.png
        t, fm, h1, lead = parse(md)
        if not h1: continue
        if lead: set_desc(md, t, fm, lead)
        sec = SECTION.get(rel.parts[0].replace(".md", ""), "FDE 手册")
        desc = (lead or "")[:50] + ("…" if lead and len(lead) > 50 else "")
        page = TPL.replace("{{SEC}}", html.escape(sec)).replace("{{TITLE}}", html.escape(h1)).replace("{{DESC}}", html.escape(desc))
        f = pathlib.Path(tmp) / "p.html"; f.write_text(page)
        png = OUT / f"{slug(rel)}.png"
        subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--user-data-dir={tmp}/ud",
                        "--force-device-scale-factor=1", "--window-size=1200,630", f"--screenshot={png}", f.as_uri()], capture_output=True)
        print(png.name, "ok" if png.exists() and png.stat().st_size else "FAIL")
