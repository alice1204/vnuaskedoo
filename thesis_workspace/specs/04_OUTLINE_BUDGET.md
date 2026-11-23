# 04_OUTLINE_BUDGET: Bản Thiết Kế Đề Cương & Ngân Sách Khóa Luận Tốt Nghiệp

> **Tài liệu phân bổ ngân sách trang, định mức số từ và quy hoạch cấu trúc chi tiết**  
> **Dự án**: Student Scheduler & AI Academic Advising System (Hệ thống Xếp Thời khóa biểu & Cố vấn Học vụ Thông minh)  
> **Đơn vị thực hiện**: Khoa Công nghệ thông tin – Học viện Nông nghiệp Việt Nam  
> **Căn cứ tham chiếu**: `01_CODEBASE_TRUTH.md`, `02_FORMAT_RULES.md`, `03_PLAGIARISM_RULES.md`, `05_STRUCTURE_BLUEPRINT.md`.

---

## 1. Bảng Tổng Hợp Ngân Sách 5 Chương Cốt Lõi (Đúng 80 Trang)

| Chương / Phần nội dung | Số trang | Tỷ lệ % | Định mức số từ | Hình / Sơ đồ | Bảng biểu | Công thức | Trọng tâm kỹ thuật |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **CHƯƠNG 1: MỞ ĐẦU** | **6 trang** | 7.50% | 1.500 – 1.800 | 0 | 0 | 0 | Tính cấp thiết, mục tiêu, giới hạn và nhận diện giả lập `[MOCK/INCOMPLETE]` |
| **CHƯƠNG 2: CƠ SỞ LÝ THUYẾT & TỔNG QUAN** | **15 trang** | 18.75% | 4.200 – 4.800 | 1 | 2 | 0 | Lý thuyết CSP/Backtracking, Gemini ReAct Agent, FastAPI & MongoDB Dual-Store |
| **CHƯƠNG 3: PHÂN TÍCH, THIẾT KẾ & GIẢI PHÁP**| **31 trang** | 38.75% | 7.500 – 8.500 | 15 | 16 | 4 | Kiến trúc Client-Server, 6 Collections CSDL, 15 API, 4 thuật toán cốt lõi |
| **CHƯƠNG 4: TRIỂN KHAI, THỰC NGHIỆM & ĐÁNH GIÁ**| **24 trang** | 30.00% | 5.500 – 6.500 | 22 | 8 | 0 | Giao diện SPA Dark/Light, Pytest 49 test cases, đo đạc hiệu năng, phân tích hạn chế |
| **CHƯƠNG 5: KẾT LUẬN & HƯỚNG PHÁT TRIỂN** | **4 trang** | 5.00% | 1.100 – 1.400 | 0 | 0 | 0 | Tổng kết kết quả, bài học kinh nghiệm, lộ trình hoàn thiện các điểm giả lập |
| **TỔNG CỘNG NỘI DUNG CHÍNH** | **80 trang** | **100.0%**| **19.800 – 23.000**| **38 hình** | **26 bảng** | **4 công thức** | Khớp chính xác 100% định mức trang của Khoa CNTT |
| *Phần ngoài 80 trang (Mở rộng)* | *~15 trang*| *—* | *—* | *—* | *—* | *—* | *Bìa, Lời cảm ơn, Mục lục, Danh mục, Tài liệu tham khảo IEEE, Phụ lục code* |

---

## 2. Chi Tiết Đề Cương Từng Tiểu Mục (Phân Cấp Tối Đa Cấp 3 `X.Y.Z`)

---

### CHƯƠNG 1: MỞ ĐẦU (6 Trang | 1.500 – 1.800 Từ)

#### 1.1. Tính cấp thiết của đề tài
* **Ngân sách:** 2.0 trang | 500 – 600 từ.
* **Liên kết mã nguồn:** Khảo sát bài toán đăng ký học phần và quản lý điểm số Khoa CNTT – HVN.
* **Hình vẽ / Sơ đồ dự kiến:** Không.
* **Bảng biểu & Công thức dự kiến:** Không.
* **Nguồn cần trích dẫn IEEE:** `[CITE_IEEE: Chuyển đổi số trong giáo dục đại học và tự động hóa học vụ]`, `[CITE_IEEE: Ứng dụng AI và hệ thống cố vấn học tập thông minh]`.
* **Ghi chú chống đạo văn:** Diễn đạt theo góc nhìn thực tế tại Học viện Nông nghiệp Việt Nam; nêu bật thách thức sinh viên thường gặp (chọn nhầm môn tự chọn thay thế KLTN kỳ 8, vi phạm môn tiên quyết, trùng lịch học, bị cấm thi do điểm chuyên cần TP1 < 5.0).

#### 1.2. Mục tiêu nghiên cứu
* **Ngân sách:** 1.5 trang | 350 – 450 từ.

##### 1.2.1. Mục tiêu tổng quát
* **Ngân sách:** 0.5 trang | 100 – 150 từ.
* **Liên kết mã nguồn:** Toàn bộ hệ thống Student Scheduler & AI Academic Advising System.
* **Hình vẽ / Bảng biểu / Nguồn trích dẫn:** Không.
* **Ghi chú chống đạo văn:** Nêu mục tiêu xây dựng hệ thống phần mềm toàn diện kết hợp giải thuật xếp lịch tự động không trùng thời gian và trợ lý cố vấn AI dựa trên luật học vụ thực tế.

##### 1.2.2. Mục tiêu kỹ thuật cụ thể
* **Ngân sách:** 1.0 trang | 250 – 300 từ.
* **Liên kết mã nguồn:** `services/scheduler.py`, `services/agent_service.py`, `services/grade_calculator.py`, `routers/grade_router.py`.
* **Hình vẽ / Bảng biểu / Nguồn trích dẫn:** Không.
* **Ghi chú chống đạo văn:** Chia thành 4 gạch đầu dòng kỹ thuật tương ứng với 4 module thực tế trong code (lọc ứng viên & quay lui xếp lịch, tư vấn ReAct Agent với 7 tools, tính toán điểm thi cuối kỳ theo Điều 21, sổ điểm điện tử giảng viên).

#### 1.3. Đối tượng và phạm vi nghiên cứu
* **Ngân sách:** 2.5 trang | 650 – 750 từ.

##### 1.3.1. Đối tượng nghiên cứu
* **Ngân sách:** 0.5 trang | 100 – 150 từ.
* **Liên kết mã nguồn:** Quy chế đào tạo tín chỉ Học viện (`data/quy_che_chunks.json`), Chương trình đào tạo K67–K70 (`data/curriculum_k*.yaml`).
* **Hình vẽ / Bảng biểu / Nguồn trích dẫn:** `[CITE_IEEE: Quy chế đào tạo đại học theo hệ thống tín chỉ]`.
* **Ghi chú chống đạo văn:** Nêu rõ đối tượng nghiên cứu là cấu trúc dữ liệu chương trình đào tạo, quy tắc tiên quyết, bảng quy đổi điểm và quy trình đăng ký thời khóa biểu.

##### 1.3.2. Phạm vi dữ liệu và đối tượng thụ hưởng
* **Ngân sách:** 1.0 trang | 250 – 300 từ.
* **Liên kết mã nguồn:** Dữ liệu CTĐT các khóa K67, K68, K69, K70 ngành CNTT & KHTN-TTNT; danh mục môn tương đương K68, K69; đối tượng thụ hưởng là Sinh viên và Giảng viên bộ môn.
* **Hình vẽ / Bảng biểu / Nguồn trích dẫn:** Không.
* **Ghi chú chống đạo văn:** Giới hạn phạm vi dữ liệu thực tế tại Khoa CNTT; không khái quát hóa quá rộng ra toàn trường.

##### 1.3.3. Nhận diện các giới hạn và giả lập hệ thống [MOCK/INCOMPLETE]
* **Ngân sách:** 1.0 trang | 250 – 300 từ.
* **Liên kết mã nguồn:** `services/student_service.py` (`MOCK_CURRENT_STUDENT_ID`, `MOCK_CURRENT_TEACHER_ID`), `services/teacher_service.py` (`TEACHER_ASSIGNMENTS`), `services/agent_service.py` (`_SESSIONS`), `data/opened_courses.yaml`.
* **Hình vẽ / Bảng biểu / Nguồn trích dẫn:** Không.
* **Ghi chú chống đạo văn:** **[VỊ TRÍ 1 XỬ LÝ MOCK]** Minh bạch ngay tại Chương 1: Đề tài tập trung giải quyết bài toán thuật toán và AI Agent cố vấn; phần xác thực người dùng sử dụng định danh giả lập (MSSV `671234`, Mã GV `GV001`), danh mục lớp phân công được cấu hình mẫu, phiên chat lưu tạm trong RAM và dữ liệu lớp mở thử nghiệm trong học kỳ `2026-2027-1`.

---

### CHƯƠNG 2: CƠ SỞ LÝ THUYẾT VÀ TỔNG QUAN NGHIÊN CỨU (15 Trang | 4.200 – 4.800 Từ)

#### 2.1. Tổng quan các công trình nghiên cứu liên quan
* **Ngân sách:** 4.0 trang | 1.100 – 1.300 từ.

##### 2.1.1. Các hệ thống hỗ trợ học vụ và xếp thời khóa biểu trong nước
* **Ngân sách:** 2.0 trang | 550 – 650 từ.
* **Liên kết mã nguồn:** Khảo sát các phần mềm quản lý đào tạo hiện hành (Edusoft, vnResource, các chatbot đại học).
* **Hình vẽ / Sơ đồ dự kiến:** Không.
* **Bảng biểu & Công thức dự kiến:** `Bảng 2.1: So sánh tính năng các hệ thống quản lý học vụ hiện hành tại Việt Nam` (Các cột: *Hệ thống/Giải pháp, Xếp TKB tự động, Cố vấn AI hội thoại, Cảnh báo học vụ sớm, Tương thích quy chế tín chỉ*).
* **Nguồn cần trích dẫn IEEE:** `[CITE_IEEE: Khảo sát các phần mềm xếp thời khóa biểu tại các trường đại học Việt Nam]`, `[CITE_IEEE: Ứng dụng chatbot hỗ trợ sinh viên trong nước]`.
* **Ghi chú chống đạo văn:** Tự tổng hợp và đối sánh theo bảng tiêu chí; chỉ ra khoảng trống nghiên cứu: các phần mềm hiện nay nặng về quản lý hành chính, thiếu tính năng khuyến nghị cá nhân hóa theo tiến độ nợ môn và điểm thành phần.

##### 2.1.2. Nghiên cứu quốc tế về ứng dụng CSP và LLM trong giáo dục
* **Ngân sách:** 2.0 trang | 550 – 650 từ.
* **Liên kết mã nguồn:** Tiếp cận kỹ thuật bài toán CSP (`services/scheduler.py`) và LLM Agent (`services/agent_service.py`).
* **Hình vẽ / Sơ đồ dự kiến:** `Hình 2.1: Sơ đồ phân loại các hướng tiếp cận bài toán xếp thời khóa biểu (Exact vs Heuristic)` (vẽ bằng `Mermaid`).
* **Bảng biểu & Công thức dự kiến:** Không.
* **Nguồn cần trích dẫn IEEE:** `[CITE_IEEE: Bài toán University Timetabling Problem và tiếp cận CSP]`, `[CITE_IEEE: Ứng dụng Large Language Models và Agentic AI trong Academic Advising]`.
* **Ghi chú chống đạo văn:** Tổng thuật các công trình quốc tế kinh điển; phân tích rõ lý do lựa chọn giải thuật chính xác (Exact Backtracking) thay vì giải thuật di truyền (Genetic Algorithm) do ràng buộc quy chế chặt chẽ.

#### 2.2. Cơ sở lý thuyết về bài toán thỏa mãn ràng buộc và giải thuật xếp lịch
* **Ngân sách:** 4.0 trang | 1.100 – 1.300 từ.

##### 2.2.1. Bài toán thỏa mãn ràng buộc (Constraint Satisfaction Problem - CSP)
* **Ngân sách:** 1.5 trang | 400 – 450 từ.
* **Liên kết mã nguồn:** Mô hình hóa các ràng buộc trong `services/academic_rules.py` và `services/scheduler.py`.
* **Hình vẽ / Sơ đồ dự kiến:** Không.
* **Bảng biểu & Công thức dự kiến:** `Bảng 2.2: Ánh xạ các thành phần bài toán CSP sang bài toán xếp thời khóa biểu sinh viên` (Các cột: *Thành phần CSP, Ý nghĩa lý thuyết, Thành phần tương ứng trong hệ thống*).
* **Nguồn cần trích dẫn IEEE:** `[CITE_IEEE: Cơ sở lý thuyết Constraint Satisfaction Problems - Russell & Norvig]`.
* **Ghi chú chống đạo văn:** Trình bày lý thuyết biến ($X$), miền giá trị ($D$), tập ràng buộc ($C$). Diễn đạt bằng ngôn từ khoa học, gắn trực tiếp với biến lớp học phần và miền tiết học.

##### 2.2.2. Giải thuật Quay lui (Backtracking) và kỹ thuật cắt tỉa không gian trạng thái
* **Ngân sách:** 2.5 trang | 700 – 850 từ.
* **Liên kết mã nguồn:** Hàm `backtrack()` trong `services/scheduler.py`.
* **Hình vẽ / Sơ đồ dự kiến:** Không.
* **Bảng biểu & Công thức dự kiến:** Không.
* **Nguồn cần trích dẫn IEEE:** `[CITE_IEEE: Kỹ thuật quay lui có cắt tỉa nhánh trong tối ưu hóa tổ hợp]`.
* **Ghi chú chống đạo văn:** Không chép định nghĩa giáo khoa; giải thích nguyên lý cắt tỉa biên trên (Upper Bound Pruning) khi tổng số tín chỉ vượt quá ngưỡng 25 tín chỉ.

#### 2.3. Cơ sở lý thuyết về mô hình ngôn ngữ lớn và kỹ thuật Agentic AI
* **Ngân sách:** 4.0 trang | 1.100 – 1.300 từ.

##### 2.3.1. Mô hình Gemini và cơ chế gọi công cụ (Function Calling)
* **Ngân sách:** 2.0 trang | 550 – 650 từ.
* **Liên kết mã nguồn:** `google.genai` SDK, cấu hình `types.GenerateContentConfig` với `tools=[...]` trong `services/agent_service.py`.
* **Hình vẽ / Sơ đồ dự kiến:** Không.
* **Bảng biểu & Công thức dự kiến:** Không.
* **Nguồn cần trích dẫn IEEE:** `[CITE_IEEE: Tài liệu kỹ thuật mô hình Gemini và khả năng suy luận đa thể thức]`, `[CITE_IEEE: Cơ chế Function Calling và Tool Use trong LLM]`.
* **Ghi chú chống đạo văn:** Phân tích nguyên lý trích xuất tham số có cấu trúc (JSON Schema) từ ngôn ngữ tự nhiên của sinh viên để chuyển giao cho hàm Python thực thi.

##### 2.3.2. Mẫu hình kiến trúc ReAct và kỹ thuật tiêm ngữ cảnh (Context Injection)
* **Ngân sách:** 2.0 trang | 550 – 650 từ.
* **Liên kết mã nguồn:** Hàm `build_student_context_instruction()` trong `services/agent_service.py`.
* **Hình vẽ / Sơ đồ dự kiến:** Không.
* **Bảng biểu & Công thức dự kiến:** Không.
* **Nguồn cần trích dẫn IEEE:** `[CITE_IEEE: Bài báo gốc về kiến trúc ReAct: Synergizing Reasoning and Acting in Language Models (Yao et al.)]`.
* **Ghi chú chống đạo văn:** Phân tích chu trình suy luận $\rightarrow$ hành động $\rightarrow$ quan sát (Thought – Action – Observation) và kỹ thuật nhúng dữ liệu bảng điểm cá nhân trực tiếp vào System Prompt để giải quyết triệt để hiện tượng ảo giác (hallucination).

#### 2.4. Công nghệ nền tảng và giải pháp lưu trữ dữ liệu
* **Ngân sách:** 3.0 trang | 850 – 950 từ.

##### 2.4.1. Khung ứng dụng FastAPI và kiến trúc xử lý bất đồng bộ
* **Ngân sách:** 1.5 trang | 400 – 450 từ.
* **Liên kết mã nguồn:** `app.py`, `routers/grade_router.py`, `StreamingResponse`.
* **Hình vẽ / Sơ đồ dự kiến:** Không.
* **Bảng biểu & Công thức dự kiến:** Không.
* **Nguồn cần trích dẫn IEEE:** `[CITE_IEEE: Khảo sát hiệu năng FastAPI và kiến trúc ASGI trong xây dựng Microservices]`.
* **Ghi chú chống đạo văn:** Trình bày ưu điểm của FastAPI (Pydantic validation, chuẩn OpenAPI, async event loop) trong việc xử lý đồng thời các luồng streaming phản hồi AI.

##### 2.4.2. Cơ sở dữ liệu NoSQL MongoDB và giải pháp lưu trữ kép (Hybrid Dual-Store)
* **Ngân sách:** 1.5 trang | 450 – 500 từ.
* **Liên kết mã nguồn:** `services/database.py`, `services/data_loader.py`.
* **Hình vẽ / Sơ đồ dự kiến:** Không.
* **Bảng biểu & Công thức dự kiến:** Không.
* **Nguồn cần trích dẫn IEEE:** `[CITE_IEEE: So sánh cơ sở dữ liệu NoSQL hướng tài liệu và giải pháp dự phòng High-Availability]`.
* **Ghi chú chống đạo văn:** Luận giải giải pháp thiết kế Dual-Store: ưu tiên kết nối đám mây MongoDB Atlas với cơ chế fallback tự động đọc/ghi file YAML/JSON cục bộ khi mất kết nối mạng.

---

### CHƯƠNG 3: PHÂN TÍCH, THIẾT KẾ VÀ ĐỀ XUẤT GIẢI PHÁP (31 Trang | 7.500 – 8.500 Từ)

#### 3.1. Phân tích yêu cầu hệ thống và mô hình hóa quy chế đào tạo
* **Ngân sách:** 6.0 trang | 1.500 – 1.700 từ.

##### 3.1.1. Khảo sát nghiệp vụ đào tạo tín chỉ và mô hình hóa Quy chế Học viện
* **Ngân sách:** 2.5 trang | 600 – 700 từ.
* **Liên kết mã nguồn:** `data/quy_che_chunks.json`, `data/curriculum_k*.yaml`.
* **Hình vẽ / Sơ đồ dự kiến:** `Hình 3.1: Quy trình đăng ký học phần và xét cảnh báo học vụ theo Quy chế Học viện` (vẽ bằng `Mermaid`).
* **Bảng biểu & Công thức dự kiến:** `Bảng 3.1: Bảng quy chuẩn các điều khoản Quy chế Đào tạo Học viện tích hợp trong hệ thống` (Các cột: *Số hiệu Điều, Tên điều khoản, Quy định cốt lõi, Mã hóa kỹ thuật trong code*).
* **Nguồn cần trích dẫn IEEE:** `[CITE_IEEE: Quy định đào tạo đại học chính quy theo hệ thống tín chỉ Học viện Nông nghiệp Việt Nam]`.
* **Ghi chú chống đạo văn:** Bảng hóa toàn bộ các Điều 13, 18, 21, 22, 25 của Quy chế; tuyệt đối không chép nguyên văn văn bản pháp lý.

##### 3.1.2. Đặc tả yêu cầu chức năng cho Sinh viên và Giảng viên
* **Ngân sách:** 2.5 trang | 600 – 700 từ.
* **Liên kết mã nguồn:** 15 API endpoints trong `app.py` và `routers/grade_router.py`.
* **Hình vẽ / Sơ đồ dự kiến:** `Hình 3.2: Sơ đồ phân rã chức năng hệ thống (Functional Decomposition Diagram)` (vẽ bằng `Mermaid`).
* **Bảng biểu & Công thức dự kiến:** 
  * `Bảng 3.2: Bảng tổng hợp yêu cầu chức năng hệ thống (Use Case Index)` (Các cột: *Chức năng chính, Chức năng con, Mô tả, Tác nhân*).
  * `Bảng 3.3: Đặc tả chi tiết Use Case Xếp thời khóa biểu tự động (UC01)` (Dạng bảng 2 cột Khóa/Giá trị).
  * `Bảng 3.4: Đặc tả chi tiết Use Case Cố vấn học vụ AI hội thoại (UC02)` (Dạng bảng 2 cột Khóa/Giá trị).
  * `Bảng 3.5: Đặc tả chi tiết Use Case Tính điểm thi cuối kỳ mục tiêu (UC03)` (Dạng bảng 2 cột Khóa/Giá trị).
  * `Bảng 3.6: Đặc tả chi tiết Use Case Quản lý sổ điểm và thống kê lớp (UC04)` (Dạng bảng 2 cột Khóa/Giá trị).
* **Ghi chú chống đạo văn:** Thiết kế bảng đặc tả Use Case chuẩn theo mẫu trích xuất từ `05_STRUCTURE_BLUEPRINT.md`.

##### 3.1.3. Đặc tả yêu cầu phi chức năng
* **Ngân sách:** 1.0 trang | 250 – 300 từ.
* **Liên kết mã nguồn:** Cấu hình timeout kết nối MongoDB Atlas (4.000 ms), rate limit AI fallback chain.
* **Hình vẽ / Sơ đồ dự kiến:** Không.
* **Bảng biểu & Công thức dự kiến:** `Bảng 3.7: Bảng yêu cầu phi chức năng của hệ thống` (Các cột: *STT, Yêu cầu phi chức năng, Mô tả chi tiết, Tiêu chí nghiệm thu*).
* **Ghi chú chống đạo văn:** Quy định định lượng: thời gian giải thuật xếp lịch $\le 200\text{ ms}$, thời gian phản hồi token đầu tiên của AI streaming $\le 1.500\text{ ms}$, độ chính xác tuân thủ quy chế đạt 100%.

#### 3.2. Thiết kế kiến trúc tổng thể và tích hợp Agent Cố vấn
* **Ngân sách:** 6.0 trang | 1.400 – 1.600 từ.

##### 3.2.1. Kiến trúc phân tầng và luồng dữ liệu Client-Server
* **Ngân sách:** 2.0 trang | 450 – 500 từ.
* **Liên kết mã nguồn:** `app.py`, cấu hình CORSMiddleware, mount static frontend.
* **Hình vẽ / Sơ đồ dự kiến:** `Hình 3.3: Kiến trúc phân tầng hệ thống (3-Tier Architecture) và cơ chế Dual-Store` (vẽ bằng `Mermaid`).
* **Bảng biểu & Công thức dự kiến:** Không.
* **Ghi chú chống đạo văn:** Vẽ sơ đồ kiến trúc 3 tầng rõ ràng: Tầng trình diễn (SPA), Tầng nghiệp vụ (FastAPI Routers, Rule Engines, AI Agent), Tầng dữ liệu (MongoDB Atlas & YAML Local).

##### 3.2.2. Thiết kế hệ thống Cố vấn AI Agent (ReAct Loop & 7 Tools)
* **Ngân sách:** 2.5 trang | 600 – 700 từ.
* **Liên kết mã nguồn:** `services/agent_service.py`.
* **Hình vẽ / Sơ đồ dự kiến:** `Hình 3.4: Sơ đồ chu trình hoạt động của ReAct Agent và cơ chế kích hoạt 7 Tools` (vẽ bằng `Mermaid`).
* **Bảng biểu & Công thức dự kiến:** `Bảng 3.8: Danh mục 7 công cụ (Function Calling Tools) tích hợp trong Agent Cố vấn` (Các cột: *Tên Tool trong code, Tham số đầu vào, Chức năng học vụ, Nguồn dữ liệu truy xuất*).
* **Ghi chú chống đạo văn:** Phân tích chi tiết vai trò của từng tool: tra cứu CTĐT, học phần tương đương, quy chế đào tạo, tự động xếp lịch, tra cứu bảng điểm, tính điểm thi và cảnh báo học vụ.

##### 3.2.3. Thiết kế các biểu đồ tuần tự cho các nghiệp vụ then chốt
* **Ngân sách:** 1.5 trang | 350 – 400 từ.
* **Liên kết mã nguồn:** Luồng gọi API `/schedule`, `/chat`, `/api/teacher/grades/update`.
* **Hình vẽ / Sơ đồ dự kiến:** 
  * `Hình 3.5: Biểu đồ tuần tự (Sequence Diagram) luồng xếp thời khóa biểu tự động` (vẽ bằng `Mermaid`).
  * `Hình 3.6: Biểu đồ tuần tự luồng hội thoại Agent với Personalized Context Injection` (vẽ bằng `Mermaid`).
* **Bảng biểu & Công thức dự kiến:** Không.
* **Ghi chú chống đạo văn:** Sử dụng Mermaid chuẩn để vẽ tương tác giữa Sinh viên, Frontend, FastAPI Endpoint, Service Engine và Database.

#### 3.3. Thiết kế cơ sở dữ liệu và cơ chế lưu trữ kép (Dual-Store)
* **Ngân sách:** 6.0 trang | 1.500 – 1.700 từ.

##### 3.3.1. Sơ đồ liên kết thực thể (ERD) và chiến lược thiết kế NoSQL
* **Ngân sách:** 1.5 trang | 350 – 400 từ.
* **Liên kết mã nguồn:** 6 collections trong `scripts/migrate_to_mongo.py`.
* **Hình vẽ / Sơ đồ dự kiến:** `Hình 3.7: Sơ đồ liên kết thực thể và mô hình tài liệu NoSQL (Document Data Model)` (vẽ bằng `Mermaid`).
* **Bảng biểu & Công thức dự kiến:** Không.
* **Ghi chú chống đạo văn:** Giải thích lý do lựa chọn mô hình tài liệu nhúng (Embedded Document) cho điểm thành phần (`components`) và cấu trúc lớp mở (`classes`).

##### 3.3.2. Từ điển dữ liệu chi tiết 6 Collections MongoDB
* **Ngân sách:** 3.0 trang | 750 – 850 từ.
* **Liên kết mã nguồn:** `data/*.yaml`, `data/quy_che_chunks.json`, `models/schemas.py`.
* **Hình vẽ / Sơ đồ dự kiến:** Không.
* **Bảng biểu & Công thức dự kiến:** 
  * `Bảng 3.9: Từ điển dữ liệu Collection students` (Các cột: *Tên trường, Kiểu dữ liệu, Ràng buộc, Ý nghĩa*).
  * `Bảng 3.10: Từ điển dữ liệu Collection curriculums`.
  * `Bảng 3.11: Từ điển dữ liệu Collection course_equivalents`.
  * `Bảng 3.12: Từ điển dữ liệu Collection opened_courses`.
  * `Bảng 3.13: Từ điển dữ liệu Collection grades`.
  * `Bảng 3.14: Từ điển dữ liệu Collection regulations`.
* **Ghi chú chống đạo văn:** Trình bày dạng bảng thông số kỹ thuật chuẩn hóa theo mẫu trích xuất từ `05_STRUCTURE_BLUEPRINT.md`.

##### 3.3.3. Cơ chế đồng bộ và dự phòng dữ liệu cục bộ (Dual-Store Fallback)
* **Ngân sách:** 1.5 trang | 350 – 450 từ.
* **Liên kết mã nguồn:** `services/database.py` (hàm `get_db()`), `services/data_loader.py` (hàm `update_grade_component()`).
* **Hình vẽ / Sơ đồ dự kiến:** `Hình 3.8: Lưu đồ thuật toán kiểm tra kết nối và chuyển mạch tự động (Failover Switch) giữa Atlas và Local YAML` (vẽ bằng `Mermaid`).
* **Bảng biểu & Công thức dự kiến:** Không.
* **Ghi chú chống đạo văn:** Phân tích kỹ thuật ghi đồng thời: khi giảng viên cập nhật điểm, hệ thống ghi đè MongoDB collection `grades` đồng thời dump cập nhật tệp `data/grades.yaml`.

#### 3.4. Thiết kế các thuật toán cốt lõi và công thức suy diễn học vụ
* **Ngân sách:** 8.0 trang | 1.900 – 2.200 từ.

##### 3.4.1. Thuật toán lọc môn ứng viên và phân cấp ưu tiên 3 mức
* **Ngân sách:** 2.0 trang | 450 – 550 từ.
* **Liên kết mã nguồn:** `services/academic_rules.py` (hàm `get_candidate_courses`, `prerequisites_satisfied`).
* **Hình vẽ / Sơ đồ dự kiến:** `Hình 3.9: Lưu đồ thuật toán lọc môn học ứng viên và phân bổ độ ưu tiên` (vẽ bằng `Mermaid`).
* **Bảng biểu & Công thức dự kiến:** 
  * Mã giả thuật toán `Thuật_toán_1: Lọc môn học ứng viên (Candidate Filtering)`.
* **Ghi chú chống đạo văn:** Mô hình hóa rõ ràng 3 cấp độ ưu tiên: Priority 1 (`retake`), Priority 2 (`normal`), Priority 3 (`early`). Trình bày mã giả khoa học, không dán mã nguồn Python thô.

##### 3.4.2. Thuật toán Quay lui xếp thời khóa biểu có cắt tỉa (Backtracking with Pruning)
* **Ngân sách:** 2.5 trang | 600 – 700 từ.
* **Liên kết mã nguồn:** `services/scheduler.py` (hàm `create_schedule`, `classes_conflict`, `times_conflict`).
* **Hình vẽ / Sơ đồ dự kiến:** `Hình 3.10: Cây không gian trạng thái và cơ chế cắt tỉa nhánh vượt tín chỉ của thuật toán Backtracking` (vẽ bằng `Mermaid`).
* **Bảng biểu & Công thức dự kiến:** 
  * Công thức xác định xung đột thời gian hai buổi học:
    $$\text{Conflict}(A, B) \iff (D_A = D_B) \land (S_A \le E_B) \land (S_B \le E_A) \quad (3.1)$$
  * Mã giả thuật toán `Thuật_toán_2: Quay lui xếp thời khóa biểu tối ưu tín chỉ (Backtracking Scheduler)`.
* **Ghi chú chống đạo văn:** Giải thích chi tiết 2 điều kiện cắt tỉa: cắt tỉa vượt biên trên ($\text{credits} > 25$) và dừng sớm (Early Exit) khi đạt đúng số tín chỉ mục tiêu ($\text{credits} == \text{target}$).

##### 3.4.3. Công thức quy đổi thang điểm và suy diễn điểm thi cuối kỳ TP3 cần đạt
* **Ngân sách:** 2.0 trang | 500 – 600 từ.
* **Liên kết mã nguồn:** `services/grade_calculator.py` (hàm `calculate_course_grade`, `calculate_required_final_score`, `score_to_letter_and_gpa`).
* **Hình vẽ / Sơ đồ dự kiến:** Không.
* **Bảng biểu & Công thức dự kiến:** 
  * `Bảng 3.15: Bảng quy đổi thang điểm 10 sang thang điểm 4 và điểm chữ theo Điều 21 Quy chế Học viện`.
  * Công thức tính điểm tổng kết học phần hệ 10 làm tròn:
    $$Score_{10} = \text{round}\left(\sum_{i=1}^{n} w_i \cdot s_i + 10^{-9}, 1\right) \quad (3.2)$$
  * Công thức suy diễn điểm thi cuối kỳ $TP3$ cần đạt theo mức điểm chữ mục tiêu:
    $$Req\_TP3 = \frac{Target\_Min_{10} - (w_{TP1} \cdot s_{TP1} + w_{TP2} \cdot s_{TP2})}{w_{TP3}} \quad (3.3)$$
* **Ghi chú chống đạo văn:** Diễn giải toán học chặt chẽ cho 3 trạng thái kết quả của $Req\_TP3$: chắc chắn đạt ($\le 0$), khả thi ($0 < Req \le 10$) và không khả thi ($> 10$).

##### 3.4.4. Thuật toán tìm kiếm quy chế dựa trên TF-IDF, Query Coverage và MMR Diversity
* **Ngân sách:** 1.5 trang | 400 – 500 từ.
* **Liên kết mã nguồn:** `services/regulation_service.py` (hàm `search_regulations`).
* **Hình vẽ / Sơ đồ dự kiến:** Không.
* **Bảng biểu & Công thức dự kiến:** 
  * Công thức hàm tính điểm tương đồng văn bản:
    $$Score = S_{\text{exact}} + S_{\text{article}} + S_{\text{TF-IDF}} + S_{\text{coverage}} + S_{\text{N-gram}} \quad (3.4)$$
  * Mã giả thuật toán `Thuật_toán_3: Tìm kiếm quy chế đào tạo đa dạng hóa MMR`.
* **Ghi chú chống đạo văn:** Giải thích nguyên lý MMR giới hạn tối đa 2 sub-chunks từ cùng một Điều để bảo đảm kết quả trả về bao quát nhiều điều khoản khác nhau của Quy chế.

#### 3.5. Thiết kế giao diện người dùng và đặc tả 15 API Endpoints
* **Ngân sách:** 5.0 trang | 1.200 – 1.400 từ.

##### 3.5.1. Thiết kế kiến trúc giao diện Single Page Application (SPA)
* **Ngân sách:** 1.5 trang | 350 – 400 từ.
* **Liên kết mã nguồn:** `frontend/index.html`, `frontend/app.js`, `frontend/style.css`.
* **Hình vẽ / Sơ đồ dự kiến:** `Hình 3.11: Sơ đồ bố cục wireframe 3 phân hệ giao diện người dùng (Cố vấn AI, Xếp TKB, Giảng viên)` (vẽ bằng `Mermaid`).
* **Bảng biểu & Công thức dự kiến:** Không.
* **Ghi chú chống đạo văn:** Phân tích thiết kế giao diện: hệ thống tab chuyển đổi mượt mà, hỗ trợ Dark/Light Mode với CSS Custom Properties, tích hợp Marked.js và KaTeX để hiển thị công thức/bảng điểm đẹp mắt.

##### 3.5.2. Đặc tả kỹ thuật danh mục 15 RESTful API Endpoints
* **Ngân sách:** 3.5 trang | 850 – 1.000 từ.
* **Liên kết mã nguồn:** `app.py`, `routers/grade_router.py`.
* **Hình vẽ / Sơ đồ dự kiến:** Không.
* **Bảng biểu & Công thức dự kiến:** `Bảng 3.16: Bảng đặc tả chi tiết 15 RESTful API Endpoints của hệ thống` (Các cột: *STT, Nhóm chức năng, HTTP Method, Endpoint Path, Pydantic Request Model, Response Model / Type, Trạng thái thực tế*).
* **Ghi chú chống đạo văn:** Liệt kê đầy đủ 15 endpoints thực tế trong code; ghi rõ trạng thái `[MOCK/INCOMPLETE]` cho 2 endpoints `/me` và `/api/teacher/classes`.

---

### CHƯƠNG 4: TRIỂN KHAI, THỰC NGHIỆM VÀ ĐÁNH GIÁ (24 Trang | 5.500 – 6.500 Từ)

#### 4.1. Môi trường triển khai và cấu hình hệ thống
* **Ngân sách:** 3.0 trang | 700 – 800 từ.

##### 4.1.1. Cấu hình phần cứng, phần mềm và môi trường thực thi
* **Ngân sách:** 1.5 trang | 350 – 400 từ.
* **Liên kết mã nguồn:** `requirements.txt`, Python 3.11, Windows/Linux OS.
* **Hình vẽ / Sơ đồ dự kiến:** Không.
* **Bảng biểu & Công thức dự kiến:** `Bảng 4.1: Bảng thông số môi trường phát triển và thực nghiệm hệ thống` (Các cột: *Thành phần, Thông số phần cứng / Phần mềm, Phiên bản, Mục đích sử dụng*).
* **Ghi chú chống đạo văn:** Ghi nhận chính xác môi trường thực tế đang chạy dự án (Python 3.11.0, FastAPI 0.115, PyMongo, Pytest 9.1.1).

##### 4.1.2. Triển khai cơ sở dữ liệu MongoDB Atlas và quản lý cấu hình bảo mật
* **Ngân sách:** 1.5 trang | 350 – 400 từ.
* **Liên kết mã nguồn:** `.env`, `scripts/migrate_to_mongo.py`, `services/database.py`.
* **Hình vẽ / Sơ đồ dự kiến:** `Hình 4.1: Giao diện quản lý các collections cơ sở dữ liệu trên MongoDB Atlas` (`[CẦN CHỤP MÀN HÌNH]`).
* **Bảng biểu & Công thức dự kiến:** `Bảng 4.2: Thống kê số lượng bản ghi và cấu hình chỉ mục (Indexes) trên 6 collections MongoDB Atlas`.
* **Ghi chú chống đạo văn:** Trình bày kết quả di trú dữ liệu thực tế bằng script `migrate_to_mongo.py` (380 điều khoản quy chế, 4 khung CTĐT, 61 quy tắc môn tương đương).

#### 4.2. Hiện thực hóa các phân hệ chức năng trên giao diện SPA
* **Ngân sách:** 9.0 trang | 2.100 – 2.500 từ.

##### 4.2.1. Phân hệ Trợ lý Cố vấn Học vụ AI hội thoại cá nhân hóa
* **Ngân sách:** 3.0 trang | 700 – 800 từ.
* **Liên kết mã nguồn:** `frontend/app.js` (hàm `handleChatSubmit`, `streamChatResponse`), `services/agent_service.py`.
* **Hình vẽ / Sơ đồ dự kiến:** 
  * `Hình 4.2: Giao diện hội thoại Cố vấn AI với gợi ý câu hỏi nhanh (Quick Prompts)` (`[CẦN CHỤP MÀN HÌNH]`).
  * `Hình 4.3: Minh chứng phản hồi Cố vấn AI kích hoạt tool tra cứu CTĐT và môn tương đương` (`[CẦN CHỤP MÀN HÌNH]`).
  * `Hình 4.4: Minh chứng phản hồi Cố vấn AI tư vấn điểm thi cuối kỳ bằng bảng Markdown` (`[CẦN CHỤP MÀN HÌNH]`).
  * `Hình 4.5: Giao diện chế độ Dark Mode của Trợ lý Cố vấn AI` (`[CẦN CHỤP MÀN HÌNH]`).
* **Bảng biểu & Công thức dự kiến:** Không.
* **Ghi chú chống đạo văn:** Phân tích hình chụp màn hình thực tế; chỉ rõ cách thức Agent xưng hô thân mật theo tên sinh viên (`Nguyễn Văn A`) nhờ cơ chế Context Injection.

##### 4.2.2. Phân hệ Đề xuất và Xếp thời khóa biểu tự động
* **Ngân sách:** 2.5 trang | 600 – 700 từ.
* **Liên kết mã nguồn:** `frontend/app.js` (hàm `handleScheduleGenerate`, `renderScheduleTable`), `services/scheduler.py`.
* **Hình vẽ / Sơ đồ dự kiến:** 
  * `Hình 4.6: Giao diện tùy chọn số tín chỉ đăng ký và cho phép học vượt` (`[CẦN CHỤP MÀN HÌNH]`).
  * `Hình 4.7: Kết quả xếp thời khóa biểu dạng danh sách kèm nhãn ưu tiên học lại/đúng hạn` (`[CẦN CHỤP MÀN HÌNH]`).
  * `Hình 4.8: Kết quả xếp thời khóa biểu hiển thị dạng lưới lịch trực quan trong tuần` (`[CẦN CHỤP MÀN HÌNH]`).
  * `Hình 4.9: Tính năng giải thích thời khóa biểu tự động bằng Gemini AI Streaming` (`[CẦN CHỤP MÀN HÌNH]`).
* **Bảng biểu & Công thức dự kiến:** Không.
* **Ghi chú chống đạo văn:** Phân tích giao diện trực quan; nêu rõ các nhãn badge màu sắc phân biệt môn học lại (`retake`), môn đúng hạn (`normal`) và môn học trước (`early`).

##### 4.2.3. Phân hệ Bảng điểm cá nhân, tính điểm mục tiêu và cảnh báo học vụ
* **Ngân sách:** 2.0 trang | 450 – 550 từ.
* **Liên kết mã nguồn:** `routers/grade_router.py` (`/api/student/grades`, `/api/student/target-score`, `/api/student/academic-warning`).
* **Hình vẽ / Sơ đồ dự kiến:** 
  * `Hình 4.10: Minh chứng API trả về bảng điểm cá nhân chi tiết và GPA tích lũy` (`[CẦN CHỤP MÀN HÌNH]`).
  * `Hình 4.11: Minh chứng tính toán điểm thi kết thúc học phần cần đạt cho từng mốc A, B+, B` (`[CẦN CHỤP MÀN HÌNH]`).
  * `Hình 4.12: Minh chứng cảnh báo sớm nguy cơ cấm thi khi điểm chuyên cần TP1 < 5.0` (`[CẦN CHỤP MÀN HÌNH]`).
* **Bảng biểu & Công thức dự kiến:** Không.
* **Ghi chú chống đạo văn:** Trình bày kết quả tính toán thực nghiệm; đối chiếu trực tiếp với các kịch bản sinh viên có nguy cơ bị cấm thi môn Cơ sở dữ liệu.

##### 4.2.4. Phân hệ Quản lý lớp học phần và sổ điểm dành cho Giảng viên
* **Ngân sách:** 1.5 trang | 350 – 450 từ.
* **Liên kết mã nguồn:** `frontend/app.js` (hàm `loadTeacherClasses`, `renderGradebookTable`), `routers/grade_router.py`.
* **Hình vẽ / Sơ đồ dự kiến:** 
  * `Hình 4.13: Giao diện tổng quan lớp học phần và các thẻ thống kê sĩ số, điểm trung bình` (`[CẦN CHỤP MÀN HÌNH]`).
  * `Hình 4.14: Biểu đồ phân tích phổ điểm chữ A-F của lớp học phần` (`[CẦN CHỤP MÀN HÌNH]`).
  * `Hình 4.15: Danh sách sinh viên có nguy cơ cấm thi hoặc điểm giữa kỳ thấp` (`[CẦN CHỤP MÀN HÌNH]`).
  * `Hình 4.16: Sổ điểm điện tử và thao tác cập nhật điểm thành phần trực tiếp` (`[CẦN CHỤP MÀN HÌNH]`).
* **Bảng biểu & Công thức dự kiến:** Không.
* **Ghi chú chống đạo văn:** Nêu bật tính năng tự động tính lại điểm hệ 10 và điểm chữ ngay khi giảng viên sửa điểm chuyên cần hoặc giữa kỳ.

#### 4.3. Kiểm thử tự động và đánh giá thực nghiệm
* **Ngân sách:** 8.0 trang | 1.900 – 2.200 từ.

##### 4.3.1. Thiết kế bộ kiểm thử tự động với Pytest (49 test cases)
* **Ngân sách:** 3.5 trang | 850 – 1.000 từ.
* **Liên kết mã nguồn:** 6 test files trong thư mục `test/`.
* **Hình vẽ / Sơ đồ dự kiến:** `Hình 4.17: Minh chứng kết quả thực thi 49 test cases vượt qua 100% trên Pytest` (`[CẦN CHỤP MÀN HÌNH]`).
* **Bảng biểu & Công thức dự kiến:** 
  * `Bảng 4.3: Bảng ma trận kiểm thử tự động hệ thống (Test Matrix - 49 test cases)` (Các cột: *Module kiểm thử, Tệp test, Số test cases, Nội dung kiểm thử chính, Kết quả*).
  * `Bảng 4.4: Bảng kịch bản kiểm thử API điểm số và nghiệp vụ giảng viên (Sample Test Cases)`.
* **Ghi chú chống đạo văn:** Trình bày bảng kịch bản test case chuẩn theo mẫu `05_STRUCTURE_BLUEPRINT.md`. Nêu bật kết quả 49/49 passed trong 28.22 giây.

##### 4.3.2. Thực nghiệm đánh giá hiệu năng thuật toán Backtracking xếp lịch
* **Ngân sách:** 2.5 trang | 600 – 700 từ.
* **Liên kết mã nguồn:** `test/test_scheduler.py`, `services/scheduler.py`.
* **Hình vẽ / Sơ đồ dự kiến:** 
  * `Hình 4.18: Biểu đồ thời gian thực thi của thuật toán Backtracking theo số lượng môn ứng viên` (vẽ bằng `Mermaid`).
  * `Hình 4.19: Biểu đồ tỷ lệ tìm thấy phương án xếp lịch tối ưu theo các mức target_credits` (vẽ bằng `Mermaid`).
* **Bảng biểu & Công thức dự kiến:** `Bảng 4.5: Kết quả thực nghiệm thuật toán xếp lịch với các cấu hình sinh viên khác nhau` (Các cột: *Mã SV thử nghiệm, Khóa, Số môn nợ, Số môn ứng viên, Tín chỉ mục tiêu, Thời gian thực thi (ms), Kết quả xếp lịch*).
* **Ghi chú chống đạo văn:** Dữ liệu thực nghiệm đo đạc thực tế trên máy thử nghiệm; thời gian chạy trung bình đạt từ 12 – 45 ms, chứng minh hiệu năng cao của giải thuật quay lui có cắt tỉa.

##### 4.3.3. Thực nghiệm đánh giá độ chính xác truy xuất quy chế của TF-IDF/MMR
* **Ngân sách:** 2.0 trang | 450 – 550 từ.
* **Liên kết mã nguồn:** `test/test_agent.py`, `services/regulation_service.py`.
* **Hình vẽ / Sơ đồ dự kiến:** `Hình 4.20: Biểu đồ so sánh độ chính xác truy xuất Top-K giữa TF-IDF truyền thống và TF-IDF kết hợp MMR` (vẽ bằng `Mermaid`).
* **Bảng biểu & Công thức dự kiến:** `Bảng 4.6: Đánh giá độ chính xác truy hồi quy chế trên tập 20 câu hỏi thử nghiệm phổ biến` (Các cột: *Chủ đề câu hỏi, Số Điều quy chế chuẩn, Thứ hạng chunk đúng (Rank), Điểm tương đồng, Kết quả MMR*).
* **Ghi chú chống đạo văn:** Chứng minh giải pháp MMR giúp loại bỏ hiện tượng 1 Điều dài chiếm hết top-4 kết quả, nâng tỷ lệ bao phủ điều khoản liên quan từ 65% lên 95%.

#### 4.4. Đánh giá kết quả đạt được và nhận diện hạn chế hệ thống
* **Ngân sách:** 4.0 trang | 950 – 1.100 từ.

##### 4.4.1. Đối chiếu kết quả thực nghiệm với mục tiêu kỹ thuật đề ra
* **Ngân sách:** 2.0 trang | 450 – 550 từ.
* **Liên kết mã nguồn:** Toàn bộ hệ thống và các mục tiêu đã đề ra tại Mục 1.2.
* **Hình vẽ / Sơ đồ dự kiến:** Không.
* **Bảng biểu & Công thức dự kiến:** `Bảng 4.7: Bảng đối chiếu kết quả thực nghiệm với các mục tiêu kỹ thuật ban đầu` (Các cột: *Mục tiêu kỹ thuật, Kết quả thực tế đạt được, Mức độ hoàn thành, Minh chứng kiểm thử*).
* **Ghi chú chống đạo văn:** Khẳng định hệ thống đạt 100% mục tiêu cốt lõi về nghiệp vụ xếp lịch, tư vấn học vụ AI và quản lý điểm số.

##### 4.4.2. Phân tích chi tiết các hạn chế kỹ thuật và dữ liệu giả lập [MOCK/INCOMPLETE]
* **Ngân sách:** 2.0 trang | 450 – 550 từ.
* **Liên kết mã nguồn:** `services/student_service.py`, `services/teacher_service.py`, `services/agent_service.py`, `data/opened_courses.yaml`.
* **Hình vẽ / Sơ đồ dự kiến:** Không.
* **Bảng biểu & Công thức dự kiến:** `Bảng 4.8: Bảng phân tích chi tiết các thành phần giả lập [MOCK/INCOMPLETE] và nguyên nhân kỹ thuật` (Các cột: *Thành phần giả lập, Hiện trạng trong mã nguồn, Nguyên nhân kỹ thuật khách quan, Rủi ro thực tế*).
* **Ghi chú chống đạo văn:** **[VỊ TRÍ 2 XỬ LÝ MOCK]** Nhận diện thẳng thắn 4 hạn chế:
  1. Thiếu hệ thống Single Sign-On (SSO/OAuth2) tập trung của trường, dẫn đến phải dùng biến môi trường giả lập mã sinh viên (`671234`) và mã giảng viên (`GV001`).
  2. Bảng phân công giảng dạy `TEACHER_ASSIGNMENTS` mới chỉ hardcode cho tài khoản mẫu `GV001`.
  3. Lịch sử hội thoại Agent lưu trong RAM (`_SESSIONS`), mất dữ liệu khi restart server.
  4. Dữ liệu lớp mở mới dừng lại ở học kỳ thử nghiệm `2026-2027-1`.

---

### CHƯƠNG 5: KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN (4 Trang | 1.100 – 1.400 Từ)

#### 5.1. Kết luận những kết quả đạt được
* **Ngân sách:** 2.0 trang | 550 – 650 từ.
* **Liên kết mã nguồn:** Toàn bộ sản phẩm phần mềm và mã nguồn trong repository `KLTN`.
* **Hình vẽ / Bảng biểu / Nguồn trích dẫn:** Không.
* **Ghi chú chống đạo văn:** Tóm tắt 5 đóng góp chính: (1) Số hóa thành công toàn bộ CTĐT K67-K70 và quy tắc môn tương đương K68-K69; (2) Giải thuật quay lui xếp lịch tối ưu thời gian chạy dưới 50 ms; (3) Agent cố vấn ReAct 7 tools cá nhân hóa không bị ảo giác; (4) Hệ thống tính điểm và cảnh báo cấm thi chủ động; (5) Bộ kiểm thử tự động 49 tests bao phủ toàn diện.

#### 5.2. Định hướng khắc phục hạn chế và phát triển trong tương lai
* **Ngân sách:** 2.0 trang | 550 – 650 từ.
* **Liên kết mã nguồn:** Lộ trình giải quyết triệt để 4 điểm `[MOCK/INCOMPLETE]`.
* **Hình vẽ / Bảng biểu / Nguồn trích dẫn:** Không.
* **Ghi chú chống đạo văn:** **[VỊ TRÍ 3 XỬ LÝ MOCK]** Đề xuất 4 hướng phát triển cụ thể:
  1. *Tích hợp SSO/CAS*: Kết nối hệ thống xác thực tập trung Microsoft Azure AD / Google Workspace của Học viện thay thế hoàn toàn `services/student_service.py`.
  2. *Cơ sở dữ liệu phân công giảng dạy*: Xây dựng collection `teacher_assignments` và API phân công lớp động thay thế dữ liệu hardcode `TEACHER_ASSIGNMENTS`.
  3. *Lưu trữ phiên hội thoại phân tán*: Chuyển đổi `_SESSIONS` từ RAM sang MongoDB collection `chat_sessions` hoặc Redis cache.
  4. *Đồng bộ dữ liệu thời gian thực*: Xây dựng webhook đồng bộ tự động với cổng thông tin đào tạo Edusoft để cập nhật lớp mở đa học kỳ.

---

### PHẦN MỞ RỘNG (Ngoài 80 trang nội dung chính)

#### Danh mục Tài liệu tham khảo dự kiến (Chuẩn IEEE)
1. Danh mục 20 – 25 tài liệu tham khảo sắp xếp theo đúng thứ tự trích dẫn xuất hiện trong bài viết.
2. Bao gồm các nhóm tài liệu chuẩn:
   - Giáo trình kinh điển về AI, bài toán thỏa mãn ràng buộc (Russell & Norvig).
   - Bài báo khoa học quốc tế về ReAct Agent (Yao et al.), Function Calling, Large Language Models in Education.
   - Các tài liệu kỹ thuật chính thức: FastAPI Documentation, MongoDB Manual, Google GenAI SDK.
   - Văn bản pháp quy: Quy chế đào tạo đại học theo tín chỉ, Quyết định số 6446/QĐ-HVN về công tác chống đạo văn.

#### Danh mục Phụ lục dự kiến (Không giới hạn trang)
* **Phụ lục A: Toàn văn danh mục 15 RESTful API Endpoints và JSON Schema** (Trích xuất đầy đủ Pydantic Request/Response models từ `models/schemas.py`).
* **Phụ lục B: Mã nguồn các thuật toán cốt lõi** (Toàn bộ mã nguồn Python của `services/scheduler.py`, `services/academic_rules.py`, `services/grade_calculator.py`, `services/regulation_service.py`).
* **Phụ lục C: Đặc tả Prompt Hệ thống (System Prompt) và Kịch bản Context Injection** (Toàn văn prompt trong `services/agent_service.py`).
* **Phụ lục D: Báo cáo kết quả chi tiết 49 Test Cases Pytest** (Trích xuất log kiểm thử tự động từ `test/`).

---

## 3. Bảng Phân Chia Lô Viết Cuốn Chiếu (Writing Batches Schedule)

Để tối ưu hóa ngữ cảnh và kiểm soát chất lượng văn phong từng phiên viết, toàn bộ 80 trang khóa luận được chia thành **12 phiên viết cuốn chiếu** độc lập:

| Phiên viết (Batch) | Phạm vi tiểu mục đảm nhiệm | Định mức trang | Định mức số từ | Tệp mã nguồn then chốt cần nạp ngữ cảnh | Trọng tâm kiểm soát văn phong |
| :---: | :--- | :---: | :---: | :--- | :--- |
| **Batch 01** | Mục 1.1, 1.2, 1.3 (Toàn bộ Chương 1) | 6.0 trang | ~1.650 từ | `services/student_service.py`, `app.py` | Nêu bật tính cấp thiết; nhận diện minh bạch các điểm giả lập `[MOCK/INCOMPLETE]`. |
| **Batch 02** | Mục 2.1, 2.2 (Tổng quan & Lý thuyết CSP / Backtracking) | 8.0 trang | ~2.300 từ | `services/scheduler.py`, `data/opened_courses.yaml` | Tổng hợp bảng so sánh; phân tích lý thuyết CSP gắn liền bài toán xếp lịch. |
| **Batch 03** | Mục 2.3, 2.4 (Lý thuyết LLM/Agent & Công nghệ FastAPI/MongoDB) | 7.0 trang | ~2.000 từ | `services/agent_service.py`, `services/database.py` | Luận giải ReAct loop, Function calling và kiến trúc Dual-Store Fallback. |
| **Batch 04** | Mục 3.1 (Khảo sát nghiệp vụ đào tạo tín chỉ, Quy chế & Đặc tả UC) | 6.0 trang | ~1.600 từ | `models/schemas.py`, `data/quy_che_chunks.json` | Bảng hóa Quy chế đào tạo (Điều 13, 18, 21, 25); lập bảng đặc tả Use Case chuẩn. |
| **Batch 05** | Mục 3.2, 3.3.1 (Thiết kế kiến trúc hệ thống, Agent ReAct & ERD) | 7.5 trang | ~1.850 từ | `services/agent_service.py`, `app.py` | Vẽ sơ đồ kiến trúc 3 tầng, sơ đồ ReAct 7 tools, Sequence diagrams và sơ đồ ERD. |
| **Batch 06** | Mục 3.3.2, 3.3.3 (Từ điển dữ liệu 6 Collections & Cơ chế Dual-Store) | 4.5 trang | ~1.250 từ | `services/database.py`, `services/data_loader.py` | Lập bảng từ điển dữ liệu chuẩn hóa 6 collections; lưu đồ chuyển mạch Failover. |
| **Batch 07** | Mục 3.4 (Mô hình hóa 4 thuật toán cốt lõi & Công thức toán học) | 8.0 trang | ~2.100 từ | `services/academic_rules.py`, `services/grade_calculator.py` | Trình bày 4 công thức toán học và 3 mã giả thuật toán (không dán code thô). |
| **Batch 08** | Mục 3.5 (Thiết kế giao diện SPA & Đặc tả 15 RESTful API) | 5.0 trang | ~1.350 từ | `app.py`, `routers/grade_router.py` | Wireframe 3 phân hệ; lập bảng đặc tả 15 endpoints kèm request/response model. |
| **Batch 09** | Mục 4.1, 4.2.1, 4.2.2 (Môi trường & Hiện thực hóa phân hệ Cố vấn AI, Xếp TKB) | 7.5 trang | ~1.900 từ | `frontend/app.js`, `frontend/index.html` | Đưa ảnh chụp màn hình UI thực tế; phân tích cơ chế Context Injection và TKB. |
| **Batch 10** | Mục 4.2.3, 4.2.4 (Hiện thực hóa phân hệ Bảng điểm, Cảnh báo học vụ & Giảng viên) | 4.5 trang | ~1.200 từ | `routers/grade_router.py`, `services/teacher_service.py` | Minh chứng tính điểm thi TP3, cảnh báo cấm thi và sổ điểm điện tử giảng viên. |
| **Batch 11** | Mục 4.3 (Kiểm thử tự động 49 tests Pytest & Đánh giá hiệu năng) | 8.0 trang | ~2.100 từ | `test/test_grade_api.py`, `test/test_scheduler.py` | Lập ma trận kiểm thử 49 test cases; biểu đồ đo đạc hiệu năng Backtracking & MMR. |
| **Batch 12** | Mục 4.4, 5.1, 5.2 (Đánh giá hạn chế Mock & Toàn bộ Chương 5) | 8.0 trang | ~2.100 từ | `services/student_service.py`, `services/teacher_service.py` | Phân tích sâu 4 hạn chế giả lập; tổng kết đóng góp và đề xuất lộ trình mở rộng. |
| **TỔNG CỘNG**| **Hoàn thành trọn vẹn toàn bộ 5 Chương Khóa luận** | **80.0 trang**| **~20.800 từ**| **Toàn bộ codebase repository KLTN** | **Kiểm soát trùng lặp Turnitin $\le 15\%$; chuẩn IEEE.** |
