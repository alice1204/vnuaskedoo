# Chương 4: Triển khai, thực nghiệm và đánh giá

Sau khi đã hoàn thành toàn diện giai đoạn phân tích nghiệp vụ, mô hình hóa quy chế đào tạo, thiết kế kiến trúc phân tầng, cơ sở dữ liệu NoSQL, các thuật toán cốt lõi và hệ thống 15 RESTful API ở Chương 3, chương này trình bày chi tiết quá trình hiện thực hóa cài đặt phần mềm, triển khai hệ thống trên môi trường thực tế, kết quả xây dựng giao diện ứng dụng đơn trang (SPA), cùng các kịch bản kiểm thử tự động toàn diện và thực nghiệm đo đạc hiệu năng giải thuật nhằm khẳng định tính đúng đắn, độ tin cậy và giá trị ứng dụng thực tiễn của đề tài.

---

## 4.1. Môi trường triển khai và cấu hình hệ thống

### 4.1.1. Cấu hình phần cứng, phần mềm và môi trường thực thi

Hệ thống được thiết kế và đóng gói theo kiến trúc hướng module tinh gọn, cho phép vận hành linh hoạt trên cả môi trường máy chủ đám mây lẫn máy trạm cục bộ của cán bộ quản lý đào tạo và sinh viên. 

**a) Kiến trúc triển khai cục bộ và cấu trúc cây thư mục mã nguồn**

Mã nguồn của dự án được tổ chức khoa học theo mô hình phân tách mối quan tâm (Separation of Concerns). Toàn bộ dự án được quản lý trong một kho mã nguồn duy nhất với cấu trúc cây thư mục chuẩn mực như sau:

```text
KLTN/
├── app.py                      # Điểm khởi chạy ứng dụng FastAPI và định nghĩa core endpoints
├── requirements.txt            # Danh mục các thư viện phụ thuộc của môi trường Python
├── .env.example                # Tệp tin mẫu cấu hình các biến môi trường
├── models/
│   └── schemas.py              # Định nghĩa Pydantic Request/Response validation schemas
├── routers/
│   └── grade_router.py         # Bộ định tuyến API điểm số và phân hệ Giảng viên
├── services/
│   ├── database.py             # Bộ quản lý kết nối MongoDB Atlas và cơ chế Failover
│   ├── data_loader.py          # Lớp truy xuất dữ liệu Dual-Store (MongoDB / Local YAML)
│   ├── academic_rules.py       # Khối quy tắc học vụ, tiên quyết và lọc môn ứng viên 3 mức
│   ├── scheduler.py            # Thuật toán Quay lui xếp TKB có cắt tỉa và dừng sớm
│   ├── grade_calculator.py     # Tính điểm hệ 10, quy đổi điểm chữ/hệ 4 và tính điểm TP3
│   ├── regulation_service.py   # Thuật toán truy xuất quy chế TF-IDF kết hợp đa dạng hóa MMR
│   ├── knowledge_service.py    # Dịch vụ tra cứu khung CTĐT và học phần tương đương
│   ├── agent_service.py        # Tác tử ReAct Agent tích hợp 7 công cụ và Fallback Chain
│   ├── student_service.py      # Dịch vụ cung cấp danh tính sinh viên hiện hành
│   └── teacher_service.py      # Dịch vụ phân công giảng dạy và thống kê sổ điểm lớp
├── data/                       # Kho lưu trữ dữ liệu dự phòng cục bộ (Flat Files)
│   ├── students.yaml           # Hồ sơ sinh viên thử nghiệm
│   ├── curriculum_k*.yaml      # Khung chương trình đào tạo các khóa K67, K68, K69, K70
│   ├── equivalents_k*.yaml     # Danh mục học phần tương đương khóa K68 và K69
│   ├── opened_courses.yaml     # Danh sách các lớp học phần mở trong học kỳ
│   ├── grades.yaml             # Dữ liệu bảng điểm học phần và sổ điểm lớp
│   └── quy_che_chunks.json     # 380 phân đoạn quy chế đào tạo đã lập chỉ mục
├── frontend/                   # Toàn bộ mã nguồn giao diện Single Page Application (SPA)
│   ├── index.html              # Cấu trúc khung giao diện 3 phân hệ
│   ├── style.css               # Định dạng giao diện hỗ trợ Dark/Light Mode
│   └── app.js                  # Điều khiển tương tác client, SSE stream, Marked.js, KaTeX
├── scripts/
│   └── migrate_to_mongo.py     # Kịch bản di chuyển dữ liệu tự động lên MongoDB Atlas
└── test/                       # Bộ kiểm thử tự động toàn diện (49 test cases Pytest)
```

**b) Thông số môi trường phát triển và thực nghiệm**

Môi trường phát triển và thực nghiệm hệ thống được chuẩn hóa với các thông số phần cứng và phiên bản phần mềm chi tiết trong **Bảng 4.1**.

**Bảng 4.1. Bảng thông số môi trường phát triển và thực nghiệm hệ thống**

| Nhóm thành phần | Tên thành phần / Công cụ | Phiên bản thực tế | Mục đích sử dụng trong hệ thống |
| :--- | :--- | :---: | :--- |
| **Phần cứng thực nghiệm** | Vi xử lý (CPU) | `[NGƯỜI DÙNG ĐIỀN CẤU HÌNH MÁY THẬT]` | Thực thi tính toán giải thuật Backtracking và máy chủ ứng dụng |
| | Bộ nhớ trong (RAM) | `[NGƯỜI DÙNG ĐIỀN CẤU HÌNH MÁY THẬT]` | Nạp dữ liệu bộ nhớ đệm, lưu trữ phiên hội thoại `_SESSIONS` |
| | Hệ điều hành (OS) | Windows 11 / Linux | Môi trường hệ điều hành máy chủ và thực nghiệm |
| **Ngôn ngữ & Runtime** | Python Runtime | 3.11.0 (64-bit) | Môi trường thông dịch và thực thi mã nguồn backend |
| **Framework Backend** | FastAPI | 0.141.1 | Khung ứng dụng web bất đồng bộ hiệu năng cao (ASGI) |
| | Uvicorn Server | 0.52.3 | Máy chủ web ASGI điều phối các kết nối bất đồng bộ và SSE |
| | Pydantic | 2.13.4 | Xác thực dữ liệu vào/ra API và cưỡng chế kiểu dữ liệu chặt chẽ |
| **Cơ sở dữ liệu** | MongoDB Atlas Cloud | Cluster M0 (MongoDB 7.0) | Cụm cơ sở dữ liệu NoSQL đám mây lưu trữ 6 collections |
| | PyMongo Driver | 4.19.0 | Thư viện kết nối và thao tác dữ liệu MongoDB từ Python |
| | PyYAML | 6.0.3 | Xử lý nạp và ghi đồng bộ tệp dữ liệu dự phòng cục bộ |
| **Trí tuệ nhân tạo** | Google GenAI SDK | 2.18.1 | SDK chính thức kết nối Google Gemini API qua Native Function Calling |
| | Mô hình ngôn ngữ | `gemini-3.1-flash-lite` | Mô hình ngôn ngữ hạt nhân của Agent Cố vấn học vụ |
| | Chuỗi dự phòng AI | `gemini-3.5-flash-lite` | Mô hình chuyển đổi dự phòng khi gặp sự cố Rate Limit HTTP 429 |
| **Giao diện Client** | Web Engine | HTML5 / CSS3 / ES6+ | Xây dựng giao diện Single Page Application thuần túy |
| | Marked.js | CDN Version 4.x | Bộ biên dịch nội dung Markdown tự động cho phản hồi của AI |
| | KaTeX | CDN Version 0.16.8 | Thư viện hiển thị công thức toán học tính điểm theo chuẩn LaTeX |
| **Kiểm thử tự động** | Pytest Framework | 9.1.1 | Khung kiểm thử tự động thực thi 49 kịch bản kiểm thử toàn diện |
| | HTTPX Client | 0.28.1 | Thư viện gửi yêu cầu HTTP giả lập kiểm thử tích hợp API |

---

### 4.1.2. Triển khai cơ sở dữ liệu MongoDB Atlas và quản lý cấu hình bảo mật

**a) Quản lý cấu hình bảo mật thông qua biến môi trường**

Nhằm tuân thủ tuyệt đối các nguyên tắc bảo mật phần mềm hiện đại và bảo vệ các thông tin nhạy cảm của hệ thống, toàn bộ các tham số cấu hình trọng yếu—bao gồm chuỗi kết nối cơ sở dữ liệu đám mây `MONGODB_URI`, tên cơ sở dữ liệu `MONGODB_DB_NAME`, mã khóa bí mật `GEMINI_API_KEY` và tên mô hình AI mặc định `GEMINI_MODEL`—được quản lý tập trung trong tệp tin môi trường cục bộ `.env`. Tệp tin này được cấu hình loại trừ tuyệt đối khỏi hệ thống quản lý phiên bản Git thông qua tệp `.gitignore`. Khi triển khai trên môi trường mới, người quản trị chỉ cần sao chép tệp mẫu `.env.example` và khai báo các giá trị tương ứng mà không làm lộ lọt thông tin bí mật vào kho mã nguồn công khai.

**b) Di chuyển và thiết lập chỉ mục trên cụm MongoDB Atlas**

Dữ liệu học vụ ban đầu được chuẩn hóa và nạp tự động lên cụm cơ sở dữ liệu MongoDB Atlas thông qua kịch bản di chuyển chuyên dụng `scripts/migrate_to_mongo.py`. Kịch bản này tự động chuyển đổi các cấu trúc từ điển, áp dụng giải thuật `stringify_keys()` để bảo đảm tính tương thích với định dạng BSON, khởi tạo 6 collections chuẩn hóa và thiết lập toàn bộ các chỉ mục đơn, chỉ mục phức hợp (Compound Indexes) và chỉ mục toàn văn (Full-Text Index) nhằm tối ưu hóa tốc độ truy vấn.

Kết quả thống kê dữ liệu thực tế và cấu hình chỉ mục sau khi hoàn tất di trú được trình bày trong **Bảng 4.2**.

**Bảng 4.2. Thống kê số lượng bản ghi và cấu hình chỉ mục (Indexes) trên 6 collections MongoDB Atlas**

| Tên Collection | Số bản ghi thực tế | Cấu hình chỉ mục được thiết lập (Index Specification) | Mục đích kỹ thuật của chỉ mục |
| :--- | :---: | :--- | :--- |
| `students` | 1 bản ghi | `{"student_id": 1}` (Unique Index) | Ngăn chặn trùng lặp mã sinh viên; định danh tức thời hồ sơ sinh viên ($O(1)$) |
| `curriculums` | 4 bản ghi | `{"cohort": 1}` (Unique Index) | Truy xuất nhanh khung chương trình đào tạo theo từng khóa tuyển sinh K67 – K70 |
| `course_equivalents`| 2 bản ghi (61 quy tắc)| `{"cohort": 1}` (Unique Index) | Tra cứu danh mục học phần tương đương áp dụng cho sinh viên chuyển khóa K68, K69 |
| `opened_courses` | 1 bản ghi (35 lớp) | `{"semester": 1}` (Unique Index) | Nạp danh mục toàn bộ các lớp mở theo kỳ phục vụ thuật toán xếp thời khóa biểu |
| `grades` | 28 bản ghi điểm | `{"student_id": 1, "course_code": 1}` (Compound Unique)<br>`{"class_code": 1}` (Single Index) | Đảm bảo tính duy nhất của điểm môn học cho từng sinh viên; hỗ trợ phân hệ Giảng viên truy vấn nhanh danh sách sinh viên theo mã lớp học phần |
| `regulations` | 380 phân đoạn | `{"chunk_id": 1}` (Unique Index)<br>`{"article_number": 1}` (Single Index)<br>`{"title": "text", "content": "text"}` (Text Index) | Định danh phân đoạn quy chế; lọc nhanh theo số hiệu Điều và hỗ trợ tìm kiếm toàn văn Full-Text Search trong thuật toán truy xuất quy chế |

[HÌNH 4.1 - CẦN CHỤP MÀN HÌNH: Giao diện quản lý các collections cơ sở dữ liệu trên MongoDB Atlas | Thao tác thực hiện: Đăng nhập cổng MongoDB Atlas Cloud, mở mục Database Deployments -> Data Explorer của cơ sở dữ liệu kltn_scheduler | Thành phần cần thấy rõ trên ảnh: Cây danh mục 6 collections bên trái (students, curriculums, course_equivalents, opened_courses, grades, regulations) và nội dung một tài liệu mẫu]
*Hình 4.1. Giao diện quản lý các collections cơ sở dữ liệu trên MongoDB Atlas*

---

## 4.2. Hiện thực hóa các phân hệ chức năng trên giao diện SPA

### 4.2.1. Phân hệ Trợ lý Cố vấn Học vụ AI hội thoại cá nhân hóa

Phân hệ Cố vấn Học vụ AI là điểm chạm tương tác thông minh chủ đạo giữa sinh viên và hệ thống, được tích hợp trực tiếp tại tab đầu tiên của giao diện người dùng (`#view-chat`). Giao diện được thiết kế hiện đại, mô phỏng trải nghiệm ứng dụng nhắn tin thời gian thực với thanh trạng thái hoạt động (Status Indicator), danh mục các câu hỏi gợi ý nhanh (Quick Prompts Chips), khung hiển thị nội dung đối thoại và thanh công cụ soạn thảo câu hỏi.

**a) Cơ chế cá nhân hóa ngữ cảnh sinh viên (Personalized Context Injection)**

Điểm đột phá của phân hệ Cố vấn AI nằm ở khả năng nhận diện danh tính và thấu hiểu toàn diện hồ sơ học tập của người dùng. Khi sinh viên truy cập giao diện, hàm `loadCurrentStudent()` trong `frontend/app.js` tự động gửi yêu cầu tới API `/me` để nạp thông tin định danh lên thanh tiêu đề (Topbar). Đồng thời, tại tầng backend, hàm `build_student_context_instruction()` tự động trích xuất kết quả học tập thực tế của sinh viên (Mã sinh viên, Họ tên, Khóa, Ngành học, Học kỳ hiện tại, Số tín chỉ đã tích lũy, Điểm GPA hệ 4 và hệ 10, danh sách các môn nợ điểm $F$ và chi tiết các môn đang học kỳ này kèm điểm chuyên cần $TP1$, điểm giữa kỳ $TP2$) để nhúng trực tiếp vào câu lệnh chỉ thị hệ thống của Gemini.

Nhờ cơ chế này, Trợ lý AI luôn chủ động xưng hô thân mật bằng tên riêng của sinh viên (ví dụ: *"Chào bạn Nguyễn Văn A..."*), nắm bắt chính xác tiến trình học tập cá nhân mà không cần người dùng phải khai báo lại thông tin, đồng thời có thể chủ động đưa ra lời khuyên phù hợp với từng hoàn cảnh học tập cụ thể.

[HÌNH 4.2 - CẦN CHỤP MÀN HÌNH: Giao diện hội thoại Cố vấn AI với gợi ý câu hỏi nhanh (Quick Prompts) | Thao tác thực hiện: Mở tab "Cố vấn Học vụ AI" ở trạng thái ban đầu chưa chat | Thành phần cần thấy rõ trên ảnh: Thanh Topbar hiển thị tên sinh viên Nguyễn Văn A, Avatar bot, hàng nút chip gợi ý câu hỏi nhanh (Điểm môn kỳ này, Điểm thi để được A, Nguy cơ cấm thi, Xếp TKB), và lời chào giới thiệu chức năng của bot]
*Hình 4.2. Giao diện hội thoại Cố vấn AI với gợi ý câu hỏi nhanh (Quick Prompts)*

**b) Tự động kích hoạt công cụ (Function Calling) và phản hồi đa dạng**

Khi tiếp nhận truy vấn từ người học, Agent ReAct tự động phân tích ý định và kích hoạt công cụ chuyên biệt để truy xuất dữ liệu chính xác từ cơ sở dữ liệu:
- Khi sinh viên hỏi về quy định chuyển đổi môn học giữa các khóa (ví dụ bấm nút gợi ý: *"Môn Xác suất thống kê K68 tương đương môn nào của K67?"*), Agent tự động kích hoạt `tool_lookup_equivalent_course`, trích xuất thông tin thay thế từ collection `course_equivalents` và trình bày kết quả quy đổi học phần rõ ràng, kèm thông tin năm học có hiệu lực thi hành.

[HÌNH 4.3 - CẦN CHỤP MÀN HÌNH: Minh chứng phản hồi Cố vấn AI kích hoạt tool tra cứu CTĐT và môn tương đương | Thao tác thực hiện: Bấm vào chip "Môn tương đương K68" hoặc nhập tin nhắn "Môn Xác suất thống kê K68 tương đương môn nào của K67?" | Thành phần cần thấy rõ trên ảnh: Bong bóng tin nhắn người dùng và phản hồi của Agent chỉ rõ môn Xác suất thống kê (TH01007 - 3 TC) tương đương với môn Xác suất thống kê ứng dụng (TH02016 - 3 TC) áp dụng từ năm học 2023-2024]
*Hình 4.3. Minh chứng phản hồi Cố vấn AI kích hoạt tool tra cứu CTĐT và môn tương đương*

- Khi sinh viên hỏi về mục tiêu điểm thi (ví dụ: *"Môn Cơ sở dữ liệu mình muốn được điểm A thì cuối kỳ cần thi mấy điểm?"*), Agent kích hoạt `tool_calculate_target_exam_score`, lấy điểm quá trình hiện tại ($TP1 = 8.0, TP2 = 7.0$), áp dụng công thức suy diễn Điều 21 để tính toán và trả về bảng ma trận điểm thi cuối kỳ ($TP3$) cho từng mốc điểm chữ ($A, B+, B, C+, C, D$). Toàn bộ câu trả lời được thư viện `Marked.js` định dạng thành bảng Markdown chuyên nghiệp và `KaTeX` hiển thị công thức rõ ràng.

[HÌNH 4.4 - CẦN CHỤP MÀN HÌNH: Minh chứng phản hồi Cố vấn AI tư vấn điểm thi cuối kỳ bằng bảng Markdown | Thao tác thực hiện: Nhập câu hỏi "Môn Cơ sở dữ liệu mình muốn được điểm A thì cuối kỳ cần thi mấy điểm?" và bấm Gửi | Thành phần cần thấy rõ trên ảnh: Câu trả lời của bot chứa bảng Markdown liệt kê các mốc điểm chữ A, B+, B, C, điểm hệ 10 tối thiểu, điểm thi cuối kỳ TP3 cần đạt (ví dụ để được A cần thi 9.4 điểm) và lời khuyên ôn thi thực tế]
*Hình 4.4. Minh chứng phản hồi Cố vấn AI tư vấn điểm thi cuối kỳ bằng bảng Markdown*

**c) Trải nghiệm giao diện Sáng / Tối (Dark / Light Mode)**

Nhằm bảo vệ thị lực cho sinh viên khi sử dụng hệ thống vào ban đêm và nâng cao trải nghiệm công nghệ, giao diện tích hợp nút chuyển đổi giao diện Dark Mode tại góc trên thanh tiêu đề. Khi kích hoạt, toàn bộ hệ thống màu sắc được chuyển đổi tức thì sang bảng màu tối tương phản cao (nền `#0f172a`, card nền `#1e293b`, chữ sáng `#f8fafc`), đảm bảo tính thẩm mỹ và dễ đọc của văn bản cũng như các khối mã lệnh.

[HÌNH 4.5 - CẦN CHỤP MÀN HÌNH: Giao diện chế độ Dark Mode của Trợ lý Cố vấn AI | Thao tác thực hiện: Bấm vào nút chuyển đổi giao diện Dark Mode ở góc thanh Header | Thành phần cần thấy rõ trên ảnh: Toàn bộ giao diện phân hệ Cố vấn AI hiển thị ở chế độ nền tối (Dark Mode), độ tương phản cao, khung chat và các bong bóng tin nhắn hiển thị sắc nét]
*Hình 4.5. Giao diện chế độ Dark Mode của Trợ lý Cố vấn AI*

---

### 4.2.2. Phân hệ Đề xuất và Xếp thời khóa biểu tự động

Phân hệ Xếp Thời khóa biểu tự động (`#view-scheduler`) cung cấp giải pháp lập kế hoạch học tập tự động hóa, giải phóng sinh viên khỏi sự phức tạp của việc tra cứu lớp mở và tính toán trùng lịch học thủ công.

**a) Thiết lập tham số và cơ chế kiểm soát biên**

Giao diện Bảng điều khiển (Control Panel) bên trái cho phép sinh viên xác lập các tiêu chí xếp lịch phù hợp với năng lực học tập cá nhân:
- **Số tín chỉ mong muốn (`#target-credits`):** Cho phép nhập giá trị số trong khoảng từ $15$ đến $25$ tín chỉ (mặc định gợi ý $18\text{ TC}$). Hệ thống kiểm thực giá trị trực tiếp tại giao diện: nếu người dùng cố ý nhập giá trị nhỏ hơn $15$ hoặc lớn hơn $25$, hệ thống lập tức hiển thị thông báo lỗi cảnh báo màu đỏ *"Số tín chỉ phải từ 15 đến 25"* theo đúng quy định tại Điều 13 Quy chế đào tạo và chặn không gửi yêu cầu về máy chủ.
- **Tùy chọn học vượt (`#allow-early`):** Checkbox cho phép hệ thống đề xuất thêm các môn học của học kỳ tiếp theo nếu sinh viên đã tích lũy đầy đủ môn tiên quyết.

[HÌNH 4.6 - CẦN CHỤP MÀN HÌNH: Giao diện tùy chọn số tín chỉ đăng ký và cho phép học vượt | Thao tác thực hiện: Nhấp chọn tab "Xếp Thời Khóa Biểu", quan sát Bảng điều khiển (Control Panel) bên trái | Thành phần cần thấy rõ trên ảnh: Ô nhập số tín chỉ mục tiêu (18 tín chỉ), checkbox "Cho phép học trước", nút bấm màu xanh "Tạo thời khóa biểu" và trạng thái chưa có lịch bên phải]
*Hình 4.6. Giao diện tùy chọn số tín chỉ đăng ký và cho phép học vượt*

**b) Hiển thị kết quả dạng danh sách và nhãn ưu tiên học vụ**

Khi người dùng nhấn nút *"Tạo thời khóa biểu"*, giao diện gọi API bất đồng bộ `POST /schedule`. Thuật toán Backtracking thực thi việc lựa chọn các lớp học phần tối ưu trong thời gian chưa đầy $50\text{ ms}$. Kết quả được hiển thị tại khung bên phải kèm huy hiệu tổng số tín chỉ tích lũy được trong kỳ. 

Ở chế độ xem dạng danh sách (List View), mỗi môn học được hiển thị rõ ràng bao gồm: mã học phần, tên học phần, số tín chỉ, mã lớp học phần được chọn, thời gian các buổi học trong tuần, và đặc biệt là nhãn huy hiệu (Reason Badge) phân loại mục đích học vụ:
- Nhãn **Học lại (`reason-retake`)** màu đỏ/cam nổi bật: Dành cho các môn nợ điểm $F$ được thuật toán ưu tiên xếp lịch hàng đầu.
- Nhãn **Đúng tiến độ (`reason-normal`)** màu xanh lục: Dành cho các môn học chuẩn của học kỳ hiện tại.
- Nhãn **Học trước (`reason-early`)** màu xanh dương: Dành cho các môn học vượt của học kỳ kế tiếp.

[HÌNH 4.7 - CẦN CHỤP MÀN HÌNH: Kết quả xếp thời khóa biểu dạng danh sách kèm nhãn ưu tiên học lại/đúng hạn | Thao tác thực hiện: Thiết lập 18 tín chỉ, bấm "Tạo thời khóa biểu", xem ở tab "Dạng danh sách" | Thành phần cần thấy rõ trên ảnh: Huy hiệu "18 tín chỉ", danh sách các môn được chọn kèm mã lớp, phòng học, thời gian và các nhãn badge màu sắc Học lại, Đúng tiến độ, Học trước]
*Hình 4.7. Kết quả xếp thời khóa biểu dạng danh sách kèm nhãn ưu tiên học lại/đúng hạn*

**c) Lưới thời khóa biểu trực quan (Weekly Timetable Grid)**

Để giúp sinh viên hình dung trực quan phân bổ thời gian học tập trong tuần, giao diện cung cấp chế độ chuyển đổi *"Lịch trực quan"*. Hệ thống tự động phân giải chuỗi định dạng thời gian `T{thứ}({tiết_đầu}-{tiết_cuối})` (ví dụ `T2(1-3)`) và dựng ma trận lưới CSS Grid gồm 6 cột (Thứ Hai đến Thứ Bảy) và 10 hàng (Tiết 1 đến Tiết 10). Mỗi lớp học phần được vẽ thành một khối hộp màu sắc chiếm đúng số tiết và thứ quy định, hiển thị đầy đủ mã môn, tên môn, mã lớp và thời gian học.

Đặc biệt, hệ thống tích hợp giải thuật thích ứng giao diện trên thiết bị di động (Mobile Responsive): khi màn hình có độ rộng $\le 768\text{ px}$, lưới tự động chuyển sang chế độ hiển thị đơn ngày kết hợp thanh điều hướng ngày học (Day Stepper) và 6 nút chuyển nhanh (T2 – T7), giúp sinh viên dễ dàng theo dõi lịch học trên điện thoại thông minh mà không bị vỡ bố cục.

[HÌNH 4.8 - CẦN CHỤP MÀN HÌNH: Kết quả xếp thời khóa biểu hiển thị dạng lưới lịch trực quan trong tuần | Thao tác thực hiện: Sau khi đã tạo thời khóa biểu, bấm vào nút chuyển tab "Lịch trực quan" | Thành phần cần thấy rõ trên ảnh: Lưới thời khóa biểu trực quan với các cột Thứ Hai đến Thứ Bảy, các khối môn học được sắp xếp gọn gàng, không bị chồng chéo tiết, màu sắc phân biệt rõ ràng]
*Hình 4.8. Kết quả xếp thời khóa biểu hiển thị dạng lưới lịch trực quan trong tuần*

**d) Tính năng giải thích thời khóa biểu tự động bằng AI Streaming**

Ngay bên dưới bảng thời khóa biểu, hệ thống cung cấp nút tính năng *"Giải thích bằng AI"*. Khi sinh viên nhấn nút này, giao diện gửi toàn bộ kết quả thời khóa biểu hiện tại tới endpoint `/schedule/explain-stream`. Mô hình Gemini tiếp nhận cấu trúc lịch, đóng vai trò Cố vấn học vụ để phân tích sâu sắc các ưu điểm của phương án xếp lịch: giải thích lý do vì sao ưu tiên xếp môn học lại, đánh giá sự phân bổ mật độ tiết học trong tuần có bị quá tải hay không, và đưa ra lời khuyên ôn tập chuẩn bị cho kỳ học mới. Nội dung giải thích được truyền tải theo cơ chế dòng văn bản (Streaming) và hiển thị tức thời thông qua thư viện `Marked.js`.

[HÌNH 4.9 - CẦN CHỤP MÀN HÌNH: Tính năng giải thích thời khóa biểu tự động bằng Gemini AI Streaming | Thao tác thực hiện: Bấm vào nút "Giải thích bằng AI" phía dưới thời khóa biểu vừa tạo | Thành phần cần thấy rõ trên ảnh: Nút bấm hiển thị trạng thái "AI đang viết nhận xét...", khung màu xanh hiển thị lời phân tích chi tiết của Gemini bằng các gạch đầu dòng Markdown rõ ràng]
*Hình 4.9. Tính năng giải thích thời khóa biểu tự động bằng Gemini AI Streaming*
