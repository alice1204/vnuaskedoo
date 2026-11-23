# PHỤ LỤC: TỪ ĐIỂN DỮ LIỆU CÁC BỘ SƯU TẬP PHỤ TRỢ (MONGODB ATLAS)

Tài liệu phụ lục này cung cấp đặc tả cấu trúc trường chi tiết cho 3 bộ sưu tập (Collections) phụ trợ trong cơ sở dữ liệu MongoDB Atlas của hệ thống: `curriculums` (Chương trình đào tạo), `course_equivalents` (Học phần tương đương/thay thế), và `regulations` (Phân đoạn quy chế đào tạo).

---

### Bảng PL.1. Từ điển dữ liệu Collection curriculums (Khung chương trình đào tạo)

Collection `curriculums` lưu trữ toàn bộ khung chương trình đào tạo của từng khóa tuyển sinh (K67, K68, K69, K70). Trường `cohort` được thiết lập làm chỉ mục duy nhất (Unique Index).

| Tên trường (Field Name) | Kiểu dữ liệu BSON / Python | Ràng buộc / Chỉ mục | Mô tả ý nghĩa nghiệp vụ |
| :--- | :--- | :--- | :--- |
| `_id` | ObjectId | Khóa chính tự sinh | Mã định danh nội bộ của tài liệu khung chương trình đào tạo. |
| `cohort` | String | Unique Index, Bắt buộc | Khóa đào tạo áp dụng khung chương trình (ví dụ: `"K67"`, `"K68"`, `"K69"`, `"K70"`). |
| `major` | String | Bắt buộc | Tên ngành đào tạo gắn liền với khung chương trình đào tạo. |
| `total_credits` | Integer | Bắt buộc, $130 \le \text{val} \le 150$ | Tổng số khối lượng tín chỉ toàn khóa yêu cầu để xét tốt nghiệp. |
| `courses` | Object (Embedded Map) | Bắt buộc | Từ điển nhúng chứa toàn bộ danh mục môn học, ánh xạ theo mã học phần. |
| `courses.<code >.name` | String | Bắt buộc | Tên học phần bằng tiếng Việt (ví dụ: `"Cơ sở dữ liệu"`). |
| `courses.<code >.credits` | Integer | Bắt buộc, $1 \le \text{val} \le 10$ | Số tín chỉ của học phần (lý thuyết kết hợp thực hành/bài tập lớn). |
| `courses.<code >.semester` | Integer | Bắt buộc, $1 \le \text{val} \le 8$ | Học kỳ khuyến nghị theo tiến trình chuẩn của chương trình đào tạo. |
| `courses.<code >.type` | String | `compulsory` \| `elective` \| `conditional` | Phân loại học phần: Bắt buộc, Tự chọn hoặc Điều kiện tiên quyết. |
| `courses.<code >.prerequisites` | Array of Strings | Mặc định: `[]` | Mảng chứa danh sách các mã học phần tiên quyết bắt buộc phải đạt trước. |
| `courses.<code >.note` | String | Tùy chọn | Ghi chú quy định đặc thù (ví dụ: môn tự chọn chỉ dùng thay thế KLTN ở kỳ 8). |

---

### Bảng PL.2. Từ điển dữ liệu Collection course_equivalents (Quy tắc môn học tương đương)

Collection `course_equivalents` định nghĩa các quy tắc quy đổi học phần tương đương và thay thế, đặc biệt quan trọng đối với các khóa chuyển giao chương trình đào tạo K68 và K69. Trường `cohort` được đánh chỉ mục duy nhất.

| Tên trường (Field Name) | Kiểu dữ liệu BSON / Python | Ràng buộc / Chỉ mục | Mô tả ý nghĩa nghiệp vụ |
| :--- | :--- | :--- | :--- |
| `_id` | ObjectId | Khóa chính tự sinh | Mã định danh nội bộ của tài liệu quy tắc tương đương. |
| `cohort` | String | Unique Index, Bắt buộc | Khóa áp dụng danh mục học phần tương đương (ví dụ: `"K68"`, `"K69"`). |
| `major` | String | Bắt buộc | Ngành đào tạo áp dụng quyết định ban hành môn học tương đương. |
| `equivalents` | Array of Objects | Bắt buộc | Mảng chứa danh sách các quy tắc ánh xạ tương đương giữa môn cũ và môn mới. |
| `equivalents.[].old_course_code` | String | Bắt buộc | Mã học phần cũ trong chương trình đào tạo trước khi điều chỉnh. |
| `equivalents.[].old_course_name` | String | Bắt buộc | Tên học phần cũ tương ứng trong chương trình đào tạo cũ. |
| `equivalents.[].new_course_code` | String | Bắt buộc | Mã học phần mới thay thế đang được mở lớp giảng dạy hiện tại. |
| `equivalents.[].new_course_name` | String | Bắt buộc | Tên học phần mới được công nhận thay thế giá trị tích lũy. |
| `equivalents.[].credits` | Integer | $\ge 1$ | Số tín chỉ của học phần mới được công nhận quy đổi. |
| `equivalents.[].valid_from` | String | Bắt buộc | Năm học bắt đầu có hiệu lực áp dụng quy định chuyển đổi tương đương. |

---

### Bảng PL.3. Từ điển dữ liệu Collection regulations (Phân đoạn Quy chế đào tạo)

Collection `regulations` lưu trữ toàn bộ 380 phân đoạn (Chunks) văn bản trích xuất từ Quy chế đào tạo đại học và Sổ tay sinh viên của Học viện Nông nghiệp Việt Nam phục vụ công cụ truy hồi TF-IDF và MMR của Cố vấn AI.

| Tên trường (Field Name) | Kiểu dữ liệu BSON / Python | Ràng buộc / Chỉ mục | Mô tả ý nghĩa nghiệp vụ |
| :--- | :--- | :--- | :--- |
| `_id` | ObjectId | Khóa chính tự sinh | Mã định danh nội bộ của phân đoạn quy chế. |
| `chunk_id` | String | Unique Index, Bắt buộc | Ký hiệu định danh phân đoạn chuẩn hóa (ví dụ: `"dieu_21_chunk_1"`). |
| `article_id` | String | Index, Bắt buộc | Số hiệu Điều quy chế (ví dụ: `"dieu_21"`, `"dieu_18"`). |
| `article_title` | String | Bắt buộc | Tiêu đề điều khoản tiếng Việt (ví dụ: `"Điều 21. Đánh giá học phần và thang điểm"`). |
| `document_name` | String | Bắt buộc | Tên văn bản pháp quy nguồn (ví dụ: `"Quy chế đào tạo 1126/QĐ-HVN"`). |
| `content` | String | Bắt buộc | Toàn văn nội dung phân đoạn quy chế đào tạo đã làm sạch. |
| `keywords` | Array of Strings | Bắt buộc | Danh sách từ khóa chuyên ngành học vụ phục vụ khớp truy vấn nhanh. |
| `sub_chunk_index` | Integer | $\ge 0$ | Thứ tự phân đoạn nhỏ trong cùng một Điều (dùng để áp dụng ngưỡng MMR tối đa 2 sub-chunks). |
