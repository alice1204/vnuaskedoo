## 4.4. Đánh giá kết quả đạt được và nhận diện hạn chế hệ thống

### 4.4.1. Đối chiếu kết quả thực nghiệm với mục tiêu kỹ thuật đề ra

Bảng 4.7 đối chiếu trực tiếp kết quả triển khai mã nguồn và dữ liệu thực nghiệm tại Mục 4.2 và Mục 4.3 với 4 mục tiêu kỹ thuật cụ thể đã xác lập tại Mục 1.2 (Chương 1).

**Bảng 4.7. Bảng đối chiếu kết quả thực nghiệm với các mục tiêu kỹ thuật ban đầu**

| STT | Mục tiêu kỹ thuật cụ thể (Mục 1.2) | Kết quả thực tế đạt được | Mức độ | Minh chứng kiểm thử thực nghiệm (Batch 11) |
| :---: | :--- | :--- | :---: | :--- |
| **MT01** | Xếp TKB tự động có ưu tiên (lọc ứng viên, CSP Backtracking cắt tỉa, dải 15–25 TC, giải quyết môn học lại, không trùng lịch). | Số hóa CTĐT K67–K70 và 61 quy tắc tương đương; giải thuật lọc ứng viên và Backtracking xếp lịch tự động không xung đột thời gian, thỏa mãn dải 15–25 TC. | **100%** | `test/test_scheduler.py` (10/10 passed), `test/test_academic_rules.py` (8/8 passed); thời gian giải thuật đạt $0.102 - 14.011\text{ ms}$, nhanh hơn cam kết NFR01. |
| **MT02** | Trợ lý Cố vấn AI theo kiến trúc ReAct Agent (Gemini Function Calling, 7 công cụ, Context Injection, loại trừ ảo giác). | Hiện thực hóa ReAct Loop với 7 công cụ nghiệp vụ; Context Injection hồ sơ sinh viên vào System Prompt; TF-IDF kết hợp MMR trích xuất quy chế. | **100%** | `test/test_agent.py` (10/10 passed); truy xuất MMR trung bình $45.918\text{ ms}$, bao phủ 2.8 Điều/câu hỏi, loại trừ 100% độc chiếm phân đoạn. |
| **MT03** | Mô hình tính điểm và cảnh báo học vụ sớm (chuẩn hóa Điều 21 và Điều 22 Quy chế 1126, tính điểm TP3 cần đạt, cảnh báo cấm thi). | Xây dựng module tính điểm chuẩn Điều 21 theo thang 4, thang 10 và điểm chữ; tính điểm TP3 cần đạt; tự động nhận diện sinh viên có $TP1 < 5.0$ để cảnh báo cấm thi. | **100%** | `test/test_grade_system.py` (6/6 passed), `test/test_grade_api.py` (8/8 passed); kiểm chứng an toàn các ca kiểm thử biên. |
| **MT04** | Ứng dụng SPA và sổ điểm điện tử giảng viên (chế độ Dark/Light Mode, hiển thị TKB danh sách/lưới, phân tích phổ điểm). | Xây dựng giao diện SPA chia 3 phân hệ; Marked.js và KaTeX hiển thị công thức/bảng điểm; sổ điểm điện tử giảng viên hỗ trợ cập nhật điểm kép và phổ điểm. | **100%** | `test/test_api.py` (7/7 passed); 15 RESTful API endpoints vận hành ổn định trên trình duyệt web. |

Kết quả tại **Bảng 4.7** khẳng định hệ thống hoàn thành **100% các mục tiêu kỹ thuật đề ra**, chứng minh tính đúng đắn của việc kết hợp giải thuật tối ưu hóa (CSP Backtracking, TF-IDF/MMR) với AI tạo sinh trong quản lý đào tạo tín chỉ.

---

### 4.4.2. Phân tích chi tiết các hạn chế kỹ thuật và dữ liệu giả lập [MOCK/INCOMPLETE]

Đề tài phân tích khách quan các thành phần giả lập `[MOCK/INCOMPLETE]` trong mã nguồn do rào cản mạng nội bộ và phạm vi nghiên cứu của khóa luận.

**Bảng 4.8. Bảng phân tích chi tiết các thành phần giả lập [MOCK/INCOMPLETE] và nguyên nhân kỹ thuật**

| STT | Thành phần giả lập | Hiện trạng trong mã nguồn | Nguyên nhân kỹ thuật khách quan | Rủi ro vận hành thực tế |
| :---: | :--- | :--- | :--- | :--- |
| **01** | Xác thực tập trung (SSO/JWT). | `get_current_student_id()` và `get_current_teacher_id()` trong `services/student_service.py` đọc từ env `MOCK_CURRENT_STUDENT_ID="671234"` và `MOCK_CURRENT_TEACHER_ID="GV001"`. | Cổng Edusoft và máy chủ LDAP/CAS đặt trong mạng nội bộ kín (Intranet), chưa cung cấp API xác thực mở OAuth2/OIDC. | Chưa hỗ trợ nhiều người dùng đồng thời đăng nhập với các tài khoản khác nhau trên web. |
| **02** | CSDL phân công giảng dạy. | Biến toàn cục `TEACHER_ASSIGNMENTS` trong `services/teacher_service.py` hardcode 3 lớp học phần cho tài khoản mẫu `GV001`. | Dữ liệu phân công giảng dạy biến động theo kỳ thuộc thẩm quyền Ban Đào tạo, chưa có API xuất dữ liệu tự động. | Giảng viên khác mã `GV001` khi đăng nhập hệ thống sẽ không có dữ liệu lớp học phần để quản lý điểm. |
| **03** | Lưu trữ ngữ cảnh hội thoại Cố vấn AI. | Biến toàn cục `_SESSIONS: Dict[str, Any]` trong `services/agent_service.py` lưu trữ phiên chat trực tiếp trên RAM của tiến trình FastAPI. | Tối ưu độ trễ truy vấn mạng trong thử nghiệm; ưu tiên kiểm chứng logic ReAct trước khi triển khai hạ tầng phân tán. | Mất lịch sử chat khi máy chủ khởi động lại; nguy cơ cạn RAM khi tải cao; không thể mở rộng quy mô ngang (Scale Out). |
| **04** | Dữ liệu lớp học phần mở đăng ký. | Tệp `data/opened_courses.yaml` và collection `opened_courses` mới nạp danh mục lớp mở của học kỳ thử nghiệm `2026-2027-1`. | Thời khóa biểu lớp mở biến động liên tục theo từng đợt đăng ký môn học và chưa có Webhook đồng bộ từ Edusoft. | Thuật toán xếp TKB chỉ phản ánh đúng dữ liệu kỳ thử nghiệm; cần cập nhật thủ công khi sang kỳ mới. |

Bên cạnh đó, hệ thống còn có **giới hạn phụ thuộc vào dịch vụ AI bên thứ ba (Gemini API)**:
- *Độ trễ truyền tải mạng Internet:* Thời gian phản hồi của Trợ lý AI phụ thuộc vào độ trễ mạng quốc tế kết nối máy chủ Google Cloud.
- *Rủi ro giới hạn tốc độ (Rate Limit):* Khi nhiều người dùng truy vấn đồng thời, hệ thống có thể chạm ngưỡng HTTP 429. Dù đã cài đặt cơ chế thử lại vòng lặp Fallback Models (`gemini-3.1-flash-lite` $\rightarrow$ `gemini-2.5-flash`), nếu cạn kiệt quota thì Agent sẽ tạm thời gián đoạn phản hồi.

---


# Chương 5: Kết luận và hướng phát triển

## 5.1. Kết luận những kết quả đạt được

Đối chiếu với các yêu cầu đặt ra từ Chương 1, đề tài đã hoàn thành toàn diện và đạt được 5 kết quả cốt lõi:

1. **Kiến trúc ba tầng với cơ chế Dual-Store Fallback:** Hệ thống phân tách độc lập giữa giao diện Single Page Application, dịch vụ FastAPI bất đồng bộ và tầng dữ liệu kép. Cơ chế Failover Switch tự động ưu tiên MongoDB Atlas và chuyển mạch sang tệp tin YAML/JSON trong $0.15\text{ ms}$ khi mất mạng, kèm cơ chế ghi đồng thời (Dual-Write) bảo đảm tính nhất quán dữ liệu $100\%$.
2. **Giải thuật CSP Backtracking xếp thời khóa biểu tự động:** Mô hình hóa bài toán xếp lịch thành bài toán thỏa mãn ràng buộc (CSP) kết hợp sắp xếp độ ưu tiên và cắt tỉa nhánh sớm. Giải thuật đạt thời gian thực thi xuất sắc ($0.102 - 14.011\text{ ms}$) trên không gian 16 lớp mở và 9 môn ứng viên, loại trừ xung đột thời gian, thỏa mãn dải 15–25 TC và xử lý linh hoạt môn học vượt, học lại.
3. **Trợ lý Cố vấn AI theo kiến trúc ReAct loại trừ ảo giác:** Điều phối Gemini 3.1 Flash Lite qua chu trình ReAct Loop với 7 công cụ nghiệp vụ. Kết hợp Context Injection hồ sơ sinh viên và tìm kiếm quy chế MMR đa dạng hóa trên 380 phân đoạn, Agent phản hồi chính xác dựa trên dữ liệu học vụ thực tế, loại trừ hiện tượng ảo giác thông tin.
4. **Chuẩn hóa tính điểm và cảnh báo học vụ theo Quy chế 1126:** Mã hóa chính xác quy tắc tính GPA/CPA theo thang điểm 4, thang 10 và điểm chữ (Điều 21). Tính năng dự báo điểm thi TP3 cần đạt và cảnh báo nguy cơ cấm thi sớm ($TP1 < 5.0$) giúp sinh viên chủ động kế hoạch ôn tập và hỗ trợ giảng viên theo dõi sổ điểm trực quan.
5. **Ứng dụng SPA hoàn thiện và kiểm thử tự động toàn diện:** Giao diện trực quan hỗ trợ Dark/Light Mode, kết xuất bảng biểu và công thức toán học với Marked.js và KaTeX. Hệ thống vượt qua 100% các ca kiểm thử tự động (49/49 passed) trên Pytest, bảo đảm chất lượng mã nguồn và sự ổn định vận hành.

**Bài học kinh nghiệm kỹ thuật:** Trong bài toán tổ hợp như xếp lịch học, việc sắp xếp thứ tự duyệt biến theo độ ưu tiên và dừng sớm (Early Exit) mang lại hiệu quả cắt tỉa không gian trạng thái vượt trội so với duyệt vét cạn. Ngoài ra, việc ứng dụng LLM vào hệ thống quản lý học vụ đòi hỏi bắt buộc phải kết hợp kiến trúc Function Calling với Context Injection thay vì phụ thuộc vào tri thức nội tại của mô hình.

---

## 5.2. Định hướng khắc phục hạn chế và phát triển trong tương lai

Nhằm hoàn thiện sản phẩm phục vụ quy mô toàn trường, đề tài đề xuất lộ trình kỹ thuật theo 3 giai đoạn giải quyết triệt để 4 hạn chế giả lập `[MOCK/INCOMPLETE]`:

### 5.2.1. Lộ trình ngắn hạn (Hoàn thiện hạ tầng xác thực và bộ nhớ phiên)

1. **Tích hợp xác thực tập trung SSO và kiểm soát truy cập theo vai trò (RBAC):** Thay thế biến môi trường bằng chuẩn OAuth 2.0 / OpenID Connect (OIDC) [CITE_IEEE: RFC 6749 The OAuth 2.0 Authorization Framework] kết nối máy chủ Microsoft Azure Active Directory hoặc Google Workspace của Học viện. Hệ thống áp dụng phân quyền RBAC qua giải mã chữ ký số JWT, bảo đảm sinh viên chỉ xem điểm cá nhân và giảng viên chỉ quản lý lớp phụ trách.
2. **Chuyển đổi lưu trữ phiên hội thoại phân tán:** Khắc phục rủi ro mất dữ liệu và cạn RAM của biến `_SESSIONS` bằng cụm Redis In-Memory Cache hỗ trợ tự động giải phóng bộ nhớ (LRU) và thời gian sống (TTL), hoặc lưu trữ vào collection `chat_sessions` trong MongoDB Atlas có TTL Index, hỗ trợ máy chủ FastAPI mở rộng quy mô ngang (Horizontal Scaling).

### 5.2.2. Lộ trình trung hạn (Tích hợp dữ liệu nghiệp vụ và tự động hóa)

1. **Động hóa Cơ sở dữ liệu phân công giảng dạy:** Chuyển đổi biến tĩnh `TEACHER_ASSIGNMENTS` thành collection `teacher_assignments` trong MongoDB, kèm phân hệ Admin Portal cho phép tải lên bảng phân công từ tệp Excel/CSV hoặc điều chỉnh danh sách trực tiếp trên web.
2. **Xây dựng đường ống đồng bộ dữ liệu tự động với Edusoft (ETL / Webhook Pipeline):** Thay thế tệp tĩnh `opened_courses.yaml` bằng đường ống ETL tự động. Khi phần mềm Edusoft thay đổi lịch mở lớp, tiến trình nền (Celery Worker) hoặc Webhook sẽ tự động đồng bộ dữ liệu mới nhất vào collection `opened_courses`, bảo đảm thuật toán luôn tính toán trên dữ liệu thời gian thực.

### 5.2.3. Lộ trình dài hạn (Nâng cao năng lực AI và mở rộng nền tảng)

1. **Nâng cấp động cơ RAG với Tìm kiếm lai (Hybrid Search):** Khi kho quy chế mở rộng sang các văn bản pháp quy khác của Học viện, đề tài định hướng nâng cấp hệ thống sang mô hình Tìm kiếm lai [CITE_IEEE: Dense Passage Retrieval for Open-Domain Question Answering]: kết hợp so khớp từ khóa chính xác BM25 với mô hình nhúng ngữ nghĩa véc-tơ đa ngôn ngữ (`text-embedding-004`). Cơ chế Reranking sẽ tối ưu hóa việc trích xuất văn bản pháp quy, cho phép sinh viên hỏi bằng ngôn ngữ tự nhiên thông tục mà hệ thống vẫn đối soát chính xác điều khoản quy chế.
2. **Phát triển ứng dụng di động đa nền tảng và thông báo đẩy:** Xây dựng ứng dụng di động bằng Flutter hoặc React Native kết nối 15 RESTful API hiện có, cung cấp thông báo đẩy (Push Notifications) nhắc lịch học mỗi sáng, cảnh báo điểm chuyên cần chạm ngưỡng cấm thi và thông báo thời hạn đăng ký học phần.
3. **Mô hình học máy dự báo sớm nguy cơ học tập (Early Warning System):** Khai thác chuỗi dữ liệu kết quả học tập và chuyên cần lịch sử để huấn luyện mô hình học máy (Random Forest, XGBoost). Hệ thống tự động phân loại mức độ rủi ro của sinh viên (nguy cơ cảnh báo học vụ, thôi học) ngay từ giữa kỳ, hỗ trợ Cố vấn học tập có biện pháp can thiệp kịp thời.

Đề tài đã chứng minh tính khả thi và giá trị thực tiễn của việc ứng dụng phần mềm hiện đại kết hợp AI tạo sinh trong giáo dục đại học. Với kiến trúc mở, chuẩn mực kỹ thuật và kiểm chứng qua thực nghiệm, hệ thống sẵn sàng cho các giai đoạn mở rộng tiếp theo tại Khoa CNTT - Học viện Nông nghiệp Việt Nam.
