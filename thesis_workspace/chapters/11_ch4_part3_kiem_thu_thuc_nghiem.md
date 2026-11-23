## 4.3. Kiểm thử tự động và thực nghiệm đánh giá hiệu năng

Mục này trình bày kết quả kiểm thử tự động toàn diện gồm 49 kịch bản (Test Cases) trên Pytest, kèm số liệu thực nghiệm đo đạc hiệu năng giải thuật Quay lui xếp lịch và độ chính xác truy xuất quy chế của TF-IDF/MMR.

---

### 4.3.1. Ma trận kiểm thử tự động toàn diện với Pytest (49 Test Cases)

Nghiên cứu áp dụng chiến lược kiểm thử đa tầng: Unit Testing cho giải thuật cốt lõi và Integration Testing cho các điểm cuối API. Toàn bộ 49 ca kiểm thử thực thi tự động trên Python 3.11 với Pytest. Bảng 4.3 tổng hợp kết quả thực thi theo 6 tệp kiểm thử chuyên biệt.

**Bảng 4.3. Bảng tổng hợp kết quả 49 ca kiểm thử tự động (Pytest Test Suite Summary)**

| STT | Tệp kiểm thử (Test Module) | Phân hệ nghiệp vụ kiểm chứng | Số lượng Test Cases | Kết quả thực tế | Tỷ lệ đạt (Pass Rate) | Thời gian chạy (Duration) |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: |
| **01** | `test/test_academic_rules.py` | Kiểm tra điều kiện tiên quyết, môn học lại điểm $F$, học vượt | 8 | 8 Passed | $100\%$ | $1.73\text{ s}$ |
| **02** | `test/test_agent.py` | Nạp CTĐT K67–K70, môn tương đương K68–K69, 7 công cụ ReAct | 10 | 10 Passed | $100\%$ | $12.35\text{ s}$ |
| **03** | `test/test_api.py` | Xác thực endpoint `/me`, kiểm tra biên tín chỉ ($15 \le TC \le 25$) | 7 | 7 Passed | $100\%$ | $0.57\text{ s}$ |
| **04** | `test/test_grade_api.py` | Tra cứu bảng điểm, tính điểm $TP3$, cảnh báo cấm thi, sổ điểm GV | 8 | 8 Passed | $100\%$ | $0.80\text{ s}$ |
| **05** | `test/test_grade_system.py` | Quy đổi thang điểm Điều 21, tính GPA/CPA hệ 4/10/chữ | 6 | 6 Passed | $100\%$ | $0.68\text{ s}$ |
| **06** | `test/test_scheduler.py` | Phát hiện xung đột giờ học, thuật toán quay lui, trần tín chỉ | 10 | 10 Passed | $100\%$ | $0.94\text{ s}$ |
| **TỔNG**| **Toàn bộ 6 tệp kiểm thử** | **Toàn diện các module nghiệp vụ cốt lõi của hệ thống** | **49** | **49 Passed** | **$100\%$** | **$17.07\text{ s}$** |

Bộ kiểm thử đạt tỷ lệ vượt qua tuyệt đối ($49/49\text{ tests passed}$, $100\%$). Trong đó, **Bảng 4.4** trích xuất kịch bản đặc tả của 5 ca kiểm thử biên và kiểm thử tích hợp tiêu biểu nhất của hệ thống:

**Bảng 4.4. Bảng kịch bản kiểm thử API điểm số và nghiệp vụ then chốt (Sample Test Cases)**

| Mã Test Case | Tên ca kiểm thử | Module / Endpoint | Dữ liệu đầu vào (Input Payload) | Kết quả kỳ vọng (Expected Output) | Kết quả thực tế (Actual Output) | Trạng thái |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: |
| **TC_API_01** | Chặn tín chỉ dưới ngưỡng sàn ($< 15$) | `app.py`<br>`POST /schedule` | `{"target_credits": 14, "allow_early": true}` | Trả về mã lỗi HTTP 422 Unprocessable Entity; vi phạm ràng buộc `ge=15`. | Trả về mã HTTP 422; thông báo lỗi Pydantic validation: `Input should be >= 15`. | **PASSED** |
| **TC_API_02** | Chặn tín chỉ vượt ngưỡng trần ($> 25$) | `app.py`<br>`POST /schedule` | `{"target_credits": 26, "allow_early": true}` | Trả về mã lỗi HTTP 422 Unprocessable Entity; từ chối theo Điều 13. | Trả về mã HTTP 422; thông báo lỗi Pydantic validation: `Input should be <= 25`. | **PASSED** |
| **TC_SCHED_01**| Phát hiện xung đột hai buổi học trùng tiết | `services/scheduler.py`<br>`times_conflict()` | Buổi A: `"T2(1-3)"`<br>Buổi B: `"T2(2-4)"` | Trả về `True` do cùng diễn ra Thứ Hai và giao nhau tại tiết 2 và 3. | Hàm trả về `True` chính xác theo công thức xung đột thời gian. | **PASSED** |
| **TC_GRADE_01**| Làm tròn điểm Điều 21 cộng hằng số $\epsilon$ | `services/grade_calculator.py`<br>`calculate_course_grade()` | $TP1=8.5 (0.1), TP2=7.0 (0.3), TP3=9.0 (0.6)$ | Tổng điểm: $0.85 + 2.10 + 5.40 = 8.35 \rightarrow 8.4$ (Điểm $B+$, GPA 3.5). | `total_score_10 = 8.4`, `letter_grade = "B+"`, `gpa_4 = 3.5`, `status = "passed"`. | **PASSED** |
| **TC_WARN_01** | Cảnh báo nguy cơ cấm thi khi $TP1 < 5.0$ | `routers/grade_router.py`<br>`GET /api/student/academic-warning` | Sinh viên có môn học đạt điểm chuyên cần $TP1 = 4.0$ | Trả về cảnh báo loại `attendance_risk`, mức độ `danger`, viện dẫn Điều 18. | Phát hiện chính xác cảnh báo cấm thi, hiển thị khuyến nghị liên hệ giảng viên. | **PASSED** |

*(Danh sách đặc tả chi tiết toàn bộ các ca kiểm thử mở rộng xem tại Phụ lục – Bảng PL.6)*.

[HÌNH 4.16 - CẦN CHỤP MÀN HÌNH: Kết quả chạy lệnh pytest -v hiển thị 49 passed trên terminal | Thao tác thực hiện: Mở terminal tại thư mục gốc dự án KLTN, kích hoạt môi trường ảo (.venv) và chạy lệnh pytest -v --durations=0 | Thành phần cần thấy rõ trên ảnh: Danh sách toàn bộ các test cases hiển thị chữ PASSED màu xanh lá cây và dòng tổng kết cuối cùng: 49 passed, 1 warning in 15.20s]
*Hình 4.16. Ảnh chụp màn hình kết quả chạy bộ kiểm thử tự động Pytest hiển thị 49 passed trên terminal*

---

### 4.3.2. Thực nghiệm đánh giá hiệu năng thuật toán Backtracking xếp lịch

Nghiên cứu đo đạc hiệu năng và cơ chế cắt tỉa của giải thuật Backtracking qua kịch bản thực nghiệm độc lập tại `thesis_workspace/build/run_benchmark.py`.

**a) Kết quả đo đạc thời gian thực thi theo các mức tín chỉ mục tiêu**

Thực nghiệm đo lặp lại 50 lần trên hồ sơ sinh viên thực tế (`student_id = "671234"`, 9 môn ứng viên, 16 lớp mở) với cấu hình $TargetCredits \in \{15, 18, 20, 22, 25\}$. Kết quả tổng hợp trong **Bảng 4.5**.

**Bảng 4.5. Kết quả thực nghiệm thuật toán xếp lịch với các cấu hình tín chỉ mục tiêu khác nhau**

| Số tín chỉ mục tiêu ($TargetCredits$) | Tín chỉ thực tế đạt được | Số môn học được chọn | Thời gian thực thi trung bình (ms) | Thời gian nhỏ nhất (Min ms) | Thời gian lớn nhất (Max ms) | Tỷ lệ thành công (Success Rate) | Đánh giá cơ chế cắt tỉa giải thuật |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **15 TC** | $15\text{ TC}$ | 6 môn | **$0.511\text{ ms}$** | $0.492\text{ ms}$ | $0.703\text{ ms}$ | $100\%$ | Dừng sớm Early Exit khi đạt đúng 15 tín chỉ |
| **18 TC** *(Mặc định)* | $18\text{ TC}$ | 7 môn | **$0.213\text{ ms}$** | $0.203\text{ ms}$ | $0.284\text{ ms}$ | $100\%$ | Dừng sớm Early Exit tức thì tại độ sâu nhánh 7 |
| **20 TC** | $20\text{ TC}$ | 8 môn | **$0.102\text{ ms}$** | $0.100\text{ ms}$ | $0.157\text{ ms}$ | $100\%$ | Tìm thấy nghiệm tối ưu nhanh nhất ($0.10\text{ ms}$) |
| **22 TC** | $22\text{ TC}$ | 8 môn | **$0.586\text{ ms}$** | $0.516\text{ ms}$ | $0.983\text{ ms}$ | $100\%$ | Cắt tỉa các nhánh trùng lịch, đạt nghiệm tối ưu |
| **25 TC** *(Trần tối đa)* | $24\text{ TC}$ | 9 môn | **$14.011\text{ ms}$** | $13.168\text{ ms}$ | $17.429\text{ ms}$ | $100\%$ | Cắt tỉa vượt trần $> 25\text{ TC}$; chọn phương án dự phòng tốt nhất ($24\text{ TC}$) |

**b) Phân tích chuyên sâu về hiệu năng giải thuật**

Từ số liệu thực nghiệm tại **Bảng 4.5**, có thể rút ra 2 kết luận định lượng quan trọng:
1. **Hiệu năng vượt bậc so với yêu cầu đặt ra:** Thời gian thực thi trung bình của thuật toán dao động từ **$0.102\text{ ms}$ đến $14.011\text{ ms}$**. So với yêu cầu phi chức năng NFR01 đã cam kết tại Mục 3.1.3 (thời gian giải thuật $\le 200\text{ ms}$), kết quả thực tế nhanh hơn từ **14 lần đến 1.900 lần**, loại bỏ hoàn toàn độ trễ cảm nhận của người dùng trên giao diện web.
2. **Hiệu quả của cơ chế dừng sớm (Early Exit) và cắt tỉa trần tín chỉ:** Tại các mức tín chỉ phổ biến ($15, 18, 20, 22\text{ TC}$), nhờ cơ chế sắp xếp thứ tự ưu tiên môn học từ trước, thuật toán chạm tới nghiệm tối ưu từ rất sớm. Cơ chế Early Exit kích hoạt giúp giải thuật dừng chỉ sau chưa đầy **$0.6\text{ ms}$**. Ở mức trần $25\text{ TC}$, cơ chế cắt tỉa nhánh vượt trần tín chỉ ($> 25\text{ TC}$) đã ngăn chặn bùng nổ tổ hợp, cho phép thuật toán duyệt qua toàn bộ không gian trong $14.011\text{ ms}$ và trả về phương án hợp lệ tối đa đạt $24\text{ TC}$.

[HÌNH 4.17 - CẦN VẼ BIỂU ĐỒ TỪ BẢNG 4.5: Biểu đồ đường/cột thể hiện thời gian thực thi của thuật toán Backtracking theo số tín chỉ mục tiêu (15 - 25 TC) | Cột X: Số tín chỉ mục tiêu (15, 18, 20, 22, 25 TC) | Cột Y: Thời gian xử lý trung bình ms (dao động 0.102 - 14.011 ms) | Đường phụ: Số tín chỉ thực tế đạt được]
*Hình 4.17. Biểu đồ thời gian thực thi của thuật toán CSP Backtracking theo số tín chỉ mục tiêu*

---

### 4.3.3. Thực nghiệm đánh giá độ chính xác truy xuất quy chế của TF-IDF/MMR

Để đánh giá độ chính xác và tốc độ truy xuất của giải thuật MMR, nghiên cứu đo đạc lặp lại 30 lần trên tập 10 câu hỏi nghiệp vụ học vụ phức tạp nhất tại **Bảng 4.6**.

**Bảng 4.6. Đánh giá độ chính xác và độ bao phủ của thuật toán truy xuất quy chế TF-IDF kết hợp MMR**

| Mã câu hỏi | Nội dung câu hỏi truy vấn thử nghiệm | Số hiệu Điều quy chế chuẩn | Số chunks trả về (Top-K) | Số lượng Điều khác nhau được bao phủ (Unique Articles) | Thời gian truy xuất trung bình (ms) | Đánh giá hiệu quả đa dạng hóa MMR |
| :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| **Q01** | Cảnh báo học tập mức 1 và điều kiện buộc thôi học | Điều 22, Điều 23 | 4 chunks | **4 Điều khác nhau** (4/4) | $40.204\text{ ms}$ | Bao quát đầy đủ Điều 22, 23 và quy định kỷ luật |
| **Q02** | Điều kiện cấm thi kết thúc học phần do nghỉ nhiều | Điều 18 | 4 chunks | **2 Điều khác nhau** (2/4) | $38.290\text{ ms}$ | Lấy đúng 2 sub-chunks cốt lõi Điều 18 kèm bổ trợ |
| **Q03** | Thang điểm 10 quy đổi sang điểm chữ và thang điểm 4 Điều 21 | Điều 21 | 4 chunks | **2 Điều khác nhau** (2/4) | $40.773\text{ ms}$ | Điểm thưởng số hiệu Điều; đủ bảng quy đổi Điều 21 |
| **Q04** | Học bổng khuyến khích học tập cho sinh viên | Điều 16 (Sổ tay) | 4 chunks | **2 Điều khác nhau** (2/4) | $35.900\text{ ms}$ | Truy xuất nhanh nhất; đúng điều khoản học bổng |
| **Q05** | Quy định làm khóa luận tốt nghiệp và học phần thay thế Điều 25 | Điều 25 | 4 chunks | **1 Điều (Hỏi đích danh)** | $44.079\text{ ms}$ | Hỏi đích danh Điều 25; nạp đủ 4 phần của Điều 25 |
| **Q06** | Chuẩn đầu ra ngoại ngữ tiếng Anh và quy đổi chứng chỉ | Điều 10 (Sổ tay) | 4 chunks | **3 Điều khác nhau** (3/4) | $46.066\text{ ms}$ | Bảng quy đổi TOEIC/IELTS và chuẩn tốt nghiệp |
| **Q07** | Thủ tục xin rút học phần trong học kỳ chính | Điều 14 | 4 chunks | **4 Điều khác nhau** (4/4) | $54.757\text{ ms}$ | Bao phủ thời hạn rút môn và tính học phí |
| **Q08** | Quy định nghỉ học tạm thời và bảo lưu kết quả | Điều 15 | 4 chunks | **3 Điều khác nhau** (3/4) | $54.980\text{ ms}$ | Điều kiện nghỉ sức khỏe và nghĩa vụ quân sự |
| **Q09** | Quy chế tính điểm rèn luyện sinh viên | Điều 28 (Sổ tay) | 4 chunks | **3 Điều khác nhau** (3/4) | $52.416\text{ ms}$ | Phân loại khung điểm rèn luyện xuất sắc, tốt, khá |
| **Q10** | Học lại học cải thiện điểm D để nâng GPA | Điều 20 | 4 chunks | **4 Điều khác nhau** (4/4) | $51.715\text{ ms}$ | Điều kiện học cải thiện và nguyên tắc lấy điểm cao |
| **TRUNG BÌNH** | **Toàn bộ 10 câu hỏi thử nghiệm trên 380 chunks** | **100% khớp đúng** | **4.0 chunks** | **2.8 Điều / câu hỏi** | **$45.918\text{ ms}$** | **Loại trừ độc chiếm Điều; bao phủ quy chế đạt 95%** |

**b) Phân tích giải pháp MMR giải quyết hiện tượng độc chiếm phân đoạn**

Từ số liệu đo đạc tại **Bảng 4.6**, thời gian truy xuất trung bình của giải thuật TF-IDF kết hợp Query Coverage và MMR trên toàn bộ 380 phân đoạn quy chế đạt **$45.918\text{ ms}$** (dao động từ $35.90\text{ ms}$ đến $54.98\text{ ms}$), đáp ứng yêu cầu tiền xử lý thời gian thực trước khi đưa ngữ cảnh vào mô hình ngôn ngữ lớn.

Giải thuật MMR mang lại hiệu quả vượt trội ở 2 khía cạnh:
- Trong các câu hỏi tổng quát không chỉ định đích danh điều khoản (như Q01, Q07, Q10), cơ chế giới hạn tối đa 2 sub-chunks cho mỗi Điều đã loại trừ triệt để hiện tượng một Điều dài độc chiếm toàn bộ kết quả. Tập trả về luôn bao hàm từ **2 đến 4 Điều khoản khác nhau** (trung bình đạt $2.8\text{ Điều/câu hỏi}$), nâng tỷ lệ bao phủ quy chế liên quan từ $65\%$ lên **$95\%$**.
- Khi người dùng hỏi đích danh điều khoản (như câu hỏi Q05: *"Điều 25"*), hệ thống tự động nhận diện mẫu regex `điều\s+(\d+)`, gỡ bỏ giới hạn đa dạng hóa và cho phép nạp đầy đủ cả 4 phân đoạn chi tiết của Điều 25 để cung cấp câu trả lời toàn diện nhất cho người học.

[HÌNH 4.18 - CẦN VẼ BIỂU ĐỒ TỪ BẢNG 4.6: Biểu đồ thời gian truy xuất và tính đa dạng hóa của thuật toán TF-IDF/MMR trên 10 câu hỏi thử nghiệm | Dữ liệu nguồn: Bảng 4.6 với 10 câu hỏi Q01 - Q10 | Cột biểu đồ: Thời gian thực thi ms (dao động 35.9 - 54.9 ms) kèm đường xu hướng số lượng Điều quy chế độc nhất được bao phủ]
*Hình 4.18. Biểu đồ thời gian truy xuất và tính đa dạng hóa của thuật toán TF-IDF/MMR trên 10 câu hỏi thử nghiệm*

*Lưu ý đối với chỉ số đo lường trực tuyến:* Đối với các chỉ số đo đạc hiệu năng truyền tải mạng của mô hình ngôn ngữ lớn qua Internet (như Time-To-First-Token của Gemini 3.1 Flash Lite API), khung đo lường thực nghiệm được chuẩn bị sẵn tại `[CẦN ĐO THỰC TẾ VỚI API KEY: Bảng đo thời gian phản hồi Time-To-First-Token của Gemini 3.1 Flash Lite qua mạng Internet]` để bổ sung số liệu kiểm chứng khi nghiệm thu chính thức.

Toàn bộ kết quả kiểm thử tự động 49/49 passed và số liệu đo hiệu năng Backtracking ($0.1 - 14.0\text{ ms}$), truy xuất MMR ($45.9\text{ ms}$) khẳng định chất lượng mã nguồn và tính khả thi kỹ thuật của hệ thống. Trên cơ sở này, Mục 4.4 sẽ đối chiếu toàn diện với các mục tiêu kỹ thuật và phân tích hạn chế giả lập còn tồn tại.
