"""Split scanned Senior 3 Chemistry PDF into small 10-page PDF chunks outside the git repo."""
import os
import fitz

PDF_PATH = r"C:\Users\User\Downloads\化学三年课本\sm3_chemistry_2019.pdf"
OUT_DIR = r"C:\Users\User\.gemini\antigravity\scratch\sm3_extract\pdfs"

def main():
    if not os.path.exists(PDF_PATH):
        raise FileNotFoundError(f"Missing PDF: {PDF_PATH}")
    os.makedirs(OUT_DIR, exist_ok=True)
    doc = fitz.open(PDF_PATH)
    total = len(doc)
    manifest = [f"TOTAL_PAGES={total}"]

    step = 10
    part_idx = 1
    for start in range(0, total, step):
        end = min(start + step, total)
        out_name = f"part_{part_idx:03d}.pdf"
        out_path = os.path.join(OUT_DIR, out_name)
        chunk = fitz.open()
        chunk.insert_pdf(doc, from_page=start, to_page=end - 1)
        chunk.save(out_path, deflate=True)
        chunk.close()
        manifest.append(f"{out_name}\tpdf_p.{start + 1}-{end}")
        part_idx += 1

    with open(os.path.join(OUT_DIR, "manifest.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(manifest))

    print(f"DONE: {total} pages split into {part_idx - 1} PDF parts in {OUT_DIR}")

if __name__ == "__main__":
    main()
