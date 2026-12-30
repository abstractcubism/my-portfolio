"""Re-run this whenever public/resume.pdf changes:  python scripts/resume-marks.py

Needs poppler (pdftotext, pdftoppm) and Pillow. Writes
  public/resume-page.webp  a picture of page one
  lib/resumeMarks.json     where each section starts and where the highlighter goes (percent of the page)
It stops with an error if a phrase below is no longer in the résumé.
"""
import html
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT / "public/resume.pdf"

# id: (text the section starts with, phrases to highlight)
SECTIONS = {
    "macys": ("AI & Enterprise Data Analytics Intern", ["multi-agentic AI chatbot", "from over 4 minutes to under 60 seconds", "11-source medallion-architecture data pipeline"]),
    "taxflow": ("Full Stack Developer", ["hybrid ML + LLM"]),
    "csg": ("AI Engineer Intern", ["custom Microsoft GraphAPI MCP Server", "multi-agent analytics app"]),
    "oit": ("Head Supervisor/IT Support Specialist", ["200-consultant IT support team", "1,000+ daily technical requests"]),
    "rutgers": ("Rutgers University", ["Computer Science and Business Analytics"]),
    "academy": ("Computer Science and Applied Engineering Academy", ["1 of 25 students"]),
    "djy": ("DJ Y", ["two-hop music recommendation engine"]),
    "reroot": ("ReRoot", ["Hackathon Finalist"]),
    "bloomberg": ("Bloomberg Credit Card Churn Analysis", ["2025 Women in Data invitational conference"]),
    "skills": ("Programming:", []),
}

xml = subprocess.run(["pdftotext", "-bbox", "-l", "1", str(PDF), "-"], capture_output=True, check=True).stdout.decode("utf-8")
page_w, page_h = map(float, re.search(r'<page width="([\d.]+)" height="([\d.]+)"', xml).groups())


def norm(text):
    return re.sub(r"[\s\u200b]", "", text).replace("’", "'")


letters, owner, boxes = "", [], []
for m in re.finditer(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>', xml):
    word = norm(html.unescape(m[5]))
    owner += [(len(boxes), i) for i in range(len(word))]
    boxes.append((*map(float, m.groups()[:4]), len(word)))
    letters += word


def rects(text):
    """One [left, top, width, height] in percent per line the text covers."""
    key = norm(text)
    if letters.count(key) != 1:
        sys.exit(f"Found {letters.count(key)} times in the résumé, expected once: {text}")
    start, rows = letters.index(key), []
    for w, i in owner[start : start + len(key)]:
        x0, y0, x1, y1, n = boxes[w]
        left, right = x0 + i * (x1 - x0) / n, x0 + (i + 1) * (x1 - x0) / n
        if rows and abs(rows[-1][1] - y0) < 4:
            rows[-1][2] = max(rows[-1][2], right)
        else:
            rows.append([left, y0, right, y1])
    return [[round(v, 2) for v in (100 * a / page_w, 100 * b / page_h, 100 * (c - a) / page_w, 100 * (d - b) / page_h)] for a, b, c, d in rows]


out = [{"id": k, "top": rects(head)[0][1], "marks": [r for p in phrases for r in rects(p)]} for k, (head, phrases) in SECTIONS.items()]
(ROOT / "lib/resumeMarks.json").write_text(json.dumps(out, indent=1) + "\n", encoding="utf-8")

with tempfile.TemporaryDirectory() as tmp:
    subprocess.run(["pdftoppm", "-r", "220", "-f", "1", "-l", "1", "-singlefile", "-png", str(PDF), f"{tmp}/page"], check=True)
    Image.open(f"{tmp}/page.png").convert("L").save(ROOT / "public/resume-page.webp", quality=80, method=6)
print("ok")
