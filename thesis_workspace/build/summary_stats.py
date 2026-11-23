import glob
import os
import re

files = sorted(glob.glob('thesis_workspace/chapters/*.md'))
total_words = 0
total_h4 = 0
total_tables = 0
total_figures = 0
total_cites = 0

print(f"Found {len(files)} chapter files:")
print("-" * 80)
print(f"| {'Tên tệp':<42} | {'Số từ':>8} | {'Trang quy đổi':>14} | {'Lỗi H4':>6} |")
print("-" * 80)

for fpath in files:
    fname = os.path.basename(fpath)
    with open(fpath, encoding='utf-8') as f:
        content = f.read()
    words = len(content.split())
    total_words += words
    pages = round(words / 280, 1)
    
    h4s = [line for line in content.splitlines() if line.strip().startswith('####')]
    total_h4 += len(h4s)
    
    tables = len(re.findall(r'\*\*Bảng \d+\.\d+', content))
    total_tables += tables
    
    figures = len(re.findall(r'\*Hình \d+\.\d+', content))
    total_figures += figures
    
    cites = len(re.findall(r'\[CITE_IEEE:[^\]]+\]', content))
    total_cites += cites
    
    print(f"| {fname:<42} | {words:>8} | {pages:>14} | {len(h4s):>6} |")

print("-" * 80)
print(f"| {'TỔNG CỘNG TOÀN BỘ KHÓA LUẬN':<42} | {total_words:>8} | {round(total_words/280, 1):>14} | {total_h4:>6} |")
print("-" * 80)
print(f"Tổng số bảng biểu (**Bảng X.Y.**): {total_tables}")
print(f"Tổng số hình vẽ (*Hình X.Y.*): {total_figures}")
print(f"Tổng số trích dẫn IEEE ([CITE_IEEE]): {total_cites}")
print(f"Số lỗi Heading cấp 4 (H4): {total_h4}")
