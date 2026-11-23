# PHỤ LỤC: MA TRẬN KỊCH BẢN KIỂM THỬ MỞ RỘNG (PYTEST TEST SUITE)

Tài liệu phụ lục này cung cấp danh sách đặc tả chi tiết các kịch bản kiểm thử tự động mở rộng trong bộ kiểm thử 49 test cases của hệ thống, bao gồm kiểm thử logic học vụ, kiểm thử API và các trường hợp kiểm thử biên.

---

### Bảng PL.6. Danh sách chi tiết các ca kiểm thử mở rộng trong bộ kiểm thử tự động

| Mã Test Case | Tên ca kiểm thử | Module / Endpoint | Dữ liệu đầu vào (Input Payload) | Kết quả kỳ vọng (Expected Output) | Trạng thái |
| :---: | :--- | :--- | :--- | :--- | :---: |
| **TC_API_01** | Kiểm tra chặn tín chỉ dưới ngưỡng sàn ($< 15$) | `app.py`<br>`POST /schedule` | `{"target_credits": 14, "allow_early": true}` | Trả về mã lỗi HTTP 422 Unprocessable Entity; vi phạm ràng buộc `ge=15`. | **PASSED** |
| **TC_API_02** | Kiểm tra chặn tín chỉ vượt ngưỡng trần ($> 25$) | `app.py`<br>`POST /schedule` | `{"target_credits": 26, "allow_early": true}` | Trả về mã lỗi HTTP 422 Unprocessable Entity; từ chối theo Điều 13. | **PASSED** |
| **TC_API_03** | Kiểm tra endpoint tra cứu thông tin sinh viên `/me` | `app.py`<br>`GET /me` | Token / Môi trường sinh viên `671234` | Trả về mã HTTP 200 kèm hồ sơ sinh viên đầy đủ (`name`, `cohort`, `passed_credits`). | **PASSED** |
| **TC_API_04** | Kiểm tra sinh viên không tồn tại trả về lỗi 404 | `app.py`<br>`GET /me` | Thiết lập `MOCK_CURRENT_STUDENT_ID="999999"` | Trả về mã HTTP 404 Not Found kèm thông báo `Student not found`. | **PASSED** |
| **TC_SCHED_01** | Kiểm tra phát hiện xung đột hai buổi học trùng tiết | `services/scheduler.py`<br>`times_conflict()` | Buổi A: `"T2(1-3)"`<br>Buổi B: `"T2(2-4)"` | Trả về `True` do cùng diễn ra Thứ Hai và giao nhau tại tiết 2 và 3. | **PASSED** |
| **TC_SCHED_02** | Kiểm tra hai buổi học khác thứ không xung đột | `services/scheduler.py`<br>`times_conflict()` | Buổi A: `"T2(1-3)"`<br>Buổi B: `"T3(1-3)"` | Trả về `False` do khác thứ trong tuần. | **PASSED** |
| **TC_SCHED_03** | Kiểm tra xếp lịch đạt đúng mục tiêu 18 tín chỉ | `services/scheduler.py`<br>`create_schedule()` | Danh sách ứng viên, `target_credits = 18` | Kích hoạt Early Exit, `success=True`, tổng tín chỉ đạt đúng $18\text{ TC}$. | **PASSED** |
| **TC_SCHED_04** | Kiểm tra không đăng ký trùng môn học | `services/scheduler.py`<br>`create_schedule()` | Nhiều lớp mở của cùng môn `TH02001` | Kết quả lịch học chỉ chứa duy nhất 1 lớp của mỗi môn học phần. | **PASSED** |
| **TC_RULE_01** | Kiểm tra môn nợ điểm F được ưu tiên học lại | `services/academic_rules.py`<br>`get_candidate_courses()` | Sinh viên nợ môn `TH01007` (Xác suất thống kê) | Môn `TH01007` được xếp đầu danh sách ứng viên với `priority=1`, `reason="retake"`. | **PASSED** |
| **TC_RULE_02** | Kiểm tra không cho phép học môn chưa đạt tiên quyết | `services/academic_rules.py`<br>`get_candidate_courses()` | Sinh viên chưa học môn tiên quyết `TH01001` | Môn học phụ thuộc không xuất hiện trong danh mục ứng viên hợp lệ. | **PASSED** |
| **TC_RULE_03** | Kiểm tra bật học vượt bổ sung môn kỳ trên | `services/academic_rules.py`<br>`get_candidate_courses()` | Cấu hình `allow_early = True` | Bổ sung các môn mở kỳ trên đã thỏa mãn điều kiện tiên quyết. | **PASSED** |
| **TC_RULE_04** | Kiểm tra tắt học vượt chỉ lấy môn đúng kỳ | `services/academic_rules.py`<br>`get_candidate_courses()` | Cấu hình `allow_early = False` | Chỉ lấy môn đúng kỳ học chuẩn và môn nợ học lại. | **PASSED** |
| **TC_GRADE_01** | Kiểm tra làm tròn điểm Điều 21 cộng hằng số $\epsilon$ | `services/grade_calculator.py`<br>`calculate_course_grade()` | $TP1=8.5 (0.1), TP2=7.0 (0.3), TP3=9.0 (0.6)$ | Tổng điểm: $0.85 + 2.10 + 5.40 = 8.35 \rightarrow 8.4$ (Điểm $B+$, GPA 3.5). | **PASSED** |
| **TC_GRADE_02** | Kiểm tra tính toán CPA theo thang điểm 4 | `services/grade_calculator.py`<br>`calculate_gpa_cpa()` | Danh sách các môn học hoàn thành | Tính chính xác CPA hệ 4 có trọng số tín chỉ theo Điều 21. | **PASSED** |
| **TC_TARGET_01** | Tính điểm thi cuối kỳ TP3 mục tiêu đạt loại A | `routers/grade_router.py`<br>`POST /api/student/target-score` | `course_code = "TH02001"`, $TP1=8.0, TP2=7.0$, mục tiêu $A$ | Điểm thi $TP3 \ge 9.4$; trạng thái khả thi `is_achievable = True`. | **PASSED** |
| **TC_TARGET_02** | Tính điểm thi mục tiêu bất khả thi | `routers/grade_router.py`<br>`POST /api/student/target-score` | $TP1=5.0, TP2=4.0$, mục tiêu điểm $A$ ($T \ge 8.5$) | Yêu cầu $TP3 > 10.0$; hệ thống báo bất khả thi `is_achievable = False`. | **PASSED** |
| **TC_WARN_01** | Cảnh báo nguy cơ cấm thi khi $TP1 < 5.0$ | `routers/grade_router.py`<br>`GET /api/student/academic-warning` | Sinh viên có môn học có $TP1 = 4.0$ | Trả về cảnh báo cấm thi theo Điều 18, mức độ `danger`. | **PASSED** |
| **TC_TEACHER_01**| Cập nhật điểm thành phần sổ điểm điện tử | `routers/grade_router.py`<br>`POST /api/teacher/grades/update` | Cập nhật điểm $TP1 = 9.0$ cho sinh viên `671234` | Điểm số được ghi đồng thời vào MongoDB Atlas và `data/grades.yaml`. | **PASSED** |
