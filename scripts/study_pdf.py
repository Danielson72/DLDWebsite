"""Makes the downloadable PDF of a study from the same file the web page uses.

    python3 scripts/study_pdf.py <slug>

Writes public/studies/<slug>/<slug>.pdf. Needs `pip install reportlab pillow` and
Node 22.18 or newer (it reads the study through study-check.mjs, so a study
over the NKJV quotation limits stops here).
"""
import io
import json
import subprocess
import sys
from datetime import date
from pathlib import Path
from xml.sax.saxutils import escape

from PIL import Image as PILImage
from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import (
    Image, KeepTogether, ListFlowable, ListItem, PageBreak, Paragraph,
    SimpleDocTemplate, Spacer, Table, TableStyle,
)

ROOT = Path(__file__).resolve().parent.parent
GREEN, GOLD, INK, GREY = map(HexColor, ("#0e2325", "#8a6200", "#1b2b2c", "#56686a"))
KINDS = {
    "text": "What the text says",
    "history": "History and other sources",
    "readings": "How it has been read",
    "evidence": "Testing the model",
    "view": "Daniel\u2019s view",
    "questions": "Think it through",
}
NOTICE = (
    "Scripture taken from the New King James Version\u00ae. Copyright \u00a9 1982 by "
    "Thomas Nelson. Used by permission. All rights reserved."
)


def style(name, font, size, color=INK, **extra):
    return ParagraphStyle(name, fontName=font, fontSize=size, leading=size * 1.42, textColor=color, **extra)


TITLE = style("title", "Times-Bold", 30, GREEN, alignment=TA_CENTER)
QUESTION = style("question", "Times-Italic", 16, GOLD, alignment=TA_CENTER)
CENTER = style("center", "Helvetica", 10.5, GREY, alignment=TA_CENTER)
KIND = style("kind", "Helvetica-Bold", 9.5, GOLD, spaceBefore=20, keepWithNext=1)
HEADING = style("heading", "Times-Bold", 19, GREEN, spaceAfter=8, keepWithNext=1)
BODY = style("body", "Helvetica", 10.5, spaceAfter=9)
TIGHT = style("tight", "Helvetica", 10.5, spaceAfter=2, keepWithNext=1)
VERSE = style("verse", "Times-Roman", 13.5, GREEN)
REF = style("ref", "Helvetica-Bold", 9.5, GOLD, spaceBefore=4)
SMALL = style("small", "Helvetica", 8.5, GREY)
GROUP = style("group", "Times-Bold", 14.5, GREEN, spaceBefore=12, spaceAfter=6, keepWithNext=1)
NAME = style("name", "Helvetica-Bold", 10.5, keepWithNext=1)
SOURCE = style("source", "Helvetica", 8.5, GREY, spaceAfter=9)


def boxed(flowables, dashed=False):
    table = Table([[flowables]], colWidths=[6.3 * inch], spaceBefore=4, spaceAfter=12)
    rules = [("LEFTPADDING", (0, 0), (-1, -1), 14), ("TOPPADDING", (0, 0), (-1, -1), 8),
             ("BOTTOMPADDING", (0, 0), (-1, -1), 10)]
    if dashed:
        rules.append(("BOX", (0, 0), (-1, -1), 0.7, GREY, None, (3, 3)))
    else:
        rules += [("LINEBEFORE", (0, 0), (0, -1), 2.2, GOLD),
                  ("BACKGROUND", (0, 0), (-1, -1), HexColor("#f4f1e8"))]
    table.setStyle(TableStyle(rules))
    return table


def bullets(items, item_style=BODY):
    return ListFlowable([ListItem(Paragraph(escape(i), item_style)) for i in items],
                        bulletType="bullet", bulletColor=GOLD, bulletFontSize=8, leftIndent=16)


def block_flowables(block):
    if isinstance(block, str):
        return [Paragraph(escape(block), BODY)]
    kind = block["type"]
    if kind == "verse":
        return [boxed([Paragraph(escape(block["text"]), VERSE),
                       Paragraph(escape(block["reference"]) + " (NKJV)", REF)])]
    if kind == "source-quote":
        return [boxed([Paragraph("Outside the Bible", SMALL), Paragraph(escape(block["text"]), BODY),
                       Paragraph(escape(block["source"]), SMALL)], dashed=True)]
    if kind == "list":
        return [bullets(block["items"])]
    if kind == "references":
        return [Paragraph(f"<b>{escape(block['label'])}:</b> {escape(', '.join(block['items']))}", SOURCE)]
    if kind == "entries":
        out = []
        for item in block["items"]:
            out += [Paragraph(escape(item["name"]), NAME), Paragraph(escape(item["text"]), BODY)]
            if item.get("source"):
                out[-1] = Paragraph(escape(item["text"]), TIGHT)
                out.append(Paragraph(escape(item["source"]), SOURCE))
        return out
    if kind == "comparison":
        cells = [[Paragraph(escape(s["name"]), NAME), Paragraph(escape(s["text"]), BODY)] for s in block["sides"]]
        table = Table([cells], colWidths=[3.15 * inch] * 2, spaceAfter=14)
        table.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0),
                                   ("RIGHTPADDING", (0, 0), (-1, -1), 14)]))
        return [table]
    if kind == "group":
        inner = [f for b in block["blocks"] for f in block_flowables(b)]
        return [KeepTogether([Paragraph(escape(block["title"]), GROUP), *inner[:1]]), *inner[1:]]
    if kind == "image":
        picture = Image(str(ROOT / "public" / block["src"].lstrip("/")))
        picture._restrictSize(6.3 * inch, 7 * inch)
        caption = [Paragraph(escape(block["caption"]), SMALL)] if block.get("caption") else []
        return [KeepTogether([picture, *caption, Spacer(1, 10)])]
    raise SystemExit(f"study_pdf.py does not know the block type {kind!r}")


def cover_logo():
    """The site logo without the faint, nearly clear pixels around its edge."""
    picture = PILImage.open(ROOT / "public/images/dld-logo.png").convert("RGBA")
    alpha = picture.getchannel("A").point(lambda a: 0 if a < 40 else a)
    picture.putalpha(alpha)
    trimmed = io.BytesIO()
    picture.crop(alpha.getbbox()).save(trimmed, "PNG")
    trimmed.seek(0)
    return trimmed


def main(slug):
    found = subprocess.run(["node", "scripts/study-check.mjs", slug, "--json"],
                           cwd=ROOT, capture_output=True, text=True)
    if found.returncode:
        raise SystemExit(found.stderr.strip())
    study = json.loads(found.stdout)
    draft = study["status"] == "draft"

    logo = Image(cover_logo())
    logo._restrictSize(1.6 * inch, 1.6 * inch)
    story = [Spacer(1, 1.3 * inch), logo, Spacer(1, 30), Paragraph(escape(study["title"]), TITLE),
             Spacer(1, 12), Paragraph(escape(study["question"]), QUESTION), Spacer(1, 26),
             Paragraph("Daniel Alvarez", CENTER)]
    if study.get("updated"):
        story.append(Paragraph(f"Updated {date.fromisoformat(study['updated']):%B %-d, %Y}", CENTER))
    if draft:
        story.append(Paragraph("Draft for review", CENTER))
    story += [Spacer(1, 1.6 * inch), Paragraph(NOTICE, SMALL), PageBreak()]

    for section in study["sections"]:
        opening = [Paragraph(KINDS[section["kind"]], KIND), Paragraph(escape(section["heading"]), HEADING)]
        blocks = [block_flowables(block) for block in section["blocks"]]
        if not blocks:
            blocks = [[Paragraph("Daniel hasn\u2019t written this part yet.", BODY)]]
        # A heading never sits alone at the foot of a page.
        story.append(KeepTogether(opening + (blocks[0] if blocks else [])))
        for flowables in blocks[1:]:
            story += flowables
    if study["sources"]:
        sources = [s if isinstance(s, str) else f"{s['name']}: {s['url']}" for s in study["sources"]]
        story += [Spacer(1, 14), Paragraph("Sources", HEADING), bullets(sources, SMALL)]

    def footer(canvas, doc):
        canvas.setFont("Helvetica", 8.5)
        canvas.setFillColor(GREY)
        canvas.drawString(inch, 0.55 * inch, f"dld-online.com/studies/{slug}")
        canvas.drawRightString(letter[0] - inch, 0.55 * inch, str(doc.page))

    out = ROOT / "public" / "studies" / slug / f"{slug}.pdf"
    out.parent.mkdir(parents=True, exist_ok=True)
    SimpleDocTemplate(str(out), pagesize=letter, leftMargin=inch, rightMargin=inch, topMargin=0.9 * inch,
                      bottomMargin=0.95 * inch, title=study["title"], author="Daniel Alvarez",
                      ).build(story, onLaterPages=footer)
    print(f"{out.relative_to(ROOT)}, {out.stat().st_size // 1024} KB")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    main(sys.argv[1])
