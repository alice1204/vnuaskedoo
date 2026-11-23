## 3.2. Thiết kế kiến trúc tổng thể và tích hợp Agent Cố vấn

### 3.2.1. Kiến trúc phân tầng và luồng dữ liệu Client-Server

Dựa trên các yêu cầu chức năng và phi chức năng đã được xác định tại Mục 3.1, hệ thống được thiết kế theo mô hình kiến trúc phân tầng 3 lớp (3-Tier Architecture) kết hợp cơ chế lưu trữ kép linh hoạt (Hybrid Dual-Store Persistence). Mô hình kiến trúc này phân tách rành mạch trách nhiệm giữa giao diện người dùng, tầng xử lý logic nghiệp vụ và tầng lưu trữ dữ liệu, bảo đảm tính độc lập khi phát triển, tạo điều kiện thuận lợi cho việc kiểm thử tự động, tối ưu hóa hiệu năng và mở rộng quy mô trong tương lai. Kiến trúc tổng thể và luồng luân chuyển dữ liệu của hệ thống được mô tả trực quan trong *Hình 3.3*.

```mermaid
flowchart TD
    subgraph ClientTier["TẦNG TRÌNH DIỄN (PRESENTATION TIER - SPA CLIENT)"]
        UI_Advisor["Giao diện Cố vấn AI\n(Chatbot UI / Streaming SSE)"]
        UI_Scheduler["Giao diện Xếp TKB\n(Filter / Grid TKB / Export)"]
        UI_Grades["Giao diện Bảng điểm & Giảng viên\n(Gradebook / Analytics / Simulator)"]
        ClientCore["Client Engine\n(Marked.js Markdown / KaTeX / Fetch API Stream)"]
        UI_Advisor --- ClientCore
        UI_Scheduler --- ClientCore
        UI_Grades --- ClientCore
    end

    subgraph APITier["TẦNG ỨNG DỤNG & LOGIC NGHIỆP VỤ (APPLICATION TIER - FASTAPI)"]
        APIGateway["FastAPI Core Application (ASGI Server / Uvicorn)\n(CORS Middleware / Static Files Mount / Pydantic Validation)"]
        
        subgraph SubRouters["Bộ định tuyến API (Routers & Endpoints)"]
            R_Core["Core Endpoints (app.py)\n(/me, /schedule, /chat, /chat/stream)"]
            R_Grade["Grade Router (grade_router.py)\n(/api/grades, /api/target-exam-score,\n/api/teacher/classes, /api/teacher/grades/update)"]
        end

        subgraph BusinessEngines["Các khối xử lý nghiệp vụ cốt lõi (Core Service Engines)"]
            E_Agent["Agent Service (agent_service.py)\nReAct Loop / Context Injection / 7 Tools"]
            E_Schedule["Scheduler Engine (scheduler.py)\nBacktracking Solver / Pruning > 25 TC"]
            E_Rules["Academic Rules (academic_rules.py)\n3-Level Priority Filter / Prerequisite Check"]
            E_GradeCalc["Grade Calculator (grade_calculator.py)\nĐiều 21 Quy chế / Target TP3 Infer"]
            E_Regulations["Regulation Service (regulation_service.py)\nTF-IDF Vectorizer / MMR Diversity Top-K"]
        end

        APIGateway --> SubRouters
        SubRouters --> BusinessEngines
    end

    subgraph DataTier["TẦNG DỮ LIỆU & LƯU TRỮ KÉP (DATA PERSISTENCE TIER)"]
        FailoverSwitch{"Cơ chế chuyển mạch Failover\n(Database Connection Switcher)"}
        MongoAtlas[("MongoDB Atlas Cloud Database\n(6 Collections BSON)")]
        LocalYAML[("Local File System\n(YAML & JSON Chunks Flat Files)")]
        
        FailoverSwitch -- "Ưu tiên 1 (Ping OK)" --> MongoAtlas
        FailoverSwitch -- "Dự phòng (Timeout 4s)" --> LocalYAML
    end

    subgraph ExternalAI["HẠ TẦNG TRÍ TUỆ NHÂN TẠO ĐÁM MÂY (EXTERNAL AI CLOUD)"]
        GeminiAPI["Google Gemini 3.1 Flash Lite API\n(Native Function Calling / Fallback Chain)"]
    end

    ClientCore <== "HTTP RESTful JSON / Server-Sent Events (SSE)" ==> APIGateway
    E_Agent <== "Google GenAI SDK (Bidirectional RPC)" ==> GeminiAPI
    BusinessEngines <== "Data Access Objects (DAO)" ==> FailoverSwitch

    classDef clientStyle fill:#e1f5fe,stroke:#0288d1,stroke-width:2px,color:#01579b;
    classDef apiStyle fill:#e8f5e9,stroke:#388e3c,stroke-width:2px,color:#1b5e20;
    classDef dataStyle fill:#fff3e0,stroke:#f57c00,stroke-width:2px,color:#e65100;
    classDef aiStyle fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px,color:#4a148c;

    class UI_Advisor,UI_Scheduler,UI_Grades,ClientCore clientStyle;
    class APIGateway,R_Core,R_Grade,E_Agent,E_Schedule,E_Rules,E_GradeCalc,E_Regulations apiStyle;
    class FailoverSwitch,MongoAtlas,LocalYAML dataStyle;
    class GeminiAPI aiStyle;
```
*Hình 3.3. Kiến trúc phân tầng hệ thống (3-Tier Architecture) và cơ chế Dual-Store*

Cấu trúc chi tiết của 3 tầng hệ thống bao gồm:

1. **Tầng trình diễn (Presentation Tier / Client):** Được xây dựng theo mô hình ứng dụng đơn trang (Single Page Application - SPA) thuần túy bằng chuẩn HTML5, CSS3 hiện đại và Vanilla JavaScript tiêu chuẩn ES6+, không phụ thuộc vào các thư viện giao diện cồng kềnh nhằm tối ưu hóa tốc độ tải trang. Tầng trình diễn được phân chia thành 3 phân hệ trực quan tương ứng với các nhóm nghiệp vụ chính: phân hệ Cố vấn AI học tập hội thoại, phân hệ Lập thời khóa biểu tự động và phân hệ Quản lý sổ điểm & Giảng viên. Giao diện tích hợp bộ dựng định dạng Markdown (`Marked.js`) và bộ hiển thị công thức toán học (`KaTeX`) để render văn bản trả lời của AI dưới dạng các bảng biểu chuyên nghiệp và công thức toán học chuẩn mực. Giao diện kết nối với máy chủ qua giao thức HTTP RESTful chuẩn cho các tác vụ nghiệp vụ thông thường và cơ chế Server-Sent Events (SSE) thông qua `Fetch API ReadableStream` để nhận dữ liệu dòng (Streaming) từ mô hình ngôn ngữ lớn theo thời gian thực.
2. **Tầng ứng dụng và logic nghiệp vụ (Application Tier / Backend Engine):** Đóng vai trò hạt nhân xử lý toàn bộ logic tính toán và điều phối luồng dữ liệu, vận hành trên nền tảng framework FastAPI với máy chủ bất đồng bộ ASGI Uvicorn [CITE_IEEE: fastapi_framework]. Tầng này đảm nhận các nhiệm vụ trọng yếu:
   - *Cổng giao tiếp và xác thực yêu cầu:* Thiết lập cơ chế kiểm soát chia sẻ tài nguyên nguồn gốc chéo (`CORSMiddleware`) cho phép kết nối an toàn từ các cổng client cục bộ (`localhost:5500`, `localhost:8000`), gán thư mục mã nguồn giao diện người dùng qua `StaticFiles(directory="frontend", html=True)`.
   - *Hệ thống định tuyến (Routing System):* Phân tách mạch lạc giữa các endpoint cốt lõi tại `app.py` (`/me`, `/schedule`, `/chat`, `/chat/stream`) và bộ định tuyến chuyên biệt về điểm số tại `routers/grade_router.py` (`/api/grades`, `/api/target-exam-score`, `/api/teacher/classes`, `/api/teacher/grades/update`). Mọi yêu cầu đầu vào và dữ liệu đầu ra đều được kiểm tra nghiêm ngặt bằng các lược đồ Pydantic schemas kế thừa từ `models/schemas.py`.
   - *Các khối xử lý nghiệp vụ độc lập (Core Engines):* Bao gồm khối thuật toán xếp lịch `scheduler.py` thực thi giải thuật Backtracking có cắt tỉa; khối quy tắc học vụ `academic_rules.py` phụ trách lọc môn học theo tiên quyết và phân cấp ưu tiên 3 mức; khối tính toán điểm `grade_calculator.py` hiện thực hóa quy chế tính điểm theo Điều 21 và suy diễn điểm thi TP3; khối truy xuất quy chế `regulation_service.py` xử lý tìm kiếm văn bản dựa trên TF-IDF kết hợp giải thuật đa dạng hóa MMR; và khối điều phối tác tử `agent_service.py` hiện thực hóa mô hình ReAct Agent kết nối với dịch vụ đám mây Google Gemini qua SDK chính thức `google-genai` [CITE_IEEE: google_genai_sdk].
3. **Tầng dữ liệu và cơ chế lưu trữ kép (Data Persistence Tier):** Nhằm giải quyết triệt để rủi ro mất kết nối mạng hoặc gián đoạn dịch vụ cơ sở dữ liệu đám mây, hệ thống triển khai kiến trúc lưu trữ kép (Dual-Store Persistence Architecture). Trong điều kiện vận hành bình thường, hệ thống kết nối và thực hiện các thao tác truy vấn, cập nhật trên cụm cơ sở dữ liệu đám mây MongoDB Atlas thông qua thư viện `pymongo`, lưu trữ dữ liệu dưới dạng tài liệu BSON linh hoạt trên 6 collections chuẩn hóa. Khi kiểm tra kết nối xảy ra lỗi timeout (ngưỡng vượt quá $4.000\text{ ms}$), module quản lý kết nối `services/database.py` sẽ tự động kích hoạt cơ chế chuyển mạch dự phòng (Failover Switch), chuyển toàn bộ luồng đọc/ghi sang kho dữ liệu cục bộ cấu trúc phẳng (Flat Files) gồm các tệp YAML và JSON tại thư mục `data/`.

---

### 3.2.2. Thiết kế hệ thống Cố vấn AI Agent (ReAct Loop và 7 Tools)

Hạt nhân tạo nên năng lực tư vấn học vụ thông minh của hệ thống là tác tử học thuật thông minh (AI Academic Advisor Agent), được thiết kế dựa trên mô hình suy luận và hành động tương tác ReAct (Reasoning and Acting) kết hợp kỹ thuật kích hoạt công cụ tự nhiên (Native Function Calling) của mô hình ngôn ngữ lớn Google Gemini 3.1 Flash Lite [CITE_IEEE: react_agent_yao]. 

Khác biệt hoàn toàn với các mô hình Chatbot truyền thống chỉ dựa vào kiến thức tĩnh được nén trong trọng số mô hình dẫn đến hiện tượng sinh dữ liệu sai lệch (ảo giác AI - Hallucination), Agent Cố vấn trong hệ thống hoạt động như một thực thể điều hướng thông minh. Khi nhận được truy vấn từ sinh viên, mô hình thực hiện chu trình phân tích yêu cầu (Thought), lựa chọn và triệu gọi công cụ nghiệp vụ phù hợp (Action), nạp kết quả thực thi trả về từ mã nguồn hệ thống (Observation), sau đó tổng hợp thông tin để đưa ra lời tư vấn khách quan, chính xác (Final Answer). Toàn bộ chu trình hoạt động của ReAct Agent và cơ chế liên kết với 7 công cụ học vụ được minh họa tại *Hình 3.4*.

```mermaid
flowchart TD
    UserQuery(["Người dùng gửi câu hỏi\n(User Query)"]) --> InjectContext["Personalized Context Injection\n(Nhúng Họ tên, Khóa, GPA, Môn nợ, Môn đang học vào System Prompt)"]
    
    InjectContext --> AgentReason{"Agent phân tích suy luận\n(Gemini 3.1 Flash Lite)\n[ReAct Thought]"}
    
    AgentReason -- "Cần tra cứu hoặc tính toán nghiệp vụ\n[Function Call Request]" --> ToolDispatcher{"Bộ điều phối công cụ\n(Tool Dispatcher)"}
    AgentReason -- "Đủ ngữ cảnh trả lời trực tiếp" --> FormulateAnswer["Tổng hợp lời tư vấn học vụ\n(Tiếng Việt chuẩn mực, Markdown Table, KaTeX)"]

    subgraph ToolRegistry["Danh mục 7 công cụ học vụ cốt lõi (7 Integrated Function Tools)"]
        T1["tool_lookup_curriculum\n(Tra cứu CTĐT K67-K70, môn bắt buộc/tự chọn, tiên quyết)"]
        T2["tool_lookup_equivalent_course\n(Tra cứu môn tương đương/thay thế K68, K69)"]
        T3["tool_search_regulations\n(Truy xuất quy chế đào tạo, cảnh báo học vụ, thang điểm)"]
        T4["tool_generate_schedule\n(Tự động xếp TKB tối ưu theo tín chỉ mục tiêu)"]
        T5["tool_get_student_grades\n(Tra cứu chi tiết sổ điểm cá nhân, môn nợ, GPA 4/10)"]
        T6["tool_calculate_target_exam_score\n(Tính điểm thi cuối kỳ TP3 cần đạt theo mốc chữ)"]
        T7["tool_check_academic_warning\n(Cảnh báo cấm thi TP1 < 5.0, rớt môn TP2 < 4.0, GPA < 1.5)"]
    end

    ToolDispatcher --> T1
    ToolDispatcher --> T2
    ToolDispatcher --> T3
    ToolDispatcher --> T4
    ToolDispatcher --> T5
    ToolDispatcher --> T6
    ToolDispatcher --> T7

    T1 --> ExecEngine["Thực thi Python Function Engine\n(Knowledge Service, Scheduler, Grade Calculator...)"]
    T2 --> ExecEngine
    T3 --> ExecEngine
    T4 --> ExecEngine
    T5 --> ExecEngine
    T6 --> ExecEngine
    T7 --> ExecEngine

    ExecEngine --> ToolObs["Nhận kết quả thực thi (Observation)\n[JSON Response Data]"]
    ToolObs --> AgentReason

    FormulateAnswer --> StreamResponse(["Truyền tải dòng dữ liệu (Streaming SSE)\ntới giao diện sinh viên"])

    classDef procStyle fill:#e3f2fd,stroke:#1565c0,stroke-width:2px,color:#0d47a1;
    classDef toolStyle fill:#f1f8e9,stroke:#558b2f,stroke-width:2px,color:#33691e;
    classDef actionStyle fill:#fff8e1,stroke:#fbc02d,stroke-width:2px,color:#f57f17;

    class UserQuery,InjectContext,FormulateAnswer,StreamResponse procStyle;
    T1,T2,T3,T4,T5,T6,T7,ToolRegistry toolStyle;
    AgentReason,ToolDispatcher,ExecEngine,ToolObs actionStyle;
```
*Hình 3.4. Sơ đồ chu trình hoạt động của ReAct Agent và cơ chế kích hoạt 7 Tools*

Nhằm phục vụ đầy đủ các kịch bản tư vấn học vụ phức tạp, hệ thống thiết kế và tích hợp chặt chẽ danh mục 7 công cụ Function Calling trong `services/agent_service.py`. Mỗi công cụ đều được khai báo kiểu dữ liệu rõ ràng, có chuỗi docstring chi tiết mô tả rõ mục đích nghiệp vụ và ngữ cảnh sử dụng để mô hình ngôn ngữ tự động ánh xạ chính xác câu hỏi của sinh viên sang hàm thực thi tương ứng. Chi tiết đặc tả kỹ thuật của 7 công cụ được trình bày trong **Bảng 3.8**.

**Bảng 3.8. Danh mục 7 công cụ (Function Calling Tools) tích hợp trong Agent Cố vấn**

| Tên công cụ trong mã nguồn | Tham số đầu vào (Parameters) | Chức năng nghiệp vụ học vụ | Nguồn dữ liệu & Module đảm nhiệm |
| :--- | :--- | :--- | :--- |
| `tool_lookup_curriculum` | `cohort` (str), `semester` (Optional[int]), `search_term` (Optional[str]) | Tra cứu tiến trình CTĐT các khóa K67, K68, K69, K70; kiểm tra số tín chỉ, học kỳ mở, học phần tiên quyết và phân loại học phần đặc thù (môn tự chọn thay thế KLTN kỳ 8). | Collection `curriculums` / `services/knowledge_service.py` |
| `tool_lookup_equivalent_course` | `cohort` (str), `query` (str) | Tra cứu danh mục môn học tương đương hoặc học phần thay thế cho sinh viên K68 hoặc K69 khi nợ học phần cũ đã ngừng mở lớp. | Collection `course_equivalents` / `services/knowledge_service.py` |
| `tool_search_regulations` | `query` (str) | Tra cứu các điều khoản trong Quy chế đào tạo đại học và Sổ tay sinh viên của Học viện: điều kiện cảnh báo học tập, buộc thôi học, thang điểm, học bổng, miễn giảm học phí, chuẩn ngoại ngữ. | Collection `regulations` (380 chunks) / `services/regulation_service.py` |
| `tool_generate_schedule` | `student_id` (str), `target_credits` (int), `allow_early` (bool) | Tự động phân tích hồ sơ học tập và triệu gọi giải thuật Backtracking để xếp phương án thời khóa biểu tối ưu cho học kỳ mới dựa trên danh sách lớp mở thực tế. | Collection `opened_courses` / `services/scheduler.py` |
| `tool_get_student_grades` | `student_id` (Optional[str]) | Tra cứu chi tiết toàn bộ hồ sơ bảng điểm học tập cá nhân: điểm thành phần các môn đang học kỳ này (TP1, TP2), danh sách môn đã hoàn thành, môn nợ và điểm GPA tích lũy. | Collection `grades` / `services/data_loader.py` |
| `tool_calculate_target_exam_score` | `course_name_or_code` (str), `target_letter` (Optional[str]), `student_id` (Optional[str]) | Suy diễn và tính toán điểm thi kết thúc học phần (TP3) tối thiểu cần đạt để đạt các mốc điểm chữ mục tiêu ($A, B+, B, C+, C, D$), đánh giá tính khả thi và đưa ra khuyến nghị ôn tập. | Module tính điểm / `services/grade_calculator.py` |
| `tool_check_academic_warning` | `student_id` (Optional[str]) | Quét toàn diện hồ sơ học tập để cảnh báo sớm 3 cấp độ nguy cơ học vụ: nguy cơ cấm thi ($TP1 < 5.0$), nguy cơ trượt môn ($TP2 < 4.0$) và nguy cơ bị cảnh báo học tập tích lũy ($GPA < 1.50$). | Bảng điểm sinh viên / `services/academic_rules.py` |

Bên cạnh cơ chế kích hoạt công cụ tự động, hệ thống thiết kế kỹ thuật **Personalized Context Injection** (Nhúng ngữ cảnh cá nhân hóa) tại hàm `build_student_context_instruction()`. Khi khởi tạo phiên hội thoại mới, hệ thống tự động trích xuất hồ sơ sinh viên đang đăng nhập (bao gồm: Mã SV, Họ tên, Khóa, Ngành học, Học kỳ hiện tại, Tiến độ tích lũy tín chỉ, Điểm trung bình tích lũy GPA hệ 4 và hệ 10, danh sách các môn nợ cần học lại và toàn bộ các môn đang học trong kỳ kèm chi tiết điểm chuyên cần TP1, giữa kỳ TP2) để nhúng trực tiếp vào câu lệnh chỉ thị hệ thống (`SYSTEM_INSTRUCTION`). Giải pháp này mang lại hai lợi ích kỹ thuật đột phá:
- Thứ nhất, Agent có thể giải đáp tức thì các câu hỏi định danh và tổng quan (như *"Điểm GPA của mình hiện tại là bao nhiêu?", "Kỳ này mình đang học mấy môn?"*) mà không cần tiêu tốn tài nguyên gọi API phụ, giảm thời gian phản hồi xuống dưới $1.000\text{ ms}$.
- Thứ hai, Agent luôn nắm rõ danh tính sinh viên để cá nhân hóa lời xưng hô thân mật, tự nhiên theo tên riêng, đồng thời chủ động phát hiện sinh viên có môn học nào đang bị điểm chuyên cần $TP1 < 5.0$ để đưa ra cảnh báo cấm thi ngay trong câu mở đầu mà không cần sinh viên phải hỏi trước.

Để đảm bảo hệ thống vận hành liên tục, không bị gián đoạn khi gặp lỗi giới hạn tần suất gọi API (Rate limit HTTP 429) hoặc quá tải tạm thời từ hạ tầng Google Cloud (HTTP 503 / RESOURCE_EXHAUSTED), module `agent_service.py` thiết lập chuỗi mô hình dự phòng chuyển đổi tự động (Fallback Chain):
$$\text{Chain: } \text{gemini-3.1-flash-lite} \longrightarrow \text{gemini-3.5-flash-lite} \longrightarrow \text{gemini-flash-lite-latest}$$
Khi một yêu cầu gặp lỗi giới hạn hạn ngạch hoặc dịch vụ tạm thời không khả dụng, hệ thống tự động hủy đối tượng phiên hội thoại trong bộ nhớ đệm và chuyển mạch tức thời sang mô hình tiếp theo trong chuỗi mà không làm gián đoạn trải nghiệm của người dùng.

---

### 3.2.3. Thiết kế các biểu đồ tuần tự cho các nghiệp vụ then chốt

Biểu đồ tuần tự (Sequence Diagram) mô tả chi tiết chuỗi tương tác theo thứ tự thời gian giữa các thành phần kiến trúc của hệ thống nhằm hiện thực hóa các kịch bản ca sử dụng cốt lõi. Dưới đây là hai biểu đồ tuần tự thể hiện hai luồng nghiệp vụ phức tạp nhất trong hệ thống.

**a) Luồng nghiệp vụ Xếp thời khóa biểu tự động (Automated Scheduling Sequence Flow)**

Quy trình xếp thời khóa biểu tự động bắt đầu khi sinh viên cấu hình số tín chỉ mục tiêu (ví dụ 18 tín chỉ) và lựa chọn có cho phép học vượt môn kỳ sau hay không, sau đó nhấn nút "Tạo Kế Hoạch Học Tập". Quá trình tương tác giữa giao diện SPA, máy chủ FastAPI, các module tính toán nghiệp vụ và tầng lưu trữ dữ liệu được thể hiện trong *Hình 3.5*.

```mermaid
sequenceDiagram
    autonumber
    actor SV as Sinh viên
    participant UI as Giao diện SPA (Frontend)
    participant API as FastAPI Router (app.py)
    participant AR as Academic Rules (academic_rules.py)
    participant SC as Scheduler Engine (scheduler.py)
    participant DB as Dual-Store DAO (database.py)

    SV->>UI: Thiết lập target_credits = 18, allow_early = True và bấm "Tạo Thời Khóa Biểu"
    UI->>API: Gửi POST /schedule {target_credits: 18, allow_early: true} (Gắn kèm cookie MSSV)
    activate API

    API->>AR: get_candidate_courses(student_id="671234", allow_early=True)
    activate AR
    AR->>DB: Truy vấn hồ sơ sinh viên, CTĐT khóa tương ứng và danh mục môn mở
    DB-->>AR: Trả về danh sách môn nợ, môn kỳ hiện tại, môn kỳ kế tiếp và các lớp mở
    AR->>AR: Kiểm tra điều kiện tiên quyết (prerequisites_satisfied)\nPhân cấp ưu tiên 3 mức (Priority 1: retake, 2: normal, 3: early)
    AR-->>API: Trả về danh sách môn ứng viên hợp lệ (Candidate Courses)
    deactivate AR

    API->>SC: create_schedule(candidates, target_credits=18)
    activate SC
    SC->>SC: Khởi tạo thuật toán Backtracking\nCắt tỉa nhánh vượt trần (current_credits > 25)\nCắt tỉa nhánh trùng lịch (times_conflict)\nKích hoạt Early Exit khi đạt đúng 18 tín chỉ
    SC-->>API: Trả về kết quả phương án thời khóa biểu tối ưu (Schedule Result JSON)
    deactivate SC

    API-->>UI: Phản hồi mã HTTP 200 OK kèm payload thời khóa biểu
    deactivate API

    UI->>SV: Render thời khóa biểu dạng lưới tuần (Weekly Grid)\nHiển thị bảng chi tiết môn học, mã lớp, phòng học, giảng viên và tổng tín chỉ đạt được
```
*Hình 3.5. Biểu đồ tuần tự (Sequence Diagram) luồng xếp thời khóa biểu tự động*

**b) Luồng nghiệp vụ Cố vấn AI hội thoại với Streaming SSE (AI Chat Sequence Flow with Streaming)**

Khi sinh viên đặt câu hỏi cần tra cứu kiến thức học vụ hoặc tính toán điểm thi, giao diện SPA gửi yêu cầu đến endpoint bất đồng bộ `/chat/stream`. Hệ thống thực hiện chu trình ReAct, kích hoạt Function Calling và truyền tải kết quả câu trả lời theo luồng dữ liệu liên tục về trình duyệt. Tiến trình này được mô tả chi tiết tại *Hình 3.6*.

```mermaid
sequenceDiagram
    autonumber
    actor SV as Sinh viên
    participant UI as Giao diện Chatbot (app.js)
    participant API as FastAPI Gateway (/chat/stream)
    participant Agent as Agent Service (agent_service.py)
    participant Tool as Tool Implementation Engine
    participant Gemini as Google Gemini 3.1 Flash Lite API

    SV->>UI: Nhập câu hỏi: "Môn Cơ sở dữ liệu mình cần thi mấy điểm để được A?"
    UI->>API: Gửi POST /chat/stream {message: "...", session_id: "..."}
    activate API
    API->>Agent: chat_agent_stream(message, session_id)
    activate Agent

    Agent->>Agent: Kiểm tra phiên hội thoại trong _SESSIONS\nNạp Personalized Context Injection (Họ tên, điểm TP1, TP2)
    Agent->>Gemini: Gửi prompt câu hỏi kèm khai báo 7 Function Tools
    activate Gemini

    Gemini-->>Agent: Trả về yêu cầu gọi hàm: tool_calculate_target_exam_score(course_name_or_code="Cơ sở dữ liệu", target_letter="A")
    deactivate Gemini

    Agent->>Tool: Thực thi hàm tool_calculate_target_exam_score("Cơ sở dữ liệu", "A")
    activate Tool
    Tool->>Tool: Lấy điểm chuyên cần TP1=8.0, giữa kỳ TP2=7.0\nTính theo công thức Điều 21: Req_TP3 = (8.5 - 0.1*8 - 0.3*7) / 0.6 = 9.33
    Tool-->>Agent: Trả về kết quả JSON: {req_tp3: 9.33, achievable: True, note: "Cần đạt tối thiểu 9.4 điểm thi"}
    deactivate Tool

    Agent->>Gemini: Gửi kết quả Tool Observation trở lại mô hình
    activate Gemini
    Gemini-->>Agent: Sinh luồng phản hồi phân tích (Streaming Chunks)
    deactivate Gemini

    loop Đọc từng khối văn bản (Chunk by Chunk)
        Agent-->>API: yield text_chunk
        API-->>UI: Truyền tải SSE chunk (data: text_chunk)
        UI->>UI: Ghép nối chuỗi ký tự, chuyển đổi Markdown bằng Marked.js\nVẽ công thức tính điểm bằng KaTeX
        UI->>SV: Hiển thị câu trả lời xuất hiện mượt mà từng từ trên giao diện
    end

    deactivate Agent
    deactivate API
```
*Hình 3.6. Biểu đồ tuần tự luồng hội thoại Agent với Personalized Context Injection*

---

## 3.3. Thiết kế cơ sở dữ liệu và cơ chế lưu trữ kép (Dual-Store)

### 3.3.1. Sơ đồ liên kết thực thể (ERD) và chiến lược thiết kế NoSQL

Hệ thống quản lý dữ liệu học vụ của trường đại học có đặc thù là cấu trúc dữ liệu vừa mang tính quan hệ chặt chẽ (như sinh viên thuộc một khóa tuyển sinh, sinh viên đăng ký các lớp học phần, lớp học phần thuộc một môn học cụ thể), vừa mang tính phi cấu trúc hoặc bán cấu trúc với độ biến động cao (như các tài liệu văn bản Quy chế đào tạo dài hàng chục trang được phân cắt thành các đoạn chunk có độ dài khác nhau, hoặc tiến trình chương trình đào tạo của các khóa tuyển sinh khác nhau có cấu trúc nhóm môn tự chọn rất linh hoạt).

Để tối ưu hóa hiệu năng truy vấn, khả năng mở rộng quy mô và sự linh hoạt của mô hình dữ liệu, cơ sở dữ liệu của hệ thống được thiết kế theo mô hình hướng tài liệu NoSQL (Document-oriented Database) trên nền tảng MongoDB Atlas. Chiến lược thiết kế cơ sở dữ liệu NoSQL được áp dụng dựa trên hai nguyên tắc cơ bản:
1. **Chiến lược nhúng tài liệu (Embedded Document Pattern):** Được áp dụng triệt để cho các thực thể có mối quan hệ phụ thuộc hoàn toàn vào thực thể cha và thường xuyên được truy vấn đồng thời cùng nhau. Cụ thể:
   - Trong bảng điểm sinh viên (`grades`), cấu trúc điểm thành phần (`components`) gồm điểm chuyên cần `tp1`, điểm giữa kỳ `tp2` và điểm thi kết thúc học phần `tp3` được nhúng trực tiếp thành các sub-documents lồng nhau bên trong bản ghi điểm học phần, thay vì phải tách ra một bảng điểm thành phần riêng biệt như trong mô hình CSDL quan hệ (RDBMS). Cách thiết kế này cho phép hệ thống chỉ cần đúng 1 thao tác đọc đơn lẻ (single-read query) là đã có thể lấy toàn bộ chi tiết điểm số của học phần để tính toán điểm tổng kết mà không cần thực hiện phép kết nối bảng (JOIN) tốn kém tài nguyên.
   - Trong danh mục lớp mở học kỳ (`opened_courses`), danh sách các lớp học phần con (`classes`) kèm thông tin giảng viên, sĩ số tối đa và lịch học chi tiết (`schedule` gồm thứ, tiết bắt đầu, tiết kết thúc, phòng học) được nhúng trực tiếp trong cấu trúc tài liệu của từng môn học mở lớp.
   - Trong khung chương trình đào tạo (`curriculums`), danh mục các môn học (`courses`) của từng học kỳ cùng điều kiện tiên quyết (`prerequisites`) được nhúng trọn vẹn trong tài liệu đại diện cho khóa tuyển sinh (`cohort`).
2. **Chiến lược tham chiếu tài liệu (Referencing Pattern):** Được áp dụng cho các mối quan hệ đa chiều có kích thước dữ liệu lớn hoặc cần truy cập độc lập từ nhiều phân hệ khác nhau. Cụ thể, bản ghi điểm `grades` liên kết với hồ sơ sinh viên `students` thông qua trường khóa định danh `student_id`, và liên kết với lớp học phần thông qua `class_code`. Điều này cho phép phân hệ Giảng viên có thể truy vấn nhanh chóng toàn bộ sinh viên trong một lớp thông qua chỉ mục `class_code` mà không làm phình to kích thước của tài liệu sinh viên.

Sơ đồ liên kết thực thể và mô hình tài liệu NoSQL giữa 6 collections chính trong cơ sở dữ liệu hệ thống được mô tả chi tiết tại *Hình 3.7*.

```mermaid
erDiagram
    STUDENTS ||--o{ GRADES : "has"
    CURRICULUMS ||--o{ STUDENTS : "belongs_to"
    CURRICULUMS ||--o{ COURSE_EQUIVALENTS : "defines"
    OPENED_COURSES ||--o{ GRADES : "registers"

    STUDENTS {
        string student_id PK "Mã sinh viên (Unique Index)"
        string name "Họ và tên sinh viên"
        string cohort "Khóa sinh viên (K67, K68, K69, K70)"
        string major "Chuyên ngành đào tạo"
        int current_semester "Học kỳ học tập hiện tại (1-8)"
        int passed_credits "Tổng số tín chỉ đã tích lũy thành công"
        float gpa_4 "Điểm trung bình tích lũy hệ 4"
        float gpa_10 "Điểm trung bình tích lũy hệ 10"
    }

    CURRICULUMS {
        string cohort PK "Khóa đào tạo (K67, K68, K69, K70) (Unique Index)"
        string major "Ngành đào tạo (Khoa học dữ liệu và TTNT)"
        int total_credits "Tổng tín chỉ toàn khóa đào tạo (130-150 TC)"
        object courses "Danh mục học phần nhúng (Embedded Map: code -> CourseDoc)"
    }

    COURSE_EQUIVALENTS {
        string cohort PK "Khóa áp dụng quy tắc (K68, K69) (Unique Index)"
        array equivalents "Mảng danh sách các cặp môn tương đương nhúng"
    }

    OPENED_COURSES {
        string semester PK "Học kỳ mở lớp (ví dụ: 2026-2027-1) (Unique Index)"
        object courses "Danh mục các môn mở lớp nhúng kèm mảng classes"
    }

    GRADES {
        ObjectId _id PK "Định danh tài liệu MongoDB"
        string student_id FK "Mã sinh viên (Compound Index: student_id + course_code)"
        string course_code FK "Mã môn học"
        string class_code "Mã lớp học phần (Index phục vụ phân hệ Giảng viên)"
        string course_name "Tên môn học tiếng Việt"
        int credits "Số tín chỉ của học phần"
        object components "Cấu trúc điểm thành phần nhúng (tp1, tp2, tp3)"
        float total_score_10 "Điểm tổng kết học phần hệ 10"
        string letter_grade "Điểm chữ tổng kết (A, B+, B, C+, C, D+, D, F)"
        float gpa_4 "Điểm tổng kết quy đổi sang thang điểm 4"
        string status "Trạng thái (in_progress, completed, failed)"
    }

    REGULATIONS {
        string chunk_id PK "Định danh phân đoạn quy chế (Unique Index)"
        int article_number "Số hiệu Điều trong Quy chế đào tạo (Index)"
        string section "Chương / Phần của quy chế"
        string title "Tiêu đề điều khoản hoặc tên đoạn trích dẫn (Text Index)"
        string content "Nội dung điều khoản chi tiết (Text Index)"
        int char_count "Độ dài ký tự của phân đoạn"
    }
```
*Hình 3.7. Sơ đồ liên kết thực thể và mô hình tài liệu NoSQL (Document Data Model)*

Mô hình ERD trên phản ánh kiến trúc dữ liệu thực tế đang được đồng bộ và lưu trữ trong MongoDB Atlas thông qua script di chuyển dữ liệu `scripts/migrate_to_mongo.py`. Việc phân tách thành 6 collections: `students`, `curriculums`, `course_equivalents`, `opened_courses`, `grades` và `regulations` vừa đảm bảo tính toàn vẹn dữ liệu, vừa cung cấp khả năng tìm kiếm đa chiều (tìm kiếm theo mã sinh viên, theo lớp học phần của giảng viên, hoặc tìm kiếm toàn văn Full-Text Search trên văn bản quy chế) với hiệu năng truy vấn tối ưu.
