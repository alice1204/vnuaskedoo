# PHỤ LỤC: ĐẶC TẢ CHI TIẾT CÁC USE CASE MỞ RỘNG

Tài liệu phụ lục này cung cấp bảng đặc tả chi tiết luồng sự kiện (Main Flow, Alternative Flow, Exception Flow) cho 2 Use Case mở rộng của hệ thống: Use Case UC03 (Tính điểm thi cuối kỳ mục tiêu) và Use Case UC04 (Quản lý sổ điểm điện tử và phân tích phổ điểm lớp học phần).

---

### Bảng PL.4. Đặc tả chi tiết Use Case Tính điểm thi cuối kỳ mục tiêu (UC03)

| Thuộc tính đặc tả | Nội dung chi tiết |
| :--- | :--- |
| **Mã Use Case** | **UC03** |
| **Tên Use Case** | **Tính điểm thi kết thúc học phần mục tiêu (Target Exam Score Estimation)** |
| **Tác nhân (Actor)** | Sinh viên |
| **Mô tả tóm tắt** | Cho phép sinh viên chọn một môn học đang theo học, chọn mức điểm chữ mục tiêu ($A, B^+, B, C^+, C, D$), hệ thống tự động tính toán điểm thi kết thúc học phần ($TP3$) tối thiểu cần đạt dựa trên các điểm thành phần chuyên cần ($TP1$) và kiểm tra giữa kỳ ($TP2$) hiện có. |
| **Điều kiện tiên quyết (Pre-conditions)** | Sinh viên đã đăng nhập và đang có ít nhất một môn học ở trạng thái đang học (`in_progress`) trong học kỳ hiện tại. |
| **Điều kiện kết thúc (Post-conditions)** | Hiển thị điểm thi $TP3$ tối thiểu cần đạt, nhận xét tính khả thi học thuật hoặc thông báo cảnh báo nguy cơ cấm thi nếu $TP1 < 5.0$. |
| **Luồng sự kiện chính (Main Flow)** | 1. Sinh viên chuyển đến tab "Bảng điểm & Dự báo điểm".<br>2. Hệ thống tải danh sách các môn học đang theo học kèm điểm $TP1, TP2$ hiện có.<br>3. Sinh viên chọn môn học cần tính toán và chọn mức điểm chữ mục tiêu (mặc định gợi ý điểm $B$ hoặc $A$).<br>4. Sinh viên nhấn nút "Tính điểm thi cần đạt".<br>5. Hệ thống gửi yêu cầu `POST /api/student/grades/target-score` với body `{course_code, target_letter}`.<br>6. Backend kiểm tra điều kiện cấm thi: nếu $TP1 \ge 5.0$, áp dụng công thức suy diễn $TP3 = \frac{T_{\text{target}} - (w_{TP1} \cdot TP1 + w_{TP2} \cdot TP2)}{w_{TP3}}$.<br>7. Hệ thống làm tròn $TP3$ đến 1 chữ số thập phân và phân loại tính khả thi:<br>&nbsp;&nbsp;&nbsp;&nbsp;- Nếu $TP3 \le 0.0$: Đã chắc chắn đạt mục tiêu kể cả khi thi 0 điểm.<br>&nbsp;&nbsp;&nbsp;&nbsp;- Nếu $0.0 < TP3 \le 10.0$: Hiển thị số điểm chính xác cần đạt kèm lời khuyên ôn tập.<br>&nbsp;&nbsp;&nbsp;&nbsp;- Nếu $TP3 > 10.0$: Thông báo mục tiêu bất khả thi về mặt toán học và gợi ý mức điểm chữ thấp hơn liền kề.<br>8. Giao diện hiển thị kết quả bằng bảng thẻ trực quan kèm thanh tiến trình phần trăm điểm số. |
| **Luồng sự kiện nhánh (Alternative Flows)** | **A1. Môn học chưa có điểm giữa kỳ ($TP2$):** Hệ thống giả định mức điểm $TP2$ kỳ vọng tương đương mức điểm chữ mục tiêu hoặc cho phép sinh viên tự nhập điểm $TP2$ dự kiến trên thanh trượt để tính toán giả lập.<br>**A2. Sinh viên muốn xem bảng điểm mục tiêu cho toàn bộ các mức điểm ($A \rightarrow D$):** Hệ thống kết xuất một bảng so sánh tổng hợp ngưỡng điểm $TP3$ cần đạt cho tất cả các mức điểm chữ để sinh viên dễ dàng định vị mục tiêu. |
| **Luồng ngoại lệ (Exception Flows)** | **E1. Sinh viên bị cấm thi ($TP1 < 5.0$):** Hệ thống phát hiện điểm chuyên cần vi phạm Điều 18, dừng tính toán và hiển thị thông báo cảnh báo màu đỏ: *"Sinh viên không đủ điều kiện dự thi kết thúc học phần do điểm chuyên cần dưới 5.0 (Cấm thi theo Quy chế 1126)"*.<br>**E2. Mã môn học không tồn tại trong danh mục đang học:** Backend trả về mã lỗi HTTP 404, giao diện hiển thị thông báo lỗi và yêu cầu tải lại trang. |

---

### Bảng PL.5. Đặc tả chi tiết Use Case Quản lý sổ điểm và thống kê lớp (UC04)

| Thuộc tính đặc tả | Nội dung chi tiết |
| :--- | :--- |
| **Mã Use Case** | **UC04** |
| **Tên Use Case** | **Quản lý sổ điểm điện tử và phân tích thống kê lớp học phần (Teacher Gradebook Management)** |
| **Tác nhân (Actor)** | Giảng viên |
| **Mô tả tóm tắt** | Cung cấp cho giảng viên giao diện quản lý sổ điểm điện tử theo từng lớp học phần được phân công, cho phép xem danh sách sinh viên, cập nhật trực tiếp điểm thành phần ($TP1, TP2$), tự động phát hiện danh sách sinh viên có nguy cơ cấm thi và phân tích biểu đồ phổ điểm tổng kết của lớp học. |
| **Điều kiện tiên quyết (Pre-conditions)** | Giảng viên đăng nhập thành công vào hệ thống và đã được phân công phụ trách ít nhất một lớp học phần trong học kỳ. |
| **Điều kiện kết thúc (Post-conditions)** | Điểm số được cập nhật đồng thời vào cơ sở dữ liệu MongoDB Atlas và tệp sao lưu cục bộ; biểu đồ phổ điểm và danh sách cảnh báo cấm thi được cập nhật thời gian thực. |
| **Luồng sự kiện chính (Main Flow)** | 1. Giảng viên chuyển đến phân hệ "Dành cho Giảng viên".<br>2. Hệ thống gọi API `GET /api/teacher/classes` để tải danh mục các lớp học phần được phân công giảng dạy.<br>3. Giảng viên chọn một lớp học phần cụ thể từ danh sách.<br>4. Hệ thống gọi API `GET /api/teacher/classes/{class_code}/gradebook` để nạp sổ điểm điện tử toàn bộ sinh viên trong lớp.<br>5. Bảng điểm hiển thị danh sách sinh viên kèm các cột: MSSV, Họ tên, Điểm chuyên cần ($TP1$), Điểm giữa kỳ ($TP2$), Điểm thi ($TP3$), Điểm tổng kết hệ 10, Điểm chữ và Cột cảnh báo trạng thái.<br>6. Giảng viên nhập hoặc chỉnh sửa điểm tại ô tương ứng ($TP1$ hoặc $TP2$) và nhấn nút "Lưu thay đổi".<br>7. Hệ thống gửi yêu cầu `POST /api/teacher/grades/update` với payload `{student_id, course_code, component_key, score}`.<br>8. Backend thực thi kiểm thực dữ liệu ($0.0 \le score \le 10.0$), tính toán lại toàn bộ điểm tổng kết, thực hiện ghi đồng thời vào MongoDB Atlas và `data/grades.yaml`.<br>9. Giao diện nhận phản hồi thành công, tự động cập nhật dòng điểm tương ứng và làm mới biểu đồ phổ điểm phân bố ($A, B^+, B, C^+, C, D+, D, F$). |
| **Luồng sự kiện nhánh (Alternative Flows)** | **A1. Lọc danh sách sinh viên có nguy cơ cấm thi:** Giảng viên nhấn nút "Lọc sinh viên nguy cơ", hệ thống tự động bôi đỏ và hiển thị lên đầu bảng toàn bộ sinh viên có $TP1 < 5.0$ để giảng viên có kế hoạch nhắc nhở trước ngày chốt danh sách thi.<br>**A2. Xuất bảng điểm điện tử:** Giảng viên nhấn "Xuất bảng điểm", hệ thống kết xuất bảng dữ liệu lớp học dưới định dạng bảng in chuẩn của Học viện. |
| **Luồng ngoại lệ (Exception Flows)** | **E1. Nhập điểm không hợp lệ (ngoài khoảng $[0, 10]$):** Hệ thống hiển thị cảnh báo vi phạm ràng buộc tại ô nhập liệu, không gửi yêu cầu API và khôi phục lại giá trị điểm hợp lệ trước đó.<br>**E2. Mất kết nối cơ sở dữ liệu đám mây:** Cơ chế Failover Switch tự động kích hoạt, hệ thống ghi nhận điểm trực tiếp vào tệp `data/grades.yaml`, trả về thông báo cập nhật thành công ở chế độ ngoại tuyến cho giảng viên. |
