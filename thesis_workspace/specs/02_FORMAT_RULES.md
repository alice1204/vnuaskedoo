# 02_FORMAT_RULES: Quy Cách Trình Bày Khóa Luận Tốt Nghiệp

> **Tài liệu trích xuất thông số kỹ thuật định dạng văn bản học thuật**  
> **Căn cứ nguồn**: Tệp tin `10_Huong dan quy cach trinh bay bao cao KLTN.pdf` - Ban hành bởi Khoa Công nghệ thông tin, Học viện Nông nghiệp Việt Nam.  
> **Mục đích**: Thiết lập bộ thông số chuẩn xác 100% để áp dụng xuyên suốt quá trình viết báo cáo KLTN.

---

## 1. Bảng Thông Số Kỹ Thuật Định Dạng Trang & Văn Bản

| Thông số kỹ thuật | Giá trị quy định bắt buộc | Ghi chú & Hướng dẫn kỹ thuật |
| :--- | :--- | :--- |
| **Khổ giấy (Paper size)** | **A4** ($210 \times 297 \text{ mm}$) | In một mặt trên giấy trắng. |
| **Lề trên (Top margin)** | **$2.0 \text{ cm}$** | Cách mép trên trang giấy. |
| **Lề dưới (Bottom margin)** | **$2.0 \text{ cm}$** | Cách mép dưới trang giấy. |
| **Lề trái (Left margin)** | **$3.0 \text{ cm}$** | Chừa đủ khoảng trống để đóng gáy sách/đóng quyển. |
| **Lề phải (Right margin)** | **$2.0 \text{ cm}$** | Cách mép phải trang giấy. |
| **Phông chữ (Font)** | **Times New Roman** | Bảng mã Unicode chuẩn tiếng Việt. |
| **Cỡ chữ (Font size)** | **$13 \text{ pt}$ hoặc $14 \text{ pt}$** | Phải đồng nhất cho toàn bộ phần nội dung (khuyến nghị chọn $14\text{ pt}$). |
| **Giãn dòng (Line spacing)** | **$1.2 \text{ đến } 1.5 \text{ lines}$** | Khuyến nghị sử dụng $1.3\text{ lines}$ cho văn bản học thuật cân đối. |
| **Khoảng cách đoạn (Paragraph)**| **Before: $6\text{ pt}$; After: $6\text{ pt}$ (hoặc $0\text{ pt}$)** | Tạo khoảng cách phân cách rõ ràng giữa các đoạn văn. |
| **Căn lề đoạn văn (Alignment)** | **Căn đều hai bên (Justify)** | Áp dụng cho 100% các đoạn văn xuôi nội dung. |
| **Thụt đầu dòng (First indent)** | **$1.0 \text{ cm} \text{ đến } 1.27 \text{ cm}$** | Dòng đầu tiên của mỗi đoạn văn bắt buộc thụt lề. |
| **Đánh số trang (Page numbers)**| **Ở giữa hoặc góc phải bên dưới trang** | - Phần đầu (Lời cảm ơn $\rightarrow$ Danh mục): Số La Mã thường ($i, ii, iii...$).<br>- Phần nội dung chính (Chương 1 $\rightarrow$ Phụ lục): Số Ả Rập ($1, 2, 3...$). |
| **Dung lượng cốt lõi (Số trang)**| **$50 \text{ đến } 80 \text{ trang}$** | Tính từ Chương 1 đến hết Chương 5 (không gồm bìa, mục lục, TLTK, phụ lục). |

---

## 2. Quy Tắc Đánh Số Phân Cấp & Phần Tử Khoa Học

| Thành phần | Quy tắc đánh số & Định dạng | Vị trí đặt nhãn (Caption) | Ví dụ minh họa |
| :--- | :--- | :--- | :--- |
| **Chương (Chapter)** | Đánh số Ả Rập: `CHƯƠNG 1`, `CHƯƠNG 2`... | Dòng riêng, IN HOA, In đậm | `CHƯƠNG 3: PHÂN TÍCH, THIẾT KẾ VÀ ĐỀ XUẤT GIẢI PHÁP` |
| **Mục con (Section)** | Phân cấp **tối đa 3 chữ số**: `X.Y.Z` | In đậm, không quá 3 cấp số | `3.2.1. Phân tích luồng nghiệp vụ` (Tuyệt đối không dùng 3.2.1.1) |
| **Hình ảnh (Figures)** | Đánh số theo chương: `Hình [Số_Chương].[Số_Thứ_Tự]` | **BÊN DƯỚI** hình ảnh, căn giữa | `Hình 2.1. Sơ đồ Use Case tổng quát` (Hình số 1 của Chương 2) |
| **Bảng biểu (Tables)** | Đánh số theo chương: `Bảng [Số_Chương].[Số_Thứ_Tự]` | **BÊN TRÊN** bảng biểu, căn giữa/trái | `Bảng 3.2. Kết quả kiểm thử hệ thống` (Bảng số 2 của Chương 3) |
| **Công thức (Equations)**| Đánh số thứ tự trong ngoặc đơn: `([Số_Chương].[STT])`| Căn sát **LỀ PHẢI** của dòng công thức | $Req\_TP3 = \frac{Target\_Min_{10} - Score_{known}}{w_{TP3}} \quad (3.1)$ |

---

## 3. Bố Cục Chuẩn Một Quyển Báo Cáo KLTN (Khoa CNTT - HVN)

Một quyển Khóa luận Tốt nghiệp hoàn chỉnh sắp xếp theo đúng 3 phần:

### 3.1. Phần Đầu (Đánh số trang La Mã: i, ii, iii...)
1. **Trang bìa ngoài**: Bìa cứng, in chữ nhũ vàng, có Logo Học viện Nông nghiệp Việt Nam, gáy in họ tên sinh viên và lớp.
2. **Trang phụ bìa**: Giấy A4 thường, nội dung giống bìa ngoài.
3. **Lời cảm ơn**.
4. **Mục lục** (Liệt kê đến mục 3 chữ số).
5. **Danh mục hình ảnh / Danh mục bảng biểu**.
6. **Danh mục từ viết tắt** (nếu có).

### 3.2. Phần Nội Dung Chính (50 – 80 trang, đánh số Ả Rập: 1, 2, 3...)
* **CHƯƠNG 1: MỞ ĐẦU (Tỷ trọng: ~5 – 10% | 4 – 6 trang)**
  * Tính cấp thiết của đề tài.
  * Mục tiêu nghiên cứu (Mục tiêu tổng quát và mục tiêu cụ thể).
  * Phạm vi và đối tượng nghiên cứu.
* **CHƯƠNG 2: CƠ SỞ LÝ THUYẾT VÀ TỔNG QUAN NGHIÊN CỨU (Tỷ trọng: ~15 – 20% | 10 – 15 trang)**
  * Tổng quan các nghiên cứu liên quan đã có (trong nước và quốc tế).
  * Cơ sở lý thuyết, thuật toán (Backtracking, TF-IDF/MMR), công nghệ và công cụ (FastAPI, MongoDB, Gemini GenAI SDK).
* **CHƯƠNG 3: PHÂN TÍCH, THIẾT KẾ VÀ ĐỀ XUẤT GIẢI PHÁP (Tỷ trọng: ~35 – 40% | 20 – 30 trang)**
  * Khảo sát hiện trạng và đặc tả yêu cầu chức năng / phi chức năng.
  * Phân tích thiết kế hệ thống: Biểu đồ Use Case, Sequence Diagram, kiến trúc hệ thống Client-Server & Agent ReAct.
  * Thiết kế cơ sở dữ liệu: Sơ đồ ERD, Từ điển dữ liệu chi tiết các collection.
  * Thiết kế thuật toán cốt lõi: Giải thuật quay lui xếp lịch và công thức suy diễn học vụ.
* **CHƯƠNG 4: TRIỂN KHAI, THỰC NGHIỆM VÀ ĐÁNH GIÁ (Tỷ trọng: ~25 – 30% | 15 – 20 trang)**
  * Cài đặt môi trường và kiến trúc triển khai phần mềm.
  * Hiện thực hóa các chức năng: Cố vấn AI hội thoại, Xếp TKB tự động, Quản lý điểm số giảng viên/sinh viên.
  * Kết quả kiểm thử hệ thống (Bảng Test cases chi tiết, kết quả Pytest 49 test cases).
  * Đánh giá hiệu năng và so sánh giải pháp.
* **CHƯƠNG 5: KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN (Tỷ trọng: ~5% | 3 – 4 trang)**
  * Những kết quả đã đạt được (đối chiếu mục tiêu ban đầu).
  * Những hạn chế còn tồn tại của đề tài.
  * Hướng phát triển và mở rộng trong tương lai.

### 3.3. Phần Cuối
* **TÀI LIỆU THAM KHẢO** (Bắt buộc theo chuẩn IEEE).
* **PHỤ LỤC** (Không giới hạn số trang: Mã nguồn chính, kịch bản test chi tiết, quyết định quy chế...).

---

## 4. Quy Chuẩn Trích Dẫn & Lập Danh Mục Tài Liệu Tham Khảo (Chuẩn IEEE)

Khoa CNTT bắt buộc áp dụng chuẩn trích dẫn quốc tế **IEEE (Institute of Electrical and Electronics Engineers)**:

### 4.1. Trích Dẫn Trong Nội Dung (In-text Citation)
* Đặt trong dấu ngoặc vuông `[ ]`.
* Số thứ tự tương ứng với số thứ tự trong Danh mục Tài liệu tham khảo ở cuối báo cáo.
* **Ví dụ 1 (Một tài liệu)**: Thuật toán Backtracking kết hợp cắt tỉa đã được chứng minh hiệu quả trong bài toán thỏa mãn ràng buộc `[1]`.
* **Ví dụ 2 (Nhiều tài liệu)**: Các kỹ thuật tích hợp LLM trong giáo dục đại học đã được đề xuất trong `[2]`, `[4]-[6]`.

### 4.2. Trình Bày Danh Mục Tài Liệu Tham Khảo Cuối Báo Cáo
* Sắp xếp **theo thứ tự xuất hiện (trích dẫn) trong bài viết**, không phân biệt ngôn ngữ (Việt, Anh...).
* **Sách / Giáo trình**:
  `[STT] Tên tác giả, Tên sách (in nghiêng), Lần xuất bản (nếu không phải lần 1). Nơi xuất bản: Nhà xuất bản, Năm xuất bản.`
  *Ví dụ*: `[1] Nguyễn Văn A, Lập trình Python nâng cao, Tập 1. Hà Nội: NXB Bách Khoa, 2023.`
* **Bài báo Tạp chí Khoa học**:
  `[STT] Tên tác giả, "Tên bài báo", Tên tạp chí (in nghiêng), Tập (vol.), Số (no.), Trang (pp.), Tháng Năm.`
  *Ví dụ*: `[2] Trần Thị B và Lê Văn C, "Ứng dụng AI trong tư vấn học tập cá nhân hóa", Tạp chí Khoa học và Công nghệ, vol. 15, no. 2, pp. 45-52, 2024.`
* **Kỷ yếu Hội nghị (Conference Proceedings)**:
  `[STT] Tên tác giả, "Tên bài báo", trong Tên Kỷ yếu hội nghị (in nghiêng), Nơi tổ chức, Năm, Trang.`
  *Ví dụ*: `[3] D. Johnson, "Constraint satisfaction problems in university timetabling," trong Proceedings of the IEEE International Conference on AI, Tokyo, 2023, pp. 112-118.`
* **Tài liệu Website / Internet chính thức**:
  `[STT] Tên tác giả (hoặc Tổ chức), "Tên bài viết/Tài liệu," Tên Website. [Trực tuyến]. Địa chỉ liên kết: URL. (Truy cập: Ngày Tháng Năm).`
  *Ví dụ*: `[4] FastAPI, "FastAPI Documentation," FastAPI. [Trực tuyến]. Địa chỉ liên kết: https://fastapi.tiangolo.com. (Truy cập: 15/10/2026).`
* *(Lưu ý: Tuyệt đối không trích dẫn từ Wikipedia hoặc các blog cá nhân không được kiểm chứng khoa học).*
