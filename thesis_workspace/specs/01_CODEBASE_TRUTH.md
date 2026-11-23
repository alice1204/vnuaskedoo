# 01_CODEBASE_TRUTH: Hiện Trạng Thực Tế Của Toàn Bộ Mã Nguồn

> **Kiến trúc & Hiện trạng kỹ thuật hệ thống (As-Is Architecture Specification)**  
> **Dự án**: Student Scheduler & AI Academic Advising System (Hệ thống Xếp Thời khóa biểu & Cố vấn Học vụ Thông minh)  
> **Đơn vị áp dụng thực tế**: Khoa Công nghệ thông tin - Học viện Nông nghiệp Việt Nam  
> **Nguyên tắc**: 100% phản ánh đúng thực tế trong mã nguồn; các tính năng giả lập/chưa hoàn thiện được đánh dấu rõ `[MOCK/INCOMPLETE]`.

---

## 1. Cấu Trúc Thư Mục Thực Tế

```text
KLTN/
├── app.py                      # Khởi tạo FastAPI app, cấu hình CORS, static mount, định nghĩa routes chính
├── requirements.txt            # Danh sách dependencies: fastapi, PyYAML, python-dotenv, google-genai, pytest, httpx, pymongo, motor
├── pytest.ini                  # Cấu hình kiểm thử tự động pytest
├── .env                        # Cấu hình biến môi trường: GEMINI_API_KEY, GEMINI_MODEL, MOCK IDs, MONGODB_URI
├── .gitignore                  # Bỏ qua git tracking cho .venv, cache, env
├── models/
│   ├── __init__.py
│   └── schemas.py              # Pydantic v2 schemas: ScheduleRequest, ChatMessageRequest, ScoreComponent, CourseGrade, StudentGradesSummary, UpdateGradeRequest, TargetScoreRequest...
├── routers/
│   └── grade_router.py         # Router quản lý điểm số: /api/student/*, /api/teacher/* (7 endpoints)
├── services/
│   ├── __init__.py
│   ├── database.py             # Kết nối MongoDB Atlas (MongoClient) & cơ chế Fallback tệp cục bộ
│   ├── data_loader.py          # Nạp/ghi dữ liệu sinh viên, CTĐT, điểm số, lớp mở từ Mongo hoặc YAML
│   ├── academic_rules.py       # Quy tắc tiên quyết, phân cấp ưu tiên (retake: 1, normal: 2, early: 3)
│   ├── scheduler.py            # Thuật toán quay lui (Backtracking) xếp TKB không trùng lịch [15-25 TC]
│   ├── grade_calculator.py     # Quy đổi điểm chữ/hệ 4 (Điều 21), tính GPA, tính điểm thi cuối kỳ (TP3) cần đạt
│   ├── knowledge_service.py    # Tra cứu CTĐT K67-K70 và bảng môn tương đương K68-K69
│   ├── regulation_service.py   # Tìm kiếm quy chế đào tạo dựa trên TF-IDF, Query Coverage và MMR Diversity
│   ├── ai_service.py           # Gọi Gemini API giải thích thời khóa biểu (Sync & Stream, Fallback Chain)
│   ├── agent_service.py        # Trợ lý AI Cố vấn học vụ: ReAct Agent, 7 Tools, Personalized Context Injection
│   ├── student_service.py      # Lấy ID sinh viên / giảng viên hiện tại [MOCK/INCOMPLETE]
│   └── teacher_service.py      # Thống kê phổ điểm lớp học phần, danh sách SV rủi ro [MOCK/INCOMPLETE]
├── data/
│   ├── curriculum_k67.yaml     # CTĐT K67 ngành CNTT (73 môn học)
│   ├── curriculum_k68.yaml     # CTĐT K68 ngành CNTT & KHTN-TTNT (109 TC bắt buộc, 17 TC tự chọn)
│   ├── curriculum_k69.yaml     # CTĐT K69 ngành CNTT
│   ├── curriculum_k70.yaml     # CTĐT K70 ngành CNTT
│   ├── equivalents_k68.yaml    # 17 quy tắc học phần tương đương & thay thế K68
│   ├── equivalents_k69.yaml    # 44 quy tắc học phần tương đương & thay thế K69
│   ├── opened_courses.yaml     # Danh mục lớp mở học kỳ 2026-2027-1 (tiết học, thứ học)
│   ├── students.yaml           # Hồ sơ mẫu 3 sinh viên (671234, 671235, 671236)
│   ├── grades.yaml             # Dữ liệu bảng điểm thành phần (TP1, TP2, TP3) và tổng kết
│   ├── quy_che_chunks.json     # 380 đoạn trích quy chế đào tạo đã chunking có cấu trúc
│   └── quy_che_dao_tao.md      # Toàn văn quy chế đào tạo theo tín chỉ (Markdown)
├── frontend/
│   ├── index.html              # SPA 3 phân hệ: Cố vấn AI, Xếp lịch học, Quản lý lớp học phần
│   ├── app.js                  # Xử lý sự kiện giao diện, gọi API, SSE streaming, render Markdown & KaTeX
│   └── style.css               # Phong cách giao diện responsive hiện đại, hỗ trợ Dark / Light mode
├── scripts/
│   ├── migrate_to_mongo.py     # Di trú dữ liệu từ YAML/JSON lên 6 collections MongoDB Atlas
│   ├── rebuild_regulation_chunks.py # Phân đoạn và tạo 380 chunks quy chế có chỉ mục
│   └── build_curriculum_*.py   # Các script tạo dữ liệu CTĐT từ văn bản gốc
├── test/                       # 6 bộ kiểm thử tự động (49 test cases, 100% pass)
│   ├── test_academic_rules.py  # 8 tests
│   ├── test_scheduler.py       # 10 tests
│   ├── test_grade_system.py    # 6 tests
│   ├── test_grade_api.py       # 8 tests
│   ├── test_api.py             # 7 tests
│   └── test_agent.py           # 10 tests
└── thesis_workspace/           # Không gian soạn thảo Khóa luận tốt nghiệp
    ├── inputs/                 # File hướng dẫn thể thức và quy chế chống đạo văn
    └── specs/                  # Các file đặc tả kỹ thuật
```

---

## 2. Công Nghệ Sử Dụng (Tech Stack)

| Thành phần | Công nghệ / Thư viện | Tệp cấu hình / Sử dụng | Vai trò chức năng trong dự án |
| :--- | :--- | :--- | :--- |
| **Ngôn ngữ** | Python 3.11.0+ | `requirements.txt` | Toàn bộ backend xử lý logic, thuật toán và API. |
| **Framework Backend** | FastAPI [standard] (v0.115+) | `app.py`, `routers/grade_router.py` | Cung cấp RESTful API bất đồng bộ và tự động tạo tài liệu OpenAPI. |
| **Data Validation** | Pydantic v2 | `models/schemas.py` | Định nghĩa schemas, xác thực kiểu dữ liệu đầu vào/ra của API. |
| **AI / LLM SDK** | google-genai | `services/agent_service.py`, `services/ai_service.py` | Official SDK gọi Gemini 3.1 Flash Lite với Function Calling và Streaming. |
| **Cơ sở dữ liệu** | MongoDB Atlas (PyMongo / Motor) | `services/database.py`, `scripts/migrate_to_mongo.py` | Lưu trữ phân tán NoSQL cho 6 collections dữ liệu. |
| **Lưu trữ Dự phòng** | PyYAML, Python json | `services/data_loader.py`, `data/*.yaml` | Cơ chế Dual-Store Fallback: Tự động dùng file cục bộ khi mất kết nối Atlas. |
| **Giao diện Client** | HTML5, CSS3, Vanilla JS (ES6+) | `frontend/index.html`, `app.js`, `style.css` | SPA 3 phân hệ, Dark/Light mode, không phụ thuộc framework nặng. |
| **Markdown & Math** | Marked.js & KaTeX (v0.16.9) | `frontend/index.html` (CDN) | Render bảng điểm Markdown và công thức toán học trong hộp chat AI. |
| **Kiểm thử tự động** | Pytest (v9.1.1), HTTPX | `pytest.ini`, `test/` | Thực thi kiểm thử đơn vị và tích hợp (49 passed / 49 tests). |

---

## 3. Database Schema & Cấu Trúc Thực Thể Dữ Liệu

Hệ thống triển khai mô hình **Hybrid Dual-Store (MongoDB Atlas + Fallback YAML/JSON)**:

### 3.1. Collection `students` (`data/students.yaml`)
* **Chỉ mục**: `student_id` (Unique, ASCENDING).
* **Schema**:
  * `student_id` (str): Mã số sinh viên (VD: `"671234"`).
  * `name` (str): Họ và tên sinh viên.
  * `cohort` (str): Khóa sinh viên (`"K67"`, `"K68"`, `"K69"`, `"K70"`).
  * `major` (str): Ngành đào tạo (VD: `"Khoa học dữ liệu và Trí tuệ nhân tạo"`).
  * `current_semester` (int): Học kỳ hiện tại (1 đến 8).
  * `completed` (list[str]): Danh sách mã môn đã đạt.
  * `failed` (list[str]): Danh sách mã môn từng bị điểm F (cần học lại).

### 3.2. Collection `curriculums` (`data/curriculum_k*.yaml`)
* **Chỉ mục**: `cohort` (Unique, ASCENDING).
* **Schema**:
  * `cohort` (str), `major` (str), `faculty` (str).
  * `total_compulsory_credits` (int), `total_elective_credits` (int), `total_credits_required` (int).
  * `courses` (dict[str, dict]): Mã môn $\rightarrow$ `{name, credits, theory_credits, practice_credits, semester, type, prerequisites}`.
  * `elective_rules` (dict): Quy định nhóm chuyên sâu (`specializations`) và tự chọn thay thế KLTN kỳ 8 (`thesis_substitution`).

### 3.3. Collection `course_equivalents` (`data/equivalents_k*.yaml`)
* **Chỉ mục**: `cohort` (Unique, ASCENDING).
* **Schema**:
  * `cohort` (str): Khóa áp dụng (`"K68"`, `"K69"`).
  * `equivalents` (list[dict]): `{target_course: {code, name, credits}, source_course: {code, name, credits}, note}`.

### 3.4. Collection `opened_courses` (`data/opened_courses.yaml`)
* **Chỉ mục**: `semester` (Unique, ASCENDING: `"2026-2027-1"`).
* **Schema**:
  * `courses` (dict[str, dict]): Mã môn $\rightarrow$ `classes: list[{id: str, times: list[str]}]` với format thời gian `T{thứ}({tiết_đầu}-{tiết_cuối})`.

### 3.5. Collection `grades` (`data/grades.yaml`)
* **Chỉ mục**: `(student_id, course_code)` (Compound Unique), `class_code` (Index).
* **Schema**:
  * `student_id` (str), `course_code` (str), `course_name` (str), `class_code` (str), `semester` (int), `credits` (int).
  * `components` (dict): `tp1` (Chuyên cần, weight: 0.1), `tp2` (Giữa kỳ, weight: 0.3), `tp3` (Cuối kỳ, weight: 0.6, score: float hoặc null).
  * `total_score_10` (float/null), `gpa_4` (float/null), `letter_grade` (str/null), `status` (`"in_progress"` | `"passed"` | `"failed"`).

### 3.6. Collection `regulations` (`data/quy_che_chunks.json`)
* **Chỉ mục**: `chunk_id` (Unique), Text Index trên `(title, content)`.
* **Schema**:
  * `chunk_id` (str), `article_number` (int), `section` (str), `title` (str), `content` (str), `char_count` (int).

---

## 4. Danh Sách API & Endpoints Thực Tế

Toàn bộ 15 endpoints được định nghĩa trong `app.py` và `routers/grade_router.py`:

| STT | Method | Đường dẫn Endpoint | Tệp định nghĩa | Đầu vào | Đầu ra | Trạng thái |
| :---: | :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | `GET` | `/` | `app.py` | Không | `{"message": "Student Scheduler API is running"}` | Hoàn chỉnh |
| 2 | `GET` | `/me` | `app.py` | Dependency `get_current_student_id` | Hồ sơ SV (`student_id`, `name`, `major`, `current_semester`) | `[MOCK/INCOMPLETE]` |
| 3 | `POST` | `/schedule` | `app.py` | `ScheduleRequest` | Phương án thời khóa biểu tối ưu + tổng tín chỉ | Hoàn chỉnh |
| 4 | `POST` | `/schedule/explain` | `app.py` | `ExplainScheduleRequest` | Lời nhận xét, động viên học tập từ Gemini | Hoàn chỉnh |
| 5 | `POST` | `/schedule/explain-stream` | `app.py` | `ExplainScheduleRequest` | SSE Streaming nhận xét từ Gemini | Hoàn chỉnh |
| 6 | `POST` | `/chat` | `app.py` | `ChatMessageRequest` | Phản hồi từ Agent (Context Injection + 7 Tools) | Hoàn chỉnh |
| 7 | `POST` | `/chat/stream` | `app.py` | `ChatMessageRequest` | SSE Streaming câu trả lời từ Agent | Hoàn chỉnh |
| 8 | `GET` | `/api/student/grades` | `routers/grade_router.py` | `student_id` (Query, Optional) | Bảng điểm cá nhân, GPA hệ 4, hệ 10, phân loại môn | Hoàn chỉnh |
| 9 | `POST` | `/api/student/target-score` | `routers/grade_router.py` | `TargetScoreRequest` | Điểm thi cuối kỳ TP3 cần đạt cho các mốc A, B+, B, C... | Hoàn chỉnh |
| 10 | `GET` | `/api/student/academic-warning` | `routers/grade_router.py` | `student_id` (Query, Optional) | Cảnh báo cấm thi (TP1 < 5.0), rớt môn (TP2 < 4.0), GPA < 1.5 | Hoàn chỉnh |
| 11 | `GET` | `/api/teacher/classes` | `routers/grade_router.py` | `teacher_id` (Query, Optional) | Danh sách lớp học phần phân công + sĩ số | `[MOCK/INCOMPLETE]` |
| 12 | `GET` | `/api/teacher/classes/{class_code}/grades` | `routers/grade_router.py` | `class_code` (Path) | Sổ điểm điện tử chi tiết toàn bộ sinh viên trong lớp | Hoàn chỉnh |
| 13 | `POST` | `/api/teacher/grades/update` | `routers/grade_router.py` | `UpdateGradeRequest` | Cập nhật điểm thành phần, tự động tính lại điểm tổng kết/chữ | Hoàn chỉnh |
| 14 | `GET` | `/api/teacher/classes/{class_code}/stats` | `routers/grade_router.py` | `class_code` (Path) | Thống kê phổ điểm A-F, tỷ lệ qua môn, danh sách SV rủi ro | Hoàn chỉnh |
| 15 | `GET` | `/ui` | `app.py` | Static Mount | Giao diện web SPA tại `frontend/index.html` | Hoàn chỉnh |

---

## 5. Các Luồng Nghiệp Vụ Chính & Thuật Toán Cốt Lõi

### 5.1. Thuật Toán Lọc Môn Ứng Viên & Xếp Thời Khóa Biểu
* **Lọc ứng viên (`services/academic_rules.py`)**:
  * Loại bỏ môn đã đạt (`completed`).
  * Loại bỏ môn tự chọn thay thế KLTN kỳ 8 nếu chưa trượt KLTN (`TH04299`/`TH04996`).
  * Kiểm tra điều kiện tiên quyết (`prerequisites_satisfied`).
  * Chỉ xét các môn có mở lớp trong học kỳ (`opened_courses`).
  * **Phân cấp ưu tiên**: Priority 1 (`retake` - Môn từng trượt) $\rightarrow$ Priority 2 (`normal` - Môn đúng tiến độ kỳ này) $\rightarrow$ Priority 3 (`early` - Môn học vượt kỳ sau nếu `allow_early=True`).
* **Quay lui xếp lịch (`services/scheduler.py` - `create_schedule`)**:
  * Kiểm tra xung đột: Hai buổi học $A, B$ xung đột khi:
    $$\text{Conflict}(A, B) \iff (D_A = D_B) \land (S_A \le E_B) \land (S_B \le E_A)$$
  * Cắt tỉa: Dừng nhánh ngay khi $\text{current\_credits} > 25$.
  * Điều kiện tối ưu: Dừng ngay khi đạt đúng `target_credits` (18 TC). Lưu phương án dự phòng tốt nhất trong đoạn $[15, 25]$ tín chỉ.

### 5.2. Công Thức Quy Đổi Điểm & Tính Điểm Thi Mục Tiêu (`services/grade_calculator.py`)
* Thang điểm theo Quy chế Học viện (Điều 21): A (8.5-10.0, 4.0), B+ (8.0-8.4, 3.5), B (7.0-7.9, 3.0), C+ (6.5-6.9, 2.5), C (5.5-6.4, 2.0), D+ (5.0-5.4, 1.5), D (4.0-4.9, 1.0), F (0.0-3.9, 0.0).
* Điểm tổng kết hệ 10 làm tròn 1 chữ số thập phân: $Score_{10} = \text{round}\left(\sum w_i s_i + 10^{-9}, 1\right)$.
* Điểm thi cuối kỳ ($TP3$) tối thiểu cần đạt với trọng số $w_{TP3} = 0.6$:
  $$Req\_TP3 = \frac{Target\_Min_{10} - (w_{TP1} s_{TP1} + w_{TP2} s_{TP2})}{w_{TP3}}$$

### 5.3. Tìm Kiếm Quy Chế Đào Tạo (`services/regulation_service.py`)
* TF-IDF kết hợp Query Coverage và trọng số: Khớp số Điều (+250đ), khớp tiêu đề (+100đ), N-gram (Bigram +18-22đ, Trigram +35đ), thưởng độ phủ từ khóa $(\text{coverage})^2 \times \sum \text{IDF} \times 4.0$.
* **Cơ chế MMR (Maximal Marginal Relevance)**: Giới hạn tối đa 2 sub-chunks từ cùng một Điều để đa dạng hóa kết quả tìm kiếm.

### 5.4. Trợ Lý Cố Vấn Học Vụ AI (`services/agent_service.py`)
* **Personalized Context Injection**: Tự động trích xuất hồ sơ sinh viên thực tế (MSSV, Họ tên, Khóa, Ngành, GPA, các môn đang học, điểm TP1, TP2, môn nợ) nhúng trực tiếp vào System Prompt của Gemini.
* **Tích hợp 7 công cụ (Function Calling)**: `tool_lookup_curriculum`, `tool_lookup_equivalent_course`, `tool_search_regulations`, `tool_generate_schedule`, `tool_get_student_grades`, `tool_calculate_target_exam_score`, `tool_check_academic_warning`.

---

## 6. Các Tính Năng Dở Dang / Dữ Liệu Giả Lập (`[MOCK/INCOMPLETE]`)

1. **Xác thực danh tính (`services/student_service.py`)**: Hàm `get_current_student_id()` và `get_current_teacher_id()` lấy giá trị từ biến môi trường (`MOCK_CURRENT_STUDENT_ID="671234"`, `MOCK_CURRENT_TEACHER_ID="GV001"`), chưa có hệ thống xác thực tập trung JWT/SSO của Học viện `[MOCK/INCOMPLETE]`.
2. **Phân công giảng dạy (`services/teacher_service.py`)**: Danh sách lớp giảng dạy được hardcode trong biến từ điển `TEACHER_ASSIGNMENTS` dành riêng cho `GV001`, chưa có bảng CSDL quản lý phân công giảng dạy `[MOCK/INCOMPLETE]`.
3. **Lưu trữ phiên hội thoại (`services/agent_service.py`)**: Bộ nhớ session của chat bot lưu trong RAM (`_SESSIONS = {}`), sẽ bị mất khi khởi động lại server FastAPI, chưa lưu vết vào MongoDB `[MOCK/INCOMPLETE]`.
4. **Phạm vi lớp mở (`data/opened_courses.yaml`)**: Dữ liệu lớp mở chỉ gồm 1 học kỳ `2026-2027-1` của Khoa CNTT, chưa kết nối trực tiếp với hệ thống quản lý đào tạo (Edusoft) của Học viện `[MOCK/INCOMPLETE]`.
