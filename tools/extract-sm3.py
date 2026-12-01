"""Extract Senior 3 Chemistry textbook PDF into outside-repo text chunks for agent reading."""
import os
import fitz

PDF_PATH = r"C:\Users\User\Downloads\化学三年课本\sm3_chemistry_2019.pdf"
OUT_DIR = r"C:\Users\User\.gemini\antigravity\scratch\sm3_extract"

def main():
    if not os.path.exists(PDF_PATH):
        raise FileNotFoundError(f"Missing PDF: {PDF_PATH}")
    os.makedirs(OUT_DIR, exist_ok=True)
    doc = fitz.open(PDF_PATH)

    toc_lines = [f"{lvl}\t{title}\tp.{page}" for lvl, title, page in doc.get_toc()]
    with open(os.path.join(OUT_DIR, "toc.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(toc_lines))

    for start in range(0, len(doc), 25):
        end = min(start + 25, len(doc))
        chunk_path = os.path.join(OUT_DIR, f"chunk_{start:03d}.txt")
        with open(chunk_path, "w", encoding="utf-8") as f:
            for p in range(start, end):
                f.write(f"=== PDF_PAGE {p + 1} ===\n{doc[p].get_text('text')}\n\n")

    print(f"DONE: {len(doc)} pages extracted to {OUT_DIR}")

if __name__ == "__main__":
    main()
