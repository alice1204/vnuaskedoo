## 3.5. Thiết kế giao diện người dùng và đặc tả 15 API Endpoints

Sau khi đã hoàn thiện các mô hình toán học và giải thuật nghiệp vụ tại Mục 3.4, bước then chốt tiếp theo để đưa hệ thống vào vận hành thực tế là thiết kế trải nghiệm người dùng (UX/UI) và chuẩn hóa hợp đồng giao tiếp giữa các tầng thông qua hệ thống giao diện lập trình ứng dụng (RESTful API). Mục này trình bày chi tiết kiến trúc giao diện Single Page Application (SPA), bố cục khung hình (Wireframe) của 3 phân hệ chức năng và bảng đặc tả kỹ thuật toàn diện cho 15 API endpoints đã được cài đặt trong mã nguồn hệ thống.

---

### 3.5.1. Thiết kế kiến trúc giao diện Single Page Application (SPA)

Giao diện người dùng của hệ thống được xây dựng theo mô hình ứng dụng đơn trang (Single Page Application - SPA) dựa trên bộ ba công nghệ web tiêu chuẩn: HTML5 ngữ nghĩa, CSS3 hiện đại và JavaScript thuần (Vanilla JS ES6+). Kiến trúc SPA mang lại trải nghiệm tương tác liền mạch, mượt mà như một ứng dụng máy tính (Desktop App) bản địa: toàn bộ tài nguyên tĩnh (`index.html`, `style.css`, `app.js`) chỉ được nạp một lần duy nhất khi người dùng truy cập địa chỉ `/ui`; các thao tác chuyển đổi phân hệ, truy vấn dữ liệu học vụ hay gửi nhận tin nhắn với AI đều diễn ra bất đồng bộ thông qua công nghệ `Fetch API` mà không cần tải lại toàn bộ trang web (Full Page Reload).

Kiến trúc giao diện được cấu trúc theo 4 nguyên tắc thiết kế hiện đại:
1. **Module hóa 3 phân hệ trực quan:** Giao diện phân chia thành 3 màn hình nghiệp vụ độc lập (Views) được quản lý qua thanh điều hướng thẻ (Tab Navigation):
   - *Phân hệ 1 - Cố vấn Học vụ AI (`#view-chat`):* Cung cấp không gian hội thoại thông minh với Trợ lý AI. Giao diện bao gồm thanh thông tin trạng thái Agent, danh sách các thẻ câu hỏi gợi ý nhanh (Quick Prompts Chips), khung cuộn tin nhắn hội thoại và thanh nhập câu hỏi trực quan.
   - *Phân hệ 2 - Xếp Thời khóa biểu tự động (`#view-scheduler`):* Thiết kế theo bố cục chia đôi (Split Layout). Phía bên trái là Bảng điều khiển tham số (Control Panel) cho phép sinh viên cấu hình số tín chỉ mục tiêu ($15 - 25\text{ TC}$) và cờ cho phép học vượt. Phía bên phải là Khung hiển thị thời khóa biểu (Schedule Panel) hỗ trợ chuyển đổi linh hoạt giữa 2 chế độ hiển thị: Dạng danh sách chi tiết (List View) và Dạng lưới tuần trực quan (Weekly Grid View), tích hợp nút kích hoạt AI diễn giải kế hoạch học tập.
   - *Phân hệ 3 - Quản lý Lớp học phần Giảng viên (`#view-teacher`):* Dành riêng cho cán bộ giảng dạy, tích hợp menu chọn lớp học phần phân công, hàng thẻ thống kê nhanh (Sĩ số, Điểm trung bình, Tỷ lệ đạt, Số sinh viên có nguy cơ cấm thi), biểu đồ cột phân tích phổ điểm chữ ($A \rightarrow F$) theo Điều 21, bảng cảnh báo sinh viên nguy cơ cấm thi ($TP1 < 5.0$), và sổ điểm điện tử cho phép chỉnh sửa điểm thành phần trực tiếp tại từng ô nhập liệu.
2. **Hỗ trợ giao diện Sáng / Tối (Dark / Light Mode):** Tận dụng tính năng biến CSS (CSS Custom Properties) để định nghĩa hệ thống bảng màu tương phản linh hoạt. Giao diện tự động phát hiện chế độ màu của hệ điều hành người dùng thông qua truy vấn `@media (prefers-color-scheme: dark)`, đồng thời lưu trữ trạng thái người dùng lựa chọn trong `localStorage` để duy trì sự nhất quán giữa các phiên làm việc.
3. **Hiển thị định dạng phong phú (Rich Text Rendering):** Để phục vụ hoàn hảo các câu trả lời học thuật từ Agent Cố vấn, giao diện tích hợp trực tiếp thư viện `Marked.js` để biên dịch tức thời cú pháp Markdown (bảng biểu, danh sách, trích dẫn) và thư viện `KaTeX` để hiển thị các công thức toán học tính điểm theo chuẩn LaTeX đẹp mắt, rõ nét.
4. **Cơ chế truyền tải dòng dữ liệu thời gian thực (Server-Sent Events - SSE):** Đối với các tác vụ sinh phản hồi từ mô hình ngôn ngữ lớn (LLM), giao diện sử dụng `fetch()` kết hợp `ReadableStream` và `TextDecoder` để nhận từng khối dữ liệu văn bản (Chunks) từ backend. Kỹ thuật này giúp câu trả lời của AI xuất hiện từng từ trên màn hình ngay khi vừa được sinh ra, loại bỏ hoàn toàn cảm giác chờ đợi nặng nề và mang lại trải nghiệm đối thoại sống động.

Sơ đồ bố cục wireframe tổng thể của 3 phân hệ giao diện SPA được mô phỏng chi tiết trong *Hình 3.11*.

```mermaid
flowchart TD
    subgraph SPA["ỨNG DỤNG ĐƠN TRANG (SINGLE PAGE APPLICATION - /ui)"]
        
        subgraph TopBar["Thanh tiêu đề ứng dụng (Top Header Bar)"]
            Brand["Logo & Tên ứng dụng: Student Scheduler\nHệ thống hỗ trợ đề xuất TKB & Cố vấn học vụ"]
            StudentBadge["Hồ sơ SV đang đăng nhập: Họ tên | Ngành học | Học kỳ"]
        end

        subgraph NavTabs["Thanh chuyển đổi phân hệ (Main Navigation Tabs)"]
            Tab1["Tab 1: Cố vấn Học vụ AI"]
            Tab2["Tab 2: Xếp Thời Khóa Biểu"]
            Tab3["Tab 3: Quản Lý Lớp Học (Giảng Viên)"]
        end

        TopBar --> NavTabs

        subgraph ViewChat["PHÂN HỆ 1: CỐ VẤN HỌC VỤ AI (#view-chat)"]
            ChatHeader["Header: Avatar Bot | Trạng thái sẵn sàng tra cứu CTĐT, Quy chế, Điểm số"]
            QuickChips["Quick Prompts: Điểm kỳ này | Điểm thi để được A | Nguy cơ cấm thi | Ôn thi | Xếp TKB"]
            ChatBox["Khung hiển thị tin nhắn (Chat Messages Area)\nRender Markdown (Marked.js) + Công thức toán học (KaTeX)"]
            ChatInput["Khung nhập câu hỏi (Chat Input Form): Ô nhập văn bản + Nút Gửi (Send Button)"]
            ChatHeader --> QuickChips --> ChatBox --> ChatInput
        end

        subgraph ViewScheduler["PHÂN HỆ 2: XẾP THỜI KHÓA BIỂU (#view-scheduler)"]
            ControlPanel["Bảng điều khiển (Control Panel):\n- Nhập số tín chỉ mục tiêu (15 - 25 TC)\n- Checkbox: Cho phép học trước kỳ sau\n- Nút bấm: Tạo thời khóa biểu"]
            ScheduleDisplay["Khung hiển thị thời khóa biểu (Schedule Panel):\n- Thẻ tổng tín chỉ đạt được\n- Nút chuyển chế độ: Dạng danh sách | Lịch trực quan (Lưới tuần)\n- Nút bấm: Giải thích bằng AI (Streaming SSE)\n- Khung hiển thị lời nhận xét từ Gemini"]
            ControlPanel --- ScheduleDisplay
        end

        subgraph ViewTeacher["PHÂN HỆ 3: QUẢN LÝ LỚP HỌC GIẢNG VIÊN (#view-teacher)"]
            TeacherSelect["Dropdown chọn lớp học phần phân công | Sĩ số | Mã học phần"]
            StatsCards["Hàng thẻ thống kê: Tổng SV | Điểm TB lớp | Tỷ lệ qua môn | Số SV nguy cơ cấm thi"]
            AnalyticsRow["Khung phân tích: Biểu đồ cột phổ điểm chữ (A -> F) + Danh sách SV nguy cơ (TP1 < 5.0)"]
            GradebookTable["Bảng Sổ điểm điện tử (Interactive Gradebook Table):\nSTT | Mã SV | Họ tên | Điểm TP1 | Điểm TP2 | Điểm TP3 | Điểm 10 | Điểm chữ | Trạng thái\n(Hỗ trợ chỉnh sửa điểm thành phần trực tiếp từng ô và lưu đồng bộ kép)"]
            TeacherSelect --> StatsCards --> AnalyticsRow --> GradebookTable
        end

        NavTabs -.->|"Kích hoạt Tab 1"| ViewChat
        NavTabs -.->|"Kích hoạt Tab 2"| ViewScheduler
        NavTabs -.->|"Kích hoạt Tab 3"| ViewTeacher
    end

    classDef barStyle fill:#e8eaf6,stroke:#3f51b5,stroke-width:2px,color:#1a237e;
    classDef tabStyle fill:#e0f2f1,stroke:#00897b,stroke-width:2px,color:#004d40;
    classDef viewStyle fill:#ffffff,stroke:#90a4ae,stroke-width:1px,color:#263238;

    class TopBar,Brand,StudentBadge barStyle;
    class NavTabs,Tab1,Tab2,Tab3 tabStyle;
    class ViewChat,ViewScheduler,ViewTeacher,ChatHeader,QuickChips,ChatBox,ChatInput,ControlPanel,ScheduleDisplay,TeacherSelect,StatsCards,AnalyticsRow,GradebookTable viewStyle;
```
*Hình 3.11. Sơ đồ bố cục wireframe 3 phân hệ giao diện người dùng (Cố vấn AI, Xếp TKB, Giảng viên)*

---

### 3.5.2. Đặc tả kỹ thuật danh mục 15 RESTful API Endpoints

Hệ thống cung cấp một tập hợp giao diện lập trình ứng dụng (Application Programming Interface - API) tuân thủ kiến trúc RESTful chuẩn mực, phân tách rõ ràng giữa các tài nguyên và sử dụng các phương thức HTTP tiêu chuẩn (`GET`, `POST`) để thực hiện các thao tác đọc và ghi dữ liệu [CITE_IEEE: fielding2000rest]. Mọi payload dữ liệu đầu vào và đầu ra đều được định dạng bằng chuẩn JSON (hoặc luồng Server-Sent Events đối với các tác vụ streaming), được kiểm thực kiểu dữ liệu nghiêm ngặt bởi các mô hình Pydantic schemas kế thừa từ `models/schemas.py`.

Toàn bộ 15 endpoints thực tế được cài đặt trong hai tệp mã nguồn trung tâm `app.py` và `routers/grade_router.py` được đặc tả chi tiết trong **Bảng 3.16**.

**Bảng 3.16. Bảng đặc tả chi tiết 15 RESTful API Endpoints của hệ thống**

| STT | Phương thức (Method) | Đường dẫn Endpoint URL | Tham số / Payload đầu vào (Input) | Định dạng đầu ra (Response) | Mã HTTP | Mô tả nghiệp vụ thực tế trong mã nguồn |
| :---: | :---: | :--- | :--- | :--- | :---: | :--- |
| **1** | `GET` | `/` | Không có | JSON: `{"message": str}` | 200 OK | Kiểm tra trạng thái sống còn (Health Check) của dịch vụ backend. |
| **2** | `GET` | `/me` | Header/Cookie MSSV qua dependency `get_current_student_id` | JSON: `{student_id, name, major, current_semester}` | 200 OK<br>404 Not Found | Lấy hồ sơ cá nhân của sinh viên đang đăng nhập phục vụ hiển thị trên Topbar. |
| **3** | `POST` | `/schedule` | Request Body JSON `ScheduleRequest`:<br>`{target_credits: int, allow_early: bool}` | JSON: `{success, total_credits, schedule: list, excluded_courses: list}` | 200 OK<br>404 / 422 | Triệu gọi thuật toán Backtracking để xếp phương án thời khóa biểu tối ưu theo tín chỉ. |
| **4** | `POST` | `/schedule/explain` | Request Body JSON `ExplainScheduleRequest`:<br>`{schedule_result: dict}` | JSON: `{"explanation": str}` | 200 OK<br>500 Error | Triệu gọi mô hình Gemini để phân tích và giải thích phương án TKB (chế độ đồng bộ). |
| **5** | `POST` | `/schedule/explain-stream` | Request Body JSON `ExplainScheduleRequest`:<br>`{schedule_result: dict}` | Streaming Response:<br>`text/plain; charset=utf-8` | 200 OK | Giải thích phương án thời khóa biểu bằng Gemini theo luồng truyền tải dữ liệu thời gian thực. |
| **6** | `POST` | `/chat` | Request Body JSON `ChatMessageRequest`:<br>`{message: str, session_id: str}` | JSON `ChatResponse`:<br>`{response, session_id, tools_called}` | 200 OK<br>500 Error | Gửi câu hỏi tới ReAct Agent, tự động kích hoạt 7 công cụ học vụ (chế độ đồng bộ). |
| **7** | `POST` | `/chat/stream` | Request Body JSON `ChatMessageRequest`:<br>`{message: str, session_id: str}` | Streaming Response (SSE):<br>`text/plain; charset=utf-8` | 200 OK | Hội thoại với ReAct Agent theo luồng SSE thời gian thực, khắc phục độ trễ sinh từ của LLM. |
| **8** | `GET` | `/ui` | Không có (StaticFiles mount tới thư mục `frontend`) | HTML/CSS/JavaScript Assets | 200 OK | Phục vụ toàn bộ mã nguồn giao diện Single Page Application tại `frontend/index.html`. |
| **9** | `GET` | `/api/student/grades` | Query param: `student_id: Optional[str]`<br>(mặc định lấy theo tài khoản đăng nhập) | JSON `StudentGradesSummary` (chi tiết môn đang học, môn đã đạt, môn nợ, GPA 4 và 10) | 200 OK<br>404 Not Found | Tra cứu toàn bộ bảng điểm học tập cá nhân và tiến trình tích lũy tín chỉ của sinh viên. |
| **10** | `POST` | `/api/student/target-score` | Request Body JSON `TargetScoreRequest`:<br>`{course_code, target_letter, student_id}` | JSON `TargetScoreResponse` (trọng số $w_{TP3}$, điểm đã có, điểm cần thi cho từng mốc chữ) | 200 OK<br>400 / 404 | Suy diễn và tính toán điểm thi kết thúc học phần $TP3$ mục tiêu theo quy định tại Điều 21. |
| **11** | `GET` | `/api/student/academic-warning` | Query param: `student_id: Optional[str]` | JSON: `{cumulative_gpa_4, total_warnings, warnings: list, is_safe}` | 200 OK | Quét toàn diện hồ sơ học tập để cảnh báo 3 nguy cơ: cấm thi ($TP1 < 5$), rớt môn, cảnh báo GPA. |
| **12** | `GET` | `/api/teacher/classes` | Query param: `teacher_id: Optional[str]` | JSON: `{teacher_id, total_classes, classes: list}` | 200 OK | Lấy danh sách các lớp học phần do giảng viên phụ trách kèm theo sĩ số và tiến độ điểm. |
| **13** | `GET` | `/api/teacher/classes/{class_code}/grades` | Path param: `class_code: str` (Mã lớp học phần) | JSON: `{class_code, total_students, grades: list}` | 200 OK<br>404 Not Found | Tải sổ điểm điện tử của lớp học phần gồm danh sách toàn bộ sinh viên và các đầu điểm thành phần. |
| **14** | `POST` | `/api/teacher/grades/update` | Request Body JSON `UpdateGradeRequest`:<br>`{student_id, course_code, component_key, score}` | JSON: `{"success": true, "message": str, "data": dict}` | 200 OK<br>404 / 500 | Giảng viên cập nhật điểm thành phần, tự động tính lại điểm chữ và đồng bộ kép (Dual-Store). |
| **15** | `GET` | `/api/teacher/classes/{class_code}/stats` | Path param: `class_code: str` (Mã lớp học phần) | JSON: `{total_students, average_score, letter_distribution, pass_rate, risk_students}` | 200 OK<br>404 Not Found | Báo cáo thống kê phổ điểm lớp học theo Điều 21 và lập danh sách sinh viên bị cấm thi ($TP1 < 5.0$). |

Chi tiết toàn văn định nghĩa các cấu trúc dữ liệu JSON Request và Response payload của 15 API endpoints trên được dẫn chiếu đầy đủ trong **Phụ lục A: Danh mục đặc tả kỹ thuật 15 RESTful API Endpoints và Lược đồ JSON Schema**.

---

### Tổng kết Chương 3

Chương 3 đã hoàn thành toàn diện việc khảo sát nghiệp vụ đào tạo tín chỉ và bảng hóa các điều khoản quy chế pháp lý trọng yếu của Học viện Nông nghiệp Việt Nam, đồng thời xây dựng thành công thiết kế kiến trúc phân tầng 3 lớp kết hợp cơ chế lưu trữ kép (Hybrid Dual-Store) có khả năng chuyển mạch dự phòng tức thì. Nghiên cứu đã mô hình hóa toán học chặt chẽ 4 thuật toán cốt lõi (Lọc môn ứng viên 3 mức, Quay lui xếp lịch cắt tỉa $>25\text{ TC}$, Công thức tính điểm thi $TP3$ theo Điều 21, và Truy xuất quy chế TF-IDF kết hợp MMR đa dạng hóa), thiết kế giao diện ứng dụng đơn trang (SPA) trực quan và chuẩn hóa hợp đồng giao tiếp qua 15 RESTful API endpoints. Các kết quả phân tích và thiết kế này tạo tiền đề kỹ thuật vững chắc để bước sang Chương 4: Hiện thực hóa cài đặt hệ thống, kiểm thử chất lượng phần mềm và thực nghiệm đánh giá hiệu năng thuật toán.
