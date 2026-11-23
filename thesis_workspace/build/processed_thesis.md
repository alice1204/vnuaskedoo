# Chương 1: Mở đầu

## 1.1. Tính cấp thiết của đề tài

Phương thức đào tạo theo hệ thống tín chỉ đã và đang được triển khai sâu rộng tại các cơ sở giáo dục đại học ở Việt Nam. Khác với mô hình đào tạo theo niên chế truyền thống, hệ thống tín chỉ mang lại quyền tự chủ cao cho người học trong việc chủ động lựa chọn kế hoạch học tập, điều chỉnh tiến độ tốt nghiệp, cũng như đăng ký học phần linh hoạt theo năng lực và hoàn cảnh cá nhân [1]. Tuy nhiên, sự tự chủ này cũng đặt ra những thách thức lớn đối với sinh viên trong quá trình định hướng và xây dựng lộ trình học tập tối ưu qua từng học kỳ.

Tại Khoa Công nghệ thông tin thuộc Học viện Nông nghiệp Việt Nam, chương trình đào tạo thường xuyên được cập nhật để đáp ứng nhu cầu thị trường lao động, dẫn đến sự tồn tại song song của nhiều khung chương trình từ khóa 67 đến khóa 70, cùng với các ngành đào tạo mới như Khoa học dữ liệu và Trí tuệ nhân tạo. Trong bối cảnh đó, sinh viên gặp phải bài toán tối ưu hóa đa mục tiêu phức tạp trong mỗi đợt đăng ký tín chỉ: sinh viên vừa phải đảm bảo tuân thủ các quy tắc tiên quyết chặt chẽ giữa các học phần, vừa phải tìm cách sắp xếp thời khóa biểu không bị trùng lặp về thời gian giữa các lớp học phần được mở trong kỳ. Thách thức này càng trở nên nặng nề đối với những sinh viên bị nợ môn (nhận điểm F) hoặc có nhu cầu học cải thiện (các môn nhận điểm D hoặc D+). Việc tra cứu xem một môn học cũ có còn mở lớp hay không, hoặc nếu không mở thì được thay thế bằng học phần tương đương nào theo danh mục chuyển đổi (đặc biệt đối với sinh viên khóa 68 và khóa 69) thường đòi hỏi phải tra cứu thủ công qua nhiều văn bản quy định phức tạp.

Thực tế học vụ cho thấy, việc thiếu các công cụ tư vấn và hỗ trợ thông minh đã dẫn đến nhiều hệ lụy nghiêm trọng đối với sinh viên. Nhiều sinh viên đăng ký nhầm các môn học tự chọn của học kỳ 8—vốn là các học phần chỉ được phép học để thay thế Khóa luận tốt nghiệp trong trường hợp trượt khóa luận—để tích lũy ở các học kỳ sớm (học kỳ 1 đến học kỳ 7), vi phạm quy chế đào tạo của Học viện. Bên cạnh đó, tình trạng sinh viên bị cấm thi kết thúc học phần do điểm chuyên cần (thành phần 1 - TP1) dưới 5.0, hoặc trượt môn do điểm kiểm tra giữa kỳ (thành phần 2 - TP2) quá thấp mà không có cảnh báo rủi ro kịp thời, diễn ra khá phổ biến. Sinh viên thường thiếu phương pháp định lượng để tính toán xem mình cần đạt tối thiểu bao nhiêu điểm trong kỳ thi kết thúc học phần (thành phần 3 - TP3) để đạt được các mốc điểm chữ mong muốn ($A, B^+, B, C$) hoặc tối thiểu là qua môn ($D$).

Trong khi đó, hạ tầng phần mềm quản lý đào tạo hiện nay tại hầu hết các trường đại học chủ yếu tập trung vào chức năng hành chính và ghi nhận dữ liệu giao dịch tĩnh. Hệ thống chưa tích hợp các thuật toán thông minh để tự động giải quyết bài toán xung đột lịch học, cũng như thiếu vắng các giải pháp trợ lý ảo có khả năng đối thoại, giải thích quy chế và đưa ra các khuyến nghị cá nhân hóa theo tiến độ học tập thực tế của từng sinh viên. Các hệ thống chatbot truyền thống nếu có cũng chỉ dừng lại ở mức trả lời các câu hỏi thường gặp theo kịch bản có sẵn, dễ dẫn đến hiện tượng phản hồi sai lệch hoặc ảo giác thông tin khi đối diện với các tình huống học vụ cá nhân hóa.

Sự phát triển vượt bậc của các mô hình ngôn ngữ lớn (Large Language Models - LLMs) kết hợp với kỹ thuật gọi công cụ (Function Calling) và kiến trúc tác tử (ReAct Agent) mở ra cơ hội xây dựng những hệ thống cố vấn học vụ thế hệ mới [2]. Việc kết hợp giải thuật tối ưu hóa cổ điển (đảm bảo tính chính xác tuyệt đối trong việc xếp lịch không trùng) với năng lực suy luận ngôn ngữ tự nhiên của tác tử AI cho phép tạo ra một giải pháp toàn diện: vừa giải quyết bài toán kỹ thuật xếp thời khóa biểu, vừa đóng vai trò như một Cố vấn học tập tận tâm, thấu hiểu ngữ cảnh điểm số và tiến độ của từng người học.

Xuất phát từ những yêu cầu thực tiễn và cơ sở khoa học nêu trên, đề tài *"Hệ thống Xếp Thời khóa biểu & Cố vấn Học vụ Thông minh ứng dụng AI"* được lựa chọn nghiên cứu và triển khai nhằm giải quyết trực tiếp các bài toán học vụ cấp thiết tại Khoa Công nghệ thông tin – Học viện Nông nghiệp Việt Nam.

## 1.2. Mục tiêu nghiên cứu

### 1.2.1. Mục tiêu tổng quát

Mục tiêu tổng quát của đề tài là xây dựng một hệ thống phần mềm toàn diện, kết hợp giải thuật tối ưu hóa và trí tuệ nhân tạo nhằm tự động hóa quy trình đề xuất thời khóa biểu học kỳ, cung cấp trợ lý Cố vấn học vụ AI hội thoại cá nhân hóa theo hồ sơ học tập thực tế của sinh viên, đồng thời số hóa quy trình quản lý điểm số và đánh giá rủi ro học vụ dành cho giảng viên tại Khoa Công nghệ thông tin – Học viện Nông nghiệp Việt Nam.

### 1.2.2. Mục tiêu kỹ thuật cụ thể

Để hiện thực hóa mục tiêu tổng quát, đề tài xác định và hoàn thành 4 mục tiêu kỹ thuật cụ thể sau:

1. **Xây dựng giải thuật xếp thời khóa biểu tự động có phân cấp ưu tiên:** Số hóa toàn bộ khung chương trình đào tạo của 4 khóa sinh viên (K67, K68, K69, K70) và danh mục quy tắc môn tương đương; hiện thực hóa thuật toán lọc môn ứng viên kết hợp giải thuật Quay lui có cắt tỉa (Backtracking with Pruning) nhằm sinh thời khóa biểu tối ưu trong dải tín chỉ mục tiêu [$15, 25$] tín chỉ mà không bị trùng lịch học giữa bất kỳ buổi học nào trong tuần, ưu tiên giải quyết các môn nợ cần học lại.

2. **Phát triển Trợ lý Cố vấn Học vụ AI đa năng theo kiến trúc ReAct Agent:** Tích hợp mô hình ngôn ngữ lớn thế hệ mới thông qua cơ chế Function Calling với bộ 7 công cụ nghiệp vụ chuyên biệt; áp dụng kỹ thuật tiêm ngữ cảnh cá nhân hóa (Personalized Context Injection) để nhúng tự động hồ sơ điểm số và tiến độ thực tế của sinh viên vào System Prompt, loại bỏ hiện tượng ảo giác thông tin và cung cấp câu trả lời chuẩn xác theo quy chế.

3. **Hiện thực hóa mô hình tính toán điểm số và cảnh báo học vụ sớm:** Xây dựng module suy diễn toán học theo đúng Điều 21 và Điều 22 Quy chế Đào tạo của Học viện Nông nghiệp Việt Nam, cho phép tự động tính toán điểm thi kết thúc học phần ($TP3$) tối thiểu cần đạt để hướng tới các mốc điểm chữ mục tiêu ($A, B^+, B, C^+, C, D$), đồng thời chủ động phát hiện và cảnh báo sớm các nguy cơ cấm thi do điểm chuyên cần $TP1 < 5.0$, nguy cơ trượt môn do điểm giữa kỳ $TP2 < 4.0$, hoặc nguy cơ cảnh báo học tập do điểm trung bình tích lũy $GPA < 1.5$.

4. **Triển khai ứng dụng web đơn trang (Single Page Application - SPA) và sổ điểm điện tử giảng viên:** Phát triển giao diện trực quan hỗ trợ chế độ Sáng/Tối (Dark/Light Mode), hiển thị thời khóa biểu dạng danh sách và lưới thời gian trực quan; cung cấp phân hệ dành riêng cho giảng viên nhằm quản lý danh sách lớp học phần, theo dõi sổ điểm điện tử, cập nhật điểm thành phần trực tiếp và phân tích biểu đồ phổ điểm chữ ($A \rightarrow F$) phục vụ công tác quản lý đào tạo.

## 1.3. Đối tượng và phạm vi nghiên cứu

### 1.3.1. Đối tượng nghiên cứu

Đối tượng nghiên cứu của đề tài bao gồm:

* Quy chế đào tạo đại học chính quy theo hệ thống tín chỉ của Học viện Nông nghiệp Việt Nam, bao gồm các quy định về khung chương trình đào tạo, điều kiện tiên quyết, quy tắc học lại, học cải thiện, học phần thay thế, thang điểm đánh giá và tiêu chuẩn cảnh báo học tập [3].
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

### 1.3.3. Nhận diện các giới hạn và giả lập hệ thống 

Trong khuôn khổ của một Khóa luận tốt nghiệp đại học, hệ thống được thiết kế và thực thi nhằm chứng minh tính khả thi của giải thuật xếp lịch và mô hình Cố vấn học vụ AI. Đề tài chủ động nhận diện và minh bạch 4 giới hạn kỹ thuật và thành phần giả lập hiện diện trong mã nguồn:

1. **Giả lập cơ chế xác thực danh tính người dùng (`services/student_service.py`):** Hệ thống hiện hoạt động dưới dạng nguyên mẫu (prototype) phục vụ thực nghiệm. Do chưa được kết nối trực tiếp vào hạ tầng xác thực tập trung (Single Sign-On - SSO / CAS) của toàn trường, việc định danh sinh viên và giảng viên đang được giả lập thông qua biến môi trường (`MOCK_CURRENT_STUDENT_ID="671234"` và `MOCK_CURRENT_TEACHER_ID="GV001"`). Khi triển khai vào hệ thống sản xuất của nhà trường, module này sẽ được thay thế bằng cơ chế giải mã thông tin từ JSON Web Token (JWT) hoặc phiên đăng nhập SSO chính thức.

2. **Dữ liệu phân công giảng dạy mẫu (`services/teacher_service.py`):** Danh mục các lớp học phần được phân công giảng dạy cho tài khoản giảng viên hiện được cấu hình cố định trong biến từ điển `TEACHER_ASSIGNMENTS` dành cho mã giảng viên thử nghiệm `GV001`. Hệ thống chưa triển khai bảng cơ sở dữ liệu riêng để quản trị lịch phân công giảng dạy động của toàn thể giảng viên trong Khoa.

3. **Lưu trữ phiên hội thoại trên bộ nhớ tạm RAM (`services/agent_service.py`):** Quản lý phiên làm việc của Trợ lý AI hiện được lưu trữ trực tiếp trên bộ nhớ RAM của tiến trình máy chủ thông qua biến toàn cục `_SESSIONS`. Điều này đồng nghĩa với việc lịch sử đàm thoại của người dùng sẽ bị xóa bỏ khi tiến trình FastAPI khởi động lại, chưa được lưu vết lâu dài vào hệ thống lưu trữ phân tán như Redis hoặc MongoDB session collection.

4. **Giới hạn phạm vi dữ liệu lớp mở (`data/opened_courses.yaml`):** Danh mục các lớp học phần mở thực nghiệm được nạp từ tệp cấu hình cho duy nhất học kỳ 1 năm học 2026–2027 với quy mô các môn học thuộc Khoa Công nghệ thông tin. Hệ thống chưa thiết lập đường truyền kết nối API hai chiều tự động để đồng bộ trực tiếp với hệ thống quản lý đào tạo Edusoft của nhà trường theo thời gian thực.

# Chương 2: Cơ sở lý thuyết và Tổng quan nghiên cứu

Chương 2 phân tích tổng quan các công trình nghiên cứu liên quan, thiết lập cơ sở lý thuyết của Bài toán Thỏa mãn Ràng buộc (CSP) áp dụng cho xếp lịch học cá nhân, đồng thời làm rõ các nguyên lý công nghệ cốt lõi của Trợ lý AI và kiến trúc lưu trữ dữ liệu.

## 2.1. Tổng quan các công trình nghiên cứu liên quan

### 2.1.1. Các hệ thống hỗ trợ học vụ và xếp thời khóa biểu trong nước

Tại Việt Nam, các phần mềm như Edusoft, Daotao quản lý hồ sơ và đăng ký môn học hiệu quả ở quy mô toàn trường [4]. Tuy nhiên, dưới góc độ hỗ trợ quyết định cá nhân hóa cho người học, các hệ thống hiện hành bộc lộ 3 khoảng trống nghiên cứu lớn:

1. **Bản chất giao dịch tĩnh và thiếu giải thuật tối ưu:** Cổng đào tạo vận hành thuần giao dịch (Transaction-based). Sinh viên phải tự tra cứu danh mục lớp mở, tự kiểm tra trùng lịch thủ công và đăng ký từng môn mà không nhận được gợi ý tối ưu tự động khi xảy ra xung đột.
2. **Thiếu trợ lý thông minh giải đáp quy chế:** Các thắc mắc về môn tiên quyết, môn tương đương K68–K69, chuẩn đầu ra và cảnh báo học vụ chỉ được tra cứu thủ công qua văn bản PDF. Một số chatbot thử nghiệm [5] chủ yếu dựa trên kịch bản cứng nhắc, không truy vấn được dữ liệu học vụ cá nhân hóa theo thời gian thực.
3. **Quản lý điểm số mang tính thụ động, thiếu cơ chế dự báo cảnh báo sớm:** Bảng điểm trực tuyến hiện nay chỉ hiển thị các con số thống kê kết quả học tập đã hoàn thành. Hệ thống thiếu hoàn toàn công cụ hỗ trợ người học dự báo điểm thi kết thúc học phần ($TP3$) cần đạt để hướng tới các mức điểm chữ mục tiêu ($A, B^+, B, C$), cũng như chưa chủ động phát hiện sớm nguy cơ cấm thi dựa trên điểm chuyên cần ($TP1 < 5.0$) trước khi kỳ thi diễn ra.

Để làm rõ khoảng trống công nghệ này, **Bảng 2.1** tổng hợp so sánh tính năng then chốt giữa các hệ thống quản lý học vụ hiện hành tại Việt Nam với giải pháp đề xuất của đề tài.

**Bảng 2.1. So sánh tính năng các hệ thống quản lý học vụ hiện hành tại Việt Nam**

| Hệ thống / Giải pháp | Xếp TKB tự động cá nhân | Cố vấn AI hội thoại | Cảnh báo học vụ sớm | Tương thích quy chế tín chỉ | Khả năng mở rộng / Nhận xét kỹ thuật |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Cổng Edusoft / Daotao** *(Hệ thống phổ biến)* | Không (Đăng ký thủ công) | Không có | Thụ động (Chỉ hiển thị GPA sau kỳ) | Tuân thủ quy chế cơ bản | Hệ thống đóng, RDBMS nguyên khối, không cung cấp API gợi ý cho sinh viên. |
| **Phần mềm xếp TKB toàn trường** *(TKB, FET)* | Chỉ xếp lịch tổng thể cho trường | Không có | Không có | Phù hợp bài toán xếp phòng/giảng viên | Xếp lịch cấp trường; không hỗ trợ sinh viên tự lập lịch cá nhân. |
| **Chatbot hỗ trợ sinh viên** *(Một số trường ĐH)* | Không có | Chatbot rule-based / intent cứng | Không có | Tra cứu câu hỏi thường gặp (FAQ) | Chatbot FAQ cứng nhắc; không truy cập được cơ sở dữ liệu điểm cá nhân. |
| **Hệ thống đề xuất trong đề tài** *(Khoa CNTT - HVN)* | **Tự động tối ưu** (CSP Backtracking) | **Agentic AI** (ReAct + Tool Calling) | **Chủ động** (Dự báo TP3 & cấm thi) | **Chuyên sâu** (Quy chế 1126 & môn tương đương) | FastAPI bất đồng bộ, Dual-Store chịu lỗi cao, giao diện SPA hiện đại. |

### 2.1.2. Nghiên cứu quốc tế về ứng dụng CSP và LLM trong giáo dục

Trên trường quốc tế, bài toán xếp thời khóa biểu và tư vấn học thuật cá nhân hóa là hai chủ đề nghiên cứu kinh điển với nhiều công trình công bố uy tín:

Bài toán xếp thời khóa biểu đại học (University Timetabling Problem - UTP) là bài toán tối ưu tổ hợp thuộc lớp NP-hard [6]. Nghiên cứu quốc tế chia thành hai hướng: (1) Tiếp cận chính xác (ILP, CSP) đảm bảo tìm nghiệm tối ưu toàn cục; (2) Tiếp cận phỏng sinh học (GA, SA, PSO) tìm nghiệm xấp xỉ cho bài toán quy mô lớn.

Sơ đồ phân loại các hướng tiếp cận bài toán xếp thời khóa biểu được mô tả trên **Hình 2.1**.



![](../assets/diagrams/mermaid_3901c332b858.png)


*Hình 2.1. Sơ đồ phân loại các hướng tiếp cận bài toán xếp thời khóa biểu (Exact vs Heuristic)*

Đối với bài toán xếp lịch học cá nhân của đề tài—nơi các ràng buộc về phòng học và giảng viên đã được cố định sẵn trong danh mục lớp mở của Học viện—mục tiêu không phải là giải bài toán toàn trường mà là chọn ra tập hợp các lớp học phần thỏa mãn dải tín chỉ mục tiêu [$15, 25$] tín chỉ và tuyệt đối không trùng giờ học. Do đó, hướng tiếp cận **CSP kết hợp giải thuật Quay lui có cắt tỉa nhánh (Backtracking with Pruning)** là lựa chọn tối ưu vượt trội so với các thuật toán Heuristic: giải thuật đảm bảo $100\%$ tính chính xác của nghiệm, không gặp rủi ro rơi vào cực trị địa phương và đạt thời gian xử lý thực tế dưới $15\text{ ms}$.

Trong tư vấn học vụ, các mô hình ngôn ngữ lớn (LLM) mở ra tiềm năng giao tiếp tự nhiên [7]. Tuy nhiên, việc áp dụng LLM thuần túy dễ gặp ảo giác (Hallucination) dẫn đến tính sai điểm hoặc bịa đặt quy chế. Để khắc phục, nghiên cứu áp dụng mô hình Tác tử AI (Agentic AI) dựa trên kiến trúc ReAct (Reasoning + Acting) kết hợp gọi công cụ (Tool Calling). LLM đóng vai trò nhận thức suy luận, còn thao tác tra cứu điểm, lọc môn và kiểm tra quy chế được ủy thác cho các hàm nghiệp vụ xác định.

## 2.2. Cơ sở lý thuyết về bài toán thỏa mãn ràng buộc và giải thuật xếp lịch

### 2.2.1. Bài toán thỏa mãn ràng buộc (Constraint Satisfaction Problem - CSP)

Trong lý thuyết Trí tuệ nhân tạo, Bài toán Thỏa mãn Ràng buộc (CSP) là khung hình thức toán học mạnh mẽ dùng để biểu diễn và giải quyết các bài toán tối ưu tổ hợp [8]. Một bài toán CSP hình thức được định nghĩa bởi bộ ba:
$$\mathcal{P} = \langle X, D, C \rangle$$

Trong đó:
* $X = \{X_1, X_2, \dots, X_n\}$ là tập hữu hạn gồm $n$ biến số của bài toán.
* $D = \{D_1, D_2, \dots, D_n\}$ là tập hợp các miền giá trị tương ứng của các biến, trong đó mỗi biến $X_i$ chỉ nhận giá trị trong miền rời rạc $D_i$.
* $C = \{C_1, C_2, \dots, C_m\}$ là tập hợp gồm $m$ ràng buộc toán học, xác định các tổ hợp giá trị hợp lệ giữa các biến.

Một nghiệm của bài toán CSP là phép gán đầy đủ cho các biến sao cho mọi ràng buộc trong $C$ đều được thỏa mãn đồng thời.

Trong bài toán xếp thời khóa biểu cá nhân của đề tài, các thành phần hình thức của CSP được ánh xạ trực tiếp sang các thực thể nghiệp vụ học vụ cụ thể trong **Bảng 2.2**.

**Bảng 2.2. Ánh xạ các thành phần bài toán CSP sang bài toán xếp thời khóa biểu sinh viên**

| Thành phần CSP | Định nghĩa lý thuyết hình thức | Thành phần tương ứng trong bài toán xếp lịch | Triển khai thực tế trong mã nguồn |
| :--- | :--- | :--- | :--- |
| **Tập biến số ($X$)** | Tập hợp các biến cần tìm giá trị: $X = \{X_1, \dots, X_n\}$ | Danh mục các môn học ứng viên hợp lệ của sinh viên trong học kỳ | `candidate_courses`: Danh sách các môn học sinh viên đủ điều kiện tiên quyết và chưa hoàn thành. |
| **Miền giá trị ($D$)** | Tập các giá trị hợp lệ của từng biến: $D_i = \{v_{i1}, \dots, v_{ik}\}$ | Danh sách các lớp học phần mở thực tế cho từng môn học | `opened_courses[course_code].classes`: Tập hợp các lớp với lịch học, giảng viên và phòng học cụ thể. |
| **Ràng buộc cứng ($C_{\text{hard}}$)** | Các điều kiện bắt buộc $100\%$ không được vi phạm | 1. Không trùng thời gian học giữa các buổi.<br>2. Mỗi môn học chỉ đăng ký tối đa 1 lớp.<br>3. Tổng tín chỉ không vượt quá trần quy chế ($MaxCredits \le 25$). | Cài đặt tại hàm `check_conflict()` và kiểm tra tổng tín chỉ trong `services/scheduler.py`. |
| **Ràng buộc mềm ($C_{\text{soft}}$)** | Mục tiêu tối ưu hóa nghiệm | 1. Tổng số tín chỉ đạt sát $TargetCredits$.<br>2. Ưu tiên các môn nợ cần học lại.<br>3. Phân bố đều các buổi học trong tuần. | Cài đặt thông qua chiến lược sắp xếp biến (Variable Ordering) trước khi quay lui. |

Để kiểm tra ràng buộc cứng không trùng lịch giữa hai buổi học bất kỳ, hệ thống chuẩn hóa chuỗi thời gian của mỗi lớp học phần thành bộ ba:
$$\text{Session} = (d, s, e)$$
với $d \in \{2, 3, 4, 5, 6, 7\}$ là thứ trong tuần, $s$ là tiết bắt đầu và $e$ là tiết kết thúc ($1 \le s \le e \le 10$). Hai buổi học $A = (d_A, s_A, e_A)$ và $B = (d_B, s_B, e_B)$ xảy ra xung đột khi và chỉ khi:
$$\text{Conflict}(A, B) = \text{True} \iff (d_A = d_B) \land (\max(s_A, s_B) \le \min(e_A, e_B))$$

### 2.2.2. Giải thuật Quay lui (Backtracking) và kỹ thuật cắt tỉa không gian trạng thái

Giải thuật Quay lui (Backtracking Search) là dạng cơ bản của thuật toán tìm kiếm theo chiều sâu (DFS) được thiết kế đặc thù cho bài toán CSP [9]. Thay vì sinh ngẫu nhiên toàn bộ tổ hợp lịch rồi kiểm tra tính hợp lệ, giải thuật gán giá trị tuần tự cho từng biến. Tại mỗi bước gán thử nghiệm, hệ thống kiểm tra ngay các ràng buộc cứng: nếu xuất hiện xung đột, nhánh tìm kiếm đó bị cắt tỉa ngay lập tức (Pruning) và giải thuật quay lui lên bước trước để thử giá trị khác.

Trong bài toán của đề tài, không gian trạng thái được duyệt theo cây quyết định đệ quy. Để bảo đảm tìm ra phương án tối ưu trong thời gian thực, giải thuật được tăng cường **3 kỹ thuật cắt tỉa và điều hướng không gian trạng thái**:

1. **Cắt tỉa nhánh vượt trần tín chỉ (Upper-Bound Credit Pruning):** Theo Điều 13 Quy chế đào tạo 1126, sinh viên không được đăng ký vượt quá trần 25 tín chỉ trong học kỳ chính. Khi duyệt tới trạng thái bộ phận, nếu tổng tín chỉ tích lũy cộng thêm số tín chỉ của môn học đang xét vượt quá 25 tín chỉ ($TotalCredits + credits(X_i) > 25$), nhánh tìm kiếm đó bị hủy bỏ ngay lập tức mà không cần kiểm tra chi tiết các lớp học phần bên trong.
2. **Cắt tỉa xung đột lịch tức thời (Early Conflict Pruning):** Khi gán thử nghiệm một lớp học phần $c \in D_i$, hàm `has_conflict(c, current_schedule)` duyệt qua danh sách các buổi học của $c$ đối chiếu với các buổi học của các lớp đã chọn. Nếu có ít nhất một buổi trùng thứ và giao tiết, lớp đó bị loại bỏ ngay lập tức.
3. **Sắp xếp thứ tự biến theo ưu tiên học vụ và Dừng sớm (Variable Ordering & Early Exit):** Trước khi đưa vào quay lui, danh sách môn học được sắp xếp ưu tiên theo 3 bậc: (1) Môn nợ điểm $F$ bắt buộc học lại; (2) Môn học đúng kỳ theo tiến độ chuẩn; (3) Môn học vượt kỳ trên. Đồng thời, cơ chế dừng sớm (Early Exit) được kích hoạt ngay khi tổng số tín chỉ tích lũy đạt chính xác giá trị $TargetCredits$ do sinh viên chỉ định, giúp giải thuật kết thúc sau chưa đầy $0.5\text{ ms}$ mà không cần duyệt vét cạn toàn bộ cây không gian.

Nhờ sự kết hợp giữa mô hình CSP hình thức và giải thuật quay lui có cắt tỉa nhánh chặt chẽ, hệ thống bảo đảm tìm ra lịch học tối ưu tức thì. Tuy nhiên, để lịch học được lập một cách phù hợp với năng lực và mục tiêu cá nhân, sinh viên cần một kênh tư vấn học vụ thông minh. Mục 2.3 tiếp theo sẽ trình bày cơ sở lý thuyết về mô hình ngôn ngữ lớn và kỹ thuật Agentic AI được sử dụng để xây dựng Trợ lý Cố vấn học vụ trong đề tài.

Bên cạnh việc giải quyết bài toán cốt lõi về tối ưu hóa thời khóa biểu bằng mô hình thỏa mãn ràng buộc và giải thuật quay lui như đã phân tích tại Mục 2.2, việc xây dựng một hệ thống cố vấn học tập thông minh, tin cậy và sẵn sàng vận hành liên tục trong môi trường đào tạo đại học đòi hỏi sự kết hợp đồng bộ của các công nghệ phần mềm và trí tuệ nhân tạo hiện đại. Mục này tập trung làm rõ cơ sở lý thuyết của mô hình ngôn ngữ lớn (LLM), mẫu hình kiến trúc tác tử tương tác (ReAct Agent) kết hợp cơ chế gọi công cụ (Function Calling), kỹ thuật tiêm ngữ cảnh cá nhân hóa (Context Injection) và giải thuật truy hồi quy chế đa dạng hóa (MMR). Đồng thời, mục này phân tích các luận cứ kỹ thuật trong việc lựa chọn khung ứng dụng FastAPI bất đồng bộ và kiến trúc lưu trữ dữ liệu kép Dual-Store bảo đảm tính sẵn sàng cao.

## 2.3. Cơ sở lý thuyết về mô hình ngôn ngữ lớn và kỹ thuật Agentic AI

### 2.3.1. Mô hình Gemini và cơ chế gọi công cụ (Function Calling)

Trong bài toán cố vấn học vụ, việc sử dụng mô hình ngôn ngữ lớn (LLM) thuần túy dạng văn bản đầu vào – văn bản đầu ra (Text-to-Text) bộc lộ nhược điểm cố hữu về ảo giác thông tin (Hallucination) khi phải thực hiện các phép tính điểm số hoặc tra cứu quy chế chính xác [10]. Để giải quyết rào cản này, hệ thống lựa chọn mô hình **Gemini 3.1 Flash Lite** kết hợp cơ chế gọi công cụ (Function Calling / Tool Use) làm động cơ nhận thức trung tâm [11].

Về mặt nguyên lý, cơ chế Function Calling phân tách rõ ràng hai nhiệm vụ: năng lực suy luận ngôn ngữ của mô hình AI và năng lực thực thi nghiệp vụ xác định của hệ thống phần mềm. Thay vì để LLM tự tính toán điểm hay đoán lịch học, mô hình chỉ đóng vai trò phân tích ý định (Intent Recognition), trích xuất tham số có cấu trúc và ủy thác việc thực thi cho các hàm nghiệp vụ Python. Quy trình vận hành gồm 4 bước tuần tự:

1. **Định nghĩa lược đồ công cụ (Tool Schema Definition):** Các hàm nghiệp vụ của hệ thống được mô tả dưới dạng đặc tả JSON Schema chuẩn, bao gồm tên hàm (`name`), mô tả chức năng (`description`) và các tham số đầu vào (`parameters`). Hệ thống cung cấp 7 công cụ nghiệp vụ chuyên sâu phục vụ Cố vấn AI.
2. **Khai báo công cụ trong phiên hội thoại:** Khi khởi tạo phiên chat qua Gemini API, danh sách lược đồ công cụ được nhúng vào cấu hình mô hình (`tools=[...]`). Khi nhận được câu hỏi từ người dùng, mô hình đối chiếu ngữ cảnh để quyết định trả lời trực tiếp hoặc phát tín hiệu yêu cầu gọi công cụ (`function_call`).
3. **Thực thi công cụ cục bộ (Local Tool Execution):** Khi nhận được phản hồi chứa yêu cầu gọi hàm từ API, hệ thống phân tích tên hàm và các tham số thực tế, sau đó tự động chuyển tiếp tới hàm Python nội bộ tương ứng để truy vấn cơ sở dữ liệu và thu thập kết quả thật.
4. **Tổng hợp phản hồi cuối cùng (Final Response Generation):** Kết quả trả về từ hàm Python được đóng gói thành thông điệp `FunctionResponse` gửi ngược lại cho mô hình ngôn ngữ. LLM dựa trên kết quả xác thực này để tổng hợp câu trả lời tự nhiên, chính xác gửi tới người học.

Nhờ cơ chế Function Calling, hệ thống loại bỏ hoàn toàn hiện tượng ảo giác trong các phép tính điểm số và quy chế, bảo đảm tính xác thực học thuật tuyệt đối. Đồng thời, để nâng cao độ bền vững trước rủi ro nghẽn mạng hoặc cạn kiệt tài nguyên API (Rate Limit HTTP 429), hệ thống thiết lập cơ chế dự phòng đa mô hình (Fallback Models: `gemini-3.1-flash-lite` $\rightarrow$ `gemini-2.5-flash`), tự động chuyển đổi sang mô hình kế tiếp mà không làm gián đoạn trải nghiệm người dùng.

### 2.3.2. Mẫu hình kiến trúc ReAct và kỹ thuật tiêm ngữ cảnh (Context Injection)

Để điều phối chuỗi tương tác phức tạp giữa sinh viên, mô hình ngôn ngữ và tập hợp các công cụ nghiệp vụ, hệ thống áp dụng mẫu hình kiến trúc **ReAct (Reasoning and Acting)** [12].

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

## 2.4. Công nghệ nền tảng và giải pháp lưu trữ dữ liệu

### 2.4.1. Khung ứng dụng FastAPI và kiến trúc xử lý bất đồng bộ

Hệ thống yêu cầu xử lý đồng thời nhiều tác vụ nặng (thuật toán Backtracking xếp lịch, truy xuất quy chế TF-IDF/MMR) và các luồng gọi LLM API có độ trễ mạng biến thiên. Do đó, việc lựa chọn khung ứng dụng backend đóng vai trò then chốt đối với hiệu năng hệ thống [13]. Đề tài lựa chọn khung ứng dụng **FastAPI** dựa trên 3 lý do kỹ thuật cốt lõi:

1. **Kiến trúc bất đồng bộ (Asynchronous Event Loop):** FastAPI tuân thủ tiêu chuẩn ASGI (Asynchronous Server Gateway Interface), vận hành trên máy chủ Uvicorn. Cơ chế `async/await` cho phép giải phóng tiến trình chính trong thời gian chờ đợi phản hồi từ Gemini API hoặc MongoDB Atlas, giúp một tiến trình máy chủ duy nhất có thể phục vụ hàng nghìn kết nối đồng thời với mức tiêu hao bộ nhớ RAM thấp.
2. **Kiểm thực dữ liệu tự động với Pydantic:** Toàn bộ dữ liệu đầu vào và đầu ra của 15 RESTful API được ràng buộc qua các lược đồ Pydantic (`ScheduleRequest`, `TargetScoreRequest`, `UpdateGradeRequest`). Cơ chế này tự động kiểm tra kiểu dữ liệu, bắt lỗi biên (như số tín chỉ âm hoặc điểm vượt quá 10) và trả về mã lỗi HTTP 422 chuẩn xác trước khi chuyển dữ liệu vào tầng xử lý logic.
3. **Hỗ trợ truyền phát dữ liệu thời gian thực (Server-Sent Events - SSE):** Giao thức SSE được ứng dụng cho kênh chat của Trợ lý Cố vấn AI (`/chat/stream`), cho phép truyền các token phản hồi của mô hình ngôn ngữ lớn ngay khi vừa được sinh ra theo luồng dữ liệu liên tục (`text/event-stream`), loại bỏ cảm giác chờ đợi của sinh viên trên giao diện web.

### 2.4.2. Cơ sở dữ liệu NoSQL MongoDB và giải pháp lưu trữ kép (Hybrid Dual-Store)

Dữ liệu học vụ tín chỉ có đặc thù phân cấp sâu, cấu trúc tài liệu nhúng phức tạp và thay đổi linh hoạt theo từng khóa đào tạo:
* Hồ sơ sinh viên chứa mảng các học phần đang học và môn nợ điểm $F$.
* Danh mục lớp mở chứa từ điển lồng nhau với thông tin lịch học nhiều buổi trong tuần (`day_of_week`, `start_period`, `end_period`, `room`).
* Bảng điểm lưu trữ các cấu trúc điểm thành phần ($TP1, TP2, TP3$) biến động theo đặc thù môn học.

Nếu sử dụng cơ sở dữ liệu quan hệ truyền thống (RDBMS), việc lưu trữ các cấu trúc này đòi hỏi phải phân rã thành nhiều bảng liên kết và thực hiện nhiều phép nối bảng (`JOIN`) phức tạp, làm giảm đáng kể hiệu năng truy vấn. Do đó, đề tài lựa chọn cơ sở dữ liệu NoSQL hướng tài liệu **MongoDB** làm giải pháp lưu trữ trung tâm [14]. Định dạng BSON của MongoDB cho phép lưu trữ trọn vẹn các thực thể học vụ phức tạp trong một tài liệu duy nhất (Document-Oriented), tối ưu hóa tốc độ đọc ghi và hỗ trợ đánh chỉ mục đa dạng.

Tuy nhiên, trong môi trường giáo dục đại học, đường truyền Internet giữa máy chủ cục bộ và cụm đám mây MongoDB Atlas có thể gặp sự cố gián đoạn. Để bảo đảm hệ thống luôn sẵn sàng vận hành $100\%$, đề tài thiết kế kiến trúc **Lưu trữ kép (Hybrid Dual-Store)**:
* **Tầng lưu trữ chính (Primary Cloud Store - MongoDB Atlas):** Quản lý tập trung 6 collections, phục vụ môi trường triển khai trực tuyến với khả năng đánh chỉ mục nâng cao.
* **Tầng lưu trữ dự phòng (Secondary Local Store - YAML/JSON):** Lưu trữ bản sao dữ liệu tĩnh trong thư mục `data/` của dự án (`students.yaml`, `curriculums.yaml`, `course_equivalents.yaml`, `opened_courses.yaml`, `grades.yaml`, `regulations.json`).
* **Cơ chế chuyển mạch tự động (Failover Switch):** Hàm `get_database()` kiểm tra kết nối với ngưỡng chờ `serverSelectionTimeoutMS = 4000`. Khi phát hiện mất mạng, hệ thống tự động kích hoạt chế độ Fallback sang tầng lưu trữ cục bộ chỉ trong $0.15\text{ ms}$, bảo đảm toàn bộ dịch vụ xếp lịch, tư vấn AI và bảng điểm tiếp tục hoạt động bình thường.
* **Cơ chế ghi đồng thời (Dual-Write Consistency):** Khi giảng viên cập nhật điểm, hệ thống thực thi cập nhật nguyên tử trên MongoDB Atlas đồng thời ghi đè tệp `data/grades.yaml`, duy trì trạng thái dữ liệu nhất quán $100\%$ giữa đám mây và cục bộ.

Sự kết hợp giữa khung ứng dụng FastAPI bất đồng bộ, mô hình ngôn ngữ Gemini với kiến trúc ReAct Agent, và giải pháp lưu trữ kép Hybrid Dual-Store tạo nên nền tảng công nghệ vững chắc. Đây là cơ sở kỹ thuật để Chương 3 tiến hành phân tích yêu cầu, thiết kế kiến trúc chi tiết và hiện thực hóa các giải thuật nghiệp vụ của hệ thống.

# Chương 3: Phân tích, thiết kế và đề xuất giải pháp

Chương 3 trình bày toàn diện quá trình phân tích yêu cầu, thiết kế kiến trúc hệ thống và xây dựng các giải thuật cốt lõi cho hệ sinh thái phần mềm Cố vấn học tập AI và Hỗ trợ xếp thời khóa biểu thông minh tại Khoa Công nghệ thông tin – Học viện Nông nghiệp Việt Nam. Xuất phát từ việc khảo sát thực tế Quy chế đào tạo và nhu cầu của người học, chương này mô hình hóa các luật nghiệp vụ học vụ, đặc tả yêu cầu chức năng và phi chức năng, xây dựng kiến trúc 3 tầng bền vững với cơ chế Dual-Store Fallback, chi tiết hóa cơ sở dữ liệu NoSQL, mô hình hóa 4 thuật toán tối ưu và thiết kế 15 RESTful API endpoints cùng giao diện Single Page Application hiện đại.

## 3.1. Phân tích yêu cầu hệ thống và mô hình hóa quy chế đào tạo

### 3.1.1. Khảo sát nghiệp vụ đào tạo tín chỉ và mô hình hóa Quy chế Học viện

Hệ thống đào tạo đại học vận hành theo Quy chế Đào tạo tín chỉ số 1126/QĐ-HVN [15]. Để tự động hóa quy trình nghiệp vụ, hệ thống mô hình hóa 5 điều khoản trọng yếu: (1) Điều 13 quy định khối lượng đăng ký [10, 25] tín chỉ trong kỳ chính làm biên ràng buộc cứng; (2) Điều 18 quy định điều kiện dự thi ($TP1 \ge 5.0$, vắng $\le 20\%$), vi phạm sẽ bị cấm thi; (3) Điều 21 chuẩn hóa thang điểm 10, thang điểm chữ và thang điểm 4 theo trọng số 0.1, 0.3, 0.6; (4) Điều 22 quy định ngưỡng CPA cảnh báo học tập theo từng năm; (5) Điều 25 quy định điều kiện xét làm Khóa luận tốt nghiệp ($\ge 115\text{ TC}, CPA \ge 2.50$) hoặc học học phần thay thế.

**Bảng 3.1. Bảng quy chuẩn các điều khoản Quy chế Đào tạo Học viện tích hợp trong hệ thống**

| Điều khoản | Tên điều khoản Quy chế 1126 | Tham số kỹ thuật mô hình hóa | Quy tắc ràng buộc trong hệ thống | Áp dụng trong mã nguồn |
| :---: | :--- | :--- | :--- | :--- |
| **Điều 13** | Đăng ký khối lượng học tập | $MinCredits = 10$, $MaxCredits = 25$ | Cắt tỉa nhánh vượt trần $> 25\text{ TC}$; chặn kiểm thực API trả về mã lỗi HTTP 422 nếu $Credits < 10$ hoặc $> 25$. | `services/scheduler.py`, `models/schemas.py` |
| **Điều 18** | Điều kiện dự thi kết thúc học phần | $TP1_{\text{min}} = 5.0$, $MaxAbsentRatio = 0.20$ | Bắt buộc kiểm tra $TP1 \ge 5.0$; tự động kích hoạt cờ cảnh báo cấm thi và hủy tính toán điểm $TP3$ mục tiêu. | `services/grade_calculator.py`, `services/teacher_service.py` |
| **Điều 21** | Đánh giá học phần và thang điểm | Thang 10, thang chữ, thang 4; trọng số $w = [0.1, 0.3, 0.6]$ | Áp dụng công thức suy diễn tính điểm thi kết thúc học phần $TP3$ tối thiểu cần đạt để đạt mốc điểm chữ mục tiêu. | `services/grade_calculator.py` (hàm `score_to_letter_and_gpa`) |
| **Điều 22** | Cảnh báo kết quả học tập | Ngưỡng CPA cảnh báo: 1.20, 1.40, 1.60, 1.80 | Cố vấn AI chủ động truy xuất CPA, cảnh báo sớm nguy cơ vi phạm và ưu tiên xếp học lại môn nợ. | `services/agent_service.py`, `services/academic_rules.py` |
| **Điều 25** | Khóa luận tốt nghiệp và môn thay thế | Ngưỡng KLTN: Tích lũy $\ge 115\text{ TC}$, $CPA \ge 2.50$ | Cố vấn AI đối soát điều kiện KLTN; đề xuất học phần thay thế tương đương đối với K68–K69. | `services/agent_service.py` (hàm `get_student_summary`) |

Việc mô hình hóa 5 điều khoản quy chế trọng yếu nêu trên tạo tiền đề vững chắc để thiết kế các luật suy diễn trong giải thuật lọc môn học ứng viên, kiểm tra biên đăng ký khối lượng tín chỉ và phát hiện sớm nguy cơ học vụ. Mô hình này đảm bảo toàn bộ các tính toán của hệ thống luôn bám sát khung pháp lý đào tạo của Học viện Nông nghiệp Việt Nam.

Lưu đồ quy trình đăng ký học phần và xét cảnh báo học vụ theo Quy chế Học viện được mô tả trong *Hình 3.1*.



![](../assets/diagrams/mermaid_21fd5014488d.png)


*Hình 3.1. Quy trình đăng ký học phần và xét cảnh báo học vụ theo Quy chế Học viện*

### 3.1.2. Đặc tả yêu cầu chức năng cho Sinh viên và Giảng viên

Hệ thống phục vụ hai nhóm tác nhân chính: **Sinh viên** và **Giảng viên**. Sơ đồ phân rã chức năng tổng thể của hệ thống được mô tả trong *Hình 3.2*.



![](../assets/diagrams/mermaid_9d92c4f77049.png)


*Hình 3.2. Sơ đồ phân rã chức năng hệ thống (Functional Decomposition Diagram)*

Danh mục 4 Use Case then chốt của hệ thống được tổng hợp trong **Bảng 3.2**.

**Bảng 3.2. Bảng tổng hợp yêu cầu chức năng hệ thống (Use Case Index)**

| Mã UC | Tên Use Case | Tác nhân chính (Actor) | Mô tả tóm tắt chức năng nghiệp vụ | Mức độ ưu tiên |
| :---: | :--- | :--- | :--- | :---: |
| **UC01** | Xếp thời khóa biểu tự động | Sinh viên | Tự động chọn lọc và sắp xếp lịch học tối ưu không xung đột trong dải tín chỉ mục tiêu [$15, 25$]. | Bắt buộc (Cao nhất) |
| **UC02** | Cố vấn học vụ AI hội thoại | Sinh viên | Tư vấn lộ trình học tập, giải đáp quy chế, kiểm tra môn tiên quyết và dự báo điểm thông qua Agentic AI. | Bắt buộc (Cao nhất) |
| **UC03** | Tính điểm thi cuối kỳ mục tiêu | Sinh viên | Tính toán điểm thi $TP3$ tối thiểu cần đạt để đạt mốc điểm chữ kỳ vọng ($A, B^+, B, C$) hoặc cảnh báo cấm thi. | Bắt buộc |
| **UC04** | Quản lý sổ điểm và thống kê lớp | Giảng viên | Xem danh sách lớp phụ trách, cập nhật điểm thành phần trực tiếp, phân tích phổ điểm và phát hiện cấm thi. | Bắt buộc |

Dưới đây là bảng đặc tả chi tiết luồng sự kiện cho 2 Use Case cốt lõi quan trọng nhất của hệ thống:

**a) Đặc tả Use Case Xếp thời khóa biểu tự động (UC01)**

**Bảng 3.3. Đặc tả chi tiết Use Case Xếp thời khóa biểu tự động (UC01)**

| Thuộc tính đặc tả | Nội dung chi tiết |
| :--- | :--- |
| **Mã Use Case** | **UC01** |
| **Tên Use Case** | **Xếp thời khóa biểu học kỳ tự động (Automatic Schedule Generation)** |
| **Tác nhân (Actor)** | Sinh viên |
| **Mô tả tóm tắt** | Sinh viên chọn số tín chỉ mục tiêu (15–25 TC) và tùy chọn cho phép học vượt; hệ thống tự động lọc môn ứng viên hợp lệ và chạy giải thuật CSP Backtracking để xếp lịch học tối ưu không xung đột. |
| **Tiền điều kiện (Pre-conditions)** | Sinh viên đã đăng nhập; hệ thống đã nạp đầy đủ danh mục lớp mở học kỳ hiện tại (`opened_courses`). |
| **Hậu điều kiện (Post-conditions)** | Hiển thị phương án thời khóa biểu tối ưu dạng danh sách và dạng lưới tuần trực quan. |
| **Luồng sự kiện chính (Main Flow)** | 1. Sinh viên truy cập phân hệ "Xếp thời khóa biểu", cấu hình số tín chỉ ($15 \le TargetCredits \le 25$) và cờ học vượt.<br>2. Sinh viên nhấn "Tạo thời khóa biểu", gửi yêu cầu `POST /schedule`.<br>3. Backend lọc môn ứng viên hợp lệ (`candidate_courses`), sắp xếp ưu tiên và chạy giải thuật CSP Backtracking.<br>4. Hệ thống trả về phương án lớp học phần tối ưu đạt số tín chỉ mục tiêu.<br>5. Giao diện hiển thị đồng thời dạng danh sách và dạng lưới tuần trực quan. |
| **Luồng nhánh (Alternative Flows)** | **A1. Không tìm thấy phương án đạt đúng số tín chỉ:** Thuật toán chọn phương án dự phòng tốt nhất có số tín chỉ gần nhất không vượt quá trần quy chế và hiển thị thông báo giải thích.<br>**A2. Bật tùy chọn học vượt:** Hệ thống tự động bổ sung các môn mở kỳ trên đã thỏa mãn tiên quyết vào tập ứng viên. |
| **Luồng ngoại lệ (Exception Flows)** | **E1. Số tín chỉ ngoài dải quy định ($< 10$ hoặc $> 25$):** Backend trả về mã lỗi HTTP 422, giao diện hiển thị cảnh báo vi phạm Điều 13.<br>**E2. Sinh viên không còn môn học hợp lệ:** Hệ thống hiển thị thông báo đã hoàn thành toàn bộ chương trình đào tạo. |

**b) Đặc tả Use Case Cố vấn học vụ AI hội thoại (UC02)**

**Bảng 3.4. Đặc tả chi tiết Use Case Cố vấn học vụ AI hội thoại (UC02)**

| Thuộc tính đặc tả | Nội dung chi tiết |
| :--- | :--- |
| **Mã Use Case** | **UC02** |
| **Tên Use Case** | **Cố vấn học tập AI tương tác tự nhiên (Conversational AI Academic Advising)** |
| **Tác nhân (Actor)** | Sinh viên |
| **Mô tả tóm tắt** | Cung cấp kênh hội thoại tự nhiên hỗ trợ sinh viên tra cứu quy chế, tư vấn môn học, kiểm tra điều kiện tiên quyết và tính điểm số cá nhân hóa thông qua ReAct Agent có khả năng gọi công cụ. |
| **Tiền điều kiện (Pre-conditions)** | Sinh viên đã đăng nhập; dịch vụ Gemini API và cơ sở dữ liệu học vụ đang hoạt động bình thường. |
| **Hậu điều kiện (Post-conditions)** | Câu trả lời được truyền phát thời gian thực (SSE), hiển thị công thức toán KaTeX và bảng biểu định dạng Markdown. |
| **Luồng sự kiện chính (Main Flow)** | 1. Sinh viên mở giao diện "Trợ lý Cố vấn AI", hệ thống nạp Context Injection vào System Instruction.<br>2. Sinh viên nhập câu hỏi tự nhiên, giao diện gửi yêu cầu streaming `POST /chat/stream`.<br>3. Backend kích hoạt ReAct Loop: Gemini phân tích ý định và phát lệnh gọi công cụ phù hợp trong 7 công cụ nghiệp vụ.<br>4. Hệ thống thực thi hàm Python nội bộ, trả kết quả `FunctionResponse` để LLM tổng hợp câu trả lời.<br>5. Giao diện nhận luồng dữ liệu SSE và kết xuất thời gian thực văn bản Markdown kèm KaTeX. |
| **Luồng nhánh (Alternative Flows)** | **A1. Sinh viên hỏi câu hỏi thông thường không cần gọi công cụ:** Gemini trả lời trực tiếp mà không kích hoạt gọi hàm.<br>**A2. Gặp lỗi giới hạn tài nguyên API (HTTP 429):** Hệ thống kích hoạt cơ chế chuyển mạch Fallback sang mô hình kế tiếp. |
| **Luồng ngoại lệ (Exception Flows)** | **E1. Mất kết nối Internet:** Giao diện hiển thị thông báo lỗi mạng và hướng dẫn sinh viên thử lại sau 15 giây. |

**c) Tóm lược luồng nghiệp vụ của Use Case UC03 và UC04:**

- **Use Case UC03 (Tính điểm thi cuối kỳ mục tiêu):** Cho phép sinh viên chọn học phần đang theo học và mốc điểm chữ kỳ vọng ($A, B^+, B, C$). Hệ thống kiểm tra điều kiện dự thi theo Điều 18: nếu điểm chuyên cần $TP1 \ge 5.0$, áp dụng công thức toán học tính điểm thi $TP3$ tối thiểu cần đạt; nếu $TP1 < 5.0$, hệ thống lập tức hiển thị thông báo cảnh báo nguy cơ cấm thi. *(Đặc tả chi tiết luồng sự kiện xem tại Phụ lục – Bảng PL.4)*.
- **Use Case UC04 (Quản lý sổ điểm điện tử và phân tích lớp học phần):** Cho phép giảng viên xem danh mục lớp phụ trách, theo dõi sổ điểm điện tử, cập nhật điểm chuyên cần và giữa kỳ trực tiếp trên giao diện với cơ chế ghi đồng thời (Dual-Write), tự động lọc sinh viên nguy cơ cấm thi và phân tích biểu đồ phổ điểm tổng kết của lớp học. *(Đặc tả chi tiết luồng sự kiện xem tại Phụ lục – Bảng PL.5)*.

### 3.1.3. Đặc tả yêu cầu phi chức năng

Hệ thống đặt ra 6 yêu cầu phi chức năng (Non-Functional Requirements - NFR) cốt lõi tại **Bảng 3.5** nhằm bảo đảm chất lượng phần mềm công nghiệp:

**Bảng 3.5. Bảng yêu cầu phi chức năng của hệ thống**

| Mã NFR | Nhóm yêu cầu | Nội dung đặc tả kỹ thuật chi tiết | Phương pháp kiểm chứng |
| :---: | :--- | :--- | :--- |
| **NFR01** | Hiệu năng xử lý (Performance) | Thuật toán xếp TKB Backtracking hoàn thành dưới $200\text{ ms}$; công cụ tra cứu quy chế TF-IDF/MMR hoàn thành dưới $100\text{ ms}$. | Đo đạc benchmark bằng script Python chuyên dụng tại Mục 4.3. |
| **NFR02** | Tính sẵn sàng (Availability) | Cơ chế Failover Switch tự động kích hoạt chế độ Fallback đọc dữ liệu cục bộ trong dưới $1.0\text{ s}$ khi mất kết nối MongoDB Atlas. | Kiểm thử ngắt kết nối mạng và đo thời gian chuyển mạch tại Mục 4.3. |
| **NFR03** | Tính chính xác (Accuracy) | Giải thuật xếp TKB đảm bảo $100\%$ không trùng lịch; Cố vấn AI tính toán điểm số và tra cứu điều kiện tiên quyết chính xác $100\%$. | Ma trận 49 ca kiểm thử tự động với Pytest tại Mục 4.3. |
| **NFR04** | Trải nghiệm người dùng (Usability) | Giao diện Single Page Application phản hồi mượt mà; hỗ trợ Dark/Light Mode; hiển thị công thức toán KaTeX và bảng điểm rõ nét. | Đánh giá giao diện thực tế và kiểm thử tương tác tại Mục 4.2. |
| **NFR05** | Tính toàn vẹn dữ liệu (Integrity) | Cơ chế ghi đồng thời (Dual-Write) cập nhật song song trên MongoDB Atlas và tệp `grades.yaml`, bảo đảm tính nhất quán dữ liệu $100\%$. | Kiểm thử cập nhật điểm và đối soát dữ liệu hai chiều tại Mục 4.3. |
| **NFR06** | Khả năng mở rộng (Extensibility) | Kiến trúc mã nguồn chia tầng rõ ràng, tách biệt giữa tầng Router, Service, Model và Data Loader; dễ dàng bổ sung công cụ mới cho Agent. | Đánh giá cấu trúc mã nguồn theo chuẩn thiết kế phần mềm tại Mục 3.2. |

Hệ thống các yêu cầu chức năng và phi chức năng trên là căn cứ kỹ thuật để Mục 3.2 tiếp theo tiến hành thiết kế kiến trúc hệ thống 3 tầng, chu trình tương tác ReAct của Trợ lý AI và mô hình dữ liệu thực thể ERD.

## 3.2. Thiết kế kiến trúc tổng thể và tích hợp Agent Cố vấn

### 3.2.1. Kiến trúc phân tầng và luồng dữ liệu Client-Server

Dựa trên các yêu cầu chức năng và phi chức năng đã được xác định tại Mục 3.1, hệ thống được thiết kế theo mô hình kiến trúc phân tầng 3 lớp (3-Tier Architecture) kết hợp cơ chế lưu trữ kép linh hoạt (Hybrid Dual-Store Persistence). Mô hình kiến trúc này phân tách rành mạch trách nhiệm giữa giao diện người dùng, tầng xử lý logic nghiệp vụ và tầng lưu trữ dữ liệu, bảo đảm tính độc lập khi phát triển, tạo điều kiện thuận lợi cho việc kiểm thử tự động, tối ưu hóa hiệu năng và mở rộng quy mô trong tương lai. Kiến trúc tổng thể và luồng luân chuyển dữ liệu của hệ thống được mô tả trực quan trong *Hình 3.3*.



![](../assets/diagrams/mermaid_f0abce780956.png)


*Hình 3.3. Kiến trúc phân tầng hệ thống (3-Tier Architecture) và cơ chế Dual-Store*

Cấu trúc chi tiết của 3 tầng hệ thống bao gồm:

1. **Tầng trình diễn (Presentation Tier / Client):** Được xây dựng theo mô hình ứng dụng đơn trang (Single Page Application - SPA) thuần túy bằng chuẩn HTML5, CSS3 hiện đại và Vanilla JavaScript tiêu chuẩn ES6+, không phụ thuộc vào các thư viện giao diện cồng kềnh nhằm tối ưu hóa tốc độ tải trang. Tầng trình diễn được phân chia thành 3 phân hệ trực quan tương ứng với các nhóm nghiệp vụ chính: phân hệ Cố vấn AI học tập hội thoại, phân hệ Lập thời khóa biểu tự động và phân hệ Quản lý sổ điểm & Giảng viên. Giao diện tích hợp bộ dựng định dạng Markdown (`Marked.js`) và bộ hiển thị công thức toán học (`KaTeX`) để render văn bản trả lời của AI dưới dạng các bảng biểu chuyên nghiệp và công thức toán học chuẩn mực. Giao diện kết nối với máy chủ qua giao thức HTTP RESTful chuẩn cho các tác vụ nghiệp vụ thông thường và cơ chế Server-Sent Events (SSE) thông qua `Fetch API ReadableStream` để nhận dữ liệu dòng (Streaming) từ mô hình ngôn ngữ lớn theo thời gian thực.
2. **Tầng ứng dụng và logic nghiệp vụ (Application Tier / Backend Engine):** Đóng vai trò hạt nhân xử lý toàn bộ logic tính toán và điều phối luồng dữ liệu, vận hành trên nền tảng framework FastAPI với máy chủ bất đồng bộ ASGI Uvicorn [13]. Tầng này đảm nhận các nhiệm vụ trọng yếu:
 - *Cổng giao tiếp và xác thực yêu cầu:* Thiết lập cơ chế kiểm soát chia sẻ tài nguyên nguồn gốc chéo (`CORSMiddleware`) cho phép kết nối an toàn từ các cổng client cục bộ (`localhost:5500`, `localhost:8000`), gán thư mục mã nguồn giao diện người dùng qua `StaticFiles(directory="frontend", html=True)`.
 - *Hệ thống định tuyến (Routing System):* Phân tách mạch lạc giữa các endpoint cốt lõi tại `app.py` (`/me`, `/schedule`, `/chat`, `/chat/stream`) và bộ định tuyến chuyên biệt về điểm số tại `routers/grade_router.py` (`/api/grades`, `/api/target-exam-score`, `/api/teacher/classes`, `/api/teacher/grades/update`). Mọi yêu cầu đầu vào và dữ liệu đầu ra đều được kiểm tra nghiêm ngặt bằng các lược đồ Pydantic schemas kế thừa từ `models/schemas.py`.
 - *Các khối xử lý nghiệp vụ độc lập (Core Engines):* Bao gồm khối thuật toán xếp lịch `scheduler.py` thực thi giải thuật Backtracking có cắt tỉa; khối quy tắc học vụ `academic_rules.py` phụ trách lọc môn học theo tiên quyết và phân cấp ưu tiên 3 mức; khối tính toán điểm `grade_calculator.py` hiện thực hóa quy chế tính điểm theo Điều 21 và suy diễn điểm thi TP3; khối truy xuất quy chế `regulation_service.py` xử lý tìm kiếm văn bản dựa trên TF-IDF kết hợp giải thuật đa dạng hóa MMR; và khối điều phối tác tử `agent_service.py` hiện thực hóa mô hình ReAct Agent kết nối với dịch vụ đám mây Google Gemini qua SDK chính thức `google-genai` [16].
3. **Tầng dữ liệu và cơ chế lưu trữ kép (Data Persistence Tier):** Nhằm giải quyết triệt để rủi ro mất kết nối mạng hoặc gián đoạn dịch vụ cơ sở dữ liệu đám mây, hệ thống triển khai kiến trúc lưu trữ kép (Dual-Store Persistence Architecture). Trong điều kiện vận hành bình thường, hệ thống kết nối và thực hiện các thao tác truy vấn, cập nhật trên cụm cơ sở dữ liệu đám mây MongoDB Atlas thông qua thư viện `pymongo`, lưu trữ dữ liệu dưới dạng tài liệu BSON linh hoạt trên 6 collections chuẩn hóa. Khi kiểm tra kết nối xảy ra lỗi timeout (ngưỡng vượt quá $4.000\text{ ms}$), module quản lý kết nối `services/database.py` sẽ tự động kích hoạt cơ chế chuyển mạch dự phòng (Failover Switch), chuyển toàn bộ luồng đọc/ghi sang kho dữ liệu cục bộ cấu trúc phẳng (Flat Files) gồm các tệp YAML và JSON tại thư mục `data/`.

### 3.2.2. Thiết kế hệ thống Cố vấn AI Agent (ReAct Loop và 7 Tools)

Hạt nhân tạo nên năng lực tư vấn học vụ thông minh của hệ thống là tác tử học thuật thông minh (AI Academic Advisor Agent), được thiết kế dựa trên mô hình suy luận và hành động tương tác ReAct (Reasoning and Acting) kết hợp kỹ thuật kích hoạt công cụ tự nhiên (Native Function Calling) của mô hình ngôn ngữ lớn Google Gemini 3.1 Flash Lite [12]. 

Khác biệt hoàn toàn với các mô hình Chatbot truyền thống chỉ dựa vào kiến thức tĩnh được nén trong trọng số mô hình dẫn đến hiện tượng sinh dữ liệu sai lệch (ảo giác AI - Hallucination), Agent Cố vấn trong hệ thống hoạt động như một thực thể điều hướng thông minh. Khi nhận được truy vấn từ sinh viên, mô hình thực hiện chu trình phân tích yêu cầu (Thought), lựa chọn và triệu gọi công cụ nghiệp vụ phù hợp (Action), nạp kết quả thực thi trả về từ mã nguồn hệ thống (Observation), sau đó tổng hợp thông tin để đưa ra lời tư vấn khách quan, chính xác (Final Answer). Toàn bộ chu trình hoạt động của ReAct Agent và cơ chế liên kết với 7 công cụ học vụ được minh họa tại *Hình 3.4*.



![](../assets/diagrams/mermaid_e2497078c737.png)


*Hình 3.4. Sơ đồ chu trình hoạt động của ReAct Agent và cơ chế kích hoạt 7 Tools*

Nhằm phục vụ đầy đủ các kịch bản tư vấn học vụ phức tạp, hệ thống thiết kế và tích hợp chặt chẽ danh mục 7 công cụ Function Calling trong `services/agent_service.py`. Mỗi công cụ đều được khai báo kiểu dữ liệu rõ ràng, có chuỗi docstring chi tiết mô tả rõ mục đích nghiệp vụ và ngữ cảnh sử dụng để mô hình ngôn ngữ tự động ánh xạ chính xác câu hỏi của sinh viên sang hàm thực thi tương ứng. Chi tiết đặc tả kỹ thuật của 7 công cụ được trình bày trong **Bảng 3.6**.

**Bảng 3.6. Danh mục 7 công cụ (Function Calling Tools) tích hợp trong Agent Cố vấn**

| Tên công cụ trong mã nguồn | Tham số đầu vào (Parameters) | Chức năng nghiệp vụ học vụ | Nguồn dữ liệu & Module đảm nhiệm |
| :--- | :--- | :--- | :--- |
| `tool_lookup_curriculum` | `cohort` (str), `semester` (Optional[int]), `search_term` (Optional[str]) | Tra cứu tiến trình CTĐT các khóa K67, K68, K69, K70; kiểm tra số tín chỉ, học kỳ mở, học phần tiên quyết và phân loại học phần đặc thù (môn tự chọn thay thế KLTN kỳ 8). | Collection `curriculums` / `services/knowledge_service.py` |
| `tool_lookup_equivalent_course` | `cohort` (str), `query` (str) | Tra cứu danh mục môn học tương đương hoặc học phần thay thế cho sinh viên K68 hoặc K69 khi nợ học phần cũ đã ngừng mở lớp. | Collection `course_equivalents` / `services/knowledge_service.py` |
| `tool_search_regulations` | `query` (str) | Tra cứu các điều khoản trong Quy chế đào tạo đại học và Sổ tay sinh viên của Học viện: điều kiện cảnh báo học tập, buộc thôi học, thang điểm, học bổng, miễn giảm học phí, chuẩn ngoại ngữ. | Collection `regulations` (380 chunks) / `services/regulation_service.py` |
| `tool_generate_schedule` | `student_id` (str), `target_credits` (int), `allow_early` (bool) | Tự động phân tích hồ sơ học tập và triệu gọi giải thuật Backtracking để xếp phương án thời khóa biểu tối ưu cho học kỳ mới dựa trên danh sách lớp mở thực tế. | Collection `opened_courses` / `services/scheduler.py` |
| `tool_get_student_grades` | `student_id` (Optional[str]) | Tra cứu chi tiết toàn bộ hồ sơ bảng điểm học tập cá nhân: điểm thành phần các môn đang học kỳ này (TP1, TP2), danh sách môn đã hoàn thành, môn nợ và điểm GPA tích lũy. | Collection `grades` / `services/data_loader.py` |
| `tool_calculate_target_exam_score` | `course_name_or_code` (str), `target_letter` (Optional[str]), `student_id` (Optional[str]) | Suy diễn và tính toán điểm thi kết thúc học phần (TP3) tối thiểu cần đạt để đạt các mốc điểm chữ mục tiêu ($A, B+, B, C+, C, D$), đánh giá tính khả thi và đưa ra khuyến nghị ôn tập. | Module tính điểm / `services/grade_calculator.py` |
| `tool_check_academic_warning` | `student_id` (Optional[str]) | Quét toàn diện hồ sơ học tập để cảnh báo sớm 3 cấp độ nguy cơ học vụ: nguy cơ cấm thi ($TP1 < 5.0$), nguy cơ trượt môn ($TP2 < 4.0$) và nguy cơ bị cảnh báo học tập tích lũy ($GPA < 1.50$). | Bảng điểm sinh viên / `services/academic_rules.py` |

Bên cạnh cơ chế kích hoạt công cụ tự động, hệ thống thiết kế kỹ thuật **Personalized Context Injection** (Nhúng ngữ cảnh cá nhân hóa) tại hàm `build_student_context_instruction()`. Khi khởi tạo phiên hội thoại mới, hệ thống tự động trích xuất hồ sơ sinh viên đang đăng nhập (bao gồm: Mã SV, Họ tên, Khóa, Ngành học, Học kỳ hiện tại, Tiến độ tích lũy tín chỉ, Điểm trung bình tích lũy GPA hệ 4 và hệ 10, danh sách các môn nợ cần học lại và toàn bộ các môn đang học trong kỳ kèm chi tiết điểm chuyên cần TP1, giữa kỳ TP2) để nhúng trực tiếp vào câu lệnh chỉ thị hệ thống (`SYSTEM_INSTRUCTION`). Giải pháp này mang lại hai lợi ích kỹ thuật đột phá:
- Thứ nhất, Agent có thể giải đáp tức thì các câu hỏi định danh và tổng quan (như *"Điểm GPA của mình hiện tại là bao nhiêu?", "Kỳ này mình đang học mấy môn?"*) mà không cần tiêu tốn tài nguyên gọi API phụ, giảm thời gian phản hồi xuống dưới $1.000\text{ ms}$.
- Thứ hai, Agent luôn nắm rõ danh tính sinh viên để cá nhân hóa lời xưng hô thân mật, tự nhiên theo tên riêng, đồng thời chủ động phát hiện sinh viên có môn học nào đang bị điểm chuyên cần $TP1 < 5.0$ để đưa ra cảnh báo cấm thi ngay trong câu mở đầu mà không cần sinh viên phải hỏi trước.

Để đảm bảo hệ thống vận hành liên tục, không bị gián đoạn khi gặp lỗi giới hạn tần suất gọi API (Rate limit HTTP 429) hoặc quá tải tạm thời từ hạ tầng Google Cloud (HTTP 503 / RESOURCE_EXHAUSTED), module `agent_service.py` thiết lập chuỗi mô hình dự phòng chuyển đổi tự động (Fallback Chain):
$$\text{Chain: } \text{gemini-3.1-flash-lite} \longrightarrow \text{gemini-3.5-flash-lite} \longrightarrow \text{gemini-flash-lite-latest}$$
Khi một yêu cầu gặp lỗi giới hạn hạn ngạch hoặc dịch vụ tạm thời không khả dụng, hệ thống tự động hủy đối tượng phiên hội thoại trong bộ nhớ đệm và chuyển mạch tức thời sang mô hình tiếp theo trong chuỗi mà không làm gián đoạn trải nghiệm của người dùng.

### 3.2.3. Thiết kế các biểu đồ tuần tự cho các nghiệp vụ then chốt

Biểu đồ tuần tự (Sequence Diagram) mô tả chi tiết chuỗi tương tác theo thứ tự thời gian giữa các thành phần kiến trúc của hệ thống nhằm hiện thực hóa các kịch bản ca sử dụng cốt lõi. Dưới đây là hai biểu đồ tuần tự thể hiện hai luồng nghiệp vụ phức tạp nhất trong hệ thống.

**a) Luồng nghiệp vụ Xếp thời khóa biểu tự động (Automated Scheduling Sequence Flow)**

Quy trình xếp thời khóa biểu tự động bắt đầu khi sinh viên cấu hình số tín chỉ mục tiêu (ví dụ 18 tín chỉ) và lựa chọn có cho phép học vượt môn kỳ sau hay không, sau đó nhấn nút "Tạo Kế Hoạch Học Tập". Quá trình tương tác giữa giao diện SPA, máy chủ FastAPI, các module tính toán nghiệp vụ và tầng lưu trữ dữ liệu được thể hiện trong *Hình 3.5*.



![](../assets/diagrams/mermaid_19469c590433.png)


*Hình 3.5. Biểu đồ tuần tự (Sequence Diagram) luồng xếp thời khóa biểu tự động*

**b) Luồng nghiệp vụ Cố vấn AI hội thoại với Streaming SSE (AI Chat Sequence Flow with Streaming)**

Khi sinh viên đặt câu hỏi cần tra cứu kiến thức học vụ hoặc tính toán điểm thi, giao diện SPA gửi yêu cầu đến endpoint bất đồng bộ `/chat/stream`. Hệ thống thực hiện chu trình ReAct, kích hoạt Function Calling và truyền tải kết quả câu trả lời theo luồng dữ liệu liên tục về trình duyệt. Tiến trình này được mô tả chi tiết tại *Hình 3.6*.



![](../assets/diagrams/mermaid_05411931c899.png)


*Hình 3.6. Biểu đồ tuần tự luồng hội thoại Agent với Personalized Context Injection*

## 3.3. Thiết kế cơ sở dữ liệu và cơ chế lưu trữ kép (Dual-Store)

### 3.3.1. Sơ đồ liên kết thực thể (ERD) và chiến lược thiết kế NoSQL

Hệ thống quản lý dữ liệu học vụ của trường đại học có đặc thù là cấu trúc dữ liệu vừa mang tính quan hệ chặt chẽ (như sinh viên thuộc một khóa tuyển sinh, sinh viên đăng ký các lớp học phần, lớp học phần thuộc một môn học cụ thể), vừa mang tính phi cấu trúc hoặc bán cấu trúc với độ biến động cao (như các tài liệu văn bản Quy chế đào tạo dài hàng chục trang được phân cắt thành các đoạn chunk có độ dài khác nhau, hoặc tiến trình chương trình đào tạo của các khóa tuyển sinh khác nhau có cấu trúc nhóm môn tự chọn rất linh hoạt).

Để tối ưu hóa hiệu năng truy vấn, khả năng mở rộng quy mô và sự linh hoạt của mô hình dữ liệu, cơ sở dữ liệu của hệ thống được thiết kế theo mô hình hướng tài liệu NoSQL (Document-oriented Database) trên nền tảng MongoDB Atlas. Chiến lược thiết kế cơ sở dữ liệu NoSQL được áp dụng dựa trên hai nguyên tắc cơ bản:
1. **Chiến lược nhúng tài liệu (Embedded Document Pattern):** Được áp dụng triệt để cho các thực thể có mối quan hệ phụ thuộc hoàn toàn vào thực thể cha và thường xuyên được truy vấn đồng thời cùng nhau. Cụ thể:
 - Trong bảng điểm sinh viên (`grades`), cấu trúc điểm thành phần (`components`) gồm điểm chuyên cần `tp1`, điểm giữa kỳ `tp2` và điểm thi kết thúc học phần `tp3` được nhúng trực tiếp thành các sub-documents lồng nhau bên trong bản ghi điểm học phần, thay vì phải tách ra một bảng điểm thành phần riêng biệt như trong mô hình CSDL quan hệ (RDBMS). Cách thiết kế này cho phép hệ thống chỉ cần đúng 1 thao tác đọc đơn lẻ (single-read query) là đã có thể lấy toàn bộ chi tiết điểm số của học phần để tính toán điểm tổng kết mà không cần thực hiện phép kết nối bảng (JOIN) tốn kém tài nguyên.
 - Trong danh mục lớp mở học kỳ (`opened_courses`), danh sách các lớp học phần con (`classes`) kèm thông tin giảng viên, sĩ số tối đa và lịch học chi tiết (`schedule` gồm thứ, tiết bắt đầu, tiết kết thúc, phòng học) được nhúng trực tiếp trong cấu trúc tài liệu của từng môn học mở lớp.
 - Trong khung chương trình đào tạo (`curriculums`), danh mục các môn học (`courses`) của từng học kỳ cùng điều kiện tiên quyết (`prerequisites`) được nhúng trọn vẹn trong tài liệu đại diện cho khóa tuyển sinh (`cohort`).
2. **Chiến lược tham chiếu tài liệu (Referencing Pattern):** Được áp dụng cho các mối quan hệ đa chiều có kích thước dữ liệu lớn hoặc cần truy cập độc lập từ nhiều phân hệ khác nhau. Cụ thể, bản ghi điểm `grades` liên kết với hồ sơ sinh viên `students` thông qua trường khóa định danh `student_id`, và liên kết với lớp học phần thông qua `class_code`. Điều này cho phép phân hệ Giảng viên có thể truy vấn nhanh chóng toàn bộ sinh viên trong một lớp thông qua chỉ mục `class_code` mà không làm phình to kích thước của tài liệu sinh viên.

Sơ đồ liên kết thực thể và mô hình tài liệu NoSQL giữa 6 collections chính trong cơ sở dữ liệu hệ thống được mô tả chi tiết tại *Hình 3.7*.



![](../assets/diagrams/mermaid_2ce79f16d64a.png)


*Hình 3.7. Sơ đồ liên kết thực thể và mô hình tài liệu NoSQL (Document Data Model)*

Mô hình ERD trên phản ánh kiến trúc dữ liệu thực tế đang được đồng bộ và lưu trữ trong MongoDB Atlas thông qua script di chuyển dữ liệu `scripts/migrate_to_mongo.py`. Việc phân tách thành 6 collections: `students`, `curriculums`, `course_equivalents`, `opened_courses`, `grades` và `regulations` vừa đảm bảo tính toàn vẹn dữ liệu, vừa cung cấp khả năng tìm kiếm đa chiều (tìm kiếm theo mã sinh viên, theo lớp học phần của giảng viên, hoặc tìm kiếm toàn văn Full-Text Search trên văn bản quy chế) với hiệu năng truy vấn tối ưu.

### 3.3.2. Từ điển dữ liệu chi tiết 6 Collections MongoDB

Mục này trình bày từ điển dữ liệu của 6 bộ sưu tập (Collections) trên cơ sở dữ liệu MongoDB Atlas. Bảng 3.7 tổng hợp danh mục 6 collections cùng vai trò và chỉ mục chính tối ưu truy vấn.

**Bảng 3.7. Tổng quan danh mục 6 Collections trong cơ sở dữ liệu MongoDB Atlas**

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

Collection `students` lưu trữ thông tin định danh và kết quả học tập tổng hợp của sinh viên. Trường `student_id` được thiết lập làm chỉ mục duy nhất. Cấu trúc chi tiết trình bày trong **Bảng 3.8**.

**Bảng 3.6. Từ điển dữ liệu Collection students**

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

**b) Collection chương trình đào tạo (`curriculums`) và môn học tương đương (`course_equivalents`)**

- Collection `curriculums` lưu trữ khung chương trình đào tạo 4 khóa K67–K70 (môn học, tín chỉ, học kỳ, tiên quyết). Khóa áp dụng `cohort` là chỉ mục duy nhất. *(Chi tiết cấu trúc trường dữ liệu xem tại Phụ lục – Bảng PL.1)*.
- Collection `course_equivalents` định nghĩa quy tắc ánh xạ tương đương giữa môn cũ và môn mới cho sinh viên chuyển tiếp K68 và K69. Trường `cohort` là chỉ mục duy nhất. *(Chi tiết cấu trúc trường dữ liệu xem tại Phụ lục – Bảng PL.2)*.

**c) Collection danh mục lớp mở học kỳ (`opened_courses`)**

Collection `opened_courses` lưu trữ danh mục lớp học phần được mở trong từng kỳ học, phục vụ thuật toán xếp thời khóa biểu. Trường `semester` được thiết lập làm chỉ mục duy nhất. Cấu trúc chi tiết mô tả trong **Bảng 3.9**.

**Bảng 3.7. Từ điển dữ liệu Collection opened_courses**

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

**d) Collection bảng điểm sinh viên (`grades`)**

Collection `grades` quản lý điểm số của sinh viên theo từng môn học và lớp học phần. Hệ thống thiết lập chỉ mục kép duy nhất trên `(student_id, course_code)` để bảo toàn tính nhất quán và chỉ mục đơn trên `class_code` hỗ trợ giảng viên truy xuất sổ điểm. Cấu trúc chi tiết thể hiện trong **Bảng 3.10**.

**Bảng 3.8. Từ điển dữ liệu Collection grades**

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

**e) Collection phân đoạn quy chế đào tạo (`regulations`)**

Collection `regulations` lưu trữ 380 phân đoạn quy chế đào tạo và Sổ tay sinh viên phục vụ công cụ tra cứu ngữ nghĩa của Cố vấn AI. Hệ thống thiết lập chỉ mục duy nhất trên `chunk_id` và chỉ mục đơn trên `article_id`. *(Chi tiết cấu trúc trường dữ liệu xem tại Phụ lục – Bảng PL.3)*.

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



![](../assets/diagrams/mermaid_1ba582df0829.png)


*Hình 3.8. Lưu đồ thuật toán kiểm tra kết nối và chuyển mạch tự động (Failover Switch) giữa Atlas và Local YAML*

**b) Cơ chế ghi đồng thời duy trì tính nhất quán hai chiều (Dual-Write Consistency)**

Để đảm bảo dữ liệu cục bộ luôn đồng bộ với đám mây, hàm `update_grade_component()` trong `services/data_loader.py` áp dụng cơ chế ghi đồng thời khi giảng viên cập nhật điểm số qua endpoint `POST /api/teacher/grades/update`:
1. **Ghi nhận vào đám mây (Cloud Layer):** Nếu kết nối MongoDB Atlas sẵn sàng, hệ thống cập nhật nguyên tử (Atomic Update) bằng toán tử `$set` trên trường `components.<component_key>.score` sau khi đã tính lại điểm tổng kết hệ 10, hệ 4 và điểm chữ qua `grade_calculator.py`.
2. **Ghi đồng bộ vào tệp cục bộ (Local Layer):** Ngay sau đó (hoặc khi mất kết nối mạng), hàm mở tệp `data/grades.yaml`, cập nhật điểm thành phần và ghi đè tệp tin bằng `yaml.safe_dump(allow_unicode=True, sort_keys=False)`.

Nhờ cơ chế này, `data/grades.yaml` đóng vai trò bản sao lưu nóng (Hot Standby Replica) có độ trễ bằng không, bảo đảm dữ liệu luôn nhất quán $100\%$ kể cả khi hệ thống chạy ở trạng thái ngoại tuyến hoàn toàn.

## 3.4. Thiết kế các thuật toán cốt lõi và công thức suy diễn học vụ

Sau khi đã thiết lập vững chắc nền tảng kiến trúc phân tầng và mô hình cơ sở dữ liệu lưu trữ kép tại các mục trước, mục này tập trung mô hình hóa toán học, thiết kế giải thuật và đặc tả mã giả cho 4 khối thuật toán cốt lõi đảm nhiệm toàn bộ logic tính toán thông minh của hệ thống:
1. Thuật toán lọc môn học ứng viên và phân cấp ưu tiên 3 mức (`services/academic_rules.py`).
2. Thuật toán Quay lui xếp thời khóa biểu có cắt tỉa và dừng sớm (`services/scheduler.py`).
3. Công thức quy đổi thang điểm và suy diễn điểm thi cuối kỳ $TP3$ mục tiêu theo Điều 21 Quy chế Học viện (`services/grade_calculator.py`).
4. Thuật toán tìm kiếm quy chế đào tạo dựa trên TF-IDF, độ phủ truy vấn (Query Coverage) và đa dạng hóa MMR (`services/regulation_service.py`).

### 3.4.1. Thuật toán lọc môn ứng viên và phân cấp ưu tiên 3 mức

Trong bài toán xếp thời khóa biểu tự động, việc đưa toàn bộ hàng trăm môn học trong chương trình đào tạo vào không gian tìm kiếm sẽ dẫn đến hiện tượng bùng nổ tổ hợp (Combinatorial Explosion), khiến thời gian tìm kiếm tăng theo hàm mũ. Do đó, bước tiền xử lý lọc môn học ứng viên (Candidate Filtering) đóng vai trò quyết định trong việc thu hẹp không gian trạng thái, đồng thời bảo đảm tính hợp lệ tuyệt đối về mặt quy chế đào tạo.

Thuật toán lọc môn ứng viên được thiết kế nhằm giải quyết đồng thời 4 ràng buộc học vụ:
- *Ràng buộc tích lũy:* Loại bỏ toàn bộ các môn học mà sinh viên đã tích lũy thành công (điểm tổng kết $\ge D$).
- *Ràng buộc học phần tiên quyết:* Một môn học chỉ được xem xét nếu sinh viên đã tích lũy toàn bộ danh sách các môn tiên quyết của môn đó:
$$\forall c_p \in \text{Prerequisites}(C), \quad c_p \in \text{CompletedCourses}$$
- *Ràng buộc tổ chức mở lớp:* Môn học bắt buộc phải có ít nhất một lớp học phần được mở trong học kỳ hiện tại (`course_code` $\in \text{OpenedCourses}$).
- *Ràng buộc học phần thay thế Khóa luận tốt nghiệp (Điều 25):* Môn tự chọn học kỳ 8 thuộc nhóm thay thế KLTN chỉ được phép mở cho sinh viên nếu sinh viên đã từng đăng ký và bị trượt học phần Khóa luận tốt nghiệp (`TH04299` $\in \text{FailedCourses}$). Đối với sinh viên bình thường ở các học kỳ từ 1 đến 7, các môn học này bị loại trừ hoàn toàn khỏi danh mục ứng viên để ngăn chặn tình trạng học vượt sai quy định.

Các môn học vượt qua 4 bộ lọc trên sẽ được phân bổ vào 3 cấp độ ưu tiên (Priority Levels) nhằm tối ưu hóa quyền lợi và tiến trình học tập của sinh viên:
1. **Mức ưu tiên 1 (Priority 1 - `retake`):** Áp dụng cho các môn sinh viên đã từng học nhưng bị điểm $F$. Quy chế đào tạo quy định sinh viên phải ưu tiên học lại các môn nợ để nhanh chóng cải thiện GPA và tránh nguy cơ bị cảnh báo học vụ.
2. **Mức ưu tiên 2 (Priority 2 - `normal`):** Áp dụng cho các môn học đúng tiến độ khuyến nghị của học kỳ hiện tại ($\text{Semester}(C) == \text{CurrentSemester}$).
3. **Mức ưu tiên 3 (Priority 3 - `early`):** Áp dụng cho các môn học thuộc học kỳ kế tiếp ($\text{Semester}(C) == \text{CurrentSemester} + 1$) khi sinh viên kích hoạt tùy chọn cho phép học vượt (`allow_early = True`), giúp sinh viên khá/giỏi rút ngắn thời gian đào tạo.

Lưu đồ thuật toán lọc môn học ứng viên và phân cấp ưu tiên được mô tả trong *Hình 3.9*.



![](../assets/diagrams/mermaid_d758db554c05.png)


*Hình 3.9. Lưu đồ thuật toán lọc môn học ứng viên và phân bổ độ ưu tiên*

Dưới đây là mã giả của thuật toán lọc môn học ứng viên, được tổng hợp từ logic thực tế tại hàm `get_candidate_courses()` trong `services/academic_rules.py`.

```text
Thuật toán 1: Lọc môn học ứng viên và phân cấp ưu tiên (Candidate Filtering)
Đầu vào: 
 - student_id: Mã sinh viên cần xếp lịch
 - allow_early: Cờ cho phép học vượt môn kỳ sau (True/False)
Đầu ra:
 - Danh sách các môn học ứng viên hợp lệ (Candidates) đã sắp xếp theo độ ưu tiên

1: student = get_student(student_id)
2: curriculum = load_curriculum(student.cohort).courses
3: opened_courses = load_opened_courses().courses
4: completed = student.completed_courses
5: failed = student.failed_courses
6: curr_sem = student.current_semester
7: candidates = []
8:
9: for each (course_code, course) in curriculum do:
10: if course_code in completed then continue
11: if is_thesis_substitution(course) and ("TH04299" not in failed) then continue
12: if course_code not in opened_courses then continue
13: if not prerequisites_satisfied(course, completed) then continue
14:
15: if course_code in failed then:
16: priority = 1; reason = "retake"
17: else if course.semester == curr_sem then:
18: priority = 2; reason = "normal"
19: else if allow_early and (course.semester == curr_sem + 1) then:
20: priority = 3; reason = "early"
21: else:
22: continue
23:
24: candidates.append({
25: code: course_code, name: course.name, credits: course.credits,
26: priority: priority, reason: reason, classes: opened_courses[course_code].classes
27: })
28: end for
29:
30: sort candidates ascending by candidate.priority
31: return candidates
```

### 3.4.2. Thuật toán Quay lui xếp thời khóa biểu có cắt tỉa (Backtracking with Pruning)

Sau bước lọc ứng viên, bài toán xếp thời khóa biểu được mô hình hóa dưới dạng Bài toán thỏa mãn ràng buộc (CSP). Mục tiêu là chọn ra từ mỗi môn ứng viên đúng một lớp học phần (hoặc không chọn môn đó) sao cho tổng số tín chỉ của thời khóa biểu đạt gần nhất với số tín chỉ mục tiêu $TargetCredits \in [15, 25]$, đồng thời thỏa mãn ràng buộc cứng là không có bất kỳ hai buổi học nào bị xung đột về thời gian.

**a) Ràng buộc xung đột thời gian (Temporal Conflict Constraint)**

Một buổi học $A$ được xác định bởi bộ 3 giá trị $(D_A, S_A, E_A)$, trong đó $D_A$ là thứ trong tuần ($2 \le D_A \le 7$), $S_A$ là tiết bắt đầu ($1 \le S_A \le 10$) và $E_A$ là tiết kết thúc ($S_A \le E_A \le 10$). Hai buổi học $A$ và $B$ xảy ra xung đột thời gian khi và chỉ khi chúng diễn ra trong cùng một thứ và khoảng tiết học có phần giao nhau:

$$\text{Conflict}(A, B) \iff (D_A = D_B) \land (S_A \le E_B) \land (S_B \le E_A)$$

[[EQ_NUM:3.1]]

Một lớp học phần có thể có nhiều buổi học trong tuần. Hai lớp học phần $C_1$ và $C_2$ bị xung đột lịch khi tồn tại ít nhất một cặp buổi học thỏa mãn công thức (3.1).

**b) Cơ chế cắt tỉa nhánh và dừng sớm (Pruning & Early Exit)**

Thuật toán duyệt không gian trạng thái theo phương pháp Quay lui (Backtracking). Tại mỗi bước duyệt môn học thứ $i$ trong danh sách ứng viên, thuật toán đưa ra hai lựa chọn:
1. Thử chọn lần lượt từng lớp học phần $c_{i, k}$ của môn $i$ (nếu lớp đó không xung đột với các lớp đã chọn trong `current_schedule`).
2. Bỏ qua môn học $i$ và chuyển sang xét môn tiếp theo $i + 1$.

Để giải quyết bài toán tổ hợp trong thời gian thực dưới $50\text{ ms}$, thuật toán triển khai hai cơ chế cắt tỉa then chốt:
- **Cắt tỉa vượt trần tín chỉ (Upper-Bound Pruning):** Theo Điều 13 Quy chế đào tạo, sinh viên không được phép đăng ký vượt quá 25 tín chỉ trong học kỳ chính. Nếu việc thêm một môn học khiến $\text{current\_credits} > 25$, thuật toán lập tức quay lui (prune branch) mà không duyệt tiếp nhánh con bên dưới.
- **Dừng sớm hoàn hảo (Early Exit):** Khi $\text{current\_credits} == TargetCredits$, thuật toán đã tìm thấy phương án tối ưu tuyệt đối. Cờ trả về `True` được kích hoạt và chuỗi đệ quy lập tức dừng lại, trả về kết quả ngay mà không cần duyệt vét cạn toàn bộ cây không gian còn lại.
- **Lưu vết phương án tối ưu dự phòng:** Trong trường hợp không có phương án nào đạt đúng $TargetCredits$ (ví dụ do các môn có số tín chỉ lẻ 3 TC hoặc 2 TC), thuật toán liên tục cập nhật phương án có độ chênh lệch $|TargetCredits - \text{current\_credits}|$ nhỏ nhất trong miền hợp lệ $[15, 25]$ làm phương án dự phòng tốt nhất.

Cây không gian trạng thái và cơ chế cắt tỉa của thuật toán được minh họa tại *Hình 3.10*.



![](../assets/diagrams/mermaid_2828c21fbb1a.png)


*Hình 3.10. Cây không gian trạng thái và cơ chế cắt tỉa nhánh vượt tín chỉ của thuật toán Backtracking*

Dưới đây là mã giả chi tiết của giải thuật Quay lui xếp thời khóa biểu có cắt tỉa, tương ứng với hàm `create_schedule()` trong `services/scheduler.py`:

```text
Thuật toán 2: Quay lui xếp thời khóa biểu tối ưu tín chỉ (Backtracking Scheduler)
Đầu vào:
 - candidates: Danh sách môn học ứng viên đã sắp xếp theo ưu tiên
 - target_credits: Số tín chỉ mục tiêu (mặc định 18, trong khoảng [15, 25])
 - min_credits = 15, max_credits = 25
Đầu ra:
 - Phương án thời khóa biểu tối ưu nhất không bị trùng lịch

1: best_schedule = None; best_diff = vô cùng
2:
3: function backtrack(index, current_schedule, current_credits):
4: if current_credits > max_credits then return False // Cắt tỉa vượt trần
5:
6: if current_credits == target_credits then: // Dừng sớm hoàn hảo
7: best_schedule = copy(current_schedule)
8: best_diff = 0
9: return True
10:
11: if min_credits <= current_credits <= max_credits then:
12: diff = abs(target_credits - current_credits)
13: if diff < best_diff then:
14: best_diff = diff; best_schedule = copy(current_schedule)
15:
16: if index >= length(candidates) then return False
17: course = candidates[index]
18:
19: // Phương án 1: Thử chọn một lớp của môn này
20: for each class_info in course.classes do:
21: if not classes_conflict(current_schedule, class_info) then:
22: add class_info to current_schedule
23: if backtrack(index + 1, current_schedule, current_credits + course.credits) then:
24: return True
25: remove class_info from current_schedule // Quay lui
26: end for
27:
28: // Phương án 2: Bỏ qua môn này, xét môn kế tiếp
29: if backtrack(index + 1, current_schedule, current_credits) then:
30: return True
31:
32: return False
33:
34: backtrack(0, [], 0)
35: return best_schedule
```

### 3.4.3. Công thức quy đổi thang điểm và suy diễn điểm thi cuối kỳ TP3 cần đạt

Nghiệp vụ tính toán điểm số của hệ thống được xây dựng bám sát 100% văn bản Quy chế đào tạo đại học của Học viện Nông nghiệp Việt Nam (Điều 21 và Điều 22) [15]. 

**a) Bảng quy chuẩn thang điểm Điều 21**

Học viện áp dụng thang điểm đánh giá đa bậc: điểm thành phần chấm theo hệ 10; điểm tổng kết học phần tính theo hệ 10 làm tròn một chữ số thập phân, sau đó được quy đổi đồng thời sang thang điểm chữ và thang điểm 4 theo quy định tại **Bảng 3.11**.

**Bảng 3.9. Bảng quy đổi thang điểm 10 sang thang điểm 4 và điểm chữ theo Điều 21 Quy chế Học viện**

| Điểm chữ (Letter Grade) | Thang điểm 4 (GPA 4.0) | Miền điểm hệ 10 ($Score_{10}$) | Xếp loại học lực | Trạng thái tích lũy |
| :---: | :---: | :---: | :---: | :---: |
| **A** | **4.0** | $8.5 \le Score_{10} \le 10.0$ | Giỏi / Xuất sắc | Đạt (passed) |
| **B+** | **3.5** | $8.0 \le Score_{10} \le 8.4$ | Khá giỏi | Đạt (passed) |
| **B** | **3.0** | $7.0 \le Score_{10} \le 7.9$ | Khá | Đạt (passed) |
| **C+** | **2.5** | $6.5 \le Score_{10} \le 6.9$ | Trung bình khá | Đạt (passed) |
| **C** | **2.0** | $5.5 \le Score_{10} \le 6.4$ | Trung bình | Đạt (passed) |
| **D+** | **1.5** | $5.0 \le Score_{10} \le 5.4$ | Trung bình yếu | Đạt (passed) |
| **D** | **1.0** | $4.0 \le Score_{10} \le 4.9$ | Yếu (Đạt tối thiểu) | Đạt (passed) |
| **F** | **0.0** | $0.0 \le Score_{10} \le 3.9$ | Kém (Không đạt) | Học lại (failed) |

**b) Công thức tính điểm tổng kết học phần hệ 10**

Điểm tổng kết học phần hệ 10 là tổng giá trị của các điểm đánh giá bộ phận nhân với trọng số tương ứng. Để khắc phục triệt để sai số biểu diễn dấu phẩy động nhị phân (Binary Floating-Point Inexactness) trong ngôn ngữ Python (chẳng hạn $8.499999999999998$ bị làm tròn sai thành $8.4$ thay vì $8.5$), hệ thống cộng thêm một hằng số hiệu chỉnh cực tiểu $\epsilon = 10^{-9}$ trước khi thực hiện làm tròn một chữ số thập phân:

$$Score_{10} = \text{round}\left(\sum_{i=1}^{n} w_i \cdot s_i + 10^{-9}, 1\right)$$

[[EQ_NUM:3.2]]

Trong đó $w_i$ là trọng số của đầu điểm thứ $i$ ($\sum w_i = 1.0$), và $s_i$ là điểm chấm tương ứng ($0.0 \le s_i \le 10.0$). Đối với cấu trúc học phần chuẩn của Khoa CNTT, công thức (3.2) có dạng:
$$Score_{10} = \text{round}\left(w_{TP1} \cdot s_{TP1} + w_{TP2} \cdot s_{TP2} + w_{TP3} \cdot s_{TP3} + 10^{-9}, 1\right)$$
với bộ trọng số điển hình là $w_{TP1} = 0.1$ (chuyên cần), $w_{TP2} = 0.3$ (giữa kỳ) và $w_{TP3} = 0.6$ (thi kết thúc học phần).

**c) Công thức suy diễn điểm thi cuối kỳ TP3 cần đạt**

Khi sinh viên đã biết điểm chuyên cần $s_{TP1}$ và điểm giữa kỳ $s_{TP2}$, việc xác định điểm thi kết thúc học phần $s_{TP3}$ cần đạt để đạt mốc điểm chữ mục tiêu (có ngưỡng cận dưới là $Target\_Min_{10}$) được suy diễn từ bất đẳng thức:
$$w_{TP1} \cdot s_{TP1} + w_{TP2} \cdot s_{TP2} + w_{TP3} \cdot s_{TP3} \ge Target\_Min_{10}$$
Biến đổi đại số thu được công thức tính điểm thi $TP3$ tối thiểu:

$$Req\_TP3 = \frac{Target\_Min_{10} - (w_{TP1} \cdot s_{TP1} + w_{TP2} \cdot s_{TP2})}{w_{TP3}}$$

[[EQ_NUM:3.3]]

Hệ thống phân loại kết quả tính toán $Req\_TP3$ theo 3 trạng thái toán học tường minh:
1. **Chắc chắn đạt ($Req\_TP3 \le 0.0$):** Tổng điểm quá trình đã đủ lớn để kéo điểm môn học vượt ngưỡng mục tiêu, sinh viên chỉ cần tham gia dự thi và không bị điểm $0$ (điểm liệt).
2. **Khả thi ($0.0 < Req\_TP3 \le 10.0$):** Mục tiêu nằm trong tầm với; hệ thống làm tròn $Req\_TP3$ lên 1 chữ số thập phân để khuyến nghị điểm số ôn luyện cụ thể cho sinh viên.
3. **Không khả thi ($Req\_TP3 > 10.0$):** Dù sinh viên có thi đạt điểm tuyệt đối ($10.0$) thì điểm tổng kết vẫn không thể đạt ngưỡng điểm chữ đó do điểm quá trình ($TP1, TP2$) quá thấp. Hệ thống đưa ra cảnh báo thực tế để sinh viên điều chỉnh kỳ vọng và tập trung vào mức điểm khả thi kế tiếp.

### 3.4.4. Thuật toán tìm kiếm quy chế dựa trên TF-IDF, Query Coverage và MMR Diversity

Nhằm giải quyết triệt để tình trạng mô hình ngôn ngữ lớn (LLM) trả lời sai lệch quy định học vụ do ảo giác, hệ thống cài đặt công cụ truy xuất thông tin quy chế (Regulation Retrieval) tại `services/regulation_service.py` dựa trên sự kết hợp giữa mô hình không gian vector TF-IDF, độ phủ từ khóa (Query Coverage), trọng số N-gram và giải thuật đa dạng hóa kết quả Maximal Marginal Relevance (MMR) [17].

**a) Hàm tính điểm tương đồng văn bản đa thành phần**

Mỗi phân đoạn trong tập 380 chunks quy chế được chấm điểm tương đồng tổng hợp với câu hỏi của người dùng theo công thức đa thành phần:

$$Score = S_{\text{exact}} + S_{\text{article}} + S_{\text{TF-IDF}} + S_{\text{coverage}} + S_{\text{N-gram}}$$

[[EQ_NUM:3.4]]

Trong đó, các thành phần điểm số được lượng hóa cụ thể:
- **$S_{\text{exact}}$ (Khớp chính xác cụm từ):** Thưởng $+100.0$ nếu toàn bộ chuỗi truy vấn xuất hiện nguyên vẹn trong tiêu đề chunk (`title`), và $+60.0$ nếu xuất hiện trong nội dung (`content`).
- **$S_{\text{article}}$ (Khớp đích danh số hiệu Điều):** Nếu câu hỏi chứa từ khóa "điều X" (ví dụ: *"Điều 18 quy định thế nào về cấm thi?"*), chunk mang số hiệu Điều tương ứng được cộng thưởng $+250.0$, bảo đảm luôn được đẩy lên vị trí ưu tiên cao nhất.
- **$S_{\text{TF-IDF}}$ (Trọng số từ khóa TF-IDF cải tiến):** Với mỗi từ khóa $w$ thuộc câu hỏi xuất hiện trong văn bản:
$$S_{\text{TF-IDF}} = \sum_{w \in Q \cap Title} 3.5 \cdot IDF(w) + \sum_{w \in Q \cap Content} IDF(w) \cdot (2.0 + \ln(TF(w)))$$
Trong đó $IDF(w) = \ln\left(\frac{N + 1}{DF(w) + 1}\right) + 1.0$ đo lường độ hiếm của từ khóa trên toàn bộ 380 chunks.
- **$S_{\text{coverage}}$ (Thưởng độ phủ truy vấn - Query Coverage):** Thưởng lũy thừa bậc hai cho các chunk bao hàm đồng thời nhiều từ khóa độc nhất khác nhau của câu hỏi:
$$S_{\text{coverage}} = \left(\frac{|Q_{\text{unique}} \cap Doc|}{|Q_{\text{unique}}|}\right)^2 \cdot \left(\sum_{w \in Q_{\text{unique}} \cap Doc} IDF(w)\right) \cdot 4.0$$
Cơ chế này ngăn ngừa hiện tượng một chunk chỉ lặp lại duy nhất một từ phổ biến nhiều lần được chấm điểm cao hơn chunk chứa đầy đủ các khía cạnh ngữ nghĩa của câu hỏi.
- **$S_{\text{N-gram}}$ (Khớp cụm từ Bigram & Trigram):** Cộng $+18.0$ cho mỗi cụm 2 từ (Bigram) khớp trong tiêu đề, $+22.0$ trong nội dung, và $+35.0$ cho mỗi cụm 3 từ (Trigram) khớp trong văn bản.

**b) Cơ chế đa dạng hóa kết quả MMR (Maximal Marginal Relevance)**

Trong các văn bản pháp quy, các điều khoản lớn (như Điều 25 về Khóa luận tốt nghiệp hoặc Điều 18 về Thi kết thúc học phần) thường được chia thành 4 đến 5 phân đoạn nhỏ (sub-chunks). Nếu chỉ sắp xếp đơn thuần theo điểm số $Score$, toàn bộ Top-4 kết quả trả về cho Agent sẽ bị chiếm lĩnh bởi cùng một Điều, làm triệt tiêu các điều khoản liên quan quan trọng khác (chẳng hạn như Điều 13 quy định về đăng ký học phần tương đương).

Hệ thống cài đặt giải thuật MMR tinh gọn: nếu người dùng không hỏi đích danh một Điều cụ thể, hệ thống áp đặt ngưỡng giới hạn tối đa 2 sub-chunks từ cùng một Điều khoản:
$$\text{Count}(\text{ArticleNumber}) \le 2$$
Nếu một phân đoạn tiếp theo có điểm cao nhưng thuộc về Điều khoản đã có đủ 2 đại diện trong tập kết quả, phân đoạn đó sẽ bị bỏ qua để nhường chỗ cho phân đoạn có điểm cao nhất của một Điều khoản khác. Nhờ đó, tập ngữ cảnh nạp vào Agent luôn đạt tính bao quát và đa dạng tối ưu.

Mã giả của giải thuật tìm kiếm quy chế đào tạo đa dạng hóa MMR được thể hiện dưới đây:

```text
Thuật toán 3: Tìm kiếm quy chế đào tạo đa dạng hóa MMR (Regulation Retrieval)
Đầu vào:
 - query: Chuỗi câu hỏi hoặc từ khóa tra cứu của người dùng
 - top_k: Số lượng phân đoạn tối đa cần trả về (mặc định 4)
Đầu ra:
 - Danh sách Top-K phân đoạn quy chế có độ liên quan cao nhất và đa dạng

1: articles = load_regulations()
2: words = extract_words(query); target_article = extract_article_number(query)
3: scored_list = []
4:
5: for each art in articles do:
6: score = compute_exact_score(art, query)
7: if target_article and art.article_number == target_article then:
8: score += 250.0
9: score += compute_tfidf_and_coverage(art, words)
10: score += compute_ngram_boost(art, words)
11: if score > 0 then:
12: scored_list.append((score, art))
13: end for
14:
15: sort scored_list descending by score
16: results = []; article_counts = Counter()
17: max_per_article = (top_k if target_article else 2) // Nguyên lý MMR Diversity
18:
19: for each (score, art) in scored_list do:
20: art_id = art.article_number or art.title
21: if article_counts[art_id] >= max_per_article then:
22: continue // Đa dạng hóa: Bỏ qua nếu quá 2 chunks
23: results.append(art)
24: article_counts[art_id] += 1
25: if length(results) >= top_k then break
26: end for
27:
28: return results
```

## 3.5. Thiết kế giao diện người dùng và đặc tả 15 API Endpoints

Sau khi đã hoàn thiện các mô hình toán học và giải thuật nghiệp vụ tại Mục 3.4, bước then chốt tiếp theo để đưa hệ thống vào vận hành thực tế là thiết kế trải nghiệm người dùng (UX/UI) và chuẩn hóa hợp đồng giao tiếp giữa các tầng thông qua hệ thống giao diện lập trình ứng dụng (RESTful API). Mục này trình bày chi tiết kiến trúc giao diện Single Page Application (SPA), bố cục khung hình (Wireframe) của 3 phân hệ chức năng và bảng đặc tả kỹ thuật toàn diện cho 15 API endpoints đã được cài đặt trong mã nguồn hệ thống.

### 3.5.1. Thiết kế kiến trúc giao diện Single Page Application (SPA)

Giao diện người dùng của hệ thống được xây dựng theo mô hình ứng dụng đơn trang (Single Page Application - SPA) dựa trên bộ ba công nghệ web tiêu chuẩn: HTML5 ngữ nghĩa, CSS3 hiện đại và JavaScript thuần (Vanilla JS ES6+). Kiến trúc SPA mang lại trải nghiệm tương tác liền mạch, mượt mà như một ứng dụng máy tính (Desktop App) bản địa: toàn bộ tài nguyên tĩnh (`index.html`, `style.css`, `app.js`) chỉ được nạp một lần duy nhất khi người dùng truy cập địa chỉ `/ui`; các thao tác chuyển đổi phân hệ, truy vấn dữ liệu học vụ hay gửi nhận tin nhắn với AI đều diễn ra bất đồng bộ thông qua công nghệ `Fetch API` mà không cần tải lại toàn bộ trang web (Full Page Reload).

Kiến trúc giao diện được cấu trúc theo 4 nguyên tắc thiết kế hiện đại:
1. **Module hóa 3 phân hệ trực quan:** Giao diện phân chia thành 3 màn hình nghiệp vụ độc lập (Views) được quản lý qua thanh điều hướng thẻ (Tab Navigation):
 - *Phân hệ 1 - Cố vấn Học vụ AI (`#view-chat`):* Cung cấp không gian hội thoại thông minh với Trợ lý AI. Giao diện bao gồm thanh thông tin trạng thái Agent, danh sách các thẻ câu hỏi gợi ý nhanh (Quick Prompts Chips), khung cuộn tin nhắn hội thoại và thanh nhập câu hỏi trực quan.
 - *Phân hệ 2 - Xếp Thời khóa biểu tự động (`#view-scheduler`):* Thiết kế theo bố cục chia đôi (Split Layout). Phía bên trái là Bảng điều khiển tham số (Control Panel) cho phép sinh viên cấu hình số tín chỉ mục tiêu ($15 - 25\text{ TC}$) và cờ cho phép học vượt. Phía bên phải là Khung hiển thị thời khóa biểu (Schedule Panel) hỗ trợ chuyển đổi linh hoạt giữa 2 chế độ hiển thị: Dạng danh sách chi tiết (List View) và Dạng lưới tuần trực quan (Weekly Grid View), tích hợp nút kích hoạt AI diễn giải kế hoạch học tập.
 - *Phân hệ 3 - Quản lý Lớp học phần Giảng viên (`#view-teacher`):* Dành riêng cho cán bộ giảng dạy, tích hợp menu chọn lớp học phần phân công, hàng thẻ thống kê nhanh (Sĩ số, Điểm trung bình, Tỷ lệ đạt, Số sinh viên có nguy cơ cấm thi), biểu đồ cột phân tích phổ điểm chữ ($A \rightarrow F$) theo Điều 21, bảng cảnh báo sinh viên nguy cơ cấm thi ($TP1 < 5.0$), và sổ điểm điện tử cho phép chỉnh sửa điểm thành phần trực tiếp tại từng ô nhập liệu.
2. **Hỗ trợ giao diện Sáng / Tối (Dark / Light Mode):** Tận dụng tính năng biến CSS (CSS Custom Properties) để định nghĩa hệ thống bảng màu tương phản linh hoạt. Giao diện tự động phát hiện chế độ màu của hệ điều hành người dùng thông qua truy vấn `@media (prefers-color-scheme: dark)`, đồng thời lưu trữ trạng thái người dùng lựa chọn trong `localStorage` để duy trì sự nhất quán giữa các phiên làm việc.
3. **Hiển thị định dạng phong phú (Rich Text Rendering):** Để phục vụ hoàn hảo các câu trả lời học thuật từ Agent Cố vấn, giao diện tích hợp trực tiếp thư viện `Marked.js` để biên dịch tức thời cú pháp Markdown (bảng biểu, danh sách, trích dẫn) và thư viện `KaTeX` để hiển thị các công thức toán học tính điểm theo chuẩn LaTeX đẹp mắt, rõ nét.
4. **Cơ chế truyền tải dòng dữ liệu thời gian thực (Server-Sent Events - SSE):** Đối với các tác vụ sinh phản hồi từ mô hình ngôn ngữ lớn (LLM), giao diện sử dụng `fetch()` kết hợp `ReadableStream` và `TextDecoder` để nhận từng khối dữ liệu văn bản (Chunks) từ backend. Kỹ thuật này giúp câu trả lời của AI xuất hiện từng từ trên màn hình ngay khi vừa được sinh ra, loại bỏ hoàn toàn cảm giác chờ đợi nặng nề và mang lại trải nghiệm đối thoại sống động.

Sơ đồ bố cục wireframe tổng thể của 3 phân hệ giao diện SPA được mô phỏng chi tiết trong *Hình 3.11*.



![](../assets/diagrams/mermaid_07ab8119b49b.png)


*Hình 3.11. Sơ đồ bố cục wireframe 3 phân hệ giao diện người dùng (Cố vấn AI, Xếp TKB, Giảng viên)*

### 3.5.2. Đặc tả kỹ thuật danh mục 15 RESTful API Endpoints

Hệ thống cung cấp một tập hợp giao diện lập trình ứng dụng (Application Programming Interface - API) tuân thủ kiến trúc RESTful chuẩn mực, phân tách rõ ràng giữa các tài nguyên và sử dụng các phương thức HTTP tiêu chuẩn (`GET`, `POST`) để thực hiện các thao tác đọc và ghi dữ liệu [18]. Mọi payload dữ liệu đầu vào và đầu ra đều được định dạng bằng chuẩn JSON (hoặc luồng Server-Sent Events đối với các tác vụ streaming), được kiểm thực kiểu dữ liệu nghiêm ngặt bởi các mô hình Pydantic schemas kế thừa từ `models/schemas.py`.

Toàn bộ 15 endpoints thực tế được cài đặt trong hai tệp mã nguồn trung tâm `app.py` và `routers/grade_router.py` được đặc tả chi tiết trong **Bảng 3.12**.

**Bảng 3.10. Bảng đặc tả chi tiết 15 RESTful API Endpoints của hệ thống**

| STT | Phương thức (Method) | Đường dẫn Endpoint URL | Tham số / Payload đầu vào (Input) | Định dạng đầu ra (Response) | Mã HTTP | Mô tả nghiệp vụ thực tế trong mã nguồn |
| :---: | :---: | :--- | :--- | :--- | :---: | :--- |
| **1** | `GET` | `/` | Không có | JSON: `{"message": str}` | 200 OK | Kiểm tra trạng thái sống còn (Health Check) của dịch vụ backend. |
| **2** | `GET` | `/me` | Header/Cookie MSSV qua dependency `get_current_student_id` | JSON: `{student_id, name, major, current_semester}` | 200 OK<br>404 Not Found | Lấy hồ sơ cá nhân của sinh viên đang đăng nhập phục vụ hiển thị trên Topbar. |
| **3** | `POST` | `/schedule` | Request Body JSON `ScheduleRequest`:<br>`{target_credits: int, allow_early: bool}` | JSON: `{success, total_credits, schedule: list, excluded_courses: list}` | 200 OK<br>404 / 422 | Triệu gọi thuật toán Backtracking để xếp phương án thời khóa biểu tối ưu theo tín chỉ. |
| **4** | `POST` | `/schedule/explain` | Request Body JSON `ExplainScheduleRequest`:<br>`{schedule_result: dict}` | JSON: `{"explanation": str}` | 200 OK<br>500 Error | Triệu gọi mô hình Gemini để phân tích và giải thích phương án TKB (chế độ đồng bộ). |
| **5** | `POST` | `/schedule/explain-stream` | Request Body JSON `ExplainScheduleRequest`:<br>`{schedule_result: dict}` | Streaming Response:<br>`text/plain; charset=utf-8` | 200 OK | Giải thích phương án thời khóa biểu bằng Gemini theo luồng truyền tải dữ liệu thời gian thực. |
| **6** | `POST` | `/chat` | Request Body JSON `ChatMessageRequest`:<br>`{message: str, session_id: str}` | JSON `ChatResponse`:<br>`{response, session_id, tools_called}` | 200 OK<br>500 Error | Gửi câu hỏi tới ReAct Agent, tự động kích hoạt 7 công cụ học vụ (chế độ đồng bộ). |
| **7** | `POST` | `/chat/stream` | Request Body JSON `ChatMessageRequest`:<br>`{message: str, session_id: str}` | Streaming Response (SSE):<br>`text/plain; charset=utf-8` | 200 OK | Hội thoại với ReAct Agent theo luồng SSE thời gian thực, khắc phục độ trễ sinh từ của LLM. |
| **8** | `GET` | `/ui` | Không có (StaticFiles mount tới thư mục `frontend`) | HTML/CSS/JavaScript Assets | 200 OK | Phục vụ toàn bộ mã nguồn giao diện Single Page Application tại `frontend/index.html`. |
| **9** | `GET` | `/api/student/grades` | Query param: `student_id: Optional[str]`<br>(mặc định lấy theo tài khoản đăng nhập) | JSON `StudentGradesSummary` (chi tiết môn đang học, môn đã đạt, môn nợ, GPA 4 và 10) | 200 OK<br>404 Not Found | Tra cứu toàn bộ bảng điểm học tập cá nhân và tiến trình tích lũy tín chỉ của sinh viên. |
| **10** | `POST` | `/api/student/target-score` | Request Body JSON `TargetScoreRequest`:<br>`{course_code, target_letter, student_id}` | JSON `TargetScoreResponse` (trọng số $w_{TP3}$, điểm đã có, điểm cần thi cho từng mốc chữ) | 200 OK<br>400 / 404 | Suy diễn và tính toán điểm thi kết thúc học phần $TP3$ mục tiêu theo quy định tại Điều 21. |
| **11** | `GET` | `/api/student/academic-warning` | Query param: `student_id: Optional[str]` | JSON: `{cumulative_gpa_4, total_warnings, warnings: list, is_safe}` | 200 OK | Quét toàn diện hồ sơ học tập để cảnh báo 3 nguy cơ: cấm thi ($TP1 < 5$), rớt môn, cảnh báo GPA. |
| **12** | `GET` | `/api/teacher/classes` | Query param: `teacher_id: Optional[str]` | JSON: `{teacher_id, total_classes, classes: list}` | 200 OK | Lấy danh sách các lớp học phần do giảng viên phụ trách kèm theo sĩ số và tiến độ điểm. |
| **13** | `GET` | `/api/teacher/classes/{class_code}/grades` | Path param: `class_code: str` (Mã lớp học phần) | JSON: `{class_code, total_students, grades: list}` | 200 OK<br>404 Not Found | Tải sổ điểm điện tử của lớp học phần gồm danh sách toàn bộ sinh viên và các đầu điểm thành phần. |
| **14** | `POST` | `/api/teacher/grades/update` | Request Body JSON `UpdateGradeRequest`:<br>`{student_id, course_code, component_key, score}` | JSON: `{"success": true, "message": str, "data": dict}` | 200 OK<br>404 / 500 | Giảng viên cập nhật điểm thành phần, tự động tính lại điểm chữ và đồng bộ kép (Dual-Store). |
| **15** | `GET` | `/api/teacher/classes/{class_code}/stats` | Path param: `class_code: str` (Mã lớp học phần) | JSON: `{total_students, average_score, letter_distribution, pass_rate, risk_students}` | 200 OK<br>404 Not Found | Báo cáo thống kê phổ điểm lớp học theo Điều 21 và lập danh sách sinh viên bị cấm thi ($TP1 < 5.0$). |

Chi tiết toàn văn định nghĩa các cấu trúc dữ liệu JSON Request và Response payload của 15 API endpoints trên được dẫn chiếu đầy đủ trong **Phụ lục A: Danh mục đặc tả kỹ thuật 15 RESTful API Endpoints và Lược đồ JSON Schema**.

### Tổng kết Chương 3

Chương 3 đã hoàn thành toàn diện việc khảo sát nghiệp vụ đào tạo tín chỉ và bảng hóa các điều khoản quy chế pháp lý trọng yếu của Học viện Nông nghiệp Việt Nam, đồng thời xây dựng thành công thiết kế kiến trúc phân tầng 3 lớp kết hợp cơ chế lưu trữ kép (Hybrid Dual-Store) có khả năng chuyển mạch dự phòng tức thì. Nghiên cứu đã mô hình hóa toán học chặt chẽ 4 thuật toán cốt lõi (Lọc môn ứng viên 3 mức, Quay lui xếp lịch cắt tỉa $>25\text{ TC}$, Công thức tính điểm thi $TP3$ theo Điều 21, và Truy xuất quy chế TF-IDF kết hợp MMR đa dạng hóa), thiết kế giao diện ứng dụng đơn trang (SPA) trực quan và chuẩn hóa hợp đồng giao tiếp qua 15 RESTful API endpoints. Các kết quả phân tích và thiết kế này tạo tiền đề kỹ thuật vững chắc để bước sang Chương 4: Hiện thực hóa cài đặt hệ thống, kiểm thử chất lượng phần mềm và thực nghiệm đánh giá hiệu năng thuật toán.

# Chương 4: Triển khai, thực nghiệm và đánh giá

Sau khi đã hoàn thành toàn diện giai đoạn phân tích nghiệp vụ, mô hình hóa quy chế đào tạo, thiết kế kiến trúc phân tầng, cơ sở dữ liệu NoSQL, các thuật toán cốt lõi và hệ thống 15 RESTful API ở Chương 3, chương này trình bày chi tiết quá trình hiện thực hóa cài đặt phần mềm, triển khai hệ thống trên môi trường thực tế, kết quả xây dựng giao diện ứng dụng đơn trang (SPA), cùng các kịch bản kiểm thử tự động toàn diện và thực nghiệm đo đạc hiệu năng giải thuật nhằm khẳng định tính đúng đắn, độ tin cậy và giá trị ứng dụng thực tiễn của đề tài.

## 4.1. Môi trường triển khai và cấu hình hệ thống

### 4.1.1. Cấu hình phần cứng, phần mềm và môi trường thực thi

Hệ thống được thiết kế và đóng gói theo kiến trúc hướng module tinh gọn, cho phép vận hành linh hoạt trên cả môi trường máy chủ đám mây lẫn máy trạm cục bộ của cán bộ quản lý đào tạo và sinh viên. 

**a) Kiến trúc triển khai cục bộ và cấu trúc cây thư mục mã nguồn**

Mã nguồn của dự án được tổ chức khoa học theo mô hình phân tách mối quan tâm (Separation of Concerns). Toàn bộ dự án được quản lý trong một kho mã nguồn duy nhất với cấu trúc cây thư mục chuẩn mực như sau:

```text
KLTN/
├── app.py # Điểm khởi chạy ứng dụng FastAPI và định nghĩa core endpoints
├── requirements.txt # Danh mục các thư viện phụ thuộc của môi trường Python
├── .env.example # Tệp tin mẫu cấu hình các biến môi trường
├── models/
│ └── schemas.py # Định nghĩa Pydantic Request/Response validation schemas
├── routers/
│ └── grade_router.py # Bộ định tuyến API điểm số và phân hệ Giảng viên
├── services/
│ ├── database.py # Bộ quản lý kết nối MongoDB Atlas và cơ chế Failover
│ ├── data_loader.py # Lớp truy xuất dữ liệu Dual-Store (MongoDB / Local YAML)
│ ├── academic_rules.py # Khối quy tắc học vụ, tiên quyết và lọc môn ứng viên 3 mức
│ ├── scheduler.py # Thuật toán Quay lui xếp TKB có cắt tỉa và dừng sớm
│ ├── grade_calculator.py # Tính điểm hệ 10, quy đổi điểm chữ/hệ 4 và tính điểm TP3
│ ├── regulation_service.py # Thuật toán truy xuất quy chế TF-IDF kết hợp đa dạng hóa MMR
│ ├── knowledge_service.py # Dịch vụ tra cứu khung CTĐT và học phần tương đương
│ ├── agent_service.py # Tác tử ReAct Agent tích hợp 7 công cụ và Fallback Chain
│ ├── student_service.py # Dịch vụ cung cấp danh tính sinh viên hiện hành
│ └── teacher_service.py # Dịch vụ phân công giảng dạy và thống kê sổ điểm lớp
├── data/ # Kho lưu trữ dữ liệu dự phòng cục bộ (Flat Files)
│ ├── students.yaml # Hồ sơ sinh viên thử nghiệm
│ ├── curriculum_k*.yaml # Khung chương trình đào tạo các khóa K67, K68, K69, K70
│ ├── equivalents_k*.yaml # Danh mục học phần tương đương khóa K68 và K69
│ ├── opened_courses.yaml # Danh sách các lớp học phần mở trong học kỳ
│ ├── grades.yaml # Dữ liệu bảng điểm học phần và sổ điểm lớp
│ └── quy_che_chunks.json # 380 phân đoạn quy chế đào tạo đã lập chỉ mục
├── frontend/ # Toàn bộ mã nguồn giao diện Single Page Application (SPA)
│ ├── index.html # Cấu trúc khung giao diện 3 phân hệ
│ ├── style.css # Định dạng giao diện hỗ trợ Dark/Light Mode
│ └── app.js # Điều khiển tương tác client, SSE stream, Marked.js, KaTeX
├── scripts/
│ └── migrate_to_mongo.py # Kịch bản di chuyển dữ liệu tự động lên MongoDB Atlas
└── test/ # Bộ kiểm thử tự động toàn diện (49 test cases Pytest)
```

**b) Thông số môi trường phát triển và thực nghiệm**

Môi trường phát triển và thực nghiệm hệ thống được chuẩn hóa với các thông số phần cứng và phiên bản phần mềm chi tiết trong **Bảng 4.1**.

**Bảng 4.1. Bảng thông số môi trường phát triển và thực nghiệm hệ thống**

| Nhóm thành phần | Tên thành phần / Công cụ | Phiên bản thực tế | Mục đích sử dụng trong hệ thống |
| :--- | :--- | :---: | :--- |
| **Phần cứng thực nghiệm** | Vi xử lý (CPU) | `[NGƯỜI DÙNG ĐIỀN CẤU HÌNH MÁY THẬT]` | Thực thi tính toán giải thuật Backtracking và máy chủ ứng dụng |
| | Bộ nhớ trong (RAM) | `[NGƯỜI DÙNG ĐIỀN CẤU HÌNH MÁY THẬT]` | Nạp dữ liệu bộ nhớ đệm, lưu trữ phiên hội thoại `_SESSIONS` |
| | Hệ điều hành (OS) | Windows 11 / Linux | Môi trường hệ điều hành máy chủ và thực nghiệm |
| **Ngôn ngữ & Runtime** | Python Runtime | 3.11.0 (64-bit) | Môi trường thông dịch và thực thi mã nguồn backend |
| **Framework Backend** | FastAPI | 0.141.1 | Khung ứng dụng web bất đồng bộ hiệu năng cao (ASGI) |
| | Uvicorn Server | 0.52.3 | Máy chủ web ASGI điều phối các kết nối bất đồng bộ và SSE |
| | Pydantic | 2.13.4 | Xác thực dữ liệu vào/ra API và cưỡng chế kiểu dữ liệu chặt chẽ |
| **Cơ sở dữ liệu** | MongoDB Atlas Cloud | Cluster M0 (MongoDB 7.0) | Cụm cơ sở dữ liệu NoSQL đám mây lưu trữ 6 collections |
| | PyMongo Driver | 4.19.0 | Thư viện kết nối và thao tác dữ liệu MongoDB từ Python |
| | PyYAML | 6.0.3 | Xử lý nạp và ghi đồng bộ tệp dữ liệu dự phòng cục bộ |
| **Trí tuệ nhân tạo** | Google GenAI SDK | 2.18.1 | SDK chính thức kết nối Google Gemini API qua Native Function Calling |
| | Mô hình ngôn ngữ | `gemini-3.1-flash-lite` | Mô hình ngôn ngữ hạt nhân của Agent Cố vấn học vụ |
| | Chuỗi dự phòng AI | `gemini-3.5-flash-lite` | Mô hình chuyển đổi dự phòng khi gặp sự cố Rate Limit HTTP 429 |
| **Giao diện Client** | Web Engine | HTML5 / CSS3 / ES6+ | Xây dựng giao diện Single Page Application thuần túy |
| | Marked.js | CDN Version 4.x | Bộ biên dịch nội dung Markdown tự động cho phản hồi của AI |
| | KaTeX | CDN Version 0.16.8 | Thư viện hiển thị công thức toán học tính điểm theo chuẩn LaTeX |
| **Kiểm thử tự động** | Pytest Framework | 9.1.1 | Khung kiểm thử tự động thực thi 49 kịch bản kiểm thử toàn diện |
| | HTTPX Client | 0.28.1 | Thư viện gửi yêu cầu HTTP giả lập kiểm thử tích hợp API |

### 4.1.2. Triển khai cơ sở dữ liệu MongoDB Atlas và quản lý cấu hình bảo mật

**a) Quản lý cấu hình bảo mật thông qua biến môi trường**

Nhằm tuân thủ tuyệt đối các nguyên tắc bảo mật phần mềm hiện đại và bảo vệ các thông tin nhạy cảm của hệ thống, toàn bộ các tham số cấu hình trọng yếu—bao gồm chuỗi kết nối cơ sở dữ liệu đám mây `MONGODB_URI`, tên cơ sở dữ liệu `MONGODB_DB_NAME`, mã khóa bí mật `GEMINI_API_KEY` và tên mô hình AI mặc định `GEMINI_MODEL`—được quản lý tập trung trong tệp tin môi trường cục bộ `.env`. Tệp tin này được cấu hình loại trừ tuyệt đối khỏi hệ thống quản lý phiên bản Git thông qua tệp `.gitignore`. Khi triển khai trên môi trường mới, người quản trị chỉ cần sao chép tệp mẫu `.env.example` và khai báo các giá trị tương ứng mà không làm lộ lọt thông tin bí mật vào kho mã nguồn công khai.

**b) Di chuyển và thiết lập chỉ mục trên cụm MongoDB Atlas**

Dữ liệu học vụ ban đầu được chuẩn hóa và nạp tự động lên cụm cơ sở dữ liệu MongoDB Atlas thông qua kịch bản di chuyển chuyên dụng `scripts/migrate_to_mongo.py`. Kịch bản này tự động chuyển đổi các cấu trúc từ điển, áp dụng giải thuật `stringify_keys()` để bảo đảm tính tương thích với định dạng BSON, khởi tạo 6 collections chuẩn hóa và thiết lập toàn bộ các chỉ mục đơn, chỉ mục phức hợp (Compound Indexes) và chỉ mục toàn văn (Full-Text Index) nhằm tối ưu hóa tốc độ truy vấn.

Kết quả thống kê dữ liệu thực tế và cấu hình chỉ mục sau khi hoàn tất di trú được trình bày trong **Bảng 4.2**.

**Bảng 4.2. Thống kê số lượng bản ghi và cấu hình chỉ mục (Indexes) trên 6 collections MongoDB Atlas**

| Tên Collection | Số bản ghi thực tế | Cấu hình chỉ mục được thiết lập (Index Specification) | Mục đích kỹ thuật của chỉ mục |
| :--- | :---: | :--- | :--- |
| `students` | 1 bản ghi | `{"student_id": 1}` (Unique Index) | Ngăn chặn trùng lặp mã sinh viên; định danh tức thời hồ sơ sinh viên ($O(1)$) |
| `curriculums` | 4 bản ghi | `{"cohort": 1}` (Unique Index) | Truy xuất nhanh khung chương trình đào tạo theo từng khóa tuyển sinh K67 – K70 |
| `course_equivalents`| 2 bản ghi (61 quy tắc)| `{"cohort": 1}` (Unique Index) | Tra cứu danh mục học phần tương đương áp dụng cho sinh viên chuyển khóa K68, K69 |
| `opened_courses` | 1 bản ghi (35 lớp) | `{"semester": 1}` (Unique Index) | Nạp danh mục toàn bộ các lớp mở theo kỳ phục vụ thuật toán xếp thời khóa biểu |
| `grades` | 28 bản ghi điểm | `{"student_id": 1, "course_code": 1}` (Compound Unique)<br>`{"class_code": 1}` (Single Index) | Đảm bảo tính duy nhất của điểm môn học cho từng sinh viên; hỗ trợ phân hệ Giảng viên truy vấn nhanh danh sách sinh viên theo mã lớp học phần |
| `regulations` | 380 phân đoạn | `{"chunk_id": 1}` (Unique Index)<br>`{"article_number": 1}` (Single Index)<br>`{"title": "text", "content": "text"}` (Text Index) | Định danh phân đoạn quy chế; lọc nhanh theo số hiệu Điều và hỗ trợ tìm kiếm toàn văn Full-Text Search trong thuật toán truy xuất quy chế |



![](../assets/screenshots/placeholder_hinh_4_1.png)


*Hình 4.1. Giao diện quản lý các collections cơ sở dữ liệu trên MongoDB Atlas*

## 4.2. Hiện thực hóa các phân hệ chức năng trên giao diện SPA

### 4.2.1. Phân hệ Trợ lý Cố vấn Học vụ AI hội thoại cá nhân hóa

Phân hệ Cố vấn Học vụ AI là điểm chạm tương tác thông minh chủ đạo giữa sinh viên và hệ thống, được tích hợp trực tiếp tại tab đầu tiên của giao diện người dùng (`#view-chat`). Giao diện được thiết kế hiện đại, mô phỏng trải nghiệm ứng dụng nhắn tin thời gian thực với thanh trạng thái hoạt động (Status Indicator), danh mục các câu hỏi gợi ý nhanh (Quick Prompts Chips), khung hiển thị nội dung đối thoại và thanh công cụ soạn thảo câu hỏi.

**a) Cơ chế cá nhân hóa ngữ cảnh sinh viên (Personalized Context Injection)**

Điểm đột phá của phân hệ Cố vấn AI nằm ở khả năng nhận diện danh tính và thấu hiểu toàn diện hồ sơ học tập của người dùng. Khi sinh viên truy cập giao diện, hàm `loadCurrentStudent()` trong `frontend/app.js` tự động gửi yêu cầu tới API `/me` để nạp thông tin định danh lên thanh tiêu đề (Topbar). Đồng thời, tại tầng backend, hàm `build_student_context_instruction()` tự động trích xuất kết quả học tập thực tế của sinh viên (Mã sinh viên, Họ tên, Khóa, Ngành học, Học kỳ hiện tại, Số tín chỉ đã tích lũy, Điểm GPA hệ 4 và hệ 10, danh sách các môn nợ điểm $F$ và chi tiết các môn đang học kỳ này kèm điểm chuyên cần $TP1$, điểm giữa kỳ $TP2$) để nhúng trực tiếp vào câu lệnh chỉ thị hệ thống của Gemini.

Nhờ cơ chế này, Trợ lý AI luôn chủ động xưng hô thân mật bằng tên riêng của sinh viên (ví dụ: *"Chào bạn Nguyễn Văn A..."*), nắm bắt chính xác tiến trình học tập cá nhân mà không cần người dùng phải khai báo lại thông tin, đồng thời có thể chủ động đưa ra lời khuyên phù hợp với từng hoàn cảnh học tập cụ thể.



![](../assets/screenshots/placeholder_hinh_4_2.png)


*Hình 4.2. Giao diện hội thoại Cố vấn AI với gợi ý câu hỏi nhanh (Quick Prompts)*

**b) Tự động kích hoạt công cụ (Function Calling) và phản hồi đa dạng**

Khi tiếp nhận truy vấn từ người học, Agent ReAct tự động phân tích ý định và kích hoạt công cụ chuyên biệt để truy xuất dữ liệu chính xác từ cơ sở dữ liệu:
- Khi sinh viên hỏi về quy định chuyển đổi môn học giữa các khóa (ví dụ bấm nút gợi ý: *"Môn Xác suất thống kê K68 tương đương môn nào của K67?"*), Agent tự động kích hoạt `tool_lookup_equivalent_course`, trích xuất thông tin thay thế từ collection `course_equivalents` và trình bày kết quả quy đổi học phần rõ ràng, kèm thông tin năm học có hiệu lực thi hành.



![](../assets/screenshots/placeholder_hinh_4_3.png)


*Hình 4.3. Minh chứng phản hồi Cố vấn AI kích hoạt tool tra cứu CTĐT và môn tương đương*

- Khi sinh viên hỏi về mục tiêu điểm thi (ví dụ: *"Môn Cơ sở dữ liệu mình muốn được điểm A thì cuối kỳ cần thi mấy điểm?"*), Agent kích hoạt `tool_calculate_target_exam_score`, lấy điểm quá trình hiện tại ($TP1 = 8.0, TP2 = 7.0$), áp dụng công thức suy diễn Điều 21 để tính toán và trả về bảng ma trận điểm thi cuối kỳ ($TP3$) cho từng mốc điểm chữ ($A, B+, B, C+, C, D$). Toàn bộ câu trả lời được thư viện `Marked.js` định dạng thành bảng Markdown chuyên nghiệp và `KaTeX` hiển thị công thức rõ ràng.



![](../assets/screenshots/placeholder_hinh_4_4.png)


*Hình 4.4. Minh chứng phản hồi Cố vấn AI tư vấn điểm thi cuối kỳ bằng bảng Markdown*

**c) Trải nghiệm giao diện Sáng / Tối (Dark / Light Mode)**

Nhằm bảo vệ thị lực cho sinh viên khi sử dụng hệ thống vào ban đêm và nâng cao trải nghiệm công nghệ, giao diện tích hợp nút chuyển đổi giao diện Dark Mode tại góc trên thanh tiêu đề. Khi kích hoạt, toàn bộ hệ thống màu sắc được chuyển đổi tức thì sang bảng màu tối tương phản cao (nền `#0f172a`, card nền `#1e293b`, chữ sáng `#f8fafc`), đảm bảo tính thẩm mỹ và dễ đọc của văn bản cũng như các khối mã lệnh.



![](../assets/screenshots/placeholder_hinh_4_5.png)


*Hình 4.5. Giao diện chế độ Dark Mode của Trợ lý Cố vấn AI*

### 4.2.2. Phân hệ Đề xuất và Xếp thời khóa biểu tự động

Phân hệ Xếp Thời khóa biểu tự động (`#view-scheduler`) cung cấp giải pháp lập kế hoạch học tập tự động hóa, giải phóng sinh viên khỏi sự phức tạp của việc tra cứu lớp mở và tính toán trùng lịch học thủ công.

**a) Thiết lập tham số và cơ chế kiểm soát biên**

Giao diện Bảng điều khiển (Control Panel) bên trái cho phép sinh viên xác lập các tiêu chí xếp lịch phù hợp với năng lực học tập cá nhân:
- **Số tín chỉ mong muốn (`#target-credits`):** Cho phép nhập giá trị số trong khoảng từ $15$ đến $25$ tín chỉ (mặc định gợi ý $18\text{ TC}$). Hệ thống kiểm thực giá trị trực tiếp tại giao diện: nếu người dùng cố ý nhập giá trị nhỏ hơn $15$ hoặc lớn hơn $25$, hệ thống lập tức hiển thị thông báo lỗi cảnh báo màu đỏ *"Số tín chỉ phải từ 15 đến 25"* theo đúng quy định tại Điều 13 Quy chế đào tạo và chặn không gửi yêu cầu về máy chủ.
- **Tùy chọn học vượt (`#allow-early`):** Checkbox cho phép hệ thống đề xuất thêm các môn học của học kỳ tiếp theo nếu sinh viên đã tích lũy đầy đủ môn tiên quyết.



![](../assets/screenshots/placeholder_hinh_4_6.png)


*Hình 4.6. Giao diện tùy chọn số tín chỉ đăng ký và cho phép học vượt*

**b) Hiển thị kết quả dạng danh sách và nhãn ưu tiên học vụ**

Khi người dùng nhấn nút *"Tạo thời khóa biểu"*, giao diện gọi API bất đồng bộ `POST /schedule`. Thuật toán Backtracking thực thi việc lựa chọn các lớp học phần tối ưu trong thời gian chưa đầy $50\text{ ms}$. Kết quả được hiển thị tại khung bên phải kèm huy hiệu tổng số tín chỉ tích lũy được trong kỳ. 

Ở chế độ xem dạng danh sách (List View), mỗi môn học được hiển thị rõ ràng bao gồm: mã học phần, tên học phần, số tín chỉ, mã lớp học phần được chọn, thời gian các buổi học trong tuần, và đặc biệt là nhãn huy hiệu (Reason Badge) phân loại mục đích học vụ:
- Nhãn **Học lại (`reason-retake`)** màu đỏ/cam nổi bật: Dành cho các môn nợ điểm $F$ được thuật toán ưu tiên xếp lịch hàng đầu.
- Nhãn **Đúng tiến độ (`reason-normal`)** màu xanh lục: Dành cho các môn học chuẩn của học kỳ hiện tại.
- Nhãn **Học trước (`reason-early`)** màu xanh dương: Dành cho các môn học vượt của học kỳ kế tiếp.



![](../assets/screenshots/placeholder_hinh_4_7.png)


*Hình 4.7. Kết quả xếp thời khóa biểu dạng danh sách kèm nhãn ưu tiên học lại/đúng hạn*

**c) Lưới thời khóa biểu trực quan (Weekly Timetable Grid)**

Để giúp sinh viên hình dung trực quan phân bổ thời gian học tập trong tuần, giao diện cung cấp chế độ chuyển đổi *"Lịch trực quan"*. Hệ thống tự động phân giải chuỗi định dạng thời gian `T{thứ}({tiết_đầu}-{tiết_cuối})` (ví dụ `T2(1-3)`) và dựng ma trận lưới CSS Grid gồm 6 cột (Thứ Hai đến Thứ Bảy) và 10 hàng (Tiết 1 đến Tiết 10). Mỗi lớp học phần được vẽ thành một khối hộp màu sắc chiếm đúng số tiết và thứ quy định, hiển thị đầy đủ mã môn, tên môn, mã lớp và thời gian học.

Đặc biệt, hệ thống tích hợp giải thuật thích ứng giao diện trên thiết bị di động (Mobile Responsive): khi màn hình có độ rộng $\le 768\text{ px}$, lưới tự động chuyển sang chế độ hiển thị đơn ngày kết hợp thanh điều hướng ngày học (Day Stepper) và 6 nút chuyển nhanh (T2 – T7), giúp sinh viên dễ dàng theo dõi lịch học trên điện thoại thông minh mà không bị vỡ bố cục.



![](../assets/screenshots/placeholder_hinh_4_8.png)


*Hình 4.8. Kết quả xếp thời khóa biểu hiển thị dạng lưới lịch trực quan trong tuần*

**d) Tính năng giải thích thời khóa biểu tự động bằng AI Streaming**

Ngay bên dưới bảng thời khóa biểu, hệ thống cung cấp nút tính năng *"Giải thích bằng AI"*. Khi sinh viên nhấn nút này, giao diện gửi toàn bộ kết quả thời khóa biểu hiện tại tới endpoint `/schedule/explain-stream`. Mô hình Gemini tiếp nhận cấu trúc lịch, đóng vai trò Cố vấn học vụ để phân tích sâu sắc các ưu điểm của phương án xếp lịch: giải thích lý do vì sao ưu tiên xếp môn học lại, đánh giá sự phân bổ mật độ tiết học trong tuần có bị quá tải hay không, và đưa ra lời khuyên ôn tập chuẩn bị cho kỳ học mới. Nội dung giải thích được truyền tải theo cơ chế dòng văn bản (Streaming) và hiển thị tức thời thông qua thư viện `Marked.js`.



![](../assets/screenshots/placeholder_hinh_4_9.png)


*Hình 4.9. Tính năng giải thích thời khóa biểu tự động bằng Gemini AI Streaming*

### 4.2.3. Phân hệ Bảng điểm cá nhân, tính điểm mục tiêu và cảnh báo học vụ

Nghiệp vụ quản lý kết quả học tập và hỗ trợ ra quyết định điểm số đóng vai trò thiết yếu giúp sinh viên chủ động kiểm soát tiến trình đào tạo của bản thân. Phân hệ Bảng điểm cá nhân, tính điểm mục tiêu và cảnh báo học vụ được xây dựng dựa trên nhóm API chuyên biệt tại `routers/grade_router.py`, kết nối trực tiếp với công cụ tính toán điểm số `services/grade_calculator.py` và cơ chế lưu trữ kép của hệ thống.

**a) Tra cứu bảng điểm cá nhân chi tiết và tiến trình tích lũy tín chỉ**

Thông qua endpoint `GET /api/student/grades`, sinh viên có thể tra cứu toàn diện hồ sơ học tập cá nhân. Dữ liệu trả về được phân tách mạch lạc thành 3 nhóm học phần:
- *Danh sách học phần đang học kỳ này (`in_progress_courses`):* Hiển thị đầy đủ các môn học đã đăng ký trong kỳ, cấu trúc điểm thành phần nhúng `components` (gồm điểm chuyên cần $TP1$ trọng số $0.1$, điểm kiểm tra giữa kỳ $TP2$ trọng số $0.3$, và điểm thi kết thúc học phần $TP3$ trọng số $0.6$ đang ở trạng thái chờ thi), kèm trạng thái học phần `in_progress`.
- *Danh sách học phần đã hoàn thành (`completed_courses`):* Liệt kê các môn học sinh viên đã tích lũy thành công (điểm chữ từ $A$ đến $D$), điểm tổng kết hệ 10, điểm hệ 4 và số tín chỉ đạt được.
- *Danh sách học phần bị trượt (`failed_courses`):* Ghi nhận các môn học bị điểm $F$ cần được ưu tiên đưa vào kế hoạch học lại trong học kỳ tiếp theo.
- *Các chỉ số học vụ tổng hợp:* Tự động tính toán tổng số tín chỉ đăng ký (`accumulated_credits`), tổng số tín chỉ tích lũy hợp lệ (`passed_credits`), điểm trung bình chung tích lũy thang điểm 4 (`cumulative_gpa_4`) và thang điểm 10 (`cumulative_gpa_10`).



![](../assets/screenshots/placeholder_hinh_4_10.png)


*Hình 4.10. Minh chứng API trả về bảng điểm cá nhân chi tiết và GPA tích lũy*

**b) Chức năng suy diễn điểm thi kết thúc học phần TP3 mục tiêu**

Khi sinh viên đã hoàn thành điểm chuyên cần ($TP1$) và điểm giữa kỳ ($TP2$), hệ thống hỗ trợ tính toán điểm thi kết thúc học phần ($TP3$) tối thiểu cần đạt để đạt các mốc điểm chữ mong muốn ($A, B+, B, C+, C, D$) thông qua endpoint `POST /api/student/target-score`.

Thuật toán tại hàm `calculate_required_final_score()` trích xuất các điểm thành phần đã biết, tính tổng điểm quá trình có trọng số ($w_{TP1} \cdot s_{TP1} + w_{TP2} \cdot s_{TP2}$), sau đó áp dụng công thức suy diễn nghịch đảo (Công thức 3.3 đã trình bày tại Mục 3.4.3) để tính toán điểm thi $TP3$ cho từng mốc điểm chữ. Kết quả trả về danh sách toàn bộ các mốc điểm cùng trạng thái khả thi (`is_achievable`):
- Mức điểm $A$ ($Score_{10} \ge 8.5$): Yêu cầu điểm thi $TP3 \ge 9.4$ (Khả thi, kèm khuyến nghị *"Cần ôn tập xuất sắc để đạt điểm cao"*).
- Mức điểm $B+$ ($Score_{10} \ge 8.0$): Yêu cầu điểm thi $TP3 \ge 8.5$ (Khả thi).
- Mức điểm $B$ ($Score_{10} \ge 7.0$): Yêu cầu điểm thi $TP3 \ge 6.9$ (Khả thi, nằm trong tầm với).
- Mức điểm $C$ ($Score_{10} \ge 5.5$): Yêu cầu điểm thi $TP3 \ge 4.4$ (Dễ dàng đạt được).
- Mức điểm $D$ ($Score_{10} \ge 4.0$): Yêu cầu điểm thi $TP3 \ge 1.9$ (Chắc chắn qua môn nếu dự thi nghiêm túc).



![](../assets/screenshots/placeholder_hinh_4_11.png)


*Hình 4.11. Minh chứng tính toán điểm thi kết thúc học phần cần đạt cho từng mốc A, B+, B*

**c) Cơ chế quét và cảnh báo sớm nguy cơ học vụ**

Nhằm chủ động phòng ngừa rủi ro bị xử lý học vụ cho sinh viên, endpoint `GET /api/student/academic-warning` thực hiện quét tự động toàn bộ hồ sơ điểm số của sinh viên để phát hiện sớm 3 nhóm nguy cơ tiềm ẩn:
1. *Nguy cơ cấm thi học phần (`attendance_risk` - Mức độ: `danger`):* Phát hiện các môn học có điểm chuyên cần $TP1 < 5.0$. Theo quy định tại Điều 18 Quy chế đào tạo của Học viện, sinh viên không đủ điều kiện dự thi kết thúc học phần và sẽ phải nhận điểm $F$ học phần. Hệ thống lập tức hiển thị thông báo khẩn cấp hướng dẫn sinh viên liên hệ ngay với giảng viên bộ môn để giải trình điểm danh và làm bổ sung bài tập.
2. *Nguy cơ trượt môn (`exam_risk` - Mức độ: `warning`):* Cảnh báo các môn học có điểm giữa kỳ $TP2 < 4.0$. Hệ thống khuyến nghị sinh viên cần tập trung ôn luyện cao độ cho bài thi cuối kỳ để bù đắp điểm số quá trình bị thiếu hụt.
3. *Nguy cơ bị cảnh báo kết quả học tập tích lũy (`gpa_warning` - Mức độ: `danger`):* Kiểm tra điểm trung bình tích lũy $GPA$ hệ 4. Nếu $GPA < 1.50$, hệ thống phát cảnh báo nguy cơ bị Học viện xử lý cảnh báo học tập mức 1 theo quy định tại Điều 22, đồng thời đề xuất giải pháp ưu tiên đăng ký học lại các môn bị điểm $F$ và học cải thiện các môn điểm $D/D+$ để nâng điểm tích lũy.



![](../assets/screenshots/placeholder_hinh_4_12.png)


*Hình 4.12. Minh chứng cảnh báo sớm nguy cơ cấm thi khi điểm chuyên cần TP1 < 5.0*

### 4.2.4. Phân hệ Quản lý lớp học phần và sổ điểm dành cho Giảng viên

Phân hệ Giảng viên được xây dựng nhằm khép kín chu trình quản lý đào tạo, cung cấp công cụ trực quan để cán bộ giảng dạy theo dõi tiến độ điểm số của các lớp học phần được phân công, cập nhật điểm trực tiếp và phân tích chất lượng học tập của sinh viên theo chuẩn quy chế.

**a) Danh sách lớp học phần phân công và ghi nhận ngữ cảnh thử nghiệm**

Khi giảng viên truy cập tab *"Quản Lý Lớp Học (Giảng Viên)"* (`#view-teacher`), giao diện gọi API `GET /api/teacher/classes` để nạp danh sách các lớp học phần do giảng viên phụ trách lên menu thả xuống (`#teacher-class-select`).

Trong bối cảnh hiện tại của đề tài, do Học viện chưa cung cấp cổng lập trình (Open API) xác thực tập trung (SSO/OAuth2) và chưa có cơ sở dữ liệu phân công giảng dạy động, hệ thống sử dụng cấu hình phân công giả lập `TEACHER_ASSIGNMENTS` trong `services/teacher_service.py` làm dữ liệu thử nghiệm. Cụ thể, tài khoản giảng viên mặc định `GV001` được phân công phụ trách 3 lớp học phần:
- Lớp `TH02001_01` (Học phần *Cơ sở dữ liệu* - 3 TC, học kỳ `2024-2025-2`, lịch học $T2(1-3)$, phòng `ND201`).
- Lớp `TH02015_301` (Học phần *Nguyên lý hệ điều hành* - 3 TC, học kỳ `2024-2025-2`, lịch học $T5(1-3)$, phòng `ND102`).
- Lớp `TH01007_03` (Học phần *Xác suất thống kê* - 3 TC, học kỳ `2023-2024-2`, lịch học $T4(4-5)$, phòng `ND305`).

Nghiên cứu này nhận diện đây là một hạn chế kỹ thuật giả lập mang tính khách quan (), sẽ được phân tích sâu sắc tại Mục 4.4 và đề xuất giải pháp tích hợp SSO tại Mục 5.2.

**b) Giao diện Sổ điểm điện tử và hàng thẻ thống kê nhanh**

Khi giảng viên chọn một lớp học phần cụ thể, hàm `loadClassGradebook()` trong `frontend/app.js` thực hiện tải đồng thời dữ liệu sổ điểm qua `GET /api/teacher/classes/{class_code}/grades` và dữ liệu thống kê qua `GET /api/teacher/classes/{class_code}/stats`.

Giao diện hiển thị trực quan các thành phần:
- *Hàng thẻ thống kê nhanh (`#teacher-stats-grid`):* Gồm 4 chỉ số tổng quan: Sĩ số sinh viên của lớp, Điểm trung bình lớp hiện tại, Tỷ lệ sinh viên đạt học phần (qua môn), và Số lượng sinh viên đang có nguy cơ cấm thi hoặc rớt môn.
- *Bảng sổ điểm điện tử (`#gradebook-tbody`):* Hiển thị danh sách sinh viên theo thứ tự Mã SV, Họ và tên, Khóa/Ngành, các cột điểm thành phần ($TP1, TP2, TP3$), điểm tổng kết hệ 10 và huy hiệu điểm chữ có màu sắc phân biệt trực quan thông qua hàm `getGradeBadgeHtml()`: điểm $A$ (xanh lá), điểm $B+/B$ (xanh dương/ngọc), điểm $C+/C$ (vàng cam), điểm $D+/D$ (cam nhạt), và điểm $F$ (đỏ nổi bật).



![](../assets/screenshots/placeholder_hinh_4_13.png)


*Hình 4.13. Giao diện Sổ điểm điện tử lớp học phần và hàng thẻ thống kê sĩ số*

**c) Biểu đồ phân tích phổ điểm chữ và danh sách sinh viên rủi ro**

Ngay phía trên sổ điểm, hệ thống thiết kế khung phân tích học vụ hai cột:
- *Phân tích phổ điểm chữ theo Điều 21 (`#teacher-distribution-chart`):* Hệ thống thống kê số lượng và tỷ lệ phần trăm sinh viên đạt từng thang điểm chữ ($A, B+, B, C+, C, D+, D, F$). Dữ liệu được trực quan hóa thành biểu đồ thanh ngang (CSS Bar Chart) với các vạch màu tương ứng (ví dụ: vạch xanh cho điểm $A, B$, vạch đỏ cho điểm $F$), giúp giảng viên nắm bắt ngay phân bố học lực của lớp học.
- *Danh sách sinh viên cần lưu ý (`#teacher-risk-list`):* Liệt kê đích danh các sinh viên trong lớp có điểm chuyên cần $TP1 < 5.0$ (nguy cơ bị cấm thi) hoặc điểm giữa kỳ $TP2 < 4.0$ kèm thông báo lý do rõ ràng, hỗ trợ giảng viên kịp thời nhắc nhở và đôn đốc sinh viên trước kỳ thi kết thúc học phần.



![](../assets/screenshots/placeholder_hinh_4_14.png)


*Hình 4.14. Biểu đồ phân tích phổ điểm chữ và danh sách sinh viên có nguy cơ cấm thi*

**d) Cơ chế cập nhật điểm thành phần và tính toán đồng bộ kép**

Hệ thống cho phép cập nhật điểm đánh giá bộ phận cho sinh viên thông qua endpoint `POST /api/teacher/grades/update`. Khi nhận được yêu cầu cập nhật (ví dụ: giảng viên chấm bổ sung điểm thi cuối kỳ $TP3 = 8.5$ cho sinh viên `671234` môn Cơ sở dữ liệu):
1. Hệ thống kiểm tra tính hợp lệ của điểm số ($0.0 \le Score \le 10.0$).
2. Backend gọi hàm `update_grade_component()`, áp dụng Công thức (3.2) để tự động tính toán lại điểm tổng kết hệ 10 làm tròn ($Score_{10} = 0.1 \times 8.0 + 0.3 \times 7.0 + 0.6 \times 8.5 = 8.0$), quy đổi sang điểm chữ $B+$, điểm thang 4 ($3.5$) và cập nhật trạng thái từ `in_progress` sang `passed`.
3. Bản ghi được cập nhật nguyên tử lên MongoDB Atlas, đồng thời ghi đè tức thời vào tệp `data/grades.yaml` trên ổ cứng cục bộ nhằm đảm bảo tính nhất quán dữ liệu kép (Dual-Store Consistency).



![](../assets/screenshots/placeholder_hinh_4_15.png)


*Hình 4.15. Minh chứng cập nhật điểm thành phần thành công và tính lại điểm tự động*

Như vậy, toàn bộ 4 phân hệ chức năng trên giao diện SPA (Cố vấn AI, Xếp thời khóa biểu, Quản lý điểm số cá nhân và Sổ điểm giảng viên) đã được cài đặt hoàn thiện, kết nối đồng bộ với backend và vận hành trơn tru trên môi trường thực tế. Để đánh giá một cách khoa học tính đúng đắn của logic nghiệp vụ và năng lực đáp ứng của các thuật toán cốt lõi, Mục 4.3 tiếp theo sẽ trình bày chi tiết kết quả kiểm thử tự động với bộ 49 test cases Pytest cùng các thực nghiệm đo đạc hiệu năng giải thuật trong điều kiện tải thực tế.

## 4.3. Kiểm thử tự động và thực nghiệm đánh giá hiệu năng

Mục này trình bày kết quả kiểm thử tự động toàn diện gồm 49 kịch bản (Test Cases) trên Pytest, kèm số liệu thực nghiệm đo đạc hiệu năng giải thuật Quay lui xếp lịch và độ chính xác truy xuất quy chế của TF-IDF/MMR.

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



![](../assets/screenshots/placeholder_hinh_4_16.png)


*Hình 4.16. Ảnh chụp màn hình kết quả chạy bộ kiểm thử tự động Pytest hiển thị 49 passed trên terminal*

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



![](../assets/screenshots/placeholder_hinh_4_17.png)


*Hình 4.17. Biểu đồ thời gian thực thi của thuật toán CSP Backtracking theo số tín chỉ mục tiêu*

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



![](../assets/screenshots/placeholder_hinh_4_18.png)


*Hình 4.18. Biểu đồ thời gian truy xuất và tính đa dạng hóa của thuật toán TF-IDF/MMR trên 10 câu hỏi thử nghiệm*

*Lưu ý đối với chỉ số đo lường trực tuyến:* Đối với các chỉ số đo đạc hiệu năng truyền tải mạng của mô hình ngôn ngữ lớn qua Internet (như Time-To-First-Token của Gemini 3.1 Flash Lite API), khung đo lường thực nghiệm được chuẩn bị sẵn tại `[CẦN ĐO THỰC TẾ VỚI API KEY: Bảng đo thời gian phản hồi Time-To-First-Token của Gemini 3.1 Flash Lite qua mạng Internet]` để bổ sung số liệu kiểm chứng khi nghiệm thu chính thức.

Toàn bộ kết quả kiểm thử tự động 49/49 passed và số liệu đo hiệu năng Backtracking ($0.1 - 14.0\text{ ms}$), truy xuất MMR ($45.9\text{ ms}$) khẳng định chất lượng mã nguồn và tính khả thi kỹ thuật của hệ thống. Trên cơ sở này, Mục 4.4 sẽ đối chiếu toàn diện với các mục tiêu kỹ thuật và phân tích hạn chế giả lập còn tồn tại.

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

### 4.4.2. Phân tích chi tiết các hạn chế kỹ thuật và dữ liệu giả lập 

Đề tài phân tích khách quan các thành phần giả lập trong mã nguồn do rào cản mạng nội bộ và phạm vi nghiên cứu của khóa luận.

**Bảng 4.8. Bảng phân tích chi tiết các thành phần giả lập và nguyên nhân kỹ thuật**

| STT | Thành phần giả lập | Hiện trạng trong mã nguồn | Nguyên nhân kỹ thuật khách quan | Rủi ro vận hành thực tế |
| :---: | :--- | :--- | :--- | :--- |
| **01** | Xác thực tập trung (SSO/JWT). | `get_current_student_id()` và `get_current_teacher_id()` trong `services/student_service.py` đọc từ env `MOCK_CURRENT_STUDENT_ID="671234"` và `MOCK_CURRENT_TEACHER_ID="GV001"`. | Cổng Edusoft và máy chủ LDAP/CAS đặt trong mạng nội bộ kín (Intranet), chưa cung cấp API xác thực mở OAuth2/OIDC. | Chưa hỗ trợ nhiều người dùng đồng thời đăng nhập với các tài khoản khác nhau trên web. |
| **02** | CSDL phân công giảng dạy. | Biến toàn cục `TEACHER_ASSIGNMENTS` trong `services/teacher_service.py` hardcode 3 lớp học phần cho tài khoản mẫu `GV001`. | Dữ liệu phân công giảng dạy biến động theo kỳ thuộc thẩm quyền Ban Đào tạo, chưa có API xuất dữ liệu tự động. | Giảng viên khác mã `GV001` khi đăng nhập hệ thống sẽ không có dữ liệu lớp học phần để quản lý điểm. |
| **03** | Lưu trữ ngữ cảnh hội thoại Cố vấn AI. | Biến toàn cục `_SESSIONS: Dict[str, Any]` trong `services/agent_service.py` lưu trữ phiên chat trực tiếp trên RAM của tiến trình FastAPI. | Tối ưu độ trễ truy vấn mạng trong thử nghiệm; ưu tiên kiểm chứng logic ReAct trước khi triển khai hạ tầng phân tán. | Mất lịch sử chat khi máy chủ khởi động lại; nguy cơ cạn RAM khi tải cao; không thể mở rộng quy mô ngang (Scale Out). |
| **04** | Dữ liệu lớp học phần mở đăng ký. | Tệp `data/opened_courses.yaml` và collection `opened_courses` mới nạp danh mục lớp mở của học kỳ thử nghiệm `2026-2027-1`. | Thời khóa biểu lớp mở biến động liên tục theo từng đợt đăng ký môn học và chưa có Webhook đồng bộ từ Edusoft. | Thuật toán xếp TKB chỉ phản ánh đúng dữ liệu kỳ thử nghiệm; cần cập nhật thủ công khi sang kỳ mới. |

Bên cạnh đó, hệ thống còn có **giới hạn phụ thuộc vào dịch vụ AI bên thứ ba (Gemini API)**:
- *Độ trễ truyền tải mạng Internet:* Thời gian phản hồi của Trợ lý AI phụ thuộc vào độ trễ mạng quốc tế kết nối máy chủ Google Cloud.
- *Rủi ro giới hạn tốc độ (Rate Limit):* Khi nhiều người dùng truy vấn đồng thời, hệ thống có thể chạm ngưỡng HTTP 429. Dù đã cài đặt cơ chế thử lại vòng lặp Fallback Models (`gemini-3.1-flash-lite` $\rightarrow$ `gemini-2.5-flash`), nếu cạn kiệt quota thì Agent sẽ tạm thời gián đoạn phản hồi.

# Chương 5: Kết luận và hướng phát triển

## 5.1. Kết luận những kết quả đạt được

Đối chiếu với các yêu cầu đặt ra từ Chương 1, đề tài đã hoàn thành toàn diện và đạt được 5 kết quả cốt lõi:

1. **Kiến trúc ba tầng với cơ chế Dual-Store Fallback:** Hệ thống phân tách độc lập giữa giao diện Single Page Application, dịch vụ FastAPI bất đồng bộ và tầng dữ liệu kép. Cơ chế Failover Switch tự động ưu tiên MongoDB Atlas và chuyển mạch sang tệp tin YAML/JSON trong $0.15\text{ ms}$ khi mất mạng, kèm cơ chế ghi đồng thời (Dual-Write) bảo đảm tính nhất quán dữ liệu $100\%$.
2. **Giải thuật CSP Backtracking xếp thời khóa biểu tự động:** Mô hình hóa bài toán xếp lịch thành bài toán thỏa mãn ràng buộc (CSP) kết hợp sắp xếp độ ưu tiên và cắt tỉa nhánh sớm. Giải thuật đạt thời gian thực thi xuất sắc ($0.102 - 14.011\text{ ms}$) trên không gian 16 lớp mở và 9 môn ứng viên, loại trừ xung đột thời gian, thỏa mãn dải 15–25 TC và xử lý linh hoạt môn học vượt, học lại.
3. **Trợ lý Cố vấn AI theo kiến trúc ReAct loại trừ ảo giác:** Điều phối Gemini 3.1 Flash Lite qua chu trình ReAct Loop với 7 công cụ nghiệp vụ. Kết hợp Context Injection hồ sơ sinh viên và tìm kiếm quy chế MMR đa dạng hóa trên 380 phân đoạn, Agent phản hồi chính xác dựa trên dữ liệu học vụ thực tế, loại trừ hiện tượng ảo giác thông tin.
4. **Chuẩn hóa tính điểm và cảnh báo học vụ theo Quy chế 1126:** Mã hóa chính xác quy tắc tính GPA/CPA theo thang điểm 4, thang 10 và điểm chữ (Điều 21). Tính năng dự báo điểm thi TP3 cần đạt và cảnh báo nguy cơ cấm thi sớm ($TP1 < 5.0$) giúp sinh viên chủ động kế hoạch ôn tập và hỗ trợ giảng viên theo dõi sổ điểm trực quan.
5. **Ứng dụng SPA hoàn thiện và kiểm thử tự động toàn diện:** Giao diện trực quan hỗ trợ Dark/Light Mode, kết xuất bảng biểu và công thức toán học với Marked.js và KaTeX. Hệ thống vượt qua 100% các ca kiểm thử tự động (49/49 passed) trên Pytest, bảo đảm chất lượng mã nguồn và sự ổn định vận hành.

**Bài học kinh nghiệm kỹ thuật:** Trong bài toán tổ hợp như xếp lịch học, việc sắp xếp thứ tự duyệt biến theo độ ưu tiên và dừng sớm (Early Exit) mang lại hiệu quả cắt tỉa không gian trạng thái vượt trội so với duyệt vét cạn. Ngoài ra, việc ứng dụng LLM vào hệ thống quản lý học vụ đòi hỏi bắt buộc phải kết hợp kiến trúc Function Calling với Context Injection thay vì phụ thuộc vào tri thức nội tại của mô hình.

## 5.2. Định hướng khắc phục hạn chế và phát triển trong tương lai

Nhằm hoàn thiện sản phẩm phục vụ quy mô toàn trường, đề tài đề xuất lộ trình kỹ thuật theo 3 giai đoạn giải quyết triệt để 4 hạn chế giả lập :

### 5.2.1. Lộ trình ngắn hạn (Hoàn thiện hạ tầng xác thực và bộ nhớ phiên)

1. **Tích hợp xác thực tập trung SSO và kiểm soát truy cập theo vai trò (RBAC):** Thay thế biến môi trường bằng chuẩn OAuth 2.0 / OpenID Connect (OIDC) [19] kết nối máy chủ Microsoft Azure Active Directory hoặc Google Workspace của Học viện. Hệ thống áp dụng phân quyền RBAC qua giải mã chữ ký số JWT, bảo đảm sinh viên chỉ xem điểm cá nhân và giảng viên chỉ quản lý lớp phụ trách.
2. **Chuyển đổi lưu trữ phiên hội thoại phân tán:** Khắc phục rủi ro mất dữ liệu và cạn RAM của biến `_SESSIONS` bằng cụm Redis In-Memory Cache hỗ trợ tự động giải phóng bộ nhớ (LRU) và thời gian sống (TTL), hoặc lưu trữ vào collection `chat_sessions` trong MongoDB Atlas có TTL Index, hỗ trợ máy chủ FastAPI mở rộng quy mô ngang (Horizontal Scaling).

### 5.2.2. Lộ trình trung hạn (Tích hợp dữ liệu nghiệp vụ và tự động hóa)

1. **Động hóa Cơ sở dữ liệu phân công giảng dạy:** Chuyển đổi biến tĩnh `TEACHER_ASSIGNMENTS` thành collection `teacher_assignments` trong MongoDB, kèm phân hệ Admin Portal cho phép tải lên bảng phân công từ tệp Excel/CSV hoặc điều chỉnh danh sách trực tiếp trên web.
2. **Xây dựng đường ống đồng bộ dữ liệu tự động với Edusoft (ETL / Webhook Pipeline):** Thay thế tệp tĩnh `opened_courses.yaml` bằng đường ống ETL tự động. Khi phần mềm Edusoft thay đổi lịch mở lớp, tiến trình nền (Celery Worker) hoặc Webhook sẽ tự động đồng bộ dữ liệu mới nhất vào collection `opened_courses`, bảo đảm thuật toán luôn tính toán trên dữ liệu thời gian thực.

### 5.2.3. Lộ trình dài hạn (Nâng cao năng lực AI và mở rộng nền tảng)

1. **Nâng cấp động cơ RAG với Tìm kiếm lai (Hybrid Search):** Khi kho quy chế mở rộng sang các văn bản pháp quy khác của Học viện, đề tài định hướng nâng cấp hệ thống sang mô hình Tìm kiếm lai [20]: kết hợp so khớp từ khóa chính xác BM25 với mô hình nhúng ngữ nghĩa véc-tơ đa ngôn ngữ (`text-embedding-004`). Cơ chế Reranking sẽ tối ưu hóa việc trích xuất văn bản pháp quy, cho phép sinh viên hỏi bằng ngôn ngữ tự nhiên thông tục mà hệ thống vẫn đối soát chính xác điều khoản quy chế.
2. **Phát triển ứng dụng di động đa nền tảng và thông báo đẩy:** Xây dựng ứng dụng di động bằng Flutter hoặc React Native kết nối 15 RESTful API hiện có, cung cấp thông báo đẩy (Push Notifications) nhắc lịch học mỗi sáng, cảnh báo điểm chuyên cần chạm ngưỡng cấm thi và thông báo thời hạn đăng ký học phần.
3. **Mô hình học máy dự báo sớm nguy cơ học tập (Early Warning System):** Khai thác chuỗi dữ liệu kết quả học tập và chuyên cần lịch sử để huấn luyện mô hình học máy (Random Forest, XGBoost). Hệ thống tự động phân loại mức độ rủi ro của sinh viên (nguy cơ cảnh báo học vụ, thôi học) ngay từ giữa kỳ, hỗ trợ Cố vấn học tập có biện pháp can thiệp kịp thời.

Đề tài đã chứng minh tính khả thi và giá trị thực tiễn của việc ứng dụng phần mềm hiện đại kết hợp AI tạo sinh trong giáo dục đại học. Với kiến trúc mở, chuẩn mực kỹ thuật và kiểm chứng qua thực nghiệm, hệ thống sẵn sàng cho các giai đoạn mở rộng tiếp theo tại Khoa CNTT - Học viện Nông nghiệp Việt Nam.

# TÀI LIỆU THAM KHẢO



[1] Chuyển đổi số trong giáo dục đại học và tự động hóa học vụ *[CẦN ĐIỀN NGUỒN IEEE CHÍNH THỨC VÀO references.json]*

[2] Ứng dụng AI và hệ thống cố vấn học tập thông minh *[CẦN ĐIỀN NGUỒN IEEE CHÍNH THỨC VÀO references.json]*

[3] Quy chế đào tạo đại học theo hệ thống tín chỉ *[CẦN ĐIỀN NGUỒN IEEE CHÍNH THỨC VÀO references.json]*

[4] Khảo sát các phần mềm xếp thời khóa biểu tại các trường đại học Việt Nam *[CẦN ĐIỀN NGUỒN IEEE CHÍNH THỨC VÀO references.json]*

[5] Ứng dụng chatbot hỗ trợ sinh viên trong nước *[CẦN ĐIỀN NGUỒN IEEE CHÍNH THỨC VÀO references.json]*

[6] Bài toán University Timetabling Problem và tiếp cận CSP *[CẦN ĐIỀN NGUỒN IEEE CHÍNH THỨC VÀO references.json]*

[7] Ứng dụng Large Language Models và Agentic AI trong Academic Advising *[CẦN ĐIỀN NGUỒN IEEE CHÍNH THỨC VÀO references.json]*

[8] Cơ sở lý thuyết Constraint Satisfaction Problems - Russell & Norvig *[CẦN ĐIỀN NGUỒN IEEE CHÍNH THỨC VÀO references.json]*

[9] Kỹ thuật quay lui có cắt tỉa nhánh trong tối ưu hóa tổ hợp *[CẦN ĐIỀN NGUỒN IEEE CHÍNH THỨC VÀO references.json]*

[10] Tài liệu kỹ thuật mô hình Gemini và khả năng suy luận đa thể thức *[CẦN ĐIỀN NGUỒN IEEE CHÍNH THỨC VÀO references.json]*

[11] Cơ chế Function Calling và Tool Use trong LLM *[CẦN ĐIỀN NGUỒN IEEE CHÍNH THỨC VÀO references.json]*

[12] Bài báo gốc về kiến trúc ReAct: Synergizing Reasoning and Acting in Language Models (Yao et al.) *[CẦN ĐIỀN NGUỒN IEEE CHÍNH THỨC VÀO references.json]*

[13] Khảo sát hiệu năng FastAPI và kiến trúc ASGI trong xây dựng Microservices *[CẦN ĐIỀN NGUỒN IEEE CHÍNH THỨC VÀO references.json]*

[14] So sánh cơ sở dữ liệu NoSQL hướng tài liệu và giải pháp dự phòng High-Availability *[CẦN ĐIỀN NGUỒN IEEE CHÍNH THỨC VÀO references.json]*

[15] Quy chế đào tạo đại học theo học chế tín chỉ Học viện Nông nghiệp Việt Nam *[CẦN ĐIỀN NGUỒN IEEE CHÍNH THỨC VÀO references.json]*

[16] google_genai_sdk *[CẦN ĐIỀN NGUỒN IEEE CHÍNH THỨC VÀO references.json]*

[17] carbonell1998use_mmr *[CẦN ĐIỀN NGUỒN IEEE CHÍNH THỨC VÀO references.json]*

[18] fielding2000rest *[CẦN ĐIỀN NGUỒN IEEE CHÍNH THỨC VÀO references.json]*

[19] RFC 6749 The OAuth 2.0 Authorization Framework *[CẦN ĐIỀN NGUỒN IEEE CHÍNH THỨC VÀO references.json]*

[20] Dense Passage Retrieval for Open-Domain Question Answering *[CẦN ĐIỀN NGUỒN IEEE CHÍNH THỨC VÀO references.json]*

# PHỤ LỤC: TỪ ĐIỂN DỮ LIỆU CÁC BỘ SƯU TẬP PHỤ TRỢ (MONGODB ATLAS)

Tài liệu phụ lục này cung cấp đặc tả cấu trúc trường chi tiết cho 3 bộ sưu tập (Collections) phụ trợ trong cơ sở dữ liệu MongoDB Atlas của hệ thống: `curriculums` (Chương trình đào tạo), `course_equivalents` (Học phần tương đương/thay thế), và `regulations` (Phân đoạn quy chế đào tạo).

Collection `curriculums` lưu trữ toàn bộ khung chương trình đào tạo của từng khóa tuyển sinh (K67, K68, K69, K70). Trường `cohort` được thiết lập làm chỉ mục duy nhất (Unique Index).

**Bảng PL.1. Từ điển dữ liệu Collection curriculums (Khung chương trình đào tạo)**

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

Collection `course_equivalents` định nghĩa các quy tắc quy đổi học phần tương đương và thay thế, đặc biệt quan trọng đối với các khóa chuyển giao chương trình đào tạo K68 và K69. Trường `cohort` được đánh chỉ mục duy nhất.

**Bảng PL.2. Từ điển dữ liệu Collection course_equivalents (Quy tắc môn học tương đương)**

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

Collection `regulations` lưu trữ toàn bộ 380 phân đoạn (Chunks) văn bản trích xuất từ Quy chế đào tạo đại học và Sổ tay sinh viên của Học viện Nông nghiệp Việt Nam phục vụ công cụ truy hồi TF-IDF và MMR của Cố vấn AI.

**Bảng PL.3. Từ điển dữ liệu Collection regulations (Phân đoạn Quy chế đào tạo)**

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

# PHỤ LỤC: MA TRẬN KỊCH BẢN KIỂM THỬ MỞ RỘNG (PYTEST TEST SUITE)

Tài liệu phụ lục này cung cấp danh sách đặc tả chi tiết các kịch bản kiểm thử tự động mở rộng trong bộ kiểm thử 49 test cases của hệ thống, bao gồm kiểm thử logic học vụ, kiểm thử API và các trường hợp kiểm thử biên.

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

# PHỤ LỤC: ĐẶC TẢ CHI TIẾT CÁC USE CASE MỞ RỘNG

Tài liệu phụ lục này cung cấp bảng đặc tả chi tiết luồng sự kiện (Main Flow, Alternative Flow, Exception Flow) cho 2 Use Case mở rộng của hệ thống: Use Case UC03 (Tính điểm thi cuối kỳ mục tiêu) và Use Case UC04 (Quản lý sổ điểm điện tử và phân tích phổ điểm lớp học phần).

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