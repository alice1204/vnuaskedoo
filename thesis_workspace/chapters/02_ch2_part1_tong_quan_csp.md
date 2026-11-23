# Chương 2: Cơ sở lý thuyết và Tổng quan nghiên cứu

Chương 2 phân tích tổng quan các công trình nghiên cứu liên quan, thiết lập cơ sở lý thuyết của Bài toán Thỏa mãn Ràng buộc (CSP) áp dụng cho xếp lịch học cá nhân, đồng thời làm rõ các nguyên lý công nghệ cốt lõi của Trợ lý AI và kiến trúc lưu trữ dữ liệu.

---

## 2.1. Tổng quan các công trình nghiên cứu liên quan

### 2.1.1. Các hệ thống hỗ trợ học vụ và xếp thời khóa biểu trong nước

Tại Việt Nam, các phần mềm như Edusoft, Daotao quản lý hồ sơ và đăng ký môn học hiệu quả ở quy mô toàn trường [CITE_IEEE: Khảo sát các phần mềm xếp thời khóa biểu tại các trường đại học Việt Nam]. Tuy nhiên, dưới góc độ hỗ trợ quyết định cá nhân hóa cho người học, các hệ thống hiện hành bộc lộ 3 khoảng trống nghiên cứu lớn:

1. **Bản chất giao dịch tĩnh và thiếu giải thuật tối ưu:** Cổng đào tạo vận hành thuần giao dịch (Transaction-based). Sinh viên phải tự tra cứu danh mục lớp mở, tự kiểm tra trùng lịch thủ công và đăng ký từng môn mà không nhận được gợi ý tối ưu tự động khi xảy ra xung đột.
2. **Thiếu trợ lý thông minh giải đáp quy chế:** Các thắc mắc về môn tiên quyết, môn tương đương K68–K69, chuẩn đầu ra và cảnh báo học vụ chỉ được tra cứu thủ công qua văn bản PDF. Một số chatbot thử nghiệm [CITE_IEEE: Ứng dụng chatbot hỗ trợ sinh viên trong nước] chủ yếu dựa trên kịch bản cứng nhắc, không truy vấn được dữ liệu học vụ cá nhân hóa theo thời gian thực.
3. **Quản lý điểm số mang tính thụ động, thiếu cơ chế dự báo cảnh báo sớm:** Bảng điểm trực tuyến hiện nay chỉ hiển thị các con số thống kê kết quả học tập đã hoàn thành. Hệ thống thiếu hoàn toàn công cụ hỗ trợ người học dự báo điểm thi kết thúc học phần ($TP3$) cần đạt để hướng tới các mức điểm chữ mục tiêu ($A, B^+, B, C$), cũng như chưa chủ động phát hiện sớm nguy cơ cấm thi dựa trên điểm chuyên cần ($TP1 < 5.0$) trước khi kỳ thi diễn ra.

Để làm rõ khoảng trống công nghệ này, **Bảng 2.1** tổng hợp so sánh tính năng then chốt giữa các hệ thống quản lý học vụ hiện hành tại Việt Nam với giải pháp đề xuất của đề tài.

**Bảng 2.1. So sánh tính năng các hệ thống quản lý học vụ hiện hành tại Việt Nam**

| Hệ thống / Giải pháp | Xếp TKB tự động cá nhân | Cố vấn AI hội thoại | Cảnh báo học vụ sớm | Tương thích quy chế tín chỉ | Khả năng mở rộng / Nhận xét kỹ thuật |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Cổng Edusoft / Daotao** *(Hệ thống phổ biến)* | Không (Đăng ký thủ công) | Không có | Thụ động (Chỉ hiển thị GPA sau kỳ) | Tuân thủ quy chế cơ bản | Hệ thống đóng, RDBMS nguyên khối, không cung cấp API gợi ý cho sinh viên. |
| **Phần mềm xếp TKB toàn trường** *(TKB, FET)* | Chỉ xếp lịch tổng thể cho trường | Không có | Không có | Phù hợp bài toán xếp phòng/giảng viên | Xếp lịch cấp trường; không hỗ trợ sinh viên tự lập lịch cá nhân. |
| **Chatbot hỗ trợ sinh viên** *(Một số trường ĐH)* | Không có | Chatbot rule-based / intent cứng | Không có | Tra cứu câu hỏi thường gặp (FAQ) | Chatbot FAQ cứng nhắc; không truy cập được cơ sở dữ liệu điểm cá nhân. |
| **Hệ thống đề xuất trong đề tài** *(Khoa CNTT - HVN)* | **Tự động tối ưu** (CSP Backtracking) | **Agentic AI** (ReAct + Tool Calling) | **Chủ động** (Dự báo TP3 & cấm thi) | **Chuyên sâu** (Quy chế 1126 & môn tương đương) | FastAPI bất đồng bộ, Dual-Store chịu lỗi cao, giao diện SPA hiện đại. |

---

### 2.1.2. Nghiên cứu quốc tế về ứng dụng CSP và LLM trong giáo dục

Trên trường quốc tế, bài toán xếp thời khóa biểu và tư vấn học thuật cá nhân hóa là hai chủ đề nghiên cứu kinh điển với nhiều công trình công bố uy tín:

Bài toán xếp thời khóa biểu đại học (University Timetabling Problem - UTP) là bài toán tối ưu tổ hợp thuộc lớp NP-hard [CITE_IEEE: Bài toán University Timetabling Problem và tiếp cận CSP]. Nghiên cứu quốc tế chia thành hai hướng: (1) Tiếp cận chính xác (ILP, CSP) đảm bảo tìm nghiệm tối ưu toàn cục; (2) Tiếp cận phỏng sinh học (GA, SA, PSO) tìm nghiệm xấp xỉ cho bài toán quy mô lớn.

Sơ đồ phân loại các hướng tiếp cận bài toán xếp thời khóa biểu được mô tả trên **Hình 2.1**.

```mermaid
flowchart TD
    Root["Bài toán xếp thời khóa biểu đại học<br>(University Timetabling Problem)"] --> Exact["Phương pháp tiếp cận chính xác<br>(Exact Approaches)"]
    Root --> Meta["Phương pháp siêu phỏng đoán<br>(Metaheuristic Approaches)"]

    Exact --> ILP["Quy hoạch tuyến tính nguyên<br>(Integer Linear Programming)"]
    Exact --> CSP["Bài toán thỏa mãn ràng buộc<br>(Constraint Satisfaction Problem)"]
    CSP --> BT["Quay lui có cắt tỉa nhánh<br>(Backtracking with Pruning)<br><b>(Lựa chọn của đề tài)</b>"]

    Meta --> GA["Giải thuật di truyền<br>(Genetic Algorithm)"]
    Meta --> SA["Mô phỏng luyện thép<br>(Simulated Annealing)"]
    Meta --> PSO["Tối ưu bầy đàn<br>(Particle Swarm Optimization)"]

    classDef choice fill:#e1f5fe,stroke:#0288d1,stroke-width:2px,color:#01579b;
    classDef norm fill:#f5f5f5,stroke:#9e9e9e,stroke-width:1px,color:#424242;

    class BT choice;
    class Root,Exact,Meta,ILP,CSP,GA,SA,PSO norm;
```
*Hình 2.1. Sơ đồ phân loại các hướng tiếp cận bài toán xếp thời khóa biểu (Exact vs Heuristic)*

Đối với bài toán xếp lịch học cá nhân của đề tài—nơi các ràng buộc về phòng học và giảng viên đã được cố định sẵn trong danh mục lớp mở của Học viện—mục tiêu không phải là giải bài toán toàn trường mà là chọn ra tập hợp các lớp học phần thỏa mãn dải tín chỉ mục tiêu [$15, 25$] tín chỉ và tuyệt đối không trùng giờ học. Do đó, hướng tiếp cận **CSP kết hợp giải thuật Quay lui có cắt tỉa nhánh (Backtracking with Pruning)** là lựa chọn tối ưu vượt trội so với các thuật toán Heuristic: giải thuật đảm bảo $100\%$ tính chính xác của nghiệm, không gặp rủi ro rơi vào cực trị địa phương và đạt thời gian xử lý thực tế dưới $15\text{ ms}$.

Trong tư vấn học vụ, các mô hình ngôn ngữ lớn (LLM) mở ra tiềm năng giao tiếp tự nhiên [CITE_IEEE: Ứng dụng Large Language Models và Agentic AI trong Academic Advising]. Tuy nhiên, việc áp dụng LLM thuần túy dễ gặp ảo giác (Hallucination) dẫn đến tính sai điểm hoặc bịa đặt quy chế. Để khắc phục, nghiên cứu áp dụng mô hình Tác tử AI (Agentic AI) dựa trên kiến trúc ReAct (Reasoning + Acting) kết hợp gọi công cụ (Tool Calling). LLM đóng vai trò nhận thức suy luận, còn thao tác tra cứu điểm, lọc môn và kiểm tra quy chế được ủy thác cho các hàm nghiệp vụ xác định.

---

## 2.2. Cơ sở lý thuyết về bài toán thỏa mãn ràng buộc và giải thuật xếp lịch

### 2.2.1. Bài toán thỏa mãn ràng buộc (Constraint Satisfaction Problem - CSP)

Trong lý thuyết Trí tuệ nhân tạo, Bài toán Thỏa mãn Ràng buộc (CSP) là khung hình thức toán học mạnh mẽ dùng để biểu diễn và giải quyết các bài toán tối ưu tổ hợp [CITE_IEEE: Cơ sở lý thuyết Constraint Satisfaction Problems - Russell & Norvig]. Một bài toán CSP hình thức được định nghĩa bởi bộ ba:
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

---

### 2.2.2. Giải thuật Quay lui (Backtracking) và kỹ thuật cắt tỉa không gian trạng thái

Giải thuật Quay lui (Backtracking Search) là dạng cơ bản của thuật toán tìm kiếm theo chiều sâu (DFS) được thiết kế đặc thù cho bài toán CSP [CITE_IEEE: Kỹ thuật quay lui có cắt tỉa nhánh trong tối ưu hóa tổ hợp]. Thay vì sinh ngẫu nhiên toàn bộ tổ hợp lịch rồi kiểm tra tính hợp lệ, giải thuật gán giá trị tuần tự cho từng biến. Tại mỗi bước gán thử nghiệm, hệ thống kiểm tra ngay các ràng buộc cứng: nếu xuất hiện xung đột, nhánh tìm kiếm đó bị cắt tỉa ngay lập tức (Pruning) và giải thuật quay lui lên bước trước để thử giá trị khác.

Trong bài toán của đề tài, không gian trạng thái được duyệt theo cây quyết định đệ quy. Để bảo đảm tìm ra phương án tối ưu trong thời gian thực, giải thuật được tăng cường **3 kỹ thuật cắt tỉa và điều hướng không gian trạng thái**:

1. **Cắt tỉa nhánh vượt trần tín chỉ (Upper-Bound Credit Pruning):** Theo Điều 13 Quy chế đào tạo 1126, sinh viên không được đăng ký vượt quá trần 25 tín chỉ trong học kỳ chính. Khi duyệt tới trạng thái bộ phận, nếu tổng tín chỉ tích lũy cộng thêm số tín chỉ của môn học đang xét vượt quá 25 tín chỉ ($TotalCredits + credits(X_i) > 25$), nhánh tìm kiếm đó bị hủy bỏ ngay lập tức mà không cần kiểm tra chi tiết các lớp học phần bên trong.
2. **Cắt tỉa xung đột lịch tức thời (Early Conflict Pruning):** Khi gán thử nghiệm một lớp học phần $c \in D_i$, hàm `has_conflict(c, current_schedule)` duyệt qua danh sách các buổi học của $c$ đối chiếu với các buổi học của các lớp đã chọn. Nếu có ít nhất một buổi trùng thứ và giao tiết, lớp đó bị loại bỏ ngay lập tức.
3. **Sắp xếp thứ tự biến theo ưu tiên học vụ và Dừng sớm (Variable Ordering & Early Exit):** Trước khi đưa vào quay lui, danh sách môn học được sắp xếp ưu tiên theo 3 bậc: (1) Môn nợ điểm $F$ bắt buộc học lại; (2) Môn học đúng kỳ theo tiến độ chuẩn; (3) Môn học vượt kỳ trên. Đồng thời, cơ chế dừng sớm (Early Exit) được kích hoạt ngay khi tổng số tín chỉ tích lũy đạt chính xác giá trị $TargetCredits$ do sinh viên chỉ định, giúp giải thuật kết thúc sau chưa đầy $0.5\text{ ms}$ mà không cần duyệt vét cạn toàn bộ cây không gian.

Nhờ sự kết hợp giữa mô hình CSP hình thức và giải thuật quay lui có cắt tỉa nhánh chặt chẽ, hệ thống bảo đảm tìm ra lịch học tối ưu tức thì. Tuy nhiên, để lịch học được lập một cách phù hợp với năng lực và mục tiêu cá nhân, sinh viên cần một kênh tư vấn học vụ thông minh. Mục 2.3 tiếp theo sẽ trình bày cơ sở lý thuyết về mô hình ngôn ngữ lớn và kỹ thuật Agentic AI được sử dụng để xây dựng Trợ lý Cố vấn học vụ trong đề tài.
