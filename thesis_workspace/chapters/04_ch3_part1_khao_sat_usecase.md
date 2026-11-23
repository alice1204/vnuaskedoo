# Chương 3: Phân tích, thiết kế và đề xuất giải pháp

Chương 3 trình bày toàn diện quá trình phân tích yêu cầu, thiết kế kiến trúc hệ thống và xây dựng các giải thuật cốt lõi cho hệ sinh thái phần mềm Cố vấn học tập AI và Hỗ trợ xếp thời khóa biểu thông minh tại Khoa Công nghệ thông tin – Học viện Nông nghiệp Việt Nam. Xuất phát từ việc khảo sát thực tế Quy chế đào tạo và nhu cầu của người học, chương này mô hình hóa các luật nghiệp vụ học vụ, đặc tả yêu cầu chức năng và phi chức năng, xây dựng kiến trúc 3 tầng bền vững với cơ chế Dual-Store Fallback, chi tiết hóa cơ sở dữ liệu NoSQL, mô hình hóa 4 thuật toán tối ưu và thiết kế 15 RESTful API endpoints cùng giao diện Single Page Application hiện đại.

---

## 3.1. Phân tích yêu cầu hệ thống và mô hình hóa quy chế đào tạo

### 3.1.1. Khảo sát nghiệp vụ đào tạo tín chỉ và mô hình hóa Quy chế Học viện

Hệ thống đào tạo đại học vận hành theo Quy chế Đào tạo tín chỉ số 2021/QĐ-HVN (sửa đổi, bổ sung theo 742/QĐ-HVN) [CITE_IEEE: Quy chế đào tạo đại học theo học chế tín chỉ Học viện Nông nghiệp Việt Nam]. Để tự động hóa quy trình nghiệp vụ, hệ thống mô hình hóa 5 điều khoản trọng yếu: (1) Điều 13 quy định khối lượng đăng ký [10, 25] tín chỉ trong kỳ chính làm biên ràng buộc cứng; (2) Điều 18 quy định điều kiện dự thi ($TP1 \ge 5.0$, vắng $\le 20\%$), vi phạm sẽ bị cấm thi; (3) Điều 21 chuẩn hóa thang điểm 10, thang điểm chữ và thang điểm 4 theo trọng số 0.1, 0.3, 0.6; (4) Điều 22 quy định ngưỡng CPA cảnh báo học tập theo từng năm; (5) Điều 25 quy định điều kiện xét làm Khóa luận tốt nghiệp ($\ge 115\text{ TC}, CPA \ge 2.50$) hoặc học học phần thay thế.

**Bảng 3.1. Bảng quy chuẩn các điều khoản Quy chế Đào tạo Học viện tích hợp trong hệ thống**

| Điều khoản | Tên điều khoản Quy chế 1126 | Tham số kỹ thuật mô hình hóa | Quy tắc ràng buộc trong hệ thống | Áp dụng trong mã nguồn |
| :---: | :--- | :--- | :--- | :--- |
| **Điều 13** | Đăng ký khối lượng học tập | $MinCredits = 10$, $MaxCredits = 25$ | Cắt tỉa nhánh vượt trần $> 25\text{ TC}$; chặn kiểm thực API trả về mã lỗi HTTP 422 nếu $Credits < 10$ hoặc $> 25$. | `services/scheduler.py`, `models/schemas.py` |
| **Điều 18** | Điều kiện dự thi kết thúc học phần | $TP1_{\text{min}} = 5.0$, $MaxAbsentRatio = 0.20$ | Bắt buộc kiểm tra $TP1 \ge 5.0$; tự động kích hoạt cờ cảnh báo cấm thi và hủy tính toán điểm $TP3$ mục tiêu. | `services/grade_calculator.py`, `services/teacher_service.py` |
| **Điều 21** | Đánh giá học phần và thang điểm | Thang 10, thang chữ, thang 4; trọng số $w = [0.1, 0.3, 0.6]$ | Áp dụng công thức suy diễn tính điểm thi kết thúc học phần $TP3$ tối thiểu cần đạt để đạt mốc điểm chữ mục tiêu. | `services/grade_calculator.py` (hàm `score_to_letter_and_gpa`) |
| **Điều 22** | Cảnh báo kết quả học tập | Ngưỡng CPA cảnh báo: 1.20, 1.40, 1.60, 1.80 | Cố vấn AI chủ động truy xuất CPA, cảnh báo sớm nguy cơ vi phạm và ưu tiên xếp học lại môn nợ. | `services/agent_service.py`, `services/academic_rules.py` |
| **Điều 25** | Khóa luận tốt nghiệp và môn thay thế | Ngưỡng KLTN: Tích lũy $\ge 115\text{ TC}$, $CPA \ge 2.50$ | Cố vấn AI đối soát điều kiện KLTN; đề xuất học phần thay thế tương đương đối với K68–K69. | `services/agent_service.py` (hàm `get_student_summary`) |

Việc mô hình hóa 5 điều khoản quy chế trọng yếu nêu trên tạo tiền đề vững chắc để thiết kế các luật suy diễn trong giải thuật lọc môn học ứng viên, kiểm tra biên đăng ký khối lượng tín chỉ và phát hiện sớm nguy cơ học vụ. Mô hình này đảm bảo toàn bộ các tính toán của hệ thống luôn bám sát khung pháp lý đào tạo của Học viện Nông nghiệp Việt Nam.

Lưu đồ quy trình đăng ký học phần và xét cảnh báo học vụ theo Quy chế Học viện được mô tả trong *Hình 3.1*.

```mermaid
flowchart TD
    Start(["Bắt đầu học kỳ mới"]) --> CheckStudent["Nạp hồ sơ học tập sinh viên\n(Khoa, ngành, CPA, passed_credits)"]
    CheckStudent --> FilterCourses["Lọc danh mục môn học ứng viên\n(Kiểm tra tiên quyết & môn nợ điểm F)"]
    
    FilterCourses --> CheckEarly{"Sinh viên có chọn\nhọc vượt kỳ trên?"}
    CheckEarly -- "Có (allow_early=True)" --> AddEarly["Bổ sung môn mở kỳ trên\nthỏa mãn điều kiện tiên quyết"]
    CheckEarly -- "Không (Mặc định)" --> StdCourses["Chỉ lấy môn đúng kỳ\nvà môn nợ cần học lại"]
    
    AddEarly --> Schedule["Thuật toán Quay lui CSP\nxếp thời khóa biểu không trùng lịch"]
    StdCourses --> Schedule

    Schedule --> CheckCredits{"10 <= Tổng tín chỉ <= 25\n(Thỏa mãn Điều 13)?"}
    CheckCredits -- "Hợp lệ" --> DisplayTKB["Hiển thị TKB tối ưu\ncho sinh viên xác nhận"]
    CheckCredits -- "Không hợp lệ" --> Adjust["Điều chỉnh TargetCredits\nhoặc đổi môn tự chọn"]
    Adjust --> Schedule

    DisplayTKB --> StudyPhase["Quá trình học tập trong kỳ\n(Điểm danh TP1 & Kiểm tra giữa kỳ TP2)"]
    StudyPhase --> EvalExam{"Kiểm tra Điều 18\n(TP1 >= 5.0 và vắng <= 20%)?"}
    
    EvalExam -- "Vi phạm TP1 < 5.0" --> BanExam["CẢNH BÁO CẤM THI\n(Nhận điểm F, bắt buộc học lại)"]
    EvalExam -- "Đủ điều kiện" --> CalcTP3["Dự báo điểm thi TP3 cần đạt\nđể đạt điểm chữ A, B+, B mong muốn"]

    CalcTP3 --> FinalExam["Thi kết thúc học phần & Tính tổng kết T\n(Quy đổi thang 10 -> thang chữ -> thang 4 Điều 21)"]
    FinalExam --> EvalCPA{"CPA sau kỳ < Ngưỡng\n(Điều 22 cảnh báo học tập)?"}
    
    EvalCPA -- "CPA < Ngưỡng" --> Warning["Ghi nhận Cảnh báo học tập\n(Ưu tiên xếp học lại kỳ tới)"]
    EvalCPA -- "CPA >= Ngưỡng" --> PassSemester["Tích lũy tín chỉ thành công"]
    
    BanExam --> NextSem(["Chuyển sang kỳ học kế tiếp"])
    Warning --> NextSem
    PassSemester --> NextSem

    classDef normal fill:#e1f5fe,stroke:#0288d1,stroke-width:2px,color:#01579b;
    classDef warn fill:#ffebee,stroke:#d32f2f,stroke-width:2px,color:#b71c1c;
    classDef check fill:#fff3e0,stroke:#f57c00,stroke-width:2px,color:#e65100;

    class Start,CheckStudent,FilterCourses,AddEarly,StdCourses,Schedule,DisplayTKB,StudyPhase,CalcTP3,FinalExam,PassSemester,NextSem normal;
    class BanExam,Warning warn;
    class CheckEarly,CheckCredits,EvalExam,EvalCPA check;
```
*Hình 3.1. Quy trình đăng ký học phần và xét cảnh báo học vụ theo Quy chế Học viện*

---

### 3.1.2. Đặc tả yêu cầu chức năng cho Sinh viên và Giảng viên

Hệ thống phục vụ hai nhóm tác nhân chính: **Sinh viên** và **Giảng viên**. Sơ đồ phân rã chức năng tổng thể của hệ thống được mô tả trong *Hình 3.2*.

```mermaid
flowchart TD
    System["HỆ THỐNG CỐ VẤN HỌC VỤ & XẾP THỜI KHÓA BIỂU THÔNG MINH"]

    System --> F1["1. PHÂN HỆ XẾP THỜI KHÓA BIỂU TỰ ĐỘNG"]
    System --> F2["2. PHÂN HỆ CỐ VẤN HỌC TẬP AI (REACT AGENT)"]
    System --> F3["3. PHÂN HỆ BẢNG ĐIỂM & DỰ BÁO ĐIỂM THI"]
    System --> F4["4. PHÂN HỆ QUẢN LÝ DÀNH CHO GIẢNG VIÊN"]

    F1 --> F11["Tự động lọc môn ứng viên hợp lệ\n(Bảo đảm điều kiện tiên quyết)"]
    F1 --> F12["Xếp TKB tự động không trùng lịch\n(Thuật toán CSP Backtracking)"]
    F1 --> F13["Tùy chọn số tín chỉ mục tiêu (15-25 TC)\nvà cho phép học vượt kỳ trên"]
    F1 --> F14["Hiển thị TKB trực quan dạng danh sách\nvà dạng lưới lịch học hàng tuần"]

    F2 --> F21["Hội thoại hỏi đáp quy chế đào tạo\n(TF-IDF + MMR Diversity trên 380 chunks)"]
    F2 --> F22["Cá nhân hóa theo hồ sơ sinh viên\n(Personalized Context Injection)"]
    F2 --> F23["Thực thi 7 công cụ nghiệp vụ xác định\n(Function Calling chống ảo giác)"]
    F2 --> F24["Truyền phát câu trả lời thời gian thực\n(Server-Sent Events streaming)"]

    F3 --> F31["Tra cứu kết quả học tập chi tiết\n(Điểm TP1, TP2, TP3, thang 10, chữ, hệ 4)"]
    F3 --> F32["Tính điểm thi kết thúc học phần TP3 cần đạt\n(Theo các mốc điểm chữ mục tiêu)"]
    F3 --> F33["Chủ động cảnh báo nguy cơ cấm thi\n(Phát hiện chuyên cần TP1 < 5.0)"]

    F4 --> F41["Quản lý danh sách lớp học phần phụ trách\n(Theo học kỳ được phân công)"]
    F4 --> F42["Theo dõi sổ điểm điện tử sinh viên trong lớp\n(Cập nhật điểm thành phần trực tiếp)"]
    F4 --> F43["Cơ chế ghi đồng thời nhất quán\n(MongoDB Atlas và local grades.yaml)"]
    F4 --> F44["Phân tích biểu đồ thống kê phổ điểm lớp\n(Phân bố điểm chữ A -> F)"]

    classDef main fill:#e8eaf6,stroke:#3f51b5,stroke-width:2px,color:#1a237e;
    classDef mod fill:#e1f5fe,stroke:#0288d1,stroke-width:2px,color:#01579b;
    classDef sub fill:#f5f5f5,stroke:#9e9e9e,stroke-width:1px,color:#424242;

    class System main;
    class F1,F2,F3,F4 mod;
    class F11,F12,F13,F14,F21,F22,F23,F24,F31,F32,F33,F41,F42,F43,F44 sub;
```
*Hình 3.2. Sơ đồ phân rã chức năng hệ thống (Functional Decomposition Diagram)*

Danh mục 4 Use Case then chốt của hệ thống được tổng hợp trong **Bảng 3.2**.

**Bảng 3.2. Bảng tổng hợp yêu cầu chức năng hệ thống (Use Case Index)**

| Mã UC | Tên Use Case | Tác nhân chính (Actor) | Mô tả tóm tắt chức năng nghiệp vụ | Mức độ ưu tiên |
| :---: | :--- | :--- | :--- | :---: |
| **UC01** | Xếp thời khóa biểu tự động | Sinh viên | Tự động chọn lọc và sắp xếp lịch học tối ưu không xung đột trong dải tín chỉ mục tiêu [$15, 25$]. | Bắt buộc (Cao nhất) |
| **UC02** | Cố vấn học vụ AI hội thoại | Sinh viên | Tư vấn lộ trình học tập, giải đáp quy chế, kiểm tra môn tiên quyết và dự báo điểm thông qua Agentic AI. | Bắt buộc (Cao nhất) |
| **UC03** | Tính điểm thi cuối kỳ mục tiêu | Sinh viên | Tính toán điểm thi $TP3$ tối thiểu cần đạt để đạt mốc điểm chữ kỳ vọng ($A, B^+, B, C$) hoặc cảnh báo cấm thi. | Bắt buộc |
| **UC04** | Quản lý sổ điểm và thống kê lớp | Giảng viên | Xem danh sách lớp phụ trách, cập nhật điểm thành phần trực tiếp, phân tích phổ điểm và phát hiện cấm thi. | Bắt buộc |

Dưới đây là bảng đặc tả chi tiết luồng sự kiện cho 2 Use Case cốt lõi quan trọng nhất của hệ thống:

**a) Đặc tả Use Case Xếp thời khóa biểu tự động (UC01)**

**Bảng 3.3. Đặc tả chi tiết Use Case Xếp thời khóa biểu tự động (UC01)**

| Thuộc tính đặc tả | Nội dung chi tiết |
| :--- | :--- |
| **Mã Use Case** | **UC01** |
| **Tên Use Case** | **Xếp thời khóa biểu học kỳ tự động (Automatic Schedule Generation)** |
| **Tác nhân (Actor)** | Sinh viên |
| **Mô tả tóm tắt** | Sinh viên chọn số tín chỉ mục tiêu (15–25 TC) và tùy chọn cho phép học vượt; hệ thống tự động lọc môn ứng viên hợp lệ và chạy giải thuật CSP Backtracking để xếp lịch học tối ưu không xung đột. |
| **Tiền điều kiện (Pre-conditions)** | Sinh viên đã đăng nhập; hệ thống đã nạp đầy đủ danh mục lớp mở học kỳ hiện tại (`opened_courses`). |
| **Hậu điều kiện (Post-conditions)** | Hiển thị phương án thời khóa biểu tối ưu dạng danh sách và dạng lưới tuần trực quan. |
| **Luồng sự kiện chính (Main Flow)** | 1. Sinh viên truy cập phân hệ "Xếp thời khóa biểu", cấu hình số tín chỉ ($15 \le TargetCredits \le 25$) và cờ học vượt.<br>2. Sinh viên nhấn "Tạo thời khóa biểu", gửi yêu cầu `POST /schedule`.<br>3. Backend lọc môn ứng viên hợp lệ (`candidate_courses`), sắp xếp ưu tiên và chạy giải thuật CSP Backtracking.<br>4. Hệ thống trả về phương án lớp học phần tối ưu đạt số tín chỉ mục tiêu.<br>5. Giao diện hiển thị đồng thời dạng danh sách và dạng lưới tuần trực quan. |
| **Luồng nhánh (Alternative Flows)** | **A1. Không tìm thấy phương án đạt đúng số tín chỉ:** Thuật toán chọn phương án dự phòng tốt nhất có số tín chỉ gần nhất không vượt quá trần quy chế và hiển thị thông báo giải thích.<br>**A2. Bật tùy chọn học vượt:** Hệ thống tự động bổ sung các môn mở kỳ trên đã thỏa mãn tiên quyết vào tập ứng viên. |
| **Luồng ngoại lệ (Exception Flows)** | **E1. Số tín chỉ ngoài dải quy định ($< 10$ hoặc $> 25$):** Backend trả về mã lỗi HTTP 422, giao diện hiển thị cảnh báo vi phạm Điều 13.<br>**E2. Sinh viên không còn môn học hợp lệ:** Hệ thống hiển thị thông báo đã hoàn thành toàn bộ chương trình đào tạo. |

---

**b) Đặc tả Use Case Cố vấn học vụ AI hội thoại (UC02)**

**Bảng 3.4. Đặc tả chi tiết Use Case Cố vấn học vụ AI hội thoại (UC02)**

| Thuộc tính đặc tả | Nội dung chi tiết |
| :--- | :--- |
| **Mã Use Case** | **UC02** |
| **Tên Use Case** | **Cố vấn học tập AI tương tác tự nhiên (Conversational AI Academic Advising)** |
| **Tác nhân (Actor)** | Sinh viên |
| **Mô tả tóm tắt** | Cung cấp kênh hội thoại tự nhiên hỗ trợ sinh viên tra cứu quy chế, tư vấn môn học, kiểm tra điều kiện tiên quyết và tính điểm số cá nhân hóa thông qua ReAct Agent có khả năng gọi công cụ. |
| **Tiền điều kiện (Pre-conditions)** | Sinh viên đã đăng nhập; dịch vụ Gemini API và cơ sở dữ liệu học vụ đang hoạt động bình thường. |
| **Hậu điều kiện (Post-conditions)** | Câu trả lời được truyền phát thời gian thực (SSE), hiển thị công thức toán KaTeX và bảng biểu định dạng Markdown. |
| **Luồng sự kiện chính (Main Flow)** | 1. Sinh viên mở giao diện "Trợ lý Cố vấn AI", hệ thống nạp Context Injection vào System Instruction.<br>2. Sinh viên nhập câu hỏi tự nhiên, giao diện gửi yêu cầu streaming `POST /chat/stream`.<br>3. Backend kích hoạt ReAct Loop: Gemini phân tích ý định và phát lệnh gọi công cụ phù hợp trong 7 công cụ nghiệp vụ.<br>4. Hệ thống thực thi hàm Python nội bộ, trả kết quả `FunctionResponse` để LLM tổng hợp câu trả lời.<br>5. Giao diện nhận luồng dữ liệu SSE và kết xuất thời gian thực văn bản Markdown kèm KaTeX. |
| **Luồng nhánh (Alternative Flows)** | **A1. Sinh viên hỏi câu hỏi thông thường không cần gọi công cụ:** Gemini trả lời trực tiếp mà không kích hoạt gọi hàm.<br>**A2. Gặp lỗi giới hạn tài nguyên API (HTTP 429):** Hệ thống kích hoạt cơ chế chuyển mạch Fallback sang mô hình kế tiếp. |
| **Luồng ngoại lệ (Exception Flows)** | **E1. Mất kết nối Internet:** Giao diện hiển thị thông báo lỗi mạng và hướng dẫn sinh viên thử lại sau 15 giây. |

---

**c) Tóm lược luồng nghiệp vụ của Use Case UC03 và UC04:**

- **Use Case UC03 (Tính điểm thi cuối kỳ mục tiêu):** Cho phép sinh viên chọn học phần đang theo học và mốc điểm chữ kỳ vọng ($A, B^+, B, C$). Hệ thống kiểm tra điều kiện dự thi theo Điều 18: nếu điểm chuyên cần $TP1 \ge 5.0$, áp dụng công thức toán học tính điểm thi $TP3$ tối thiểu cần đạt; nếu $TP1 < 5.0$, hệ thống lập tức hiển thị thông báo cảnh báo nguy cơ cấm thi. *(Đặc tả chi tiết luồng sự kiện xem tại Phụ lục – Bảng PL.4)*.
- **Use Case UC04 (Quản lý sổ điểm điện tử và phân tích lớp học phần):** Cho phép giảng viên xem danh mục lớp phụ trách, theo dõi sổ điểm điện tử, cập nhật điểm chuyên cần và giữa kỳ trực tiếp trên giao diện với cơ chế ghi đồng thời (Dual-Write), tự động lọc sinh viên nguy cơ cấm thi và phân tích biểu đồ phổ điểm tổng kết của lớp học. *(Đặc tả chi tiết luồng sự kiện xem tại Phụ lục – Bảng PL.5)*.

---

### 3.1.3. Đặc tả yêu cầu phi chức năng

Hệ thống đặt ra 6 yêu cầu phi chức năng (Non-Functional Requirements - NFR) cốt lõi tại **Bảng 3.5** nhằm bảo đảm chất lượng phần mềm công nghiệp:

**Bảng 3.5. Bảng yêu cầu phi chức năng của hệ thống**

| Mã NFR | Nhóm yêu cầu | Nội dung đặc tả kỹ thuật chi tiết | Phương pháp kiểm chứng |
| :---: | :--- | :--- | :--- |
| **NFR01** | Hiệu năng xử lý (Performance) | Thuật toán xếp TKB Backtracking hoàn thành dưới $200\text{ ms}$; công cụ tra cứu quy chế TF-IDF/MMR hoàn thành dưới $100\text{ ms}$. | Đo đạc benchmark bằng script Python chuyên dụng tại Mục 4.3. |
| **NFR02** | Tính sẵn sàng (Availability) | Cơ chế Failover Switch tự động kích hoạt chế độ Fallback đọc dữ liệu cục bộ trong dưới $1.0\text{ s}$ khi mất kết nối MongoDB Atlas. | Kiểm thử ngắt kết nối mạng và đo thời gian chuyển mạch tại Mục 4.3. |
| **NFR03** | Tính chính xác (Accuracy) | Giải thuật xếp TKB đảm bảo $100\%$ không trùng lịch; Cố vấn AI tính toán điểm số và tra cứu điều kiện tiên quyết chính xác $100\%$. | Ma trận 49 ca kiểm thử tự động với Pytest tại Mục 4.3. |
| **NFR04** | Trải nghiệm người dùng (Usability) | Giao diện Single Page Application phản hồi mượt mà; hỗ trợ Dark/Light Mode; hiển thị công thức toán KaTeX và bảng điểm rõ nét. | Đánh giá giao diện thực tế và kiểm thử tương tác tại Mục 4.2. |
| **NFR05** | Tính toàn vẹn dữ liệu (Integrity) | Cơ chế ghi đồng thời (Dual-Write) cập nhật song song trên MongoDB Atlas và tệp `grades.yaml`, bảo đảm tính nhất quán dữ liệu $100\%$. | Kiểm thử cập nhật điểm và đối soát dữ liệu hai chiều tại Mục 4.3. |
| **NFR06** | Khả năng mở rộng (Extensibility) | Kiến trúc mã nguồn chia tầng rõ ràng, tách biệt giữa tầng Router, Service, Model và Data Loader; dễ dàng bổ sung công cụ mới cho Agent. | Đánh giá cấu trúc mã nguồn theo chuẩn thiết kế phần mềm tại Mục 3.2. |

Hệ thống các yêu cầu chức năng và phi chức năng trên là căn cứ kỹ thuật để Mục 3.2 tiếp theo tiến hành thiết kế kiến trúc hệ thống 3 tầng, chu trình tương tác ReAct của Trợ lý AI và mô hình dữ liệu thực thể ERD.
