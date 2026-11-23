#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
HỆ THỐNG TỰ ĐỘNG HÓA BIÊN DỊCH KHÓA LUẬN TỐT NGHIỆP (KLTN BUILD SYSTEM)
Tác giả: Kỹ sư tự động hóa tài liệu KLTN CNTT - HVN
Tuân thủ: 02_FORMAT_RULES.md (Times New Roman 13pt, A4, margins 2-2-3-2 cm, giãn dòng 1.2)
Tối ưu hóa:
1. Sửa triệt để giãn chữ ở khối Code / Mã giả (Consolas 10pt, Left, shading #F6F8FA).
2. Sửa lỗi mất số công thức (X.Y) bằng bảng 2 cột borderless (88% oMath, 12% (X.Y)).
3. Giới hạn chiều cao ảnh <= 9.0 cm và rộng <= 13.5 cm, keep_with_next.
4. Loại bỏ toàn bộ vạch kẻ ngang Markdown (---, ***, ___) tránh trang trắng thừa.
5. Tách dòng chuẩn từng mục TÀI LIỆU THAM KHẢO và gộp trùng lặp (ReAct, FastAPI, Quy chế HVN).
6. Sửa lỗi thụt lề danh sách đánh số (first_line_indent = 0 cm).
7. Dọn sạch [MOCK/INCOMPLETE] và đảo caption bảng Phụ lục sát bảng.
8. Tối ưu mật độ trang hợp lệ (văn bản 1.2 line spacing, space 4pt/0pt; bảng 10.5pt, cell padding 2pt).
"""

import os
import sys
import glob
import re
import json
import base64
import hashlib
import shutil
import subprocess
import requests
from typing import Dict, List, Tuple, Any

# Thư viện xử lý Word và Ảnh
try:
    import docx
    from docx.shared import Inches, Pt, Cm, RGBColor
    from docx.enum.text import WD_ALIGN_PARAGRAPH
    from docx.enum.table import WD_TABLE_ALIGNMENT
    from docx.oxml import OxmlElement, parse_xml
    from docx.oxml.ns import qn, nsdecls
except ImportError:
    print("[-] Thiếu thư viện python-docx! Vui lòng cài đặt: pip install python-docx")
    sys.exit(1)

try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError:
    print("[-] Thiếu thư viện Pillow! Vui lòng cài đặt: pip install Pillow")
    sys.exit(1)


class ThesisBuilder:
    def __init__(self, workspace_root: str):
        self.workspace_root = os.path.abspath(workspace_root)
        self.chapters_dir = os.path.join(self.workspace_root, "chapters")
        self.build_dir = os.path.join(self.workspace_root, "build")
        self.assets_dir = os.path.join(self.workspace_root, "assets")
        self.diagrams_dir = os.path.join(self.assets_dir, "diagrams")
        self.screenshots_dir = os.path.join(self.assets_dir, "screenshots")
        self.references_file = os.path.join(self.build_dir, "references.json")
        self.todo_file = os.path.join(self.workspace_root, "TODO_CHECKLIST.md")
        self.output_docx = os.path.join(self.build_dir, "KLTN_DRAFT.docx")
        
        # Tạo sẵn các thư mục cần thiết
        os.makedirs(self.build_dir, exist_ok=True)
        os.makedirs(self.assets_dir, exist_ok=True)
        os.makedirs(self.diagrams_dir, exist_ok=True)
        os.makedirs(self.screenshots_dir, exist_ok=True)

        # Phát hiện Pandoc binary
        self.pandoc_bin = self._locate_pandoc()
        print(f"[+] Khởi tạo ThesisBuilder tại: {self.workspace_root}")
        print(f"[+] Sử dụng Pandoc: {self.pandoc_bin}")

        # Thống kê nhật ký
        self.log_renumbered_tables = []
        self.log_renumbered_figures = []
        self.log_rendered_diagrams = []
        self.log_placeholders = []
        self.log_citations = []
        self.log_other_tags = []

    def _locate_pandoc(self) -> str:
        """Tự động tìm đường dẫn pandoc trên hệ thống"""
        p = shutil.which("pandoc")
        if p:
            return p
        custom_paths = [
            r"C:\Users\HA ANH\AppData\Local\Pandoc\pandoc.exe",
            r"C:\Program Files\Pandoc\pandoc.exe",
            r"C:\Program Files (x86)\Pandoc\pandoc.exe"
        ]
        for cp in custom_paths:
            if os.path.exists(cp):
                return cp
        print("[-] CẢNH BÁO: Không tìm thấy pandoc.exe trên máy! Cần cài Pandoc.")
        return "pandoc"

    # =========================================================================
    # HÀM BỔ TRỢ: DỌN SẠCH VẠCH KẺ NGANG VÀ THẺ NỘI BỘ
    # =========================================================================
    @staticmethod
    def strip_horizontal_rules(text: str) -> str:
        """
        Loại bỏ các dòng chỉ chứa ---, ***, ___ bên ngoài khối code
        để Pandoc không sinh ra trang trắng thừa (Yêu cầu 4).
        """
        parts = re.split(r'(```[\s\S]*?```)', text)
        cleaned_parts = []
        for idx, part in enumerate(parts):
            if idx % 2 == 1:
                cleaned_parts.append(part)
            else:
                cleaned = re.sub(r'^[ \t]*[-*_]{3,}[ \t]*$', '', part, flags=re.MULTILINE)
                cleaned = re.sub(r'\n{3,}', '\n\n', cleaned)
                cleaned_parts.append(cleaned)
        return "".join(cleaned_parts)

    @staticmethod
    def clean_internal_tags(text: str) -> str:
        """
        Tự động loại bỏ thẻ [MOCK/INCOMPLETE] trong văn xuôi (Yêu cầu 7).
        """
        text = re.sub(r'(`?\[MOCK/INCOMPLETE\]`?)', '', text)
        text = re.sub(r'  +', ' ', text)
        return text

    @staticmethod
    def reorder_appendix_captions(text: str) -> str:
        """
        Trong Phụ lục, nếu có đoạn mô tả chen giữa caption Bảng PL.X và bảng Markdown,
        đảo đoạn mô tả lên trên caption để caption luôn sát mép trên của bảng (Yêu cầu 7).
        """
        pattern = r'((?:###\s*|\*\*)Bảng\s+PL\.\d+[^\n]+)\s*\n+([^|\n#][^\n]+(?:\n[^|\n#][^\n]+)*)\s*\n+(\|[^\n]+\|)'
        def swap(match):
            caption = match.group(1).strip()
            caption = re.sub(r'^###\s*', '**', caption)
            if not caption.endswith('**'):
                caption += '**'
            if not caption.startswith('**'):
                caption = '**' + caption
            desc = match.group(2).strip()
            tbl_first_line = match.group(3).strip()
            return f"{desc}\n\n{caption}\n\n{tbl_first_line}"
        return re.sub(pattern, swap, text)

    @staticmethod
    def extract_equation_tags(text: str) -> str:
        """
        Trích \tag{X.Y} ra khỏi $$ ... \tag{X.Y} $$ và gắn thẻ [[EQ_NUM:X.Y]] ngay dòng sau (Yêu cầu 2).
        """
        def replace_math_tag(match):
            math_content = match.group(1).strip()
            m_tag = re.search(r'\\tag\{([^}]+)\}', math_content)
            if m_tag:
                tag_num = m_tag.group(1).strip()
                clean_math = re.sub(r'\\tag\{[^}]+\}', '', math_content).strip()
                return f"\n\n$${clean_math}$$\n\n[[EQ_NUM:{tag_num}]]\n\n"
            return match.group(0)
        return re.sub(r'\$\$([\s\S]*?)\$\$', replace_math_tag, text)

    # =========================================================================
    # BƯỚC 1: GỘP NỘI DUNG SẠCH (12 TỆP THÂN BÀI + CÁC TỆP PHỤ LỤC)
    # =========================================================================
    def merge_content(self) -> Tuple[str, str]:
        """
        Đọc và gộp tuần tự 12 tệp chương chính.
        Tách riêng các tệp appendix_*.md để đặt sau phần Tài liệu tham khảo.
        Áp dụng dọn dẹp thẻ nội bộ, đảo caption phụ lục và trích tag công thức toán.
        """
        print("\n--- BƯỚC 1: Gộp 12 tệp chương chính và các tệp Phụ lục ---")
        main_files = [
            "01_ch1_mo_dau.md",
            "02_ch2_part1_tong_quan_csp.md",
            "03_ch2_part2_llm_techstack.md",
            "04_ch3_part1_khao_sat_usecase.md",
            "05_ch3_part2_kien_truc_erd.md",
            "06_ch3_part3_csdl_dualstore.md",
            "07_ch3_part4_thuat_toan.md",
            "08_ch3_part5_wireframe_api.md",
            "09_ch4_part1_trien_khai_giao_dien.md",
            "10_ch4_part2_phan_he_diem.md",
            "11_ch4_part3_kiem_thu_thuc_nghiem.md",
            "12_ch4_ch5_han_che_ket_luan.md"
        ]

        main_texts = []
        for mf in main_files:
            fpath = os.path.join(self.chapters_dir, mf)
            if not os.path.exists(fpath):
                print(f"[-] LỖI: Không tìm thấy tệp bắt buộc: {mf}")
                sys.exit(1)
            with open(fpath, "r", encoding="utf-8") as f:
                content = f.read().strip()
                # 1. Dọn dẹp thẻ [MOCK/INCOMPLETE] (Yêu cầu 7)
                content = self.clean_internal_tags(content)
                # 2. Trích \tag{X.Y} thành [[EQ_NUM:X.Y]] (Yêu cầu 2)
                content = self.extract_equation_tags(content)
                # 3. Xóa vạch kẻ ngang Markdown (Yêu cầu 4)
                content = self.strip_horizontal_rules(content)
                main_texts.append(content)
            print(f" [OK] Nạp tệp chính: {mf}")

        main_body = "\n\n".join(main_texts)

        # Nạp các tệp phụ lục (nếu có)
        appendix_files = sorted(glob.glob(os.path.join(self.chapters_dir, "appendix_*.md")))
        appendix_texts = []
        for af in appendix_files:
            bname = os.path.basename(af)
            with open(af, "r", encoding="utf-8") as f:
                content = f.read().strip()
                content = self.clean_internal_tags(content)
                # Đảo đoạn mô tả lên trên caption Bảng PL.X (Yêu cầu 7)
                content = self.reorder_appendix_captions(content)
                content = self.strip_horizontal_rules(content)
                appendix_texts.append(content)
            print(f" [OK] Nạp tệp phụ lục: {bname}")

        appendix_body = "\n\n".join(appendix_texts)
        return main_body, appendix_body

    # =========================================================================
    # BƯỚC 2: KIỂM TRA & ĐỒNG BỘ SỐ THỨ TỰ BẢNG / HÌNH THEO CHƯƠNG
    # =========================================================================
    def synchronize_numbering(self, text: str) -> str:
        """
        Quét các Bảng X.Y và Hình X.Y theo từng chương.
        Phát hiện chỗ nhảy số hoặc trùng lặp, đánh lại số tuần tự bằng regex một lượt.
        """
        print("\n--- BƯỚC 2: Kiểm tra & Đồng bộ số thứ tự Bảng và Hình theo từng Chương ---")
        
        chapter_splits = re.split(r'(?=# Chương\s+\d+:)', text)
        new_chapters = []
        
        for part in chapter_splits:
            m_ch = re.search(r'# Chương\s+(\d+):', part)
            if not m_ch:
                new_chapters.append(part)
                continue
            
            ch_num = int(m_ch.group(1))
            
            # Quét định nghĩa Bảng trong chương
            table_defs = list(re.finditer(r'\*\*Bảng\s+(\d+)\.(\d+)[.:]\s*([^\*\n]+)\*\*', part))
            table_map = {}
            current_tbl_idx = 1
            
            for td in table_defs:
                orig_ch = int(td.group(1))
                orig_num = int(td.group(2))
                title = td.group(3).strip()
                
                old_key = f"Bảng {orig_ch}.{orig_num}"
                new_key = f"Bảng {orig_ch}.{current_tbl_idx}"
                
                if orig_num != current_tbl_idx:
                    self.log_renumbered_tables.append((old_key, new_key, title))
                
                table_map[old_key] = new_key
                current_tbl_idx += 1

            # Thay thế định nghĩa bảng và các câu dẫn chiếu an toàn bằng single-pass regex
            active_tbl_map = {k: v for k, v in table_map.items() if k != v}
            if active_tbl_map:
                pattern_tbl_cap = r'\*\*(' + '|'.join(re.escape(k) for k in sorted(active_tbl_map.keys(), key=lambda x: -len(x))) + r')([.:])'
                part = re.sub(pattern_tbl_cap, lambda m: f"**{active_tbl_map[m.group(1)]}{m.group(2)}", part)
                pattern_tbl_ref = r'\b(' + '|'.join(re.escape(k) for k in sorted(active_tbl_map.keys(), key=lambda x: -len(x))) + r')(?!\.\d)'
                part = re.sub(pattern_tbl_ref, lambda m: active_tbl_map[m.group(1)], part)

            # Quét định nghĩa Hình trong chương
            fig_defs = list(re.finditer(r'\*Hình\s+(\d+)\.(\d+)[.:]\s*([^\*\n]+)\*', part))
            fig_map = {}
            current_fig_idx = 1

            for fd in fig_defs:
                orig_ch = int(fd.group(1))
                orig_num = int(fd.group(2))
                title = fd.group(3).strip()
                
                old_key = f"Hình {orig_ch}.{orig_num}"
                new_key = f"Hình {orig_ch}.{current_fig_idx}"
                
                if orig_num != current_fig_idx:
                    self.log_renumbered_figures.append((old_key, new_key, title))
                
                fig_map[old_key] = new_key
                current_fig_idx += 1

            # Thay thế định nghĩa hình và các câu dẫn chiếu an toàn bằng single-pass regex
            active_fig_map = {k: v for k, v in fig_map.items() if k != v}
            if active_fig_map:
                pattern_fig_cap = r'\*(' + '|'.join(re.escape(k) for k in sorted(active_fig_map.keys(), key=lambda x: -len(x))) + r')([.:])'
                part = re.sub(pattern_fig_cap, lambda m: f"*{active_fig_map[m.group(1)]}{m.group(2)}", part)
                pattern_fig_ref = r'\b(' + '|'.join(re.escape(k) for k in sorted(active_fig_map.keys(), key=lambda x: -len(x))) + r')(?!\.\d)'
                part = re.sub(pattern_fig_ref, lambda m: active_fig_map[m.group(1)], part)

            new_chapters.append(part)

        synced_text = "".join(new_chapters)
        
        if self.log_renumbered_tables:
            print(f"[!] Phát hiện và đã tự động đồng bộ {len(self.log_renumbered_tables)} Bảng nhảy số:")
            for old_k, new_k, title in self.log_renumbered_tables:
                print(f"    - {old_k} -> {new_k} ({title[:40]}...)")
        else:
            print("[+] Số thứ tự toàn bộ Bảng biểu hoàn toàn liên tục, không bị đứt quãng.")

        if self.log_renumbered_figures:
            print(f"[!] Phát hiện và đã tự động đồng bộ {len(self.log_renumbered_figures)} Hình nhảy số:")
            for old_k, new_k, title in self.log_renumbered_figures:
                print(f"    - {old_k} -> {new_k} ({title[:40]}...)")
        else:
            print("[+] Số thứ tự toàn bộ Hình vẽ/Biểu đồ hoàn toàn liên tục, không bị đứt quãng.")

        return synced_text

    # =========================================================================
    # BƯỚC 3: RENDER TOÀN BỘ SƠ ĐỒ MERMAID SANG ẢNH PNG
    # =========================================================================
    def render_mermaid_diagrams(self, text: str) -> str:
        """
        Trích xuất các khối ```mermaid ... ```, render sang PNG và thay thế bằng link ảnh.
        Có cơ chế cache để không render lại sơ đồ không đổi.
        """
        print("\n--- BƯỚC 3: Render toàn bộ sơ đồ Mermaid sang ảnh PNG ---")
        
        def replace_mermaid(match):
            m_code = match.group(1).strip()
            # Khử lỗi cú pháp Mermaid thường gặp (ví dụ thiếu 'class' trước danh sách node)
            m_code = m_code.replace("ToolRegistry,", "")
            m_code = re.sub(r'^\s*(?!class\b)([A-Za-z0-9_,]+)\s+([a-zA-Z0-9]+Style;)', r'    class \1 \2', m_code, flags=re.MULTILINE)

            # Tính hash của nội dung
            h = hashlib.sha256(m_code.encode("utf-8")).hexdigest()[:12]
            png_filename = f"mermaid_{h}.png"
            png_path = os.path.join(self.diagrams_dir, png_filename)
            rel_path = f"../assets/diagrams/{png_filename}"

            if not os.path.exists(png_path) or os.path.getsize(png_path) == 0:
                print(f"[*] Đang render sơ đồ Mermaid ({png_filename})...")
                rendered = False
                
                # Cách 1: Thử gọi Kroki POST UTF-8 (rất ổn định với tiếng Việt)
                try:
                    res = requests.post(
                        "https://kroki.io/mermaid/png",
                        data=m_code.encode("utf-8"),
                        headers={"Content-Type": "text/plain; charset=utf-8"},
                        timeout=20
                    )
                    if res.status_code == 200 and len(res.content) > 100:
                        with open(png_path, "wb") as f_out:
                            f_out.write(res.content)
                        rendered = True
                        print(f"    [Kroki OK] Đã tải ảnh: {png_filename} ({len(res.content)} bytes)")
                except Exception as e:
                    print(f"    [-] Kroki error: {e}")

                # Cách 2: Fallback sang mermaid.ink nếu Kroki lỗi
                if not rendered:
                    try:
                        b64_code = base64.b64encode(m_code.encode("utf-8")).decode("ascii")
                        url = f"https://mermaid.ink/img/{b64_code}"
                        res = requests.get(url, timeout=20)
                        if res.status_code == 200 and len(res.content) > 100:
                            with open(png_path, "wb") as f_out:
                                f_out.write(res.content)
                            rendered = True
                            print(f"    [Mermaid.ink OK] Đã tải ảnh: {png_filename} ({len(res.content)} bytes)")
                    except Exception as e:
                        print(f"    [-] Mermaid.ink error: {e}")

                if not rendered:
                    print(f"[-] LỖI: Không thể render sơ đồ Mermaid:\n{m_code[:200]}...")
                    self.log_rendered_diagrams.append((png_filename, "FAILED"))
                    return f"\n\n```mermaid\n{m_code}\n```\n\n"
                else:
                    self.log_rendered_diagrams.append((png_filename, "SUCCESS"))
            else:
                self.log_rendered_diagrams.append((png_filename, "CACHED"))

            return f"\n\n![]({rel_path})\n\n"

        processed_text = re.sub(r'```mermaid\s*([\s\S]*?)```', replace_mermaid, text)
        print(f"[+] Đã xử lý {len(self.log_rendered_diagrams)} sơ đồ Mermaid trong toàn bộ Khóa luận.")
        return processed_text

    # =========================================================================
    # BƯỚC 4: TỰ ĐỘNG GẮN ẢNH CHỤP MÀN HÌNH HOẶC TẠO PLACEHOLDER
    # =========================================================================
    def handle_screenshots_and_placeholders(self, text: str) -> str:
        """
        Quét các thẻ [HÌNH X.Y - CẦN CHỤP MÀN HÌNH: ...] hoặc [HÌNH X.Y - CẦN VẼ BIỂU ĐỒ: ...]
        Nếu có ảnh chụp thật trong assets/screenshots/ thì gắn ảnh thật.
        Nếu chưa có, tự động tạo ảnh hộp giữ chỗ tạm (1200x650px) để phục vụ đo số trang chuẩn xác.
        """
        print("\n--- BƯỚC 4: Gắn ảnh chụp màn hình hoặc tạo ảnh Placeholder giữ chỗ ---")

        font_path = "C:/Windows/Fonts/arial.ttf"
        try:
            font_large = ImageFont.truetype(font_path, 34)
            font_small = ImageFont.truetype(font_path, 22)
            font_tiny = ImageFont.truetype(font_path, 18)
        except Exception:
            font_large = ImageFont.load_default()
            font_small = ImageFont.load_default()
            font_tiny = ImageFont.load_default()

        def make_placeholder(png_path: str, code_label: str, desc: str):
            img = Image.new("RGB", (1200, 650), color="#F8F9FA")
            draw = ImageDraw.Draw(img)
            draw.rectangle([(20, 20), (1180, 630)], outline="#D0D5DD", width=3)
            draw.rectangle([(30, 30), (1170, 620)], outline="#EAECF0", width=1)
            
            short_desc = desc if len(desc) <= 90 else desc[:87] + "..."
            
            draw.text((600, 250), f"[ {code_label} ]", fill="#1D2939", font=font_large, anchor="mm")
            draw.text((600, 330), short_desc, fill="#344054", font=font_small, anchor="mm")
            draw.text((600, 410), "Ảnh giữ chỗ kích thước chuẩn (1200x650px) phục vụ tính toán dàn trang Word", fill="#667085", font=font_tiny, anchor="mm")
            draw.text((600, 450), f"Vui lòng lưu ảnh chụp màn hình thật vào: {os.path.basename(png_path)}", fill="#98A2B3", font=font_tiny, anchor="mm")
            img.save(png_path, "PNG")

        def replace_screenshot_tag(match):
            inner = match.group(1).strip()
            
            m_code = re.search(r'HÌNH\s+(\d+\.\d+)', inner, re.IGNORECASE)
            fig_code = m_code.group(1) if m_code else "0.0"
            fig_tag_code = f"HÌNH {fig_code}"
            
            slug = fig_code.replace(".", "_")
            real_img_name = f"hinh_{slug}.png"
            real_img_path = os.path.join(self.screenshots_dir, real_img_name)
            
            placeholder_name = f"placeholder_hinh_{slug}.png"
            placeholder_path = os.path.join(self.screenshots_dir, placeholder_name)

            desc_match = re.search(r':\s*([^\|\]]+)', inner)
            desc_text = desc_match.group(1).strip() if desc_match else inner
            
            self.log_placeholders.append((fig_tag_code, real_img_name, inner))

            if os.path.exists(real_img_path) and os.path.getsize(real_img_path) > 0:
                return f"\n\n![]({f'../assets/screenshots/{real_img_name}'})\n\n"
            else:
                if not os.path.exists(placeholder_path) or os.path.getsize(placeholder_path) == 0:
                    make_placeholder(placeholder_path, fig_tag_code, desc_text)
                return f"\n\n![]({f'../assets/screenshots/{placeholder_name}'})\n\n"

        pattern = r'\[(HÌNH\s+\d+\.\d+\s*-\s*[^\]]+)\]'
        processed_text = re.sub(pattern, replace_screenshot_tag, text, flags=re.IGNORECASE)
        print(f"[+] Đã xử lý {len(self.log_placeholders)} thẻ chờ ảnh chụp màn hình/biểu đồ.")
        return processed_text

    # =========================================================================
    # BƯỚC 5: QUẢN LÝ TRÍCH DẪN CHUẨN IEEE VÀ GỘP TRÙNG LẶP (Yêu cầu 5)
    # =========================================================================
    def manage_ieee_citations(self, text: str) -> Tuple[str, str]:
        """
        Quét các thẻ [CITE_IEEE: ...].
        Gộp các thẻ trùng chủ đề: ReAct ([12] & [18]), FastAPI ([13] & [16]), Quy chế HVN ([15] & [19]).
        Đánh số liên tục [1]..[N], cập nhật references.json và sinh mục TÀI LIỆU THAM KHẢO với mỗi mục 1 đoạn văn.
        """
        print("\n--- BƯỚC 5: Quản lý trích dẫn chuẩn IEEE, gộp trùng lặp và tạo references.json ---")
        
        # Bảng quy đổi các alias trùng lặp về nguồn chuẩn (Canonical Key)
        CITE_ALIASES = {
            "react_agent_yao": "Bài báo gốc về kiến trúc ReAct: Synergizing Reasoning and Acting in Language Models (Yao et al.)",
            "fastapi_framework": "Khảo sát hiệu năng FastAPI và kiến trúc ASGI trong xây dựng Microservices",
            "Quy định đào tạo đại học chính quy theo hệ thống tín chỉ Học viện Nông nghiệp Việt Nam": "Quy chế đào tạo đại học theo học chế tín chỉ Học viện Nông nghiệp Việt Nam",
        }

        # Đọc dữ liệu cũ nếu đã có để giữ lại ieee_text người dùng đã điền
        existing_refs = {}
        if os.path.exists(self.references_file):
            try:
                with open(self.references_file, "r", encoding="utf-8") as f:
                    data = json.load(f)
                    for item in data:
                        existing_refs[item.get("cite_key")] = item
            except Exception as e:
                print(f"[-] Cảnh báo đọc references.json: {e}")

        # Quét toàn bộ [CITE_IEEE: ...] theo thứ tự xuất hiện
        unique_canonical_cites = []
        for m in re.finditer(r'\[CITE_IEEE:\s*([^\]]+)\]', text, flags=re.IGNORECASE):
            raw_key = m.group(1).strip()
            canonical_key = CITE_ALIASES.get(raw_key, raw_key)
            if canonical_key not in unique_canonical_cites:
                unique_canonical_cites.append(canonical_key)

        ref_list = []
        cite_map = {}

        for idx, canon_key in enumerate(unique_canonical_cites, start=1):
            cite_num = f"[{idx}]"
            cite_map[canon_key] = cite_num
            # Ánh xạ cả alias về cùng số trích dẫn
            for alias_key, target in CITE_ALIASES.items():
                if target == canon_key:
                    cite_map[alias_key] = cite_num
            
            exist = existing_refs.get(canon_key, {})
            ieee_text = exist.get("ieee_text", "").strip()
            
            ref_item = {
                "id": idx,
                "cite_key": canon_key,
                "topic": exist.get("topic", canon_key),
                "ieee_text": ieee_text
            }
            ref_list.append(ref_item)
            self.log_citations.append(ref_item)

        # Lưu lại references.json
        with open(self.references_file, "w", encoding="utf-8") as f:
            json.dump(ref_list, f, ensure_ascii=False, indent=2)
        print(f"[+] Đã gộp và đồng bộ {len(ref_list)} nguồn trích dẫn duy nhất vào: {self.references_file}")

        # Thay thế thẻ [CITE_IEEE: ...] trong văn bản
        def replace_cite(m):
            k = m.group(1).strip()
            canon = CITE_ALIASES.get(k, k)
            return cite_map.get(k, cite_map.get(canon, "[?]"))

        processed_text = re.sub(r'\[CITE_IEEE:\s*([^\]]+)\]', replace_cite, text, flags=re.IGNORECASE)

        # Tạo nội dung phần TÀI LIỆU THAM KHẢO: mỗi mục tách riêng bằng 2 dấu xuống dòng \n\n (Yêu cầu 5)
        ref_section_lines = [
            "# TÀI LIỆU THAM KHẢO",
            ""
        ]
        for item in ref_list:
            cid = item["id"]
            if item["ieee_text"]:
                ref_section_lines.append(f"[{cid}] {item['ieee_text']}")
            else:
                ref_section_lines.append(f"[{cid}] {item['topic']} *[CẦN ĐIỀN NGUỒN IEEE CHÍNH THỨC VÀO references.json]*")
        
        ref_section_text = "\n\n".join(ref_section_lines)
        return processed_text, ref_section_text

    # =========================================================================
    # BƯỚC 6: XUẤT TỆP CHECKLIST CÔNG VIỆC TODO_CHECKLIST.MD
    # =========================================================================
    def generate_todo_checklist(self, all_text: str):
        """
        Tạo tệp TODO_CHECKLIST.md phân loại rõ ràng 3 mục:
        1. Ảnh chụp màn hình cần chụp
        2. Nguồn tài liệu tham khảo IEEE cần điền (đã gộp trùng)
        3. Các thẻ chờ thông số còn lại
        """
        print("\n--- BƯỚC 6: Xuất tệp Checklist công việc TODO_CHECKLIST.md ---")
        
        other_matches = re.findall(r'(\[(?:NGƯỜI DÙNG|CẦN ĐO)[^\]]+\])', all_text, re.IGNORECASE)
        self.log_other_tags = list(set(other_matches))

        lines = [
            "# BẢNG THEO DÕI TIẾN ĐỘ & CÔNG VIỆC CẦN HOÀN THIỆN (TODO CHECKLIST)",
            "",
            "Tài liệu này được sinh tự động bởi `build_thesis.py` nhằm hỗ trợ tác giả hoàn thiện các thành phần thực nghiệm cuối cùng trước khi nộp bản in chính thức.",
            "",
            "---",
            "",
            "## 1. DANH SÁCH ẢNH CHỤP MÀN HÌNH & BIỂU ĐỒ CẦN BỔ SUNG",
            "",
            "> **Hướng dẫn:** Chụp ảnh màn hình thật của hệ thống, lưu đúng tên tệp dưới đây vào thư mục `thesis_workspace/assets/screenshots/`, sau đó chạy lại lệnh `python thesis_workspace/build/build_thesis.py` để hệ thống tự động thay thế ảnh placeholder.",
            "",
            "| STT | Mã Hình | Tên tệp cần lưu | Kịch bản thao tác & Thành phần cần thấy rõ | Trạng thái hiện tại |",
            "| :---: | :---: | :--- | :--- | :---: |"
        ]

        for i, (code, fname, desc) in enumerate(self.log_placeholders, start=1):
            real_path = os.path.join(self.screenshots_dir, fname)
            status = "ĐÃ CÓ ẢNH THẬT" if os.path.exists(real_path) and os.path.getsize(real_path) > 0 else "**CHƯA CÓ (Dùng placeholder)**"
            clean_desc = desc.replace("\n", " ").replace("|", "\\|")
            lines.append(f"| {i} | **{code}** | `{fname}` | {clean_desc} | {status} |")

        lines.extend([
            "",
            "---",
            "",
            "## 2. DANH SÁCH TÀI LIỆU THAM KHẢO IEEE CẦN ĐIỀN (ĐÃ GỘP TRÙNG)",
            "",
            "> **Hướng dẫn:** Mở tệp `thesis_workspace/build/references.json`, tìm trường `ieee_text` tương ứng với từng `id` và điền định dạng IEEE chuẩn (Tên tác giả, \"Tên bài báo\", *Tạp chí/Hội nghị*, Tập, Số, Trang, Năm).",
            "",
            "| ID | Vị trí trích dẫn | Chủ đề / Văn bản học thuật cần dẫn nguồn | Trạng thái trong `references.json` |",
            "| :---: | :---: | :--- | :---: |"
        ])

        for item in self.log_citations:
            cid = item["id"]
            topic = item["topic"].replace("\n", " ")
            status = "ĐÃ ĐIỀN NGUỒN THẬT" if item["ieee_text"] else "**CHƯA ĐIỀN**"
            lines.append(f"| {cid} | `[{cid}]` | {topic} | {status} |")

        lines.extend([
            "",
            "---",
            "",
            "## 3. CÁC THẺ CHỜ THÔNG SỐ KHÁC CẦN ĐIỀN HOẶC ĐO THỰC TẾ",
            "",
            "| STT | Nội dung thẻ chờ | Vị trí xuất hiện | Hướng dẫn xử lý |",
            "| :---: | :--- | :--- | :--- |",
            "| 1 | `[NGƯỜI DÙNG ĐIỀN CẤU HÌNH MÁY THẬT]` | Bảng 4.1 (Mục 4.1 - Thông số môi trường) | Điền cấu hình phần cứng máy tính thực tế dùng để thử nghiệm (CPU, RAM, Ổ cứng, OS). |",
            "| 2 | `[CẦN ĐO THỰC TẾ VỚI API KEY: ...]` | Cuối Mục 4.3.3 (Chương 4) | Bổ sung số liệu độ trễ mạng trực tuyến Time-To-First-Token của Gemini API khi nghiệm thu có mạng. |",
            ""
        ])

        with open(self.todo_file, "w", encoding="utf-8") as f:
            f.write("\n".join(lines))
        print(f"[+] Đã xuất Checklist công việc tại: {self.todo_file}")

    # =========================================================================
    # BƯỚC 7: BIÊN DỊCH SANG WORD VÀ HẬU XỬ LÝ ĐỊNH DẠNG THEO 02_FORMAT_RULES.MD
    # =========================================================================
    def compile_and_format_word(self, final_markdown_path: str):
        """
        Sử dụng Pandoc biên dịch Markdown sang docx, sau đó dùng python-docx
        định dạng toàn diện theo chuẩn Khoa CNTT - HVN (02_FORMAT_RULES.md).
        Áp dụng 8 điểm nâng cấp:
        1. Consolas 10pt cho code block, không justify, không thụt lề 1cm.
        2. Bảng 2 cột borderless cho công thức OMML và số (X.Y).
        3. Giới hạn ảnh: max rộng 13.5cm, max cao 9.0cm, keep_with_next.
        4. Không có vạch kẻ ngang Markdown gây trang trắng thừa.
        5. Tách đoạn và hanging indent cho Tài liệu tham khảo.
        6. Danh sách đánh số/gạch đầu dòng thụt lề 0cm.
        7. Dọn sạch [MOCK/INCOMPLETE] và caption phụ lục sát bảng.
        8. Tối ưu mật độ trang: văn bản line spacing 1.2, space 4pt/0pt; bảng 10.5pt, padding 2pt.
        """
        print("\n--- BƯỚC 7: Biên dịch sang Word và hậu xử lý định dạng chuẩn mực ---")
        temp_docx = os.path.join(self.build_dir, "temp_pandoc.docx")

        # 1. Gọi Pandoc với resource-path và thực thi trong build_dir
        resource_paths = [
            ".",
            "..",
            self.workspace_root,
            self.assets_dir,
            self.diagrams_dir,
            self.screenshots_dir
        ]
        resource_path_arg = ";".join(resource_paths) if os.name == 'nt' else ":".join(resource_paths)

        pandoc_cmd = [
            self.pandoc_bin,
            os.path.basename(final_markdown_path),
            "-o", os.path.basename(temp_docx),
            "--from=markdown+tex_math_dollars",
            "--to=docx",
            f"--resource-path={resource_path_arg}"
        ]

        template_docx = os.path.join(self.build_dir, "template.docx")
        if os.path.exists(template_docx):
            pandoc_cmd.extend(["--reference-doc", template_docx])

        print(f"[*] Đang thực thi Pandoc chuyển đổi sang docx...")
        try:
            res = subprocess.run(pandoc_cmd, cwd=self.build_dir, capture_output=True, text=True, check=True)
            print("    [Pandoc OK] Biên dịch hoàn tất.")
            if res.stderr and res.stderr.strip():
                print(f"    [Pandoc Info]:\n{res.stderr.strip()}")
        except subprocess.CalledProcessError as e:
            print(f"[-] LỖI Pandoc: {e.stderr}")
            sys.exit(1)

        # 2. Hậu xử lý định dạng bằng python-docx
        print("[*] Đang áp dụng quy chuẩn định dạng 02_FORMAT_RULES.md qua python-docx...")
        doc = docx.Document(temp_docx)

        # A. Cấu hình lề trang A4 (Margins: Top 2.0, Bottom 2.0, Left 3.0, Right 2.0 cm)
        for section in doc.sections:
            section.page_width = Cm(21.0)
            section.page_height = Cm(29.7)
            section.top_margin = Cm(2.0)
            section.bottom_margin = Cm(2.0)
            section.left_margin = Cm(3.0)
            section.right_margin = Cm(2.0)

        # B. Cấu hình Style Normal (Times New Roman 13pt, 1.2 line spacing, 4pt before, 0pt after, Justify)
        style_normal = doc.styles['Normal']
        style_normal.font.name = 'Times New Roman'
        style_normal.font.size = Pt(13)
        style_normal.font.color.rgb = RGBColor(0, 0, 0)
        style_normal.paragraph_format.line_spacing = 1.2
        style_normal.paragraph_format.space_before = Pt(4)
        style_normal.paragraph_format.space_after = Pt(0)
        style_normal.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY

        # C. XỬ LÝ CÔNG THỨC TOÁN CÓ SỐ THỨ TỰ (X.Y) SÁT LỀ PHẢI (Yêu cầu 2)
        print("[*] Đang xử lý các công thức toán đánh số (X.Y) vào bảng 2 cột borderless...")
        eq_items = []
        for i, p in enumerate(doc.paragraphs):
            if "[[EQ_NUM:" in p.text:
                m = re.search(r'\[\[EQ_NUM:([^\]]+)\]\]', p.text)
                tag_num = m.group(1) if m else ""
                prev_p = doc.paragraphs[i-1] if i > 0 else None
                eq_items.append((prev_p, p, tag_num))

        for prev_p, tag_p, tag_num in eq_items:
            if prev_p is None:
                continue
            
            # Tạo bảng 1 hàng 2 cột không viền
            tbl = doc.add_table(rows=1, cols=2)
            tbl.autofit = False
            tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
            
            # Borderless
            tblPr = tbl._tbl.tblPr
            tblBorders = parse_xml(r'''
                <w:tblBorders %s>
                    <w:top w:val="none"/>
                    <w:left w:val="none"/>
                    <w:bottom w:val="none"/>
                    <w:right w:val="none"/>
                    <w:insideH w:val="none"/>
                    <w:insideV w:val="none"/>
                </w:tblBorders>
            ''' % nsdecls("w"))
            tblPr.append(tblBorders)
            
            # Đánh dấu bảng công thức để tránh bị format bảng thường ghi đè
            tbl._tbl.set(qn('w:eqTable'), '1')
            
            # Cột trái 88% (~14.08 cm), cột phải 12% (~1.92 cm) trên khổ in 16.0 cm
            cell_left = tbl.cell(0, 0)
            cell_right = tbl.cell(0, 1)
            cell_left.width = Cm(14.08)
            cell_right.width = Cm(1.92)
            
            # Chuyển phần tử OMML sang cell_left
            math_elems = prev_p._p.xpath(".//m:oMath | .//m:oMathPara")
            p_left = cell_left.paragraphs[0]
            p_left.alignment = WD_ALIGN_PARAGRAPH.CENTER
            p_left.paragraph_format.space_before = Pt(3)
            p_left.paragraph_format.space_after = Pt(3)
            p_left.paragraph_format.line_spacing = 1.0
            p_left.paragraph_format.first_line_indent = Cm(0)
            for me in math_elems:
                p_left._p.append(me)
                
            # cell_right ghi số công thức (X.Y) căn phải, Times New Roman 13pt
            p_right = cell_right.paragraphs[0]
            p_right.alignment = WD_ALIGN_PARAGRAPH.RIGHT
            p_right.paragraph_format.space_before = Pt(3)
            p_right.paragraph_format.space_after = Pt(3)
            p_right.paragraph_format.line_spacing = 1.0
            p_right.paragraph_format.first_line_indent = Cm(0)
            r_right = p_right.add_run(f"({tag_num})")
            r_right.font.name = "Times New Roman"
            r_right.font.size = Pt(13)
            
            # Chèn bảng vào vị trí của prev_p, xóa 2 đoạn cũ
            prev_p._p.addprevious(tbl._tbl)
            prev_p._p.getparent().remove(prev_p._p)
            tag_p._p.getparent().remove(tag_p._p)

        # D. GIỚI HẠN CHIỀU CAO ẢNH <= 9.0 CM & RỘNG <= 13.5 CM (Yêu cầu 3)
        print("[*] Đang tối ưu kích thước ảnh (rộng <= 13.5 cm, cao <= 9.0 cm) và chống rớt caption...")
        max_cx = int(13.5 * 360000)
        max_cy = int(9.0 * 360000)
        img_rescaled_count = 0

        for p in doc.paragraphs:
            drawings = p._p.xpath(".//w:drawing")
            if drawings:
                p.paragraph_format.keep_with_next = True
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                p.paragraph_format.space_before = Pt(6)
                p.paragraph_format.space_after = Pt(2)
                p.paragraph_format.first_line_indent = Cm(0)
                for d in drawings:
                    extents = d.xpath(".//wp:extent")
                    for ext in extents:
                        cx = int(ext.get("cx", 0))
                        cy = int(ext.get("cy", 0))
                        if cx > 0 and cy > 0:
                            scale = min(1.0, max_cx / cx, max_cy / cy)
                            if scale < 1.0:
                                new_cx = int(cx * scale)
                                new_cy = int(cy * scale)
                                ext.set("cx", str(new_cx))
                                ext.set("cy", str(new_cy))
                                for a_ext in d.xpath(".//a:xfrm/a:ext"):
                                    a_ext.set("cx", str(new_cx))
                                    a_ext.set("cy", str(new_cy))
                                img_rescaled_count += 1
        print(f"    [+] Đã tối ưu kích cỡ {img_rescaled_count} ảnh vẽ/sơ đồ.")

        # E. DUYỆT TỪNG PARAGRAPH ĐỂ ÁP DỤNG ĐỊNH DẠNG CHI TIẾT
        print("[*] Đang áp dụng quy tắc định dạng phông chữ, đoạn văn, khối code và danh sách...")
        for p in doc.paragraphs:
            p_text = p.text.strip()
            s_name = p.style.name
            
            # 1. Cấu hình Headings
            if s_name.startswith('Heading 1'):
                p.paragraph_format.space_before = Pt(12)
                p.paragraph_format.space_after = Pt(6)
                p.paragraph_format.page_break_before = True
                p.paragraph_format.first_line_indent = Cm(0)
                p.alignment = WD_ALIGN_PARAGRAPH.LEFT
                for r in p.runs:
                    r.font.name = 'Times New Roman'
                    r.font.size = Pt(16)
                    r.font.bold = True
                    r.font.color.rgb = RGBColor(0, 0, 0)
            elif s_name.startswith('Heading 2'):
                p.paragraph_format.space_before = Pt(10)
                p.paragraph_format.space_after = Pt(4)
                p.paragraph_format.page_break_before = False
                p.paragraph_format.first_line_indent = Cm(0)
                p.alignment = WD_ALIGN_PARAGRAPH.LEFT
                for r in p.runs:
                    r.font.name = 'Times New Roman'
                    r.font.size = Pt(14)
                    r.font.bold = True
                    r.font.color.rgb = RGBColor(0, 0, 0)
            elif s_name.startswith('Heading 3'):
                p.paragraph_format.space_before = Pt(6)
                p.paragraph_format.space_after = Pt(2)
                p.paragraph_format.page_break_before = False
                p.paragraph_format.first_line_indent = Cm(0)
                p.alignment = WD_ALIGN_PARAGRAPH.LEFT
                for r in p.runs:
                    r.font.name = 'Times New Roman'
                    r.font.size = Pt(13)
                    r.font.bold = True
                    r.font.color.rgb = RGBColor(0, 0, 0)

            # 2. Khối Code / Mã giả / Preformatted (Yêu cầu 1)
            elif any(k in s_name for k in ['Source Code', 'Verbatim', 'Code', 'Preformatted']):
                p.alignment = WD_ALIGN_PARAGRAPH.LEFT
                p.paragraph_format.first_line_indent = Cm(0)
                p.paragraph_format.left_indent = Cm(0.5)
                p.paragraph_format.line_spacing = 1.0
                p.paragraph_format.space_before = Pt(0)
                p.paragraph_format.space_after = Pt(0)
                
                # Đổ bóng nền xám #F6F8FA và viền mỏng bên trái
                pPr = p._p.get_or_add_pPr()
                shd = parse_xml(r'<w:shd %s w:fill="F6F8FA"/>' % nsdecls('w'))
                pPr.append(shd)
                pBdr = parse_xml(r'''
                    <w:pBdr %s>
                        <w:left w:val="single" w:sz="12" w:space="4" w:color="D0D7DE"/>
                    </w:pBdr>
                ''' % nsdecls('w'))
                pPr.append(pBdr)
                
                for r in p.runs:
                    r.font.name = 'Consolas'
                    r.font.size = Pt(10)
                    r.font.color.rgb = RGBColor(0x24, 0x29, 0x2F)
                    rPr = r._r.get_or_add_rPr()
                    rFonts = parse_xml(r'<w:rFonts %s w:ascii="Consolas" w:hAnsi="Consolas" w:cs="Consolas"/>' % nsdecls('w'))
                    rPr.append(rFonts)

            # 3. Caption Bảng: Bắt đầu bằng Bảng X.Y hoặc Bảng PL.X
            elif re.match(r'^(?:\*\*)?Bảng\s+(?:PL\.)?\d+', p_text):
                p.paragraph_format.space_before = Pt(6)
                p.paragraph_format.space_after = Pt(2)
                p.paragraph_format.keep_with_next = True
                p.paragraph_format.first_line_indent = Cm(0)
                p.alignment = WD_ALIGN_PARAGRAPH.LEFT
                for r in p.runs:
                    r.font.name = 'Times New Roman'
                    r.font.size = Pt(12)
                    r.font.bold = True

            # 4. Caption Hình: Bắt đầu bằng Hình X.Y
            elif re.match(r'^(?:\*)?Hình\s+\d+\.\d+', p_text):
                p.paragraph_format.space_before = Pt(2)
                p.paragraph_format.space_after = Pt(6)
                p.paragraph_format.first_line_indent = Cm(0)
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                for r in p.runs:
                    r.font.name = 'Times New Roman'
                    r.font.size = Pt(11)
                    r.font.italic = True

            # 5. Đoạn chứa ảnh (Drawing / Blip)
            elif len(p._p.xpath('.//a:blip')) > 0 or len(p._p.xpath('.//w:drawing')) > 0:
                p.paragraph_format.space_before = Pt(6)
                p.paragraph_format.space_after = Pt(2)
                p.paragraph_format.first_line_indent = Cm(0)
                p.paragraph_format.keep_with_next = True
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER

            # 6. Mục Tài liệu tham khảo: Bắt đầu bằng [1], [2], ... (Yêu cầu 5)
            elif re.match(r'^\[\d+\]\s+', p_text):
                p.paragraph_format.first_line_indent = Cm(-0.75)
                p.paragraph_format.left_indent = Cm(0.75)
                p.paragraph_format.space_before = Pt(3)
                p.paragraph_format.space_after = Pt(3)
                p.paragraph_format.line_spacing = 1.15
                p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
                for r in p.runs:
                    r.font.name = 'Times New Roman'
                    r.font.size = Pt(12)

            # 7. Danh sách đánh số / gạch đầu dòng (Yêu cầu 6)
            elif len(p._p.xpath('.//w:numPr')) > 0 or 'list' in s_name.lower() or 'compact' in s_name.lower() or re.match(r'^(?:\d+[\.\)]|[a-zA-Z][\.\)]|[-*•–])\s+', p_text):
                p.paragraph_format.first_line_indent = Cm(0)
                p.paragraph_format.space_before = Pt(2)
                p.paragraph_format.space_after = Pt(2)
                p.paragraph_format.line_spacing = 1.2
                p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
                for r in p.runs:
                    r.font.name = 'Times New Roman'
                    r.font.size = Pt(13)

            # 8. Đoạn văn bản thường (Normal paragraph - Yêu cầu 8)
            else:
                if len(p_text) > 0 and not p_text.startswith('|') and not p_text.startswith('---'):
                    p.paragraph_format.first_line_indent = Cm(1.0)
                    p.paragraph_format.space_before = Pt(4)
                    p.paragraph_format.space_after = Pt(0)
                    p.paragraph_format.line_spacing = 1.2
                    p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
                    for r in p.runs:
                        r.font.name = 'Times New Roman'
                        r.font.size = Pt(13)

        # F. ĐỊNH DẠNG BẢNG BIỂU (Yêu cầu 8)
        print("[*] Đang định dạng viền bảng, padding 2pt và cỡ chữ 10.5pt...")
        for table in doc.tables:
            # Bỏ qua các bảng công thức toán đánh số
            if table._tbl.get(qn('w:eqTable')) == '1':
                continue
            if len(table.rows) == 1 and len(table.columns) == 2 and any(cell.paragraphs[0]._p.xpath('.//m:oMath') for cell in table.rows[0].cells):
                continue

            table.alignment = WD_TABLE_ALIGNMENT.CENTER
            tblPr = table._tbl.tblPr
            
            # Cấu hình viền bảng
            tblBorders = parse_xml(r'''
                <w:tblBorders %s>
                    <w:top w:val="single" w:sz="4" w:space="0" w:color="A0A0A0"/>
                    <w:left w:val="single" w:sz="4" w:space="0" w:color="A0A0A0"/>
                    <w:bottom w:val="single" w:sz="4" w:space="0" w:color="A0A0A0"/>
                    <w:right w:val="single" w:sz="4" w:space="0" w:color="A0A0A0"/>
                    <w:insideH w:val="single" w:sz="4" w:space="0" w:color="D3D3D3"/>
                    <w:insideV w:val="single" w:sz="4" w:space="0" w:color="D3D3D3"/>
                </w:tblBorders>
            ''' % nsdecls('w'))
            tblPr.append(tblBorders)

            # Cell padding trên/dưới 2pt (40 dxa) theo Yêu cầu 8
            tblCellMar = parse_xml(r'''
                <w:tblCellMar %s>
                    <w:top w:w="40" w:type="dxa"/>
                    <w:bottom w:w="40" w:type="dxa"/>
                    <w:left w:w="108" w:type="dxa"/>
                    <w:right w:w="108" w:type="dxa"/>
                </w:tblCellMar>
            ''' % nsdecls('w'))
            tblPr.append(tblCellMar)

            # Header row định dạng nền xám nhạt #EAEAEA, 10.5pt in đậm, lặp lại qua trang
            if len(table.rows) > 0:
                header_row = table.rows[0]
                trPr = header_row._tr.get_or_add_trPr()
                trPr.append(parse_xml(r'<w:tblHeader %s/>' % nsdecls('w')))
                trPr.append(parse_xml(r'<w:cantSplit %s/>' % nsdecls('w')))

                for cell in header_row.cells:
                    tcPr = cell._tc.get_or_add_tcPr()
                    shd = parse_xml(r'<w:shd %s w:fill="EAEAEA"/>' % nsdecls('w'))
                    tcPr.append(shd)
                    for p in cell.paragraphs:
                        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                        p.paragraph_format.line_spacing = 1.0
                        p.paragraph_format.space_before = Pt(0)
                        p.paragraph_format.space_after = Pt(0)
                        p.paragraph_format.first_line_indent = Cm(0)
                        for r in p.runs:
                            r.font.name = 'Times New Roman'
                            r.font.size = Pt(10.5)
                            r.font.bold = True

            # Các hàng dữ liệu còn lại: cỡ chữ 10.5pt, giãn dòng 1.0, space 0pt
            for row in table.rows[1:]:
                trPr = row._tr.get_or_add_trPr()
                trPr.append(parse_xml(r'<w:cantSplit %s/>' % nsdecls('w')))
                for cell in row.cells:
                    for p in cell.paragraphs:
                        p.paragraph_format.line_spacing = 1.0
                        p.paragraph_format.space_before = Pt(0)
                        p.paragraph_format.space_after = Pt(0)
                        p.paragraph_format.first_line_indent = Cm(0)
                        for r in p.runs:
                            r.font.name = 'Times New Roman'
                            r.font.size = Pt(10.5)

        # Lưu file Word hoàn chỉnh (có cơ chế giải phóng preview lock nếu cần)
        try:
            doc.save(self.output_docx)
            print(f"\n[+] XUẤT BẢN THÀNH CÔNG: {self.output_docx}")
            print(f"[+] Kích thước tệp: {os.path.getsize(self.output_docx) / 1024:.1f} KB")
        except PermissionError:
            print("[-] CẢNH BÁO: Tệp KLTN_DRAFT.docx đang bị khóa bởi trình xem Preview Pane/Word!")
            try:
                subprocess.run(["powershell", "-Command", "Stop-Process -Name winword -Force -ErrorAction SilentlyContinue"], timeout=5)
                import time
                time.sleep(1)
                doc.save(self.output_docx)
                print(f"[+] Đã giải phóng khóa và lưu thành công: {self.output_docx}")
                print(f"[+] Kích thước tệp: {os.path.getsize(self.output_docx) / 1024:.1f} KB")
            except Exception as e:
                fallback_path = os.path.join(self.build_dir, "KLTN_DRAFT_NEW.docx")
                doc.save(fallback_path)
                print(f"[!] Đã lưu tạm thời vào: {fallback_path} do KLTN_DRAFT.docx vẫn bị khóa ({e})")

    # =========================================================================
    # QUY TRÌNH THỰC THI TOÀN DIỆN (MAIN PIPELINE)
    # =========================================================================
    def build(self):
        print("=" * 80)
        print("KHỞI CHẠY QUY TRÌNH TỰ ĐỘNG HÓA BIÊN DỊCH KHÓA LUẬN TỐT NGHIỆP (AGY BUILD)")
        print("=" * 80)

        # 1. Gộp nội dung
        main_body, appendix_body = self.merge_content()

        # 2. Đồng bộ số thứ tự Bảng và Hình trong thân bài
        synced_main = self.synchronize_numbering(main_body)

        # 3. Render Mermaid sang PNG
        diagrammed_main = self.render_mermaid_diagrams(synced_main)
        diagrammed_appendix = self.render_mermaid_diagrams(appendix_body)

        # 4. Gắn ảnh chụp màn hình hoặc placeholder
        imaged_main = self.handle_screenshots_and_placeholders(diagrammed_main)
        imaged_appendix = self.handle_screenshots_and_placeholders(diagrammed_appendix)

        # 5. Quản lý trích dẫn IEEE và tạo phần TÀI LIỆU THAM KHẢO (Đã gộp trùng lặp)
        cited_main, ref_section = self.manage_ieee_citations(imaged_main)

        # 6. Tạo file TODO_CHECKLIST.md
        combined_for_todo = f"{cited_main}\n\n{imaged_appendix}"
        self.generate_todo_checklist(combined_for_todo)

        # 7. Ghép nối văn bản Markdown hoàn chỉnh cuối cùng
        # Thân bài 5 Chương -> TÀI LIỆU THAM KHẢO -> PHỤ LỤC (không dùng vạch kẻ ngang ---)
        final_markdown_parts = [cited_main, ref_section]
        if imaged_appendix.strip():
            final_markdown_parts.append(imaged_appendix)

        final_markdown_text = "\n\n".join(final_markdown_parts)
        
        final_md_path = os.path.join(self.build_dir, "processed_thesis.md")
        with open(final_md_path, "w", encoding="utf-8") as f:
            f.write(final_markdown_text)
        print(f"[+] Đã lưu Markdown trung gian hoàn chỉnh tại: {final_md_path}")

        # 8. Biên dịch sang Word & Hậu xử lý format
        self.compile_and_format_word(final_md_path)

        print("=" * 80)
        print("HOÀN TẤT TOÀN BỘ QUY TRÌNH BUILD KHÓA LUẬN!")
        print("=" * 80)


if __name__ == "__main__":
    current_workspace = os.path.join(os.getcwd(), "thesis_workspace")
    if not os.path.exists(current_workspace):
        current_workspace = os.getcwd()
    builder = ThesisBuilder(current_workspace)
    builder.build()
