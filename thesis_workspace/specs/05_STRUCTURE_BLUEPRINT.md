# 05_STRUCTURE_BLUEPRINT: Khung Cấu Trúc Khóa Luận Chuẩn Hóa

> **Căn cứ phân tích**: Trích xuất siêu dữ liệu cấu trúc (Metadata & Topology) từ 2 khóa luận mẫu của Khoa CNTT - HVN:
> 1. `BaoCao_KLTN_Đoàn Minh Đại.docx` (Khóa luận ứng dụng di động/web)
> 2. `KLTN-NGUYEN THU AN-671137..docx` (Khóa luận web quản lý trang trại)
> **Nguyên tắc**: 100% không sao chép nội dung văn bản thân bài; chỉ trích xuất cấu trúc Heading, ngân sách từ, định dạng cột bảng và mật độ hình/bảng.

---

## 1. Đối Sánh Tổng Quan Giữa 2 Khóa Luận Mẫu

| Tiêu chí phân tích | Khóa luận mẫu 1 (Đoàn Minh Đại) | Khóa luận mẫu 2 (Nguyễn Thu An) | Khung Chuẩn Hóa Đề Xuất (Target Blueprint) |
| :--- | :--- | :--- | :--- |
| **Quy cách phân chia chương** | 5 Phần (I đến V) theo mẫu chuẩn Khoa | 5 Phần (I đến V) + Mục lục đánh số Ả Rập | **5 Phần chuẩn hóa (Phần I $\rightarrow$ V)** |
| **Tổng số Heading (L1 - L4)** | 48 tiêu đề | 77 tiêu đề | **50 - 65 tiêu đề** |
| **Tổng dung lượng văn bản ước tính**| ~6,500 - 8,000 từ (~60 - 70 trang) | ~13,000 - 15,000 từ (~85 - 95 trang) | **~8,000 - 12,000 từ (~70 - 85 trang)** |
| **Tổng số hình ảnh (Figures)** | 122 hình (chụp màn hình chi tiết) | 32 hình (chụp màn hình chức năng chính) | **35 - 50 hình ảnh** |
| **Tổng số bảng biểu (Tables)** | 34 bảng (16 bảng đặc tả UC, CSDL) | 34 bảng (17 bảng đặc tả UC, CSDL 138 dòng)| **20 - 30 bảng biểu** |
| **Tỷ trọng dung lượng Phần IV** | ~65% tổng dung lượng toàn bài | ~68% tổng dung lượng toàn bài | **60% - 70% tổng dung lượng** |

---

## 2. Cây Cấu Trúc Mục Lục & Ngân Sách Số Từ (Heading & Word Budget)

```text
PHẦN I: MỞ ĐẦU [Ngân sách: 500 - 800 từ | 0 Hình | 0 Bảng]
├── 1.1. Tên đề tài (20 - 30 từ)
├── 1.2. Đặt vấn đề (300 - 450 từ: Bối cảnh, sự cần thiết, bài toán thực tế)
└── 1.3. Mục đích và yêu cầu
    ├── 1.3.1. Mục đích nghiên cứu (100 - 150 từ: Mục tiêu tổng quát và cụ thể)
    └── 1.3.2. Yêu cầu (100 - 180 từ: Yêu cầu chức năng, phi chức năng, sản phẩm)

PHẦN II: TỔNG QUAN TÌNH HÌNH NGHIÊN CỨU [Ngân sách: 1,200 - 1,800 từ | 0 - 2 Hình | 1 - 2 Bảng]
├── 2.1. Tình hình nghiên cứu trong nước (500 - 750 từ: Các hệ thống xếp lịch & cố vấn học vụ hiện có)
├── 2.2. Tình hình nghiên cứu ngoài nước (400 - 700 từ: CSP, AI Agent, LLM trong giáo dục)
└── 2.3. Tên đề tài, tính thời sự và tầm quan trọng
    ├── 2.3.1. Tính thời sự của đề tài (150 - 200 từ: Chuyển đổi số giáo dục đại học)
    └── 2.3.2. Tầm quan trọng và đóng góp của đề tài (150 - 200 từ: Giá trị thực tiễn cho Khoa/Trường)

PHẦN III: NỘI DUNG VÀ PHƯƠNG PHÁP NGHIÊN CỨU [Ngân sách: 800 - 1,200 từ | 1 Hình | 1 - 2 Bảng]
├── 3.1. Địa điểm và thời gian nghiên cứu (50 - 80 từ: Đơn vị thực tập, thời gian)
├── 3.2. Nội dung nghiên cứu (400 - 600 từ: 4 - 5 gói công việc kỹ thuật chính)
└── 3.3. Phương pháp nghiên cứu (350 - 550 từ: Phương pháp thu thập dữ liệu, giải thuật, kiểm thử)

PHẦN IV: KẾT QUẢ VÀ THẢO LUẬN [Ngân sách: 5,500 - 8,000 từ | 30 - 45 Hình | 15 - 25 Bảng]
├── 4.1. Tổng quan lý thuyết và công nghệ nền tảng (1,200 - 1,600 từ: 150 - 250 từ/công nghệ)
│   ├── 4.1.1. Kiến trúc Client-Server và FastAPI Framework
│   ├── 4.1.2. Cơ sở dữ liệu NoSQL MongoDB và giải pháp lưu trữ kép (Hybrid Fallback)
│   ├── 4.1.3. Mô hình Ngôn ngữ lớn Gemini và kỹ thuật Agent Function Calling
│   ├── 4.1.4. Thuật toán Quay lui (Backtracking) giải bài toán thỏa mãn ràng buộc (CSP)
│   └── 4.1.5. Kỹ thuật truy hồi thông tin TF-IDF và MMR trong tìm kiếm quy chế
├── 4.2. Phân tích hệ thống (1,000 - 1,500 từ | 1 - 2 Hình | 5 - 8 Bảng)
│   ├── 4.2.1. Khảo sát nghiệp vụ đào tạo và quy chế học vụ Học viện
│   ├── 4.2.2. Đặc tả yêu cầu chức năng (Bảng tổng hợp + Bảng chi tiết Use Case chính)
│   └── 4.2.3. Đặc tả yêu cầu phi chức năng (Hiệu năng, an toàn, tính khả dụng)
├── 4.3. Thiết kế hệ thống (1,200 - 1,800 từ | 8 - 12 Hình | 4 - 6 Bảng)
│   ├── 4.3.1. Kiến trúc tổng thể hệ thống (Architecture Diagram)
│   ├── 4.3.2. Thiết kế biểu đồ Use Case tổng quát và phân rã
│   ├── 4.3.3. Thiết kế biểu đồ tuần tự (Sequence Diagrams) cho các luồng chính
│   └── 4.3.4. Thiết kế cơ sở dữ liệu (Sơ đồ quan hệ thực thể ERD + Từ điển dữ liệu)
└── 4.4. Cài đặt hệ thống và kết quả thực nghiệm (2,000 - 3,200 từ | 20 - 30 Hình | 3 - 5 Bảng)
    ├── 4.4.1. Giao diện Cố vấn Học vụ AI và hội thoại ngữ cảnh cá nhân hóa
    ├── 4.4.2. Giao diện và kết quả thuật toán Xếp thời khóa biểu tự động
    ├── 4.4.3. Giao diện quản lý sổ điểm, phân tích phổ điểm (Phân hệ Giảng viên)
    ├── 4.4.4. Chức năng tính điểm thi cuối kỳ mục tiêu và cảnh báo học vụ sớm
    └── 4.4.5. Đánh giá kiểm thử hệ thống (Kiểm thử đơn vị Pytest 49 test cases & hiệu năng)

PHẦN V: KẾT LUẬN VÀ ĐỀ NGHỊ [Ngân sách: 400 - 600 từ | 0 Hình | 0 Bảng]
├── 5.1. Kết luận (250 - 350 từ: Tóm tắt kết quả đạt được đối chiếu với mục tiêu ban đầu)
└── 5.2. Đề nghị và hướng phát triển (150 - 250 từ: Hạn chế còn tồn tại và hướng nâng cấp)

TÀI LIỆU THAM KHẢO [15 - 25 tài liệu chuẩn QĐ 491/QĐ-HVN]
PHỤ LỤC [Mã nguồn thuật toán chính, Phiếu nhận xét cơ quan thực tập]
```

---

## 3. Cấu Trúc Dòng Tiêu Đề (Header Row) Các Bảng Đặc Trưng

Cả 2 khóa luận mẫu đều sử dụng các cấu trúc bảng kỹ thuật tương đồng cao. Dưới đây là quy chuẩn cột trích xuất:

### 3.1. Bảng Tổng Hợp Yêu Cầu Chức Năng (Use Case Index)
*Khóa luận 2 (Nguyễn Thu An - Table #3):*
```text
| Chức năng chính | Chức năng con | Mô tả | Tác nhân |
```

### 3.2. Bảng Đặc Tả Chi Tiết Từng Use Case (Use Case Specification - Dạng Bảng Khóa/Giá trị)
*Cả 2 khóa luận (Đoàn Minh Đại - Table #3-17; Nguyễn Thu An - Table #4-19):*
Bảng gồm **2 cột** (`Nội dung` | `Chi tiết`) với các hàng chuẩn:
```text
| Nội dung / Thành phần | Chi tiết đặc tả |
| :--- | :--- |
| Tên Use Case | [Mã & Tên Use Case] |
| Tác nhân (Actor) | [Sinh viên / Giảng viên / Hệ thống] |
| Mô tả (Description) | [Mục đích và tóm tắt chức năng] |
| Điều kiện trước (Pre-conditions) | [Trạng thái hệ thống trước khi thực hiện] |
| Điều kiện sau (Post-conditions) | [Kết quả lưu vết sau khi hoàn tất] |
| Dòng sự kiện chính (Main Flow) | [Tuần tự các bước tương tác: Người dùng - Hệ thống] |
| Dòng sự kiện rẽ nhánh (Alternative Flow) | [Xử lý lỗi ngoại lệ, dữ liệu không hợp lệ] |
| Yêu cầu đặc biệt | [Thời gian phản hồi, tính bảo mật] |
```

### 3.3. Bảng Yêu Cầu Phi Chức Năng (Non-Functional Requirements)
*Khóa luận 2 (Nguyễn Thu An - Table #20):*
```text
| STT | Yêu cầu phi chức năng | Mô tả chi tiết |
```

### 3.4. Bảng Thiết Kế Cơ Sở Dữ Liệu / Từ Điển Dữ Liệu (Data Dictionary)
*Kết hợp chuẩn hóa từ Khóa luận 1 (Table #18: 5 cột) và Khóa luận 2 (Table #21: 4 cột):*
```text
| Tên bảng / Collection | Tên trường (Field) | Kiểu dữ liệu (Data Type) | Ràng buộc (Constraint) | Diễn giải ý nghĩa |
```

### 3.5. Bảng Kịch Bản Kiểm Thử (Test Case Specification)
*Khung chuẩn hóa kỹ thuật phần mềm (chuẩn hóa dựa trên bộ test Pytest hiện có):*
```text
| STT | Mã Test Case | Tên chức năng / Endpoint | Dữ liệu đầu vào (Input) | Kết quả mong muốn (Expected) | Kết quả thực tế | Trạng thái (Pass/Fail) |
```

---

## 4. Mật Độ Hình Ảnh & Bảng Biểu Chuẩn Hóa Theo Chương

| Chương / Phần | Số lượng Hình đề xuất | Nội dung minh họa chính | Số lượng Bảng đề xuất | Nội dung bảng kỹ thuật chính |
| :--- | :---: | :--- | :---: | :--- |
| **Phần I: Mở đầu** | 0 | Không có | 0 | Không có |
| **Phần II: Tổng quan** | 0 - 1 | Sơ đồ so sánh giải pháp | 1 - 2 | Bảng so sánh tính năng các hệ thống hiện có |
| **Phần III: Phương pháp** | 1 | Sơ đồ quy trình nghiên cứu tổng quát | 1 - 2 | Bảng kế hoạch triển khai theo tuần (Gantt) |
| **Phần IV: Kết quả & Thảo luận** | **35 - 45** | Sơ đồ kiến trúc (1), Use Case (2-3), Sequence (3-4), ERD (1), Giao diện UI (25-35) | **18 - 25** | Bảng công nghệ (1), Tổng hợp UC (1), Đặc tả UC (6-8), Phi chức năng (1), CSDL (5-6), Test Case (2-3) |
| **Phần V: Kết luận** | 0 | Không có | 0 | Không có |
| **TỔNG CỘNG TOÀN BÀI** | **36 - 47 hình** | Phân bố tập trung 90% ở Phần IV | **20 - 29 bảng** | Phân bố tập trung 85% ở Phần IV |

---

## 5. Nguyên Tắc Áp Dụng Cho Bước Lập Đề Cương `04_OUTLINE_BUDGET.md`

1. **Tuân thủ phân bổ dung lượng 5 Phần**: Tránh viết Phần I và II quá dài; tập trung 60% - 70% khối lượng trang và công sức vào **Phần IV (Kết quả và thảo luận)**.
2. **Khai thác thế mạnh thực nghiệm mã nguồn**: Trong Phần IV, phải trình bày đủ 4 trụ cột: (1) Thuật toán Backtracking xếp lịch, (2) Trợ lý Cố vấn AI Gemini, (3) Phân hệ quản lý điểm giảng viên/sinh viên, và (4) Báo cáo kiểm thử 49 test cases Pytest.
3. **Chuẩn hóa nhãn chú thích**: Đảm bảo 100% hình có nhãn dạng `Hình 4.x: [Tên hình]` đặt phía dưới; 100% bảng có nhãn dạng `Bảng 4.x: [Tên bảng]` đặt phía trên.
