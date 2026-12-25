# PDF 쪽을 한 장에 모아 눈으로 본다: python3 pages.py <PDF> <저장.png> <dpi> <한 줄 쪽 수> <쪽,쪽,…>
import sys, pymupdf
from PIL import Image
pdf, out, dpi, cols = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); d = pymupdf.open(pdf); ims = []
for i in map(int, sys.argv[5].split(',')):
    if i > len(d): continue
    m = d[i - 1].get_pixmap(dpi=dpi); ims.append(Image.frombytes('RGB', (m.width, m.height), m.samples))
w, h = ims[0].size; r = (len(ims) + cols - 1) // cols; s = Image.new('RGB', (w * cols + 8 * (cols - 1), h * r + 8 * (r - 1)), '#888')
for k, im in enumerate(ims): s.paste(im, ((k % cols) * (w + 8), (k // cols) * (h + 8)))
s.save(out)
