# Chương 1: Mở đầu

## 1.1. Tính cấp thiết của đề tài

Phương thức đào tạo theo hệ thống tín chỉ đã và đang được triển khai sâu rộng tại các cơ sở giáo dục đại học ở Việt Nam. Khác với mô hình đào tạo theo niên chế truyền thống, hệ thống tín chỉ mang lại quyền tự chủ cao cho người học trong việc chủ động lựa chọn kế hoạch học tập, điều chỉnh tiến độ tốt nghiệp, cũng như đăng ký học phần linh hoạt theo năng lực và hoàn cảnh cá nhân [CITE_IEEE: Chuyển đổi số trong giáo dục đại học và tự động hóa học vụ]. Tuy nhiên, sự tự chủ này cũng đặt ra những thách thức lớn đối với sinh viên trong quá trình định hướng và xây dựng lộ trình học tập tối ưu qua từng học kỳ.

Tại Khoa Công nghệ thông tin thuộc Học viện Nông nghiệp Việt Nam, chương trình đào tạo thường xuyên được cập nhật để đáp ứng nhu cầu thị trường lao động, dẫn đến sự tồn tại song song của nhiều khung chương trình từ khóa 67 đến khóa 70, cùng với các ngành đào tạo mới như Khoa học dữ liệu và Trí tuệ nhân tạo. Trong bối cảnh đó, sinh viên gặp phải bài toán tối ưu hóa đa mục tiêu phức tạp trong mỗi đợt đăng ký tín chỉ: sinh viên vừa phải đảm bảo tuân thủ các quy tắc tiên quyết chặt chẽ giữa các học phần, vừa phải tìm cách sắp xếp thời khóa biểu không bị trùng lặp về thời gian giữa các lớp học phần được mở trong kỳ. Thách thức này càng trở nên nặng nề đối với những sinh viên bị nợ môn (nhận điểm F) hoặc có nhu cầu học cải thiện (các môn nhận điểm D hoặc D+). Việc tra cứu xem một môn học cũ có còn mở lớp hay không, hoặc nếu không mở thì được thay thế bằng học phần tương đương nào theo danh mục chuyển đổi (đặc biệt đối với sinh viên khóa 68 và khóa 69) thường đòi hỏi phải tra cứu thủ công qua nhiều văn bản quy định phức tạp.

Thực tế học vụ cho thấy, việc thiếu các công cụ tư vấn và hỗ trợ thông minh đã dẫn đến nhiều hệ lụy nghiêm trọng đối với sinh viên. Nhiều sinh viên đăng ký nhầm các môn học tự chọn của học kỳ 8—vốn là các học phần chỉ được phép học để thay thế Khóa luận tốt nghiệp trong trường hợp trượt khóa luận—để tích lũy ở các học kỳ sớm (học kỳ 1 đến học kỳ 7), vi phạm quy chế đào tạo của Học viện. Bên cạnh đó, tình trạng sinh viên bị cấm thi kết thúc học phần do điểm chuyên cần (thành phần 1 - TP1) dưới 5.0, hoặc trượt môn do điểm kiểm tra giữa kỳ (thành phần 2 - TP2) quá thấp mà không có cảnh báo rủi ro kịp thời, diễn ra khá phổ biến. Sinh viên thường thiếu phương pháp định lượng để tính toán xem mình cần đạt tối thiểu bao nhiêu điểm trong kỳ thi kết thúc học phần (thành phần 3 - TP3) để đạt được các mốc điểm chữ mong muốn ($A, B^+, B, C$) hoặc tối thiểu là qua môn ($D$).

Trong khi đó, hạ tầng phần mềm quản lý đào tạo hiện nay tại hầu hết các trường đại học chủ yếu tập trung vào chức năng hành chính và ghi nhận dữ liệu giao dịch tĩnh. Hệ thống chưa tích hợp các thuật toán thông minh để tự động giải quyết bài toán xung đột lịch học, cũng như thiếu vắng các giải pháp trợ lý ảo có khả năng đối thoại, giải thích quy chế và đưa ra các khuyến nghị cá nhân hóa theo tiến độ học tập thực tế của từng sinh viên. Các hệ thống chatbot truyền thống nếu có cũng chỉ dừng lại ở mức trả lời các câu hỏi thường gặp theo kịch bản có sẵn, dễ dẫn đến hiện tượng phản hồi sai lệch hoặc ảo giác thông tin khi đối diện với các tình huống học vụ cá nhân hóa.

Sự phát triển vượt bậc của các mô hình ngôn ngữ lớn (Large Language Models - LLMs) kết hợp với kỹ thuật gọi công cụ (Function Calling) và kiến trúc tác tử (ReAct Agent) mở ra cơ hội xây dựng những hệ thống cố vấn học vụ thế hệ mới [CITE_IEEE: Ứng dụng AI và hệ thống cố vấn học tập thông minh]. Việc kết hợp giải thuật tối ưu hóa cổ điển (đảm bảo tính chính xác tuyệt đối trong việc xếp lịch không trùng) với năng lực suy luận ngôn ngữ tự nhiên của tác tử AI cho phép tạo ra một giải pháp toàn diện: vừa giải quyết bài toán kỹ thuật xếp thời khóa biểu, vừa đóng vai trò như một Cố vấn học tập tận tâm, thấu hiểu ngữ cảnh điểm số và tiến độ của từng người học.

Xuất phát từ những yêu cầu thực tiễn và cơ sở khoa học nêu trên, đề tài *"Hệ thống Xếp Thời khóa biểu & Cố vấn Học vụ Thông minh ứng dụng AI"* được lựa chọn nghiên cứu và triển khai nhằm giải quyết trực tiếp các bài toán học vụ cấp thiết tại Khoa Công nghệ thông tin – Học viện Nông nghiệp Việt Nam.

---

## 1.2. Mục tiêu nghiên cứu

### 1.2.1. Mục tiêu tổng quát

Mục tiêu tổng quát của đề tài là xây dựng một hệ thống phần mềm toàn diện, kết hợp giải thuật tối ưu hóa và trí tuệ nhân tạo nhằm tự động hóa quy trình đề xuất thời khóa biểu học kỳ, cung cấp trợ lý Cố vấn học vụ AI hội thoại cá nhân hóa theo hồ sơ học tập thực tế của sinh viên, đồng thời số hóa quy trình quản lý điểm số và đánh giá rủi ro học vụ dành cho giảng viên tại Khoa Công nghệ thông tin – Học viện Nông nghiệp Việt Nam.

### 1.2.2. Mục tiêu kỹ thuật cụ thể

Để hiện thực hóa mục tiêu tổng quát, đề tài xác định và hoàn thành 4 mục tiêu kỹ thuật cụ thể sau:

1. **Xây dựng giải thuật xếp thời khóa biểu tự động có phân cấp ưu tiên:** Số hóa toàn bộ khung chương trình đào tạo của 4 khóa sinh viên (K67, K68, K69, K70) và danh mục quy tắc môn tương đương; hiện thực hóa thuật toán lọc môn ứng viên kết hợp giải thuật Quay lui có cắt tỉa (Backtracking with Pruning) nhằm sinh thời khóa biểu tối ưu trong dải tín chỉ mục tiêu [$15, 25$] tín chỉ mà không bị trùng lịch học giữa bất kỳ buổi học nào trong tuần, ưu tiên giải quyết các môn nợ cần học lại.

2. **Phát triển Trợ lý Cố vấn Học vụ AI đa năng theo kiến trúc ReAct Agent:** Tích hợp mô hình ngôn ngữ lớn thế hệ mới thông qua cơ chế Function Calling với bộ 7 công cụ nghiệp vụ chuyên biệt; áp dụng kỹ thuật tiêm ngữ cảnh cá nhân hóa (Personalized Context Injection) để nhúng tự động hồ sơ điểm số và tiến độ thực tế của sinh viên vào System Prompt, loại bỏ hiện tượng ảo giác thông tin và cung cấp câu trả lời chuẩn xác theo quy chế.

3. **Hiện thực hóa mô hình tính toán điểm số và cảnh báo học vụ sớm:** Xây dựng module suy diễn toán học theo đúng Điều 21 và Điều 22 Quy chế Đào tạo của Học viện Nông nghiệp Việt Nam, cho phép tự động tính toán điểm thi kết thúc học phần ($TP3$) tối thiểu cần đạt để hướng tới các mốc điểm chữ mục tiêu ($A, B^+, B, C^+, C, D$), đồng thời chủ động phát hiện và cảnh báo sớm các nguy cơ cấm thi do điểm chuyên cần $TP1 < 5.0$, nguy cơ trượt môn do điểm giữa kỳ $TP2 < 4.0$, hoặc nguy cơ cảnh báo học tập do điểm trung bình tích lũy $GPA < 1.5$.

4. **Triển khai ứng dụng web đơn trang (Single Page Application - SPA) và sổ điểm điện tử giảng viên:** Phát triển giao diện trực quan hỗ trợ chế độ Sáng/Tối (Dark/Light Mode), hiển thị thời khóa biểu dạng danh sách và lưới thời gian trực quan; cung cấp phân hệ dành riêng cho giảng viên nhằm quản lý danh sách lớp học phần, theo dõi sổ điểm điện tử, cập nhật điểm thành phần trực tiếp và phân tích biểu đồ phổ điểm chữ ($A \rightarrow F$) phục vụ công tác quản lý đào tạo.

---

## 1.3. Đối tượng và phạm vi nghiên cứu

### 1.3.1. Đối tượng nghiên cứu

Đối tượng nghiên cứu của đề tài bao gồm:

* Quy chế đào tạo đại học chính quy theo hệ thống tín chỉ của Học viện Nông nghiệp Việt Nam, bao gồm các quy định về khung chương trình đào tạo, điều kiện tiên quyết, quy tắc học lại, học cải thiện, học phần thay thế, thang điểm đánh giá và tiêu chuẩn cảnh báo học tập [CITE_IEEE: Quy chế đào tạo đại học theo hệ thống tín chỉ].
* Bài toán thỏa mãn ràng buộc (Constraint Satisfaction Problem - CSP) và các giải thuật tìm kiếm quay lui có cắt tỉa nhánh áp dụng trong bài toán xếp thời khóa biểu tự động.
* Kiến trúc tác tử thông minh (ReAct Agent), cơ chế gọi công cụ (Tool Use/Function Calling) của mô hình ngôn ngữ lớn và kỹ thuật truy hồi thông tin văn bản dựa trên TF-IDF kết hợp đa dạng hóa kết quả (Maximal Marginal Relevance - MMR).
* Kiến trúc ứng dụng web hướng dịch vụ bất đồng bộ hiệu năng cao sử dụng FastAPI kết hợp với hệ quản trị cơ sở dữ liệu NoSQL hướng tài liệu MongoDB và giải pháp lưu trữ dự phòng kép (Hybrid Dual-Store).

### 1.3.2. Phạm vi dữ liệu và đối tượng thụ hưởng

* **Phạm vi dữ liệu nghiên cứu:**
  * Khung chương trình đào tạo chính quy của 4 khóa đào tạo: K67, K68, K69 và K70 thuộc Khoa Công nghệ thông tin (ngành Công nghệ thông tin và ngành Khoa học dữ liệu & Trí tuệ nhân tạo).
  * Danh mục 61 quy tắc quy đổi học phần tương đương và thay thế được ban hành cho sinh viên khóa 68 và khóa 69.
  * Toàn văn văn bản Quy chế đào tạo theo tín chỉ của Học viện Nông nghiệp Việt Nam được tiền xử lý và cấu trúc hóa thành 380 đoạn trích (chunks) phục vụ truy hồi ngữ nghĩa.
  * Danh mục các lớp học phần mở thực nghiệm trong học kỳ 1 năm học 2026–2027 kèm theo thông tin chi tiết về thứ học và tiết học trong tuần.
* **Đối tượng thụ hưởng của hệ thống:**
  * *Sinh viên đại học chính quy:* Là đối tượng thụ hưởng trực tiếp, được hỗ trợ đề xuất lịch học tối ưu tự động, tra cứu thông tin quy chế chính xác, giải đáp thắc mắc học vụ qua giao diện hội thoại tự nhiên và chủ động lập kế hoạch ôn thi dựa trên công cụ tính điểm mục tiêu.
  * *Giảng viên bộ môn và Cố vấn học tập:* Được cung cấp công cụ trực quan để quản lý sổ điểm lớp học phần, cập nhật điểm thành phần trực tiếp, phân tích phổ điểm lớp học và sớm phát hiện danh sách sinh viên có nguy cơ cấm thi để có biện pháp nhắc nhở, hỗ trợ kịp thời.

### 1.3.3. Nhận diện các giới hạn và giả lập hệ thống [MOCK/INCOMPLETE]

Trong khuôn khổ của một Khóa luận tốt nghiệp đại học, hệ thống được thiết kế và thực thi nhằm chứng minh tính khả thi của giải thuật xếp lịch và mô hình Cố vấn học vụ AI. Đề tài chủ động nhận diện và minh bạch 4 giới hạn kỹ thuật và thành phần giả lập hiện diện trong mã nguồn:

1. **Giả lập cơ chế xác thực danh tính người dùng (`services/student_service.py`):** Hệ thống hiện hoạt động dưới dạng nguyên mẫu (prototype) phục vụ thực nghiệm. Do chưa được kết nối trực tiếp vào hạ tầng xác thực tập trung (Single Sign-On - SSO / CAS) của toàn trường, việc định danh sinh viên và giảng viên đang được giả lập thông qua biến môi trường (`MOCK_CURRENT_STUDENT_ID="671234"` và `MOCK_CURRENT_TEACHER_ID="GV001"`). Khi triển khai vào hệ thống sản xuất của nhà trường, module này sẽ được thay thế bằng cơ chế giải mã thông tin từ JSON Web Token (JWT) hoặc phiên đăng nhập SSO chính thức.

2. **Dữ liệu phân công giảng dạy mẫu (`services/teacher_service.py`):** Danh mục các lớp học phần được phân công giảng dạy cho tài khoản giảng viên hiện được cấu hình cố định trong biến từ điển `TEACHER_ASSIGNMENTS` dành cho mã giảng viên thử nghiệm `GV001`. Hệ thống chưa triển khai bảng cơ sở dữ liệu riêng để quản trị lịch phân công giảng dạy động của toàn thể giảng viên trong Khoa.

3. **Lưu trữ phiên hội thoại trên bộ nhớ tạm RAM (`services/agent_service.py`):** Quản lý phiên làm việc của Trợ lý AI hiện được lưu trữ trực tiếp trên bộ nhớ RAM của tiến trình máy chủ thông qua biến toàn cục `_SESSIONS`. Điều này đồng nghĩa với việc lịch sử đàm thoại của người dùng sẽ bị xóa bỏ khi tiến trình FastAPI khởi động lại, chưa được lưu vết lâu dài vào hệ thống lưu trữ phân tán như Redis hoặc MongoDB session collection.

4. **Giới hạn phạm vi dữ liệu lớp mở (`data/opened_courses.yaml`):** Danh mục các lớp học phần mở thực nghiệm được nạp từ tệp cấu hình cho duy nhất học kỳ 1 năm học 2026–2027 với quy mô các môn học thuộc Khoa Công nghệ thông tin. Hệ thống chưa thiết lập đường truyền kết nối API hai chiều tự động để đồng bộ trực tiếp với hệ thống quản lý đào tạo Edusoft của nhà trường theo thời gian thực.
