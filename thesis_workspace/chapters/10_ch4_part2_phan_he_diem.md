### 4.2.3. Phân hệ Bảng điểm cá nhân, tính điểm mục tiêu và cảnh báo học vụ

Nghiệp vụ quản lý kết quả học tập và hỗ trợ ra quyết định điểm số đóng vai trò thiết yếu giúp sinh viên chủ động kiểm soát tiến trình đào tạo của bản thân. Phân hệ Bảng điểm cá nhân, tính điểm mục tiêu và cảnh báo học vụ được xây dựng dựa trên nhóm API chuyên biệt tại `routers/grade_router.py`, kết nối trực tiếp với công cụ tính toán điểm số `services/grade_calculator.py` và cơ chế lưu trữ kép của hệ thống.

**a) Tra cứu bảng điểm cá nhân chi tiết và tiến trình tích lũy tín chỉ**

Thông qua endpoint `GET /api/student/grades`, sinh viên có thể tra cứu toàn diện hồ sơ học tập cá nhân. Dữ liệu trả về được phân tách mạch lạc thành 3 nhóm học phần:
- *Danh sách học phần đang học kỳ này (`in_progress_courses`):* Hiển thị đầy đủ các môn học đã đăng ký trong kỳ, cấu trúc điểm thành phần nhúng `components` (gồm điểm chuyên cần $TP1$ trọng số $0.1$, điểm kiểm tra giữa kỳ $TP2$ trọng số $0.3$, và điểm thi kết thúc học phần $TP3$ trọng số $0.6$ đang ở trạng thái chờ thi), kèm trạng thái học phần `in_progress`.
- *Danh sách học phần đã hoàn thành (`completed_courses`):* Liệt kê các môn học sinh viên đã tích lũy thành công (điểm chữ từ $A$ đến $D$), điểm tổng kết hệ 10, điểm hệ 4 và số tín chỉ đạt được.
- *Danh sách học phần bị trượt (`failed_courses`):* Ghi nhận các môn học bị điểm $F$ cần được ưu tiên đưa vào kế hoạch học lại trong học kỳ tiếp theo.
- *Các chỉ số học vụ tổng hợp:* Tự động tính toán tổng số tín chỉ đăng ký (`accumulated_credits`), tổng số tín chỉ tích lũy hợp lệ (`passed_credits`), điểm trung bình chung tích lũy thang điểm 4 (`cumulative_gpa_4`) và thang điểm 10 (`cumulative_gpa_10`).

[HÌNH 4.10 - CẦN CHỤP MÀN HÌNH: Minh chứng API trả về bảng điểm cá nhân chi tiết và GPA tích lũy | Thao tác thực hiện: Sử dụng công cụ Swagger UI (/docs) hoặc Postman gửi yêu cầu GET tới endpoint /api/student/grades (hoặc gắn query student_id=671234) | Thành phần cần thấy rõ trên ảnh: Mã trạng thái HTTP 200 OK, payload JSON trả về cấu trúc StudentGradesSummary chứa thông tin sinh viên Nguyễn Văn A, GPA 4.0 đạt 2.45, 58 tín chỉ tích lũy, mảng in_progress_courses và failed_courses]
*Hình 4.10. Minh chứng API trả về bảng điểm cá nhân chi tiết và GPA tích lũy*

**b) Chức năng suy diễn điểm thi kết thúc học phần TP3 mục tiêu**

Khi sinh viên đã hoàn thành điểm chuyên cần ($TP1$) và điểm giữa kỳ ($TP2$), hệ thống hỗ trợ tính toán điểm thi kết thúc học phần ($TP3$) tối thiểu cần đạt để đạt các mốc điểm chữ mong muốn ($A, B+, B, C+, C, D$) thông qua endpoint `POST /api/student/target-score`.

Thuật toán tại hàm `calculate_required_final_score()` trích xuất các điểm thành phần đã biết, tính tổng điểm quá trình có trọng số ($w_{TP1} \cdot s_{TP1} + w_{TP2} \cdot s_{TP2}$), sau đó áp dụng công thức suy diễn nghịch đảo (Công thức 3.3 đã trình bày tại Mục 3.4.3) để tính toán điểm thi $TP3$ cho từng mốc điểm chữ. Kết quả trả về danh sách toàn bộ các mốc điểm cùng trạng thái khả thi (`is_achievable`):
- Mức điểm $A$ ($Score_{10} \ge 8.5$): Yêu cầu điểm thi $TP3 \ge 9.4$ (Khả thi, kèm khuyến nghị *"Cần ôn tập xuất sắc để đạt điểm cao"*).
- Mức điểm $B+$ ($Score_{10} \ge 8.0$): Yêu cầu điểm thi $TP3 \ge 8.5$ (Khả thi).
- Mức điểm $B$ ($Score_{10} \ge 7.0$): Yêu cầu điểm thi $TP3 \ge 6.9$ (Khả thi, nằm trong tầm với).
- Mức điểm $C$ ($Score_{10} \ge 5.5$): Yêu cầu điểm thi $TP3 \ge 4.4$ (Dễ dàng đạt được).
- Mức điểm $D$ ($Score_{10} \ge 4.0$): Yêu cầu điểm thi $TP3 \ge 1.9$ (Chắc chắn qua môn nếu dự thi nghiêm túc).

[HÌNH 4.11 - CẦN CHỤP MÀN HÌNH: Minh chứng tính toán điểm thi kết thúc học phần cần đạt cho từng mốc A, B+, B | Thao tác thực hiện: Gửi yêu cầu POST tới /api/student/target-score với Body JSON {"course_code": "TH02001", "student_id": "671234"} | Thành phần cần thấy rõ trên ảnh: Mã HTTP 200 OK, payload JSON TargetScoreResponse trả về danh sách các mốc điểm chữ từ A đến D, điểm thi cuối kỳ TP3 cần đạt tương ứng (9.4 cho điểm A, 8.5 cho điểm B+, 6.9 cho điểm B) và cờ is_achievable=true]
*Hình 4.11. Minh chứng tính toán điểm thi kết thúc học phần cần đạt cho từng mốc A, B+, B*

**c) Cơ chế quét và cảnh báo sớm nguy cơ học vụ**

Nhằm chủ động phòng ngừa rủi ro bị xử lý học vụ cho sinh viên, endpoint `GET /api/student/academic-warning` thực hiện quét tự động toàn bộ hồ sơ điểm số của sinh viên để phát hiện sớm 3 nhóm nguy cơ tiềm ẩn:
1. *Nguy cơ cấm thi học phần (`attendance_risk` - Mức độ: `danger`):* Phát hiện các môn học có điểm chuyên cần $TP1 < 5.0$. Theo quy định tại Điều 18 Quy chế đào tạo của Học viện, sinh viên không đủ điều kiện dự thi kết thúc học phần và sẽ phải nhận điểm $F$ học phần. Hệ thống lập tức hiển thị thông báo khẩn cấp hướng dẫn sinh viên liên hệ ngay với giảng viên bộ môn để giải trình điểm danh và làm bổ sung bài tập.
2. *Nguy cơ trượt môn (`exam_risk` - Mức độ: `warning`):* Cảnh báo các môn học có điểm giữa kỳ $TP2 < 4.0$. Hệ thống khuyến nghị sinh viên cần tập trung ôn luyện cao độ cho bài thi cuối kỳ để bù đắp điểm số quá trình bị thiếu hụt.
3. *Nguy cơ bị cảnh báo kết quả học tập tích lũy (`gpa_warning` - Mức độ: `danger`):* Kiểm tra điểm trung bình tích lũy $GPA$ hệ 4. Nếu $GPA < 1.50$, hệ thống phát cảnh báo nguy cơ bị Học viện xử lý cảnh báo học tập mức 1 theo quy định tại Điều 22, đồng thời đề xuất giải pháp ưu tiên đăng ký học lại các môn bị điểm $F$ và học cải thiện các môn điểm $D/D+$ để nâng điểm tích lũy.

[HÌNH 4.12 - CẦN CHỤP MÀN HÌNH: Minh chứng cảnh báo sớm nguy cơ cấm thi khi điểm chuyên cần TP1 < 5.0 | Thao tác thực hiện: Gửi yêu cầu GET tới /api/student/academic-warning?student_id=671234 (hoặc kịch bản sinh viên có môn học bị điểm chuyên cần 4.0/10) | Thành phần cần thấy rõ trên ảnh: Payload JSON trả về mảng warnings chứa cảnh báo loại attendance_risk mức độ danger, thông báo rõ nguy cơ bị cấm thi theo Điều 18 Quy chế và lời khuyên khắc phục kịp thời]
*Hình 4.12. Minh chứng cảnh báo sớm nguy cơ cấm thi khi điểm chuyên cần TP1 < 5.0*

---

### 4.2.4. Phân hệ Quản lý lớp học phần và sổ điểm dành cho Giảng viên

Phân hệ Giảng viên được xây dựng nhằm khép kín chu trình quản lý đào tạo, cung cấp công cụ trực quan để cán bộ giảng dạy theo dõi tiến độ điểm số của các lớp học phần được phân công, cập nhật điểm trực tiếp và phân tích chất lượng học tập của sinh viên theo chuẩn quy chế.

**a) Danh sách lớp học phần phân công và ghi nhận ngữ cảnh thử nghiệm**

Khi giảng viên truy cập tab *"Quản Lý Lớp Học (Giảng Viên)"* (`#view-teacher`), giao diện gọi API `GET /api/teacher/classes` để nạp danh sách các lớp học phần do giảng viên phụ trách lên menu thả xuống (`#teacher-class-select`).

Trong bối cảnh hiện tại của đề tài, do Học viện chưa cung cấp cổng lập trình (Open API) xác thực tập trung (SSO/OAuth2) và chưa có cơ sở dữ liệu phân công giảng dạy động, hệ thống sử dụng cấu hình phân công giả lập `TEACHER_ASSIGNMENTS` trong `services/teacher_service.py` làm dữ liệu thử nghiệm. Cụ thể, tài khoản giảng viên mặc định `GV001` được phân công phụ trách 3 lớp học phần:
- Lớp `TH02001_01` (Học phần *Cơ sở dữ liệu* - 3 TC, học kỳ `2024-2025-2`, lịch học $T2(1-3)$, phòng `ND201`).
- Lớp `TH02015_301` (Học phần *Nguyên lý hệ điều hành* - 3 TC, học kỳ `2024-2025-2`, lịch học $T5(1-3)$, phòng `ND102`).
- Lớp `TH01007_03` (Học phần *Xác suất thống kê* - 3 TC, học kỳ `2023-2024-2`, lịch học $T4(4-5)$, phòng `ND305`).

Nghiên cứu này nhận diện đây là một hạn chế kỹ thuật giả lập mang tính khách quan (`[MOCK/INCOMPLETE]`), sẽ được phân tích sâu sắc tại Mục 4.4 và đề xuất giải pháp tích hợp SSO tại Mục 5.2.

**b) Giao diện Sổ điểm điện tử và hàng thẻ thống kê nhanh**

Khi giảng viên chọn một lớp học phần cụ thể, hàm `loadClassGradebook()` trong `frontend/app.js` thực hiện tải đồng thời dữ liệu sổ điểm qua `GET /api/teacher/classes/{class_code}/grades` và dữ liệu thống kê qua `GET /api/teacher/classes/{class_code}/stats`.

Giao diện hiển thị trực quan các thành phần:
- *Hàng thẻ thống kê nhanh (`#teacher-stats-grid`):* Gồm 4 chỉ số tổng quan: Sĩ số sinh viên của lớp, Điểm trung bình lớp hiện tại, Tỷ lệ sinh viên đạt học phần (qua môn), và Số lượng sinh viên đang có nguy cơ cấm thi hoặc rớt môn.
- *Bảng sổ điểm điện tử (`#gradebook-tbody`):* Hiển thị danh sách sinh viên theo thứ tự Mã SV, Họ và tên, Khóa/Ngành, các cột điểm thành phần ($TP1, TP2, TP3$), điểm tổng kết hệ 10 và huy hiệu điểm chữ có màu sắc phân biệt trực quan thông qua hàm `getGradeBadgeHtml()`: điểm $A$ (xanh lá), điểm $B+/B$ (xanh dương/ngọc), điểm $C+/C$ (vàng cam), điểm $D+/D$ (cam nhạt), và điểm $F$ (đỏ nổi bật).

[HÌNH 4.13 - CẦN CHỤP MÀN HÌNH: Giao diện Sổ điểm điện tử lớp học phần và hàng thẻ thống kê sĩ số | Thao tác thực hiện: Chuyển sang tab "👨‍🏫 Quản Lý Lớp Học (Giảng Viên)", chọn lớp TH02001_01 - Cơ sở dữ liệu từ dropdown | Thành phần cần thấy rõ trên ảnh: Header thông tin phòng ND201, lịch học T2(1-3), hàng 4 thẻ thống kê (Sĩ số, Điểm TB, Tỷ lệ qua môn, Nguy cơ), và bảng Sổ điểm điện tử liệt kê danh sách sinh viên kèm điểm thành phần]
*Hình 4.13. Giao diện Sổ điểm điện tử lớp học phần và hàng thẻ thống kê sĩ số*

**c) Biểu đồ phân tích phổ điểm chữ và danh sách sinh viên rủi ro**

Ngay phía trên sổ điểm, hệ thống thiết kế khung phân tích học vụ hai cột:
- *Phân tích phổ điểm chữ theo Điều 21 (`#teacher-distribution-chart`):* Hệ thống thống kê số lượng và tỷ lệ phần trăm sinh viên đạt từng thang điểm chữ ($A, B+, B, C+, C, D+, D, F$). Dữ liệu được trực quan hóa thành biểu đồ thanh ngang (CSS Bar Chart) với các vạch màu tương ứng (ví dụ: vạch xanh cho điểm $A, B$, vạch đỏ cho điểm $F$), giúp giảng viên nắm bắt ngay phân bố học lực của lớp học.
- *Danh sách sinh viên cần lưu ý (`#teacher-risk-list`):* Liệt kê đích danh các sinh viên trong lớp có điểm chuyên cần $TP1 < 5.0$ (nguy cơ bị cấm thi) hoặc điểm giữa kỳ $TP2 < 4.0$ kèm thông báo lý do rõ ràng, hỗ trợ giảng viên kịp thời nhắc nhở và đôn đốc sinh viên trước kỳ thi kết thúc học phần.

[HÌNH 4.14 - CẦN CHỤP MÀN HÌNH: Biểu đồ phân tích phổ điểm chữ và danh sách sinh viên có nguy cơ cấm thi | Thao tác thực hiện: Quan sát khu vực teacher-analytics-grid của lớp TH02001_01 | Thành phần cần thấy rõ trên ảnh: Biểu đồ thanh ngang phân bố phổ điểm chữ A, B+, B, C, D, F kèm tỷ lệ % và khung cảnh báo danh sách sinh viên có nguy cơ cấm thi do điểm chuyên cần thấp]
*Hình 4.14. Biểu đồ phân tích phổ điểm chữ và danh sách sinh viên có nguy cơ cấm thi*

**d) Cơ chế cập nhật điểm thành phần và tính toán đồng bộ kép**

Hệ thống cho phép cập nhật điểm đánh giá bộ phận cho sinh viên thông qua endpoint `POST /api/teacher/grades/update`. Khi nhận được yêu cầu cập nhật (ví dụ: giảng viên chấm bổ sung điểm thi cuối kỳ $TP3 = 8.5$ cho sinh viên `671234` môn Cơ sở dữ liệu):
1. Hệ thống kiểm tra tính hợp lệ của điểm số ($0.0 \le Score \le 10.0$).
2. Backend gọi hàm `update_grade_component()`, áp dụng Công thức (3.2) để tự động tính toán lại điểm tổng kết hệ 10 làm tròn ($Score_{10} = 0.1 \times 8.0 + 0.3 \times 7.0 + 0.6 \times 8.5 = 8.0$), quy đổi sang điểm chữ $B+$, điểm thang 4 ($3.5$) và cập nhật trạng thái từ `in_progress` sang `passed`.
3. Bản ghi được cập nhật nguyên tử lên MongoDB Atlas, đồng thời ghi đè tức thời vào tệp `data/grades.yaml` trên ổ cứng cục bộ nhằm đảm bảo tính nhất quán dữ liệu kép (Dual-Store Consistency).

[HÌNH 4.15 - CẦN CHỤP MÀN HÌNH: Minh chứng cập nhật điểm thành phần thành công và tính lại điểm tự động | Thao tác thực hiện: Gửi yêu cầu POST tới /api/teacher/grades/update với Body JSON {"student_id": "671234", "course_code": "TH02001", "component_key": "tp3", "score": 8.5} | Thành phần cần thấy rõ trên ảnh: Mã HTTP 200 OK, thông báo cập nhật thành công, đối tượng dữ liệu data trả về đã được tự động tính lại total_score_10 = 8.0, letter_grade = "B+", gpa_4 = 3.5 và status = "passed"]
*Hình 4.15. Minh chứng cập nhật điểm thành phần thành công và tính lại điểm tự động*

Như vậy, toàn bộ 4 phân hệ chức năng trên giao diện SPA (Cố vấn AI, Xếp thời khóa biểu, Quản lý điểm số cá nhân và Sổ điểm giảng viên) đã được cài đặt hoàn thiện, kết nối đồng bộ với backend và vận hành trơn tru trên môi trường thực tế. Để đánh giá một cách khoa học tính đúng đắn của logic nghiệp vụ và năng lực đáp ứng của các thuật toán cốt lõi, Mục 4.3 tiếp theo sẽ trình bày chi tiết kết quả kiểm thử tự động với bộ 49 test cases Pytest cùng các thực nghiệm đo đạc hiệu năng giải thuật trong điều kiện tải thực tế.
