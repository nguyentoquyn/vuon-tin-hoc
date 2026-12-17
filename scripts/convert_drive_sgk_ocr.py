#!/usr/bin/env python3
"""Create local, searchable text and an offline reader from the three Drive PDFs.

Requires PyMuPDF and a Tesseract installation with the `vie` and `eng` models.
The original PDFs are read only. Generated textbook text is intended to stay local.
"""

from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

import pymupdf


SOURCES = {
    "10": {
        "filename": "sgk-tin-hoc-10-kntt.pdf",
        "title": "Tin học 10 · Kết nối tri thức",
        "url": "https://drive.google.com/file/d/1v1F7Wsln0ncZyRlU0R4jhf5X2vxhDd1I/view?usp=drivesdk",
    },
    "11": {
        "filename": "sgk-tin-hoc-11-ung-dung.pdf",
        "title": "Tin học 11 · định hướng ứng dụng",
        "url": "https://drive.google.com/file/d/1bLzU4yv9Szc8zo2J0vTK5R0jYH_sZOLb/view?usp=drivesdk",
    },
    "12": {
        "filename": "sgk-tin-hoc-12-ung-dung.pdf",
        "title": "Tin học 12 · Kết nối tri thức · định hướng ứng dụng",
        "url": "https://drive.google.com/file/d/1IEPWKVrLIYT71nx4Ho-csUoj6ay0aXoI/view?usp=drivesdk",
    },
}

HTML_TEMPLATE = r'''<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Đọc và tìm kiếm sách Tin học 10–12</title>
  <style>
    :root { color-scheme: light dark; font: 16px/1.55 system-ui, sans-serif; }
    body { margin: 0; background: Canvas; color: CanvasText; }
    header { position: sticky; top: 0; z-index: 2; padding: 1rem; border-bottom: 1px solid #8886; background: Canvas; }
    h1 { margin: 0 0 .6rem; font-size: 1.2rem; }
    .controls { display: flex; flex-wrap: wrap; gap: .5rem; }
    input, select, button { font: inherit; padding: .45rem .6rem; }
    #query { min-width: min(24rem, 60vw); flex: 1; }
    main { display: grid; grid-template-columns: minmax(15rem, 28rem) minmax(0, 1fr); min-height: calc(100vh - 8rem); }
    #results { padding: .75rem; border-right: 1px solid #8886; max-height: calc(100vh - 8rem); overflow: auto; }
    #results button { width: 100%; margin: 0 0 .5rem; text-align: left; border: 1px solid #8885; border-radius: .5rem; background: transparent; color: inherit; }
    #results button[aria-current="true"] { outline: 2px solid #5684ff; }
    .snippet { display: block; opacity: .78; font-size: .88rem; margin-top: .25rem; }
    article { padding: 1.25rem clamp(1rem, 4vw, 4rem); min-width: 0; }
    article h2 { margin-top: 0; }
    pre { white-space: pre-wrap; overflow-wrap: anywhere; font: 1rem/1.65 ui-monospace, Consolas, monospace; }
    .muted { opacity: .72; }
    @media (max-width: 760px) { main { grid-template-columns: 1fr; } #results { max-height: 35vh; border-right: 0; border-bottom: 1px solid #8886; } }
  </style>
</head>
<body>
  <header>
    <h1>Đọc và tìm kiếm sách Tin học 10–12</h1>
    <div class="controls">
      <select id="grade" aria-label="Chọn khối">
        <option value="all">Tất cả các khối</option>
        <option value="10">Lớp 10</option><option value="11">Lớp 11</option><option value="12">Lớp 12</option>
      </select>
      <input id="query" type="search" placeholder="Tìm từ khóa, có hoặc không dấu" aria-label="Tìm trong văn bản">
      <button id="search">Tìm</button>
      <button id="prev" title="Trang trước">← Trang trước</button>
      <button id="next" title="Trang sau">Trang sau →</button>
    </div>
    <p id="status" class="muted" aria-live="polite"></p>
  </header>
  <main>
    <nav id="results" aria-label="Trang khớp tìm kiếm"></nav>
    <article>
      <h2 id="pageTitle">Chọn một trang</h2>
      <p class="muted">OCR tự động có thể sai, nhất là dấu tiếng Việt, mã lệnh, bảng và chữ trong hình. Hãy đối chiếu PDF gốc khi cần độ chính xác.</p>
      <pre id="pageText">Nhập từ khóa để tìm, hoặc chọn một trang ở danh sách bên trái.</pre>
    </article>
  </main>
  <script>
    const pages = __PAGE_DATA__;
    const grade = document.querySelector('#grade');
    const query = document.querySelector('#query');
    const results = document.querySelector('#results');
    const status = document.querySelector('#status');
    const pageTitle = document.querySelector('#pageTitle');
    const pageText = document.querySelector('#pageText');
    let shown = [];
    let current = -1;
    const norm = value => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('vi');
    const pageKey = page => `g${page.grade}-p${String(page.page).padStart(3, '0')}`;
    function openPage(page) {
      current = shown.findIndex(item => item.grade === page.grade && item.page === page.page);
      pageTitle.textContent = `${page.title} · trang PDF ${page.page}/${page.page_count}`;
      pageText.textContent = page.text || '(Trang này không nhận dạng được chữ.)';
      location.hash = pageKey(page);
      for (const button of results.querySelectorAll('button[data-key]')) {
        button.setAttribute('aria-current', button.dataset.key === pageKey(page) ? 'true' : 'false');
      }
      document.querySelector('#prev').disabled = current <= 0;
      document.querySelector('#next').disabled = current < 0 || current >= shown.length - 1;
    }
    function search() {
      const q = norm(query.value.trim());
      const selectedGrade = grade.value;
      shown = pages.filter(page => (selectedGrade === 'all' || page.grade === selectedGrade) && (!q || norm(page.text).includes(q)));
      current = -1;
      results.replaceChildren();
      const fragment = document.createDocumentFragment();
      for (const page of shown) {
        const button = document.createElement('button');
        button.type = 'button'; button.dataset.key = pageKey(page);
        const heading = document.createElement('strong');
        heading.textContent = `Lớp ${page.grade} · trang ${page.page}/${page.page_count}`;
        const snippet = document.createElement('span'); snippet.className = 'snippet';
        const text = page.text.replace(/\s+/g, ' ').trim();
        snippet.textContent = text.slice(0, 220) || '(không có văn bản nhận dạng)';
        button.append(heading, snippet);
        button.addEventListener('click', () => openPage(page));
        fragment.append(button);
      }
      results.append(fragment);
      status.textContent = `${shown.length} trang khớp${q ? ` với “${query.value.trim()}”` : ''}. Tìm không phân biệt hoa thường và dấu tiếng Việt.`;
      document.querySelector('#prev').disabled = true;
      document.querySelector('#next').disabled = true;
      if (shown.length) openPage(shown[0]);
      else { pageTitle.textContent = 'Không tìm thấy'; pageText.textContent = 'Thử từ khóa khác hoặc chọn khối khác.'; }
    }
    document.querySelector('#search').addEventListener('click', search);
    query.addEventListener('keydown', event => { if (event.key === 'Enter') search(); });
    grade.addEventListener('change', search);
    document.querySelector('#prev').addEventListener('click', () => { if (current > 0) openPage(shown[current - 1]); });
    document.querySelector('#next').addEventListener('click', () => { if (current >= 0 && current < shown.length - 1) openPage(shown[current + 1]); });
    window.addEventListener('hashchange', () => {
      const match = location.hash.match(/^#g(10|11|12)-p(\d+)$/);
      if (!match) return;
      const target = pages.find(page => page.grade === match[1] && page.page === Number(match[2]));
      if (target) { grade.value = target.grade; shown = pages.filter(page => page.grade === target.grade); results.replaceChildren(); openPage(target); }
    });
    search();
  </script>
</body>
</html>
'''


def parse_args() -> argparse.Namespace:
    project = Path(__file__).resolve().parents[1]
    temp_input = Path(os.environ.get("TEMP", project / "tmp")) / "codex-pdf-python-game-edu"
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input-dir", type=Path, default=temp_input, help="Folder containing the three source PDFs")
    parser.add_argument(
        "--output-dir",
        type=Path,
        default=project / "output" / "pdf" / "drive-sgk-text",
        help="Local output folder for page text and the offline reader",
    )
    parser.add_argument("--tesseract", help="Tesseract executable path; defaults to PATH lookup")
    parser.add_argument("--tessdata-dir", type=Path, help="Optional folder containing vie.traineddata and eng.traineddata")
    parser.add_argument("--lang", default="vie+eng", help="Tesseract language combination (default: vie+eng)")
    parser.add_argument("--dpi", type=int, default=250, help="Raster resolution for OCR (default: 250 DPI)")
    return parser.parse_args()


def resolve_tesseract(args: argparse.Namespace) -> tuple[str, set[str]]:
    executable = args.tesseract or shutil.which("tesseract")
    if not executable:
        raise SystemExit("Không tìm thấy Tesseract. Cài Tesseract và mô hình vie, eng, rồi chạy lại.")

    command = [executable, "--list-langs"]
    if args.tessdata_dir:
        command.extend(["--tessdata-dir", str(args.tessdata_dir)])
    probe = subprocess.run(command, capture_output=True, text=True, check=False)
    output = f"{probe.stdout}\n{probe.stderr}"
    installed = {line.strip() for line in output.splitlines() if line.strip() and not line.lower().startswith("list of")}
    required = set(args.lang.split("+"))
    missing = sorted(required - installed)
    if probe.returncode != 0 or missing:
        detail = f"; thiếu mô hình: {', '.join(missing)}" if missing else ""
        raise SystemExit(f"Tesseract chưa sẵn sàng{detail}. Kết quả --list-langs: {output.strip()}")
    return executable, installed


def ocr_page(
    document: pymupdf.Document,
    page_index: int,
    executable: str,
    languages: str,
    dpi: int,
    tessdata_dir: Path | None,
) -> str:
    page = document.load_page(page_index)
    image = page.get_pixmap(dpi=dpi, alpha=False).tobytes("png")
    command = [executable, "stdin", "stdout", "-l", languages, "--oem", "1", "--psm", "3"]
    if tessdata_dir:
        command.extend(["--tessdata-dir", str(tessdata_dir)])
    result = subprocess.run(command, input=image, capture_output=True, check=False)
    if result.returncode != 0:
        error = result.stderr.decode("utf-8", errors="replace").strip()
        raise RuntimeError(error or f"Tesseract exited with code {result.returncode}")
    return result.stdout.decode("utf-8", errors="replace").strip()


def build_reader(pages: list[dict[str, Any]], output: Path) -> None:
    serialized = json.dumps(pages, ensure_ascii=False, separators=(",", ":"))
    serialized = serialized.replace("</", "<\\/").replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")
    output.write_text(HTML_TEMPLATE.replace("__PAGE_DATA__", serialized), encoding="utf-8")


def main() -> int:
    args = parse_args()
    if args.dpi < 150 or args.dpi > 600:
        raise SystemExit("DPI phải nằm trong khoảng 150–600.")
    executable, installed_languages = resolve_tesseract(args)
    args.output_dir.mkdir(parents=True, exist_ok=True)

    pages: list[dict[str, Any]] = []
    manifest: dict[str, Any] = {
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "ocr_engine": executable,
        "ocr_languages": args.lang,
        "installed_languages": sorted(installed_languages),
        "dpi": args.dpi,
        "quality_note": "OCR output is unproofread; compare against source PDFs for diagrams, tables, code, and uncertain text.",
        "documents": [],
    }

    for grade, source in SOURCES.items():
        pdf_path = args.input_dir / source["filename"]
        if not pdf_path.is_file():
            raise SystemExit(f"Không tìm thấy PDF lớp {grade}: {pdf_path}")
        document = pymupdf.open(pdf_path)
        document_pages: list[dict[str, Any]] = []
        errors: list[dict[str, Any]] = []
        text_path = args.output_dir / f"tin-hoc-{grade}-ocr.txt"
        with text_path.open("w", encoding="utf-8", newline="\n") as text_file:
            text_file.write(f"{source['title']}\nNguồn PDF: {source['url']}\nSố trang PDF: {len(document)}\nNgôn ngữ OCR: {args.lang}\n\n")
            for page_index in range(len(document)):
                page_number = page_index + 1
                try:
                    text = ocr_page(document, page_index, executable, args.lang, args.dpi, args.tessdata_dir)
                except Exception as error:  # retain page markers and continue through the remaining book
                    text = ""
                    errors.append({"page": page_number, "error": str(error)})
                record = {
                    "grade": grade,
                    "title": source["title"],
                    "page": page_number,
                    "page_count": len(document),
                    "text": text,
                }
                document_pages.append(record)
                pages.append(record)
                text_file.write(f"=== Lớp {grade} · trang PDF {page_number}/{len(document)} ===\n{text}\n\n")
                if page_number % 10 == 0 or page_number == len(document):
                    print(f"Lớp {grade}: {page_number}/{len(document)} trang", flush=True)

        manifest["documents"].append(
            {
                "grade": grade,
                "title": source["title"],
                "source_url": source["url"],
                "source_file": source["filename"],
                "page_count": len(document),
                "text_file": text_path.name,
                "empty_pages": [page["page"] for page in document_pages if not page["text"]],
                "errors": errors,
            }
        )
        document.close()

    (args.output_dir / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    build_reader(pages, args.output_dir / "reader.html")
    print(f"Đã tạo văn bản và trình đọc cục bộ tại: {args.output_dir}")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except KeyboardInterrupt:
        print("Đã dừng theo yêu cầu. Các tệp đã ghi tới trang gần nhất vẫn được giữ lại.", file=sys.stderr)
        raise SystemExit(130)
