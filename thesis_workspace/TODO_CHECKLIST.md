# BẢNG THEO DÕI TIẾN ĐỘ & CÔNG VIỆC CẦN HOÀN THIỆN (TODO CHECKLIST)

Tài liệu này được sinh tự động bởi `build_thesis.py` nhằm hỗ trợ tác giả hoàn thiện các thành phần thực nghiệm cuối cùng trước khi nộp bản in chính thức.

---

## 1. DANH SÁCH ẢNH CHỤP MÀN HÌNH & BIỂU ĐỒ CẦN BỔ SUNG

> **Hướng dẫn:** Chụp ảnh màn hình thật của hệ thống, lưu đúng tên tệp dưới đây vào thư mục `thesis_workspace/assets/screenshots/`, sau đó chạy lại lệnh `python thesis_workspace/build/build_thesis.py` để hệ thống tự động thay thế ảnh placeholder.

| STT | Mã Hình | Tên tệp cần lưu | Kịch bản thao tác & Thành phần cần thấy rõ | Trạng thái hiện tại |
| :---: | :---: | :--- | :--- | :---: |
| 1 | **HÌNH 4.1** | `hinh_4_1.png` | HÌNH 4.1 - CẦN CHỤP MÀN HÌNH: Giao diện quản lý các collections cơ sở dữ liệu trên MongoDB Atlas \| Thao tác thực hiện: Đăng nhập cổng MongoDB Atlas Cloud, mở mục Database Deployments -> Data Explorer của cơ sở dữ liệu kltn_scheduler \| Thành phần cần thấy rõ trên ảnh: Cây danh mục 6 collections bên trái (students, curriculums, course_equivalents, opened_courses, grades, regulations) và nội dung một tài liệu mẫu | **CHƯA CÓ (Dùng placeholder)** |
| 2 | **HÌNH 4.2** | `hinh_4_2.png` | HÌNH 4.2 - CẦN CHỤP MÀN HÌNH: Giao diện hội thoại Cố vấn AI với gợi ý câu hỏi nhanh (Quick Prompts) \| Thao tác thực hiện: Mở tab "Cố vấn Học vụ AI" ở trạng thái ban đầu chưa chat \| Thành phần cần thấy rõ trên ảnh: Thanh Topbar hiển thị tên sinh viên Nguyễn Văn A, Avatar bot, hàng nút chip gợi ý câu hỏi nhanh (Điểm môn kỳ này, Điểm thi để được A, Nguy cơ cấm thi, Xếp TKB), và lời chào giới thiệu chức năng của bot | **CHƯA CÓ (Dùng placeholder)** |
| 3 | **HÌNH 4.3** | `hinh_4_3.png` | HÌNH 4.3 - CẦN CHỤP MÀN HÌNH: Minh chứng phản hồi Cố vấn AI kích hoạt tool tra cứu CTĐT và môn tương đương \| Thao tác thực hiện: Bấm vào chip "Môn tương đương K68" hoặc nhập tin nhắn "Môn Xác suất thống kê K68 tương đương môn nào của K67?" \| Thành phần cần thấy rõ trên ảnh: Bong bóng tin nhắn người dùng và phản hồi của Agent chỉ rõ môn Xác suất thống kê (TH01007 - 3 TC) tương đương với môn Xác suất thống kê ứng dụng (TH02016 - 3 TC) áp dụng từ năm học 2023-2024 | **CHƯA CÓ (Dùng placeholder)** |
| 4 | **HÌNH 4.4** | `hinh_4_4.png` | HÌNH 4.4 - CẦN CHỤP MÀN HÌNH: Minh chứng phản hồi Cố vấn AI tư vấn điểm thi cuối kỳ bằng bảng Markdown \| Thao tác thực hiện: Nhập câu hỏi "Môn Cơ sở dữ liệu mình muốn được điểm A thì cuối kỳ cần thi mấy điểm?" và bấm Gửi \| Thành phần cần thấy rõ trên ảnh: Câu trả lời của bot chứa bảng Markdown liệt kê các mốc điểm chữ A, B+, B, C, điểm hệ 10 tối thiểu, điểm thi cuối kỳ TP3 cần đạt (ví dụ để được A cần thi 9.4 điểm) và lời khuyên ôn thi thực tế | **CHƯA CÓ (Dùng placeholder)** |
| 5 | **HÌNH 4.5** | `hinh_4_5.png` | HÌNH 4.5 - CẦN CHỤP MÀN HÌNH: Giao diện chế độ Dark Mode của Trợ lý Cố vấn AI \| Thao tác thực hiện: Bấm vào nút chuyển đổi giao diện Dark Mode ở góc thanh Header \| Thành phần cần thấy rõ trên ảnh: Toàn bộ giao diện phân hệ Cố vấn AI hiển thị ở chế độ nền tối (Dark Mode), độ tương phản cao, khung chat và các bong bóng tin nhắn hiển thị sắc nét | **CHƯA CÓ (Dùng placeholder)** |
| 6 | **HÌNH 4.6** | `hinh_4_6.png` | HÌNH 4.6 - CẦN CHỤP MÀN HÌNH: Giao diện tùy chọn số tín chỉ đăng ký và cho phép học vượt \| Thao tác thực hiện: Nhấp chọn tab "Xếp Thời Khóa Biểu", quan sát Bảng điều khiển (Control Panel) bên trái \| Thành phần cần thấy rõ trên ảnh: Ô nhập số tín chỉ mục tiêu (18 tín chỉ), checkbox "Cho phép học trước", nút bấm màu xanh "Tạo thời khóa biểu" và trạng thái chưa có lịch bên phải | **CHƯA CÓ (Dùng placeholder)** |
| 7 | **HÌNH 4.7** | `hinh_4_7.png` | HÌNH 4.7 - CẦN CHỤP MÀN HÌNH: Kết quả xếp thời khóa biểu dạng danh sách kèm nhãn ưu tiên học lại/đúng hạn \| Thao tác thực hiện: Thiết lập 18 tín chỉ, bấm "Tạo thời khóa biểu", xem ở tab "Dạng danh sách" \| Thành phần cần thấy rõ trên ảnh: Huy hiệu "18 tín chỉ", danh sách các môn được chọn kèm mã lớp, phòng học, thời gian và các nhãn badge màu sắc Học lại, Đúng tiến độ, Học trước | **CHƯA CÓ (Dùng placeholder)** |
| 8 | **HÌNH 4.8** | `hinh_4_8.png` | HÌNH 4.8 - CẦN CHỤP MÀN HÌNH: Kết quả xếp thời khóa biểu hiển thị dạng lưới lịch trực quan trong tuần \| Thao tác thực hiện: Sau khi đã tạo thời khóa biểu, bấm vào nút chuyển tab "Lịch trực quan" \| Thành phần cần thấy rõ trên ảnh: Lưới thời khóa biểu trực quan với các cột Thứ Hai đến Thứ Bảy, các khối môn học được sắp xếp gọn gàng, không bị chồng chéo tiết, màu sắc phân biệt rõ ràng | **CHƯA CÓ (Dùng placeholder)** |
| 9 | **HÌNH 4.9** | `hinh_4_9.png` | HÌNH 4.9 - CẦN CHỤP MÀN HÌNH: Tính năng giải thích thời khóa biểu tự động bằng Gemini AI Streaming \| Thao tác thực hiện: Bấm vào nút "Giải thích bằng AI" phía dưới thời khóa biểu vừa tạo \| Thành phần cần thấy rõ trên ảnh: Nút bấm hiển thị trạng thái "AI đang viết nhận xét...", khung màu xanh hiển thị lời phân tích chi tiết của Gemini bằng các gạch đầu dòng Markdown rõ ràng | **CHƯA CÓ (Dùng placeholder)** |
| 10 | **HÌNH 4.10** | `hinh_4_10.png` | HÌNH 4.10 - CẦN CHỤP MÀN HÌNH: Minh chứng API trả về bảng điểm cá nhân chi tiết và GPA tích lũy \| Thao tác thực hiện: Sử dụng công cụ Swagger UI (/docs) hoặc Postman gửi yêu cầu GET tới endpoint /api/student/grades (hoặc gắn query student_id=671234) \| Thành phần cần thấy rõ trên ảnh: Mã trạng thái HTTP 200 OK, payload JSON trả về cấu trúc StudentGradesSummary chứa thông tin sinh viên Nguyễn Văn A, GPA 4.0 đạt 2.45, 58 tín chỉ tích lũy, mảng in_progress_courses và failed_courses | **CHƯA CÓ (Dùng placeholder)** |
| 11 | **HÌNH 4.11** | `hinh_4_11.png` | HÌNH 4.11 - CẦN CHỤP MÀN HÌNH: Minh chứng tính toán điểm thi kết thúc học phần cần đạt cho từng mốc A, B+, B \| Thao tác thực hiện: Gửi yêu cầu POST tới /api/student/target-score với Body JSON {"course_code": "TH02001", "student_id": "671234"} \| Thành phần cần thấy rõ trên ảnh: Mã HTTP 200 OK, payload JSON TargetScoreResponse trả về danh sách các mốc điểm chữ từ A đến D, điểm thi cuối kỳ TP3 cần đạt tương ứng (9.4 cho điểm A, 8.5 cho điểm B+, 6.9 cho điểm B) và cờ is_achievable=true | **CHƯA CÓ (Dùng placeholder)** |
| 12 | **HÌNH 4.12** | `hinh_4_12.png` | HÌNH 4.12 - CẦN CHỤP MÀN HÌNH: Minh chứng cảnh báo sớm nguy cơ cấm thi khi điểm chuyên cần TP1 < 5.0 \| Thao tác thực hiện: Gửi yêu cầu GET tới /api/student/academic-warning?student_id=671234 (hoặc kịch bản sinh viên có môn học bị điểm chuyên cần 4.0/10) \| Thành phần cần thấy rõ trên ảnh: Payload JSON trả về mảng warnings chứa cảnh báo loại attendance_risk mức độ danger, thông báo rõ nguy cơ bị cấm thi theo Điều 18 Quy chế và lời khuyên khắc phục kịp thời | **CHƯA CÓ (Dùng placeholder)** |
| 13 | **HÌNH 4.13** | `hinh_4_13.png` | HÌNH 4.13 - CẦN CHỤP MÀN HÌNH: Giao diện Sổ điểm điện tử lớp học phần và hàng thẻ thống kê sĩ số \| Thao tác thực hiện: Chuyển sang tab "👨‍🏫 Quản Lý Lớp Học (Giảng Viên)", chọn lớp TH02001_01 - Cơ sở dữ liệu từ dropdown \| Thành phần cần thấy rõ trên ảnh: Header thông tin phòng ND201, lịch học T2(1-3), hàng 4 thẻ thống kê (Sĩ số, Điểm TB, Tỷ lệ qua môn, Nguy cơ), và bảng Sổ điểm điện tử liệt kê danh sách sinh viên kèm điểm thành phần | **CHƯA CÓ (Dùng placeholder)** |
| 14 | **HÌNH 4.14** | `hinh_4_14.png` | HÌNH 4.14 - CẦN CHỤP MÀN HÌNH: Biểu đồ phân tích phổ điểm chữ và danh sách sinh viên có nguy cơ cấm thi \| Thao tác thực hiện: Quan sát khu vực teacher-analytics-grid của lớp TH02001_01 \| Thành phần cần thấy rõ trên ảnh: Biểu đồ thanh ngang phân bố phổ điểm chữ A, B+, B, C, D, F kèm tỷ lệ % và khung cảnh báo danh sách sinh viên có nguy cơ cấm thi do điểm chuyên cần thấp | **CHƯA CÓ (Dùng placeholder)** |
| 15 | **HÌNH 4.15** | `hinh_4_15.png` | HÌNH 4.15 - CẦN CHỤP MÀN HÌNH: Minh chứng cập nhật điểm thành phần thành công và tính lại điểm tự động \| Thao tác thực hiện: Gửi yêu cầu POST tới /api/teacher/grades/update với Body JSON {"student_id": "671234", "course_code": "TH02001", "component_key": "tp3", "score": 8.5} \| Thành phần cần thấy rõ trên ảnh: Mã HTTP 200 OK, thông báo cập nhật thành công, đối tượng dữ liệu data trả về đã được tự động tính lại total_score_10 = 8.0, letter_grade = "B+", gpa_4 = 3.5 và status = "passed" | **CHƯA CÓ (Dùng placeholder)** |
| 16 | **HÌNH 4.16** | `hinh_4_16.png` | HÌNH 4.16 - CẦN CHỤP MÀN HÌNH: Kết quả chạy lệnh pytest -v hiển thị 49 passed trên terminal \| Thao tác thực hiện: Mở terminal tại thư mục gốc dự án KLTN, kích hoạt môi trường ảo (.venv) và chạy lệnh pytest -v --durations=0 \| Thành phần cần thấy rõ trên ảnh: Danh sách toàn bộ các test cases hiển thị chữ PASSED màu xanh lá cây và dòng tổng kết cuối cùng: 49 passed, 1 warning in 15.20s | **CHƯA CÓ (Dùng placeholder)** |
| 17 | **HÌNH 4.17** | `hinh_4_17.png` | HÌNH 4.17 - CẦN VẼ BIỂU ĐỒ TỪ BẢNG 4.5: Biểu đồ đường/cột thể hiện thời gian thực thi của thuật toán Backtracking theo số tín chỉ mục tiêu (15 - 25 TC) \| Cột X: Số tín chỉ mục tiêu (15, 18, 20, 22, 25 TC) \| Cột Y: Thời gian xử lý trung bình ms (dao động 0.102 - 14.011 ms) \| Đường phụ: Số tín chỉ thực tế đạt được | **CHƯA CÓ (Dùng placeholder)** |
| 18 | **HÌNH 4.18** | `hinh_4_18.png` | HÌNH 4.18 - CẦN VẼ BIỂU ĐỒ TỪ BẢNG 4.6: Biểu đồ thời gian truy xuất và tính đa dạng hóa của thuật toán TF-IDF/MMR trên 10 câu hỏi thử nghiệm \| Dữ liệu nguồn: Bảng 4.6 với 10 câu hỏi Q01 - Q10 \| Cột biểu đồ: Thời gian thực thi ms (dao động 35.9 - 54.9 ms) kèm đường xu hướng số lượng Điều quy chế độc nhất được bao phủ | **CHƯA CÓ (Dùng placeholder)** |

---

## 2. DANH SÁCH TÀI LIỆU THAM KHẢO IEEE CẦN ĐIỀN (ĐÃ GỘP TRÙNG)

> **Hướng dẫn:** Mở tệp `thesis_workspace/build/references.json`, tìm trường `ieee_text` tương ứng với từng `id` và điền định dạng IEEE chuẩn (Tên tác giả, "Tên bài báo", *Tạp chí/Hội nghị*, Tập, Số, Trang, Năm).

| ID | Vị trí trích dẫn | Chủ đề / Văn bản học thuật cần dẫn nguồn | Trạng thái trong `references.json` |
| :---: | :---: | :--- | :---: |
| 1 | `[1]` | Chuyển đổi số trong giáo dục đại học và tự động hóa học vụ | **CHƯA ĐIỀN** |
| 2 | `[2]` | Ứng dụng AI và hệ thống cố vấn học tập thông minh | **CHƯA ĐIỀN** |
| 3 | `[3]` | Quy chế đào tạo đại học theo hệ thống tín chỉ | **CHƯA ĐIỀN** |
| 4 | `[4]` | Khảo sát các phần mềm xếp thời khóa biểu tại các trường đại học Việt Nam | **CHƯA ĐIỀN** |
| 5 | `[5]` | Ứng dụng chatbot hỗ trợ sinh viên trong nước | **CHƯA ĐIỀN** |
| 6 | `[6]` | Bài toán University Timetabling Problem và tiếp cận CSP | **CHƯA ĐIỀN** |
| 7 | `[7]` | Ứng dụng Large Language Models và Agentic AI trong Academic Advising | **CHƯA ĐIỀN** |
| 8 | `[8]` | Cơ sở lý thuyết Constraint Satisfaction Problems - Russell & Norvig | **CHƯA ĐIỀN** |
| 9 | `[9]` | Kỹ thuật quay lui có cắt tỉa nhánh trong tối ưu hóa tổ hợp | **CHƯA ĐIỀN** |
| 10 | `[10]` | Tài liệu kỹ thuật mô hình Gemini và khả năng suy luận đa thể thức | **CHƯA ĐIỀN** |
| 11 | `[11]` | Cơ chế Function Calling và Tool Use trong LLM | **CHƯA ĐIỀN** |
| 12 | `[12]` | Bài báo gốc về kiến trúc ReAct: Synergizing Reasoning and Acting in Language Models (Yao et al.) | **CHƯA ĐIỀN** |
| 13 | `[13]` | Khảo sát hiệu năng FastAPI và kiến trúc ASGI trong xây dựng Microservices | **CHƯA ĐIỀN** |
| 14 | `[14]` | So sánh cơ sở dữ liệu NoSQL hướng tài liệu và giải pháp dự phòng High-Availability | **CHƯA ĐIỀN** |
| 15 | `[15]` | Quy chế đào tạo đại học theo học chế tín chỉ Học viện Nông nghiệp Việt Nam | **CHƯA ĐIỀN** |
| 16 | `[16]` | google_genai_sdk | **CHƯA ĐIỀN** |
| 17 | `[17]` | carbonell1998use_mmr | **CHƯA ĐIỀN** |
| 18 | `[18]` | fielding2000rest | **CHƯA ĐIỀN** |
| 19 | `[19]` | RFC 6749 The OAuth 2.0 Authorization Framework | **CHƯA ĐIỀN** |
| 20 | `[20]` | Dense Passage Retrieval for Open-Domain Question Answering | **CHƯA ĐIỀN** |

---

## 3. CÁC THẺ CHỜ THÔNG SỐ KHÁC CẦN ĐIỀN HOẶC ĐO THỰC TẾ

| STT | Nội dung thẻ chờ | Vị trí xuất hiện | Hướng dẫn xử lý |
| :---: | :--- | :--- | :--- |
| 1 | `[NGƯỜI DÙNG ĐIỀN CẤU HÌNH MÁY THẬT]` | Bảng 4.1 (Mục 4.1 - Thông số môi trường) | Điền cấu hình phần cứng máy tính thực tế dùng để thử nghiệm (CPU, RAM, Ổ cứng, OS). |
| 2 | `[CẦN ĐO THỰC TẾ VỚI API KEY: ...]` | Cuối Mục 4.3.3 (Chương 4) | Bổ sung số liệu độ trễ mạng trực tuyến Time-To-First-Token của Gemini API khi nghiệm thu có mạng. |
