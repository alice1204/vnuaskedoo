### 3.3.2. Từ điển dữ liệu chi tiết 6 Collections MongoDB

Mục này trình bày từ điển dữ liệu của 6 bộ sưu tập (Collections) trên cơ sở dữ liệu MongoDB Atlas. Bảng 3.9 tổng hợp danh mục 6 collections cùng vai trò và chỉ mục chính tối ưu truy vấn.

**Bảng 3.9. Tổng quan danh mục 6 Collections trong cơ sở dữ liệu MongoDB Atlas**

| STT | Tên Collection | Mục đích lưu trữ nghiệp vụ | Khóa chính / Chỉ mục chính (Indexes) | Số trường | Phân loại dữ liệu |
| :---: | :--- | :--- | :--- | :---: | :--- |
| **01** | `students` | Hồ sơ sinh viên, tiến độ tích lũy, GPA/CPA và môn nợ. | `student_id` (Unique Index) | 12 | Cốt lõi (Core) |
| **02** | `curriculums` | Khung CTĐT 4 khóa K67–K70, cây tiên quyết và số tín chỉ. | `cohort` (Unique Index) | 6 | Phụ trợ (Xem Phụ lục) |
| **03** | `course_equivalents`| Quy tắc môn tương đương và thay thế giữa K68 và K69. | `cohort` (Unique Index) | 5 | Phụ trợ (Xem Phụ lục) |
| **04** | `opened_courses` | Danh mục lớp mở học kỳ, lịch học, phòng học, giảng viên. | `semester` (Unique Index) | 6 | Cốt lõi (Core) |
| **05** | `grades` | Bảng điểm chi tiết ($TP1, TP2, TP3$), điểm chữ, điểm hệ 4. | `(student_id, course_code)` (Compound), `class_code` | 11 | Cốt lõi (Core) |
| **06** | `regulations` | 380 phân đoạn quy chế đào tạo phục vụ TF-IDF và MMR. | `chunk_id` (Unique Index), `article_id` (Index) | 8 | Phụ trợ (Xem Phụ lục) |

Dưới đây là từ điển dữ liệu chi tiết của 3 collections cốt lõi:

**a) Collection hồ sơ sinh viên (`students`)**

Collection `students` lưu trữ thông tin định danh và kết quả học tập tổng hợp của sinh viên. Trường `student_id` được thiết lập làm chỉ mục duy nhất. Cấu trúc chi tiết trình bày trong **Bảng 3.10**.

**Bảng 3.10. Từ điển dữ liệu Collection students**

| Tên trường | Kiểu dữ liệu | Ràng buộc / Chỉ mục | Mô tả ý nghĩa nghiệp vụ |
| :--- | :--- | :--- | :--- |
| `_id` | ObjectId | Khóa chính tự sinh | Định danh nội bộ bản ghi trong MongoDB Atlas. |
| `student_id` | String | Unique Index, Bắt buộc | Mã số sinh viên chính thức (ví dụ: `"671234"`). |
| `name` | String | Bắt buộc | Họ và tên sinh viên (ví dụ: `"Nguyễn Văn A"`). |
| `cohort` | String | Bắt buộc | Khóa đào tạo (`"K67"`, `"K68"`, `"K69"`, `"K70"`). |
| `major` | String | Bắt buộc | Chuyên ngành đào tạo. |
| `current_semester` | Integer | $1 \le \text{val} \le 8$ | Học kỳ học tập theo tiến độ chuẩn hiện tại. |
| `accumulated_credits` | Integer | Mặc định: $0$, $\ge 0$ | Tổng số tín chỉ đã đăng ký học tập tích lũy. |
| `passed_credits` | Integer | Mặc định: $0$, $\ge 0$ | Tổng số tín chỉ đã tích lũy thành công (điểm $\ge D$). |
| `cumulative_gpa_4` | Double | $0.0 \le \text{val} \le 4.0$ | Điểm trung bình chung tích lũy theo thang điểm 4. |
| `cumulative_gpa_10` | Double | $0.0 \le \text{val} \le 10.0$ | Điểm trung bình chung tích lũy theo thang điểm 10. |
| `failed_courses` | Array | Mặc định: `[]` | Danh sách học phần bị điểm $F$ cần học lại. |
| `in_progress_courses`| Array | Mặc định: `[]` | Danh sách học phần đang theo học trong học kỳ hiện tại. |

---

**b) Collection chương trình đào tạo (`curriculums`) và môn học tương đương (`course_equivalents`)**

- Collection `curriculums` lưu trữ khung chương trình đào tạo 4 khóa K67–K70 (môn học, tín chỉ, học kỳ, tiên quyết). Khóa áp dụng `cohort` là chỉ mục duy nhất. *(Chi tiết cấu trúc trường dữ liệu xem tại Phụ lục – Bảng PL.1)*.
- Collection `course_equivalents` định nghĩa quy tắc ánh xạ tương đương giữa môn cũ và môn mới cho sinh viên chuyển tiếp K68 và K69. Trường `cohort` là chỉ mục duy nhất. *(Chi tiết cấu trúc trường dữ liệu xem tại Phụ lục – Bảng PL.2)*.

---

**c) Collection danh mục lớp mở học kỳ (`opened_courses`)**

Collection `opened_courses` lưu trữ danh mục lớp học phần được mở trong từng kỳ học, phục vụ thuật toán xếp thời khóa biểu. Trường `semester` được thiết lập làm chỉ mục duy nhất. Cấu trúc chi tiết mô tả trong **Bảng 3.11**.

**Bảng 3.11. Từ điển dữ liệu Collection opened_courses**

| Tên trường | Kiểu dữ liệu | Ràng buộc / Chỉ mục | Mô tả ý nghĩa nghiệp vụ |
| :--- | :--- | :--- | :--- |
| `_id` | ObjectId | Khóa chính tự sinh | Định danh nội bộ bản ghi trong MongoDB Atlas. |
| `semester` | String | Unique Index, Bắt buộc | Ký hiệu học kỳ mở lớp (ví dụ: `"2026-2027-1"`). |
| `academic_year` | String | Bắt buộc | Năm học tương ứng của kỳ mở lớp. |
| `courses` | Object | Bắt buộc | Từ điển môn học mở lớp, ánh xạ theo `course_code`. |
| `courses.<code >.classes` | Array | Bắt buộc | Danh sách các lớp học phần mở cho môn học. |
| `...classes.[].class_code`| String | Bắt buộc | Mã lớp học phần duy nhất (ví dụ: `"TH02001_01"`). |
| `...classes.[].lecturer` | String | Bắt buộc | Họ tên giảng viên phụ trách giảng dạy. |
| `...classes.[].max_seats` | Integer | $\ge 1$ | Sĩ số sinh viên tối đa được phép đăng ký. |
| `...classes.[].schedule` | Array | Bắt buộc | Danh sách buổi học hàng tuần của lớp học phần. |
| `...schedule.[].day_of_week`| Integer | $2 \le \text{val} \le 7$ | Thứ trong tuần diễn ra buổi học ($2$: Thứ Hai, ..., $7$: Thứ Bảy). |
| `...schedule.[].start_period`| Integer | $1 \le \text{val} \le 10$ | Tiết học bắt đầu của buổi học trong ngày. |
| `...schedule.[].end_period` | Integer | $\text{start} \le \text{end} \le 10$| Tiết học kết thúc của buổi học trong ngày. |
| `...schedule.[].room` | String | Bắt buộc | Ký hiệu phòng học lý thuyết hoặc phòng máy tính thực hành. |

---

**d) Collection bảng điểm sinh viên (`grades`)**

Collection `grades` quản lý điểm số của sinh viên theo từng môn học và lớp học phần. Hệ thống thiết lập chỉ mục kép duy nhất trên `(student_id, course_code)` để bảo toàn tính nhất quán và chỉ mục đơn trên `class_code` hỗ trợ giảng viên truy xuất sổ điểm. Cấu trúc chi tiết thể hiện trong **Bảng 3.12**.

**Bảng 3.12. Từ điển dữ liệu Collection grades**

| Tên trường | Kiểu dữ liệu | Ràng buộc / Chỉ mục | Mô tả ý nghĩa nghiệp vụ |
| :--- | :--- | :--- | :--- |
| `_id` | ObjectId | Khóa chính tự sinh | Định danh nội bộ bản ghi điểm học phần. |
| `student_id` | String | Compound Index, Bắt buộc | Mã số sinh viên sở hữu bản ghi điểm. |
| `course_code` | String | Compound Index, Bắt buộc | Mã môn học tương ứng của bản ghi điểm. |
| `class_code` | String | Single Index, Tùy chọn | Mã lớp học phần sinh viên tham gia học tập. |
| `course_name` | String | Bắt buộc | Tên môn học tiếng Việt đầy đủ. |
| `semester` | Integer | $1 \le \text{val} \le 8$ | Học kỳ ghi nhận kết quả điểm số. |
| `credits` | Integer | $1 \le \text{val} \le 10$ | Số tín chỉ của học phần tính trọng số GPA. |
| `components` | Object | Bắt buộc | Điểm thành phần: $TP1$ (0.1), $TP2$ (0.3), $TP3$ (0.6). |
| `total_score_10` | Double | $0.0 \le \text{val} \le 10.0$ | Điểm tổng kết học phần theo thang điểm 10. |
| `letter_grade` | String | $A, B+, B, C+, C, D+, D, F$ | Điểm chữ quy đổi học phần theo Điều 21. |
| `gpa_4` | Double | $0.0, 1.0, ..., 4.0$ | Điểm tổng kết học phần quy đổi sang thang điểm 4. |
| `status` | String | `in_progress` \| `passed` \| `failed` | Trạng thái học phần: Đang học, Đạt hoặc Nợ môn. |

---

**e) Collection phân đoạn quy chế đào tạo (`regulations`)**

Collection `regulations` lưu trữ 380 phân đoạn quy chế đào tạo và Sổ tay sinh viên phục vụ công cụ tra cứu ngữ nghĩa của Cố vấn AI. Hệ thống thiết lập chỉ mục duy nhất trên `chunk_id` và chỉ mục đơn trên `article_id`. *(Chi tiết cấu trúc trường dữ liệu xem tại Phụ lục – Bảng PL.3)*.

---

### 3.3.3. Cơ chế đồng bộ và dự phòng dữ liệu cục bộ (Dual-Store Fallback)

Nhằm bảo đảm hệ thống vận hành liên tục khi phòng thực hành mất kết nối Internet, đề tài thiết kế kiến trúc lưu trữ kép (Dual-Store) kết hợp chuyển mạch dự phòng (Failover Switch) và ghi đồng thời hai chiều (Dual-Write Consistency).

**a) Cơ chế chuyển mạch dự phòng tự động (Failover Switch)**

Hệ thống duy trì hai tầng lưu trữ: Tầng trực tuyến sử dụng MongoDB Atlas đám mây và Tầng cục bộ sử dụng các tệp tin tĩnh YAML/JSON trong thư mục `data/` (`students.yaml`, `curriculums.yaml`, `course_equivalents.yaml`, `opened_courses.yaml`, `grades.yaml`, `regulations.json`).

Quy trình chuyển mạch tự động cài đặt tại hàm `get_database()` trong `services/data_loader.py`:
1. Kiểm tra biến môi trường `USE_MONGODB` và `MONGODB_URI`. Nếu bị tắt hoặc thiếu URI, hệ thống kích hoạt chế độ Fallback đọc dữ liệu cục bộ.
2. Nếu cờ bật, hệ thống kết nối với `serverSelectionTimeoutMS = 4000` ($4.0\text{ s}$) và gửi lệnh `ping`.
3. Nếu phản hồi thành công trong $4.0\text{ s}$, biến `_is_connected = True` và đối tượng `_db` được lưu vào bộ nhớ đệm (Cache) tái sử dụng cho các yêu cầu sau.
4. Nếu lệnh ping quá hạn (Timeout) hoặc mất mạng, hệ thống bắt ngoại lệ an toàn, ghi log cảnh báo (`logger.warning`), gán `_is_connected = False` và trả về `None`, chuyển ngay sang đọc tệp tin cục bộ mà không làm gián đoạn tiến trình FastAPI.

Lưu đồ thuật toán chuyển mạch tự động (Failover Switch) được mô tả trong *Hình 3.8*.

```mermaid
flowchart TD
    Start(["Khởi tạo yêu cầu truy xuất CSDL\n(Database Access Request)"]) --> CheckEnv{"Kiểm tra USE_MONGODB\nvà MONGODB_URI?"}

    CheckEnv -- "Chưa cấu hình hoặc tắt" --> UseLocal["KÍCH HOẠT DỰ PHÒNG CỤC BỘ (FALLBACK)\nĐọc dữ liệu từ data/*.yaml và *.json"]
    
    CheckEnv -- "Đã cấu hình hợp lệ" --> CheckCache{"Đã có phiên kết nối\ntrong bộ nhớ đệm (_db)?"}

    CheckCache -- "Đã kết nối thành công trước đó" --> ReturnCloud["Trả về đối tượng Database\n(MongoDB Atlas Collection)"]
    CheckCache -- "Chưa kết nối hoặc kết nối mới" --> PingAtlas["Gửi lệnh ping kiểm tra kết nối\n(serverSelectionTimeoutMS = 4000)"]

    PingAtlas --> EvalPing{"Kết quả phản hồi\n(Ping Response)?"}

    EvalPing -- "Thành công (Ping OK <= 4s)" --> SetConnected["Gán _is_connected = True\nLưu đối tượng _db vào cache"]
    SetConnected --> ReturnCloud

    EvalPing -- "Thất bại (Timeout > 4s / Network Error)" --> CatchException["Bắt ngoại lệ an toàn (Exception caught)\nGhi log cảnh báo logger.warning\nGán _is_connected = False"]
    CatchException --> UseLocal

    ReturnCloud --> Finish(["Hoàn tất truy xuất dữ liệu"])
    UseLocal --> Finish

    classDef normal fill:#e1f5fe,stroke:#0288d1,stroke-width:2px,color:#01579b;
    classDef warn fill:#fff3e0,stroke:#f57c00,stroke-width:2px,color:#e65100;
    classDef check fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px,color:#4a148c;

    class Start,ReturnCloud,SetConnected,Finish normal;
    class UseLocal,CatchException warn;
    class CheckEnv,CheckCache,EvalPing check;
```
*Hình 3.8. Lưu đồ thuật toán kiểm tra kết nối và chuyển mạch tự động (Failover Switch) giữa Atlas và Local YAML*

**b) Cơ chế ghi đồng thời duy trì tính nhất quán hai chiều (Dual-Write Consistency)**

Để đảm bảo dữ liệu cục bộ luôn đồng bộ với đám mây, hàm `update_grade_component()` trong `services/data_loader.py` áp dụng cơ chế ghi đồng thời khi giảng viên cập nhật điểm số qua endpoint `POST /api/teacher/grades/update`:
1. **Ghi nhận vào đám mây (Cloud Layer):** Nếu kết nối MongoDB Atlas sẵn sàng, hệ thống cập nhật nguyên tử (Atomic Update) bằng toán tử `$set` trên trường `components.<component_key>.score` sau khi đã tính lại điểm tổng kết hệ 10, hệ 4 và điểm chữ qua `grade_calculator.py`.
2. **Ghi đồng bộ vào tệp cục bộ (Local Layer):** Ngay sau đó (hoặc khi mất kết nối mạng), hàm mở tệp `data/grades.yaml`, cập nhật điểm thành phần và ghi đè tệp tin bằng `yaml.safe_dump(allow_unicode=True, sort_keys=False)`.

Nhờ cơ chế này, `data/grades.yaml` đóng vai trò bản sao lưu nóng (Hot Standby Replica) có độ trễ bằng không, bảo đảm dữ liệu luôn nhất quán $100\%$ kể cả khi hệ thống chạy ở trạng thái ngoại tuyến hoàn toàn.
