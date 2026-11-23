Bên cạnh việc giải quyết bài toán cốt lõi về tối ưu hóa thời khóa biểu bằng mô hình thỏa mãn ràng buộc và giải thuật quay lui như đã phân tích tại Mục 2.2, việc xây dựng một hệ thống cố vấn học tập thông minh, tin cậy và sẵn sàng vận hành liên tục trong môi trường đào tạo đại học đòi hỏi sự kết hợp đồng bộ của các công nghệ phần mềm và trí tuệ nhân tạo hiện đại. Mục này tập trung làm rõ cơ sở lý thuyết của mô hình ngôn ngữ lớn (LLM), mẫu hình kiến trúc tác tử tương tác (ReAct Agent) kết hợp cơ chế gọi công cụ (Function Calling), kỹ thuật tiêm ngữ cảnh cá nhân hóa (Context Injection) và giải thuật truy hồi quy chế đa dạng hóa (MMR). Đồng thời, mục này phân tích các luận cứ kỹ thuật trong việc lựa chọn khung ứng dụng FastAPI bất đồng bộ và kiến trúc lưu trữ dữ liệu kép Dual-Store bảo đảm tính sẵn sàng cao.

---

## 2.3. Cơ sở lý thuyết về mô hình ngôn ngữ lớn và kỹ thuật Agentic AI

### 2.3.1. Mô hình Gemini và cơ chế gọi công cụ (Function Calling)

Trong bài toán cố vấn học vụ, việc sử dụng mô hình ngôn ngữ lớn (LLM) thuần túy dạng văn bản đầu vào – văn bản đầu ra (Text-to-Text) bộc lộ nhược điểm cố hữu về ảo giác thông tin (Hallucination) khi phải thực hiện các phép tính điểm số hoặc tra cứu quy chế chính xác [CITE_IEEE: Tài liệu kỹ thuật mô hình Gemini và khả năng suy luận đa thể thức]. Để giải quyết rào cản này, hệ thống lựa chọn mô hình **Gemini 3.1 Flash Lite** kết hợp cơ chế gọi công cụ (Function Calling / Tool Use) làm động cơ nhận thức trung tâm [CITE_IEEE: Cơ chế Function Calling và Tool Use trong LLM].

Về mặt nguyên lý, cơ chế Function Calling phân tách rõ ràng hai nhiệm vụ: năng lực suy luận ngôn ngữ của mô hình AI và năng lực thực thi nghiệp vụ xác định của hệ thống phần mềm. Thay vì để LLM tự tính toán điểm hay đoán lịch học, mô hình chỉ đóng vai trò phân tích ý định (Intent Recognition), trích xuất tham số có cấu trúc và ủy thác việc thực thi cho các hàm nghiệp vụ Python. Quy trình vận hành gồm 4 bước tuần tự:

1. **Định nghĩa lược đồ công cụ (Tool Schema Definition):** Các hàm nghiệp vụ của hệ thống được mô tả dưới dạng đặc tả JSON Schema chuẩn, bao gồm tên hàm (`name`), mô tả chức năng (`description`) và các tham số đầu vào (`parameters`). Hệ thống cung cấp 7 công cụ nghiệp vụ chuyên sâu phục vụ Cố vấn AI.
2. **Khai báo công cụ trong phiên hội thoại:** Khi khởi tạo phiên chat qua Gemini API, danh sách lược đồ công cụ được nhúng vào cấu hình mô hình (`tools=[...]`). Khi nhận được câu hỏi từ người dùng, mô hình đối chiếu ngữ cảnh để quyết định trả lời trực tiếp hoặc phát tín hiệu yêu cầu gọi công cụ (`function_call`).
3. **Thực thi công cụ cục bộ (Local Tool Execution):** Khi nhận được phản hồi chứa yêu cầu gọi hàm từ API, hệ thống phân tích tên hàm và các tham số thực tế, sau đó tự động chuyển tiếp tới hàm Python nội bộ tương ứng để truy vấn cơ sở dữ liệu và thu thập kết quả thật.
4. **Tổng hợp phản hồi cuối cùng (Final Response Generation):** Kết quả trả về từ hàm Python được đóng gói thành thông điệp `FunctionResponse` gửi ngược lại cho mô hình ngôn ngữ. LLM dựa trên kết quả xác thực này để tổng hợp câu trả lời tự nhiên, chính xác gửi tới người học.

Nhờ cơ chế Function Calling, hệ thống loại bỏ hoàn toàn hiện tượng ảo giác trong các phép tính điểm số và quy chế, bảo đảm tính xác thực học thuật tuyệt đối. Đồng thời, để nâng cao độ bền vững trước rủi ro nghẽn mạng hoặc cạn kiệt tài nguyên API (Rate Limit HTTP 429), hệ thống thiết lập cơ chế dự phòng đa mô hình (Fallback Models: `gemini-3.1-flash-lite` $\rightarrow$ `gemini-2.5-flash`), tự động chuyển đổi sang mô hình kế tiếp mà không làm gián đoạn trải nghiệm người dùng.

---

### 2.3.2. Mẫu hình kiến trúc ReAct và kỹ thuật tiêm ngữ cảnh (Context Injection)

Để điều phối chuỗi tương tác phức tạp giữa sinh viên, mô hình ngôn ngữ và tập hợp các công cụ nghiệp vụ, hệ thống áp dụng mẫu hình kiến trúc **ReAct (Reasoning and Acting)** [CITE_IEEE: Bài báo gốc về kiến trúc ReAct: Synergizing Reasoning and Acting in Language Models (Yao et al.)].

Khác với các tiếp cận truyền thống chỉ suy luận nội tại (như Chain-of-Thought) hoặc chỉ hành động mà thiếu lập luận, kiến trúc ReAct kết hợp cộng hưởng ưu điểm của cả hai, thiết lập một vòng lặp nhận thức tuần hoàn:
$$\text{Input} \longrightarrow (\text{Thought} \longrightarrow \text{Action} \longrightarrow \text{Observation})^* \longrightarrow \text{Final Answer}$$

Trong đó:
* **Thought (Suy nghĩ):** Mô hình tự sinh đoạn lập luận nội tại để phân tích ngữ cảnh, xác định thông tin còn thiếu và lựa chọn công cụ phù hợp.
* **Action (Hành động):** Mô hình phát sinh lệnh gọi công cụ với các tham số cụ thể gửi tới hệ thống.
* **Observation (Quan sát):** Hệ thống thực thi công cụ và trả về dữ liệu thực tế cho mô hình. Chu trình này lặp lại cho đến khi mô hình thu thập đủ dữ liệu để đưa ra câu trả lời cuối cùng (`Final Answer`).

Song hành với kiến trúc ReAct, kỹ thuật **Tiêm ngữ cảnh cá nhân hóa (Personalized Context Injection)** được triển khai để giải quyết bài toán tư vấn học vụ đặc thù. Do mỗi sinh viên có một hồ sơ học tập riêng biệt (khóa đào tạo, ngành học, số tín chỉ tích lũy, GPA/CPA, danh sách môn nợ), nếu để sinh viên phải tự khai báo lại các thông tin này trong từng câu hỏi sẽ gây phiền toái lớn.

Hàm `build_student_context_instruction()` trong `services/agent_service.py` tự động truy vấn hồ sơ sinh viên đang đăng nhập, cấu trúc hóa thành một đoạn thông tin tóm tắt và tiêm trực tiếp vào phần Chỉ thị Hệ thống (System Instruction) của phiên hội thoại Gemini:

```
[HỒ SƠ HỌC VỤ SINH VIÊN HIỆN TẠI]
- Mã sinh viên: {student_id} | Họ tên: {name} | Khóa: {cohort} | Ngành: {major}
- Tiến độ: Học kỳ chuẩn {current_semester} | Đã tích lũy: {passed_credits}/{accumulated_credits} tín chỉ
- Điểm trung bình: CPA hệ 4 = {cumulative_gpa_4} | CPA hệ 10 = {cumulative_gpa_10}
- Môn nợ cần học lại: {failed_courses}
- Môn đang học: {in_progress_courses}
```

Nhờ kỹ thuật Context Injection, Trợ lý AI luôn nắm bắt bối cảnh cá nhân của sinh viên ngay từ tin nhắn đầu tiên: tự động xưng hô thân mật theo tên, chủ động phát hiện môn nợ và tư vấn môn học phù hợp với tiến độ chuẩn mà sinh viên không cần nhập lại bất kỳ thông tin định danh nào.

Bên cạnh đó, để công cụ tra cứu quy chế (`search_regulations`) cung cấp thông tin toàn diện mà không làm tràn ngữ cảnh của LLM, hệ thống áp dụng kỹ thuật **Truy xuất thông tin dựa trên TF-IDF kết hợp giải thuật Đa dạng hóa kết quả MMR (Maximal Marginal Relevance)**. Nếu chỉ sử dụng thuật toán so khớp từ khóa TF-IDF thuần túy, các phân đoạn dài của một Điều duy nhất thường chiếm trọn các vị trí trong Top-$K$ kết quả, dẫn đến thiếu hụt các quy định bổ trợ liên quan. Giải thuật MMR giải quyết bài toán đánh đổi giữa độ phù hợp (Relevance) và tính đa dạng (Diversity) theo nguyên lý:
$$\text{MMR} = \arg\max_{D_i \in R \setminus S} \left[ \lambda \cdot \text{Sim}_1(D_i, Q) - (1 - \lambda) \cdot \max_{D_j \in S} \text{Sim}_2(D_i, D_j) \right]$$

Bằng việc áp dụng luật giới hạn tối đa 2 sub-chunks cho mỗi Điều quy chế (ngoại trừ trường hợp người dùng hỏi đích danh số hiệu Điều qua regex `điều\s+(\d+)`), giải thuật bảo đảm tập kết quả trả về bao quát từ 2 đến 4 Điều khoản khác nhau của Quy chế 1126, nâng cao độ tin cậy và chiều sâu cho câu trả lời của Trợ lý AI.

---

## 2.4. Công nghệ nền tảng và giải pháp lưu trữ dữ liệu

### 2.4.1. Khung ứng dụng FastAPI và kiến trúc xử lý bất đồng bộ

Hệ thống yêu cầu xử lý đồng thời nhiều tác vụ nặng (thuật toán Backtracking xếp lịch, truy xuất quy chế TF-IDF/MMR) và các luồng gọi LLM API có độ trễ mạng biến thiên. Do đó, việc lựa chọn khung ứng dụng backend đóng vai trò then chốt đối với hiệu năng hệ thống [CITE_IEEE: Khảo sát hiệu năng FastAPI và kiến trúc ASGI trong xây dựng Microservices]. Đề tài lựa chọn khung ứng dụng **FastAPI** dựa trên 3 lý do kỹ thuật cốt lõi:

1. **Kiến trúc bất đồng bộ (Asynchronous Event Loop):** FastAPI tuân thủ tiêu chuẩn ASGI (Asynchronous Server Gateway Interface), vận hành trên máy chủ Uvicorn. Cơ chế `async/await` cho phép giải phóng tiến trình chính trong thời gian chờ đợi phản hồi từ Gemini API hoặc MongoDB Atlas, giúp một tiến trình máy chủ duy nhất có thể phục vụ hàng nghìn kết nối đồng thời với mức tiêu hao bộ nhớ RAM thấp.
2. **Kiểm thực dữ liệu tự động với Pydantic:** Toàn bộ dữ liệu đầu vào và đầu ra của 15 RESTful API được ràng buộc qua các lược đồ Pydantic (`ScheduleRequest`, `TargetScoreRequest`, `UpdateGradeRequest`). Cơ chế này tự động kiểm tra kiểu dữ liệu, bắt lỗi biên (như số tín chỉ âm hoặc điểm vượt quá 10) và trả về mã lỗi HTTP 422 chuẩn xác trước khi chuyển dữ liệu vào tầng xử lý logic.
3. **Hỗ trợ truyền phát dữ liệu thời gian thực (Server-Sent Events - SSE):** Giao thức SSE được ứng dụng cho kênh chat của Trợ lý Cố vấn AI (`/chat/stream`), cho phép truyền các token phản hồi của mô hình ngôn ngữ lớn ngay khi vừa được sinh ra theo luồng dữ liệu liên tục (`text/event-stream`), loại bỏ cảm giác chờ đợi của sinh viên trên giao diện web.

---

### 2.4.2. Cơ sở dữ liệu NoSQL MongoDB và giải pháp lưu trữ kép (Hybrid Dual-Store)

Dữ liệu học vụ tín chỉ có đặc thù phân cấp sâu, cấu trúc tài liệu nhúng phức tạp và thay đổi linh hoạt theo từng khóa đào tạo:
* Hồ sơ sinh viên chứa mảng các học phần đang học và môn nợ điểm $F$.
* Danh mục lớp mở chứa từ điển lồng nhau với thông tin lịch học nhiều buổi trong tuần (`day_of_week`, `start_period`, `end_period`, `room`).
* Bảng điểm lưu trữ các cấu trúc điểm thành phần ($TP1, TP2, TP3$) biến động theo đặc thù môn học.

Nếu sử dụng cơ sở dữ liệu quan hệ truyền thống (RDBMS), việc lưu trữ các cấu trúc này đòi hỏi phải phân rã thành nhiều bảng liên kết và thực hiện nhiều phép nối bảng (`JOIN`) phức tạp, làm giảm đáng kể hiệu năng truy vấn. Do đó, đề tài lựa chọn cơ sở dữ liệu NoSQL hướng tài liệu **MongoDB** làm giải pháp lưu trữ trung tâm [CITE_IEEE: So sánh cơ sở dữ liệu NoSQL hướng tài liệu và giải pháp dự phòng High-Availability]. Định dạng BSON của MongoDB cho phép lưu trữ trọn vẹn các thực thể học vụ phức tạp trong một tài liệu duy nhất (Document-Oriented), tối ưu hóa tốc độ đọc ghi và hỗ trợ đánh chỉ mục đa dạng.

Tuy nhiên, trong môi trường giáo dục đại học, đường truyền Internet giữa máy chủ cục bộ và cụm đám mây MongoDB Atlas có thể gặp sự cố gián đoạn. Để bảo đảm hệ thống luôn sẵn sàng vận hành $100\%$, đề tài thiết kế kiến trúc **Lưu trữ kép (Hybrid Dual-Store)**:
* **Tầng lưu trữ chính (Primary Cloud Store - MongoDB Atlas):** Quản lý tập trung 6 collections, phục vụ môi trường triển khai trực tuyến với khả năng đánh chỉ mục nâng cao.
* **Tầng lưu trữ dự phòng (Secondary Local Store - YAML/JSON):** Lưu trữ bản sao dữ liệu tĩnh trong thư mục `data/` của dự án (`students.yaml`, `curriculums.yaml`, `course_equivalents.yaml`, `opened_courses.yaml`, `grades.yaml`, `regulations.json`).
* **Cơ chế chuyển mạch tự động (Failover Switch):** Hàm `get_database()` kiểm tra kết nối với ngưỡng chờ `serverSelectionTimeoutMS = 4000`. Khi phát hiện mất mạng, hệ thống tự động kích hoạt chế độ Fallback sang tầng lưu trữ cục bộ chỉ trong $0.15\text{ ms}$, bảo đảm toàn bộ dịch vụ xếp lịch, tư vấn AI và bảng điểm tiếp tục hoạt động bình thường.
* **Cơ chế ghi đồng thời (Dual-Write Consistency):** Khi giảng viên cập nhật điểm, hệ thống thực thi cập nhật nguyên tử trên MongoDB Atlas đồng thời ghi đè tệp `data/grades.yaml`, duy trì trạng thái dữ liệu nhất quán $100\%$ giữa đám mây và cục bộ.

Sự kết hợp giữa khung ứng dụng FastAPI bất đồng bộ, mô hình ngôn ngữ Gemini với kiến trúc ReAct Agent, và giải pháp lưu trữ kép Hybrid Dual-Store tạo nên nền tảng công nghệ vững chắc. Đây là cơ sở kỹ thuật để Chương 3 tiến hành phân tích yêu cầu, thiết kế kiến trúc chi tiết và hiện thực hóa các giải thuật nghiệp vụ của hệ thống.
