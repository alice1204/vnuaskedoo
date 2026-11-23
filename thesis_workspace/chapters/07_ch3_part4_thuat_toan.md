## 3.4. Thiết kế các thuật toán cốt lõi và công thức suy diễn học vụ

Sau khi đã thiết lập vững chắc nền tảng kiến trúc phân tầng và mô hình cơ sở dữ liệu lưu trữ kép tại các mục trước, mục này tập trung mô hình hóa toán học, thiết kế giải thuật và đặc tả mã giả cho 4 khối thuật toán cốt lõi đảm nhiệm toàn bộ logic tính toán thông minh của hệ thống:
1. Thuật toán lọc môn học ứng viên và phân cấp ưu tiên 3 mức (`services/academic_rules.py`).
2. Thuật toán Quay lui xếp thời khóa biểu có cắt tỉa và dừng sớm (`services/scheduler.py`).
3. Công thức quy đổi thang điểm và suy diễn điểm thi cuối kỳ $TP3$ mục tiêu theo Điều 21 Quy chế Học viện (`services/grade_calculator.py`).
4. Thuật toán tìm kiếm quy chế đào tạo dựa trên TF-IDF, độ phủ truy vấn (Query Coverage) và đa dạng hóa MMR (`services/regulation_service.py`).

---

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

```mermaid
flowchart TD
    Start(["Bắt đầu lọc môn ứng viên"]) --> LoopCurriculum["Duyệt từng môn học C trong Khung CTĐT khóa"]
    
    LoopCurriculum --> CheckCompleted{"Môn C đã hoàn thành\n(C in Completed)?"}
    CheckCompleted -- "Đúng" --> SkipCourse["Bỏ qua môn C"]
    CheckCompleted -- "Chưa" --> CheckThesisSub{"Môn C là tự chọn kỳ 8\nthay thế KLTN (Điều 25)?"}

    CheckThesisSub -- "Đúng" --> CheckFailedThesis{"Sinh viên đã trượt KLTN\n(TH04299 in Failed)?"}
    CheckFailedThesis -- "Không" --> SkipCourse
    CheckFailedThesis -- "Có" --> CheckOpened

    CheckThesisSub -- "Không" --> CheckOpened{"Môn C có mở lớp kỳ này\n(C in OpenedCourses)?"}
    CheckOpened -- "Không" --> SkipCourse
    CheckOpened -- "Có" --> CheckPrereq{"Thỏa mãn tất cả tiên quyết\n(prerequisites_satisfied)?"}

    CheckPrereq -- "Không" --> SkipCourse
    CheckPrereq -- "Đạt" --> EvalPriority{"Xác định mức độ ưu tiên"}

    EvalPriority -- "C từng trượt (C in Failed)" --> SetP1["Gán Priority = 1\nReason = 'retake'"]
    EvalPriority -- "C thuộc kỳ hiện tại" --> SetP2["Gán Priority = 2\nReason = 'normal'"]
    EvalPriority -- "C thuộc kỳ tiếp theo & allow_early" --> SetP3["Gán Priority = 3\nReason = 'early'"]
    EvalPriority -- "Trường hợp khác" --> SkipCourse

    SetP1 --> AddCandidate["Thêm C vào danh sách ứng viên (Candidates)"]
    SetP2 --> AddCandidate
    SetP3 --> AddCandidate

    AddCandidate --> CheckNextCourse{"Còn môn học\ntrong CTĐT?"}
    SkipCourse --> CheckNextCourse
    CheckNextCourse -- "Còn" --> LoopCurriculum
    CheckNextCourse -- "Hết" --> SortCandidates["Sắp xếp Candidates tăng dần theo Priority (1 -> 2 -> 3)"]
    SortCandidates --> End(["Trả về danh sách môn ứng viên hợp lệ"])

    classDef normal fill:#e1f5fe,stroke:#0288d1,stroke-width:2px,color:#01579b;
    classDef check fill:#fff3e0,stroke:#f57c00,stroke-width:2px,color:#e65100;
    classDef priority fill:#e8f5e9,stroke:#388e3c,stroke-width:2px,color:#1b5e20;
    classDef skip fill:#ffebee,stroke:#d32f2f,stroke-width:2px,color:#b71c1c;

    class Start,LoopCurriculum,AddCandidate,SortCandidates,End normal;
    class CheckCompleted,CheckThesisSub,CheckFailedThesis,CheckOpened,CheckPrereq,EvalPriority,CheckNextCourse check;
    class SetP1,SetP2,SetP3 priority;
    class SkipCourse skip;
```
*Hình 3.9. Lưu đồ thuật toán lọc môn học ứng viên và phân bổ độ ưu tiên*

Dưới đây là mã giả của thuật toán lọc môn học ứng viên, được tổng hợp từ logic thực tế tại hàm `get_candidate_courses()` trong `services/academic_rules.py`.

```text
Thuật toán 1: Lọc môn học ứng viên và phân cấp ưu tiên (Candidate Filtering)
Đầu vào: 
    - student_id: Mã sinh viên cần xếp lịch
    - allow_early: Cờ cho phép học vượt môn kỳ sau (True/False)
Đầu ra:
    - Danh sách các môn học ứng viên hợp lệ (Candidates) đã sắp xếp theo độ ưu tiên

1:  student = get_student(student_id)
2:  curriculum = load_curriculum(student.cohort).courses
3:  opened_courses = load_opened_courses().courses
4:  completed = student.completed_courses
5:  failed = student.failed_courses
6:  curr_sem = student.current_semester
7:  candidates = []
8:
9:  for each (course_code, course) in curriculum do:
10:     if course_code in completed then continue
11:     if is_thesis_substitution(course) and ("TH04299" not in failed) then continue
12:     if course_code not in opened_courses then continue
13:     if not prerequisites_satisfied(course, completed) then continue
14:
15:     if course_code in failed then:
16:         priority = 1; reason = "retake"
17:     else if course.semester == curr_sem then:
18:         priority = 2; reason = "normal"
19:     else if allow_early and (course.semester == curr_sem + 1) then:
20:         priority = 3; reason = "early"
21:     else:
22:         continue
23:
24:     candidates.append({
25:         code: course_code, name: course.name, credits: course.credits,
26:         priority: priority, reason: reason, classes: opened_courses[course_code].classes
27:     })
28: end for
29:
30: sort candidates ascending by candidate.priority
31: return candidates
```

---

### 3.4.2. Thuật toán Quay lui xếp thời khóa biểu có cắt tỉa (Backtracking with Pruning)

Sau bước lọc ứng viên, bài toán xếp thời khóa biểu được mô hình hóa dưới dạng Bài toán thỏa mãn ràng buộc (CSP). Mục tiêu là chọn ra từ mỗi môn ứng viên đúng một lớp học phần (hoặc không chọn môn đó) sao cho tổng số tín chỉ của thời khóa biểu đạt gần nhất với số tín chỉ mục tiêu $TargetCredits \in [15, 25]$, đồng thời thỏa mãn ràng buộc cứng là không có bất kỳ hai buổi học nào bị xung đột về thời gian.

**a) Ràng buộc xung đột thời gian (Temporal Conflict Constraint)**

Một buổi học $A$ được xác định bởi bộ 3 giá trị $(D_A, S_A, E_A)$, trong đó $D_A$ là thứ trong tuần ($2 \le D_A \le 7$), $S_A$ là tiết bắt đầu ($1 \le S_A \le 10$) và $E_A$ là tiết kết thúc ($S_A \le E_A \le 10$). Hai buổi học $A$ và $B$ xảy ra xung đột thời gian khi và chỉ khi chúng diễn ra trong cùng một thứ và khoảng tiết học có phần giao nhau:
$$\text{Conflict}(A, B) \iff (D_A = D_B) \land (S_A \le E_B) \land (S_B \le E_A) \tag{3.1}$$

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

```mermaid
flowchart TD
    Root["Gốc: Schedule rỗng\nCredits = 0"] --> M1_L1["Thử Môn 1 - Lớp 1\n(+3 TC) -> Credits = 3"]
    Root --> M1_Skip["Bỏ qua Môn 1\nCredits = 0"]

    M1_L1 --> M2_L1["Thử Môn 2 - Lớp 1\n(+4 TC) -> Credits = 7"]
    M1_L1 --> M2_Conflict["Thử Môn 2 - Lớp 2\n(Trùng tiết với Môn 1)"]
    
    M2_Conflict -.->|Ràng buộc Conflict == True| PruneConflict["CẮT TỈA: Xung đột lịch\n(Quay lui backtrack)"]

    M2_L1 --> DeepBranch["... Tiếp tục duyệt đệ quy ..."]
    DeepBranch --> OverLimit["Credits = 27 TC"]
    OverLimit -.->|Cắt tỉa Credits > 25| PruneCredits["CẮT TỈA: Vượt trần 25 TC\n(Quay lui backtrack)"]

    DeepBranch --> TargetHit["Credits == 18 TC (Target)"]
    TargetHit ==>|Đạt mục tiêu hoàn hảo| EarlyExit["DỪNG SỚM (EARLY EXIT)\nThoát toàn bộ đệ quy -> Trả kết quả"]

    classDef normal fill:#e1f5fe,stroke:#0288d1,stroke-width:2px,color:#01579b;
    classDef prune fill:#ffebee,stroke:#d32f2f,stroke-width:2px,color:#b71c1c;
    classDef success fill:#e8f5e9,stroke:#388e3c,stroke-width:2px,color:#1b5e20;

    class Root,M1_L1,M1_Skip,M2_L1,DeepBranch normal;
    class M2_Conflict,OverLimit,PruneConflict,PruneCredits prune;
    class TargetHit,EarlyExit success;
```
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

1:  best_schedule = None; best_diff = vô cùng
2:
3:  function backtrack(index, current_schedule, current_credits):
4:      if current_credits > max_credits then return False  // Cắt tỉa vượt trần
5:
6:      if current_credits == target_credits then:         // Dừng sớm hoàn hảo
7:          best_schedule = copy(current_schedule)
8:          best_diff = 0
9:          return True
10:
11:     if min_credits <= current_credits <= max_credits then:
12:         diff = abs(target_credits - current_credits)
13:         if diff < best_diff then:
14:             best_diff = diff; best_schedule = copy(current_schedule)
15:
16:     if index >= length(candidates) then return False
17:     course = candidates[index]
18:
19:     // Phương án 1: Thử chọn một lớp của môn này
20:     for each class_info in course.classes do:
21:         if not classes_conflict(current_schedule, class_info) then:
22:             add class_info to current_schedule
23:             if backtrack(index + 1, current_schedule, current_credits + course.credits) then:
24:                 return True
25:             remove class_info from current_schedule     // Quay lui
26:     end for
27:
28:     // Phương án 2: Bỏ qua môn này, xét môn kế tiếp
29:     if backtrack(index + 1, current_schedule, current_credits) then:
30:         return True
31:
32:     return False
33:
34: backtrack(0, [], 0)
35: return best_schedule
```

---

### 3.4.3. Công thức quy đổi thang điểm và suy diễn điểm thi cuối kỳ TP3 cần đạt

Nghiệp vụ tính toán điểm số của hệ thống được xây dựng bám sát 100% văn bản Quy chế đào tạo đại học của Học viện Nông nghiệp Việt Nam (Điều 21 và Điều 22) [CITE_IEEE: Quy định đào tạo đại học chính quy theo hệ thống tín chỉ Học viện Nông nghiệp Việt Nam]. 

**a) Bảng quy chuẩn thang điểm Điều 21**

Học viện áp dụng thang điểm đánh giá đa bậc: điểm thành phần chấm theo hệ 10; điểm tổng kết học phần tính theo hệ 10 làm tròn một chữ số thập phân, sau đó được quy đổi đồng thời sang thang điểm chữ và thang điểm 4 theo quy định tại **Bảng 3.15**.

**Bảng 3.15. Bảng quy đổi thang điểm 10 sang thang điểm 4 và điểm chữ theo Điều 21 Quy chế Học viện**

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
$$Score_{10} = \text{round}\left(\sum_{i=1}^{n} w_i \cdot s_i + 10^{-9}, 1\right) \tag{3.2}$$
Trong đó $w_i$ là trọng số của đầu điểm thứ $i$ ($\sum w_i = 1.0$), và $s_i$ là điểm chấm tương ứng ($0.0 \le s_i \le 10.0$). Đối với cấu trúc học phần chuẩn của Khoa CNTT, công thức (3.2) có dạng:
$$Score_{10} = \text{round}\left(w_{TP1} \cdot s_{TP1} + w_{TP2} \cdot s_{TP2} + w_{TP3} \cdot s_{TP3} + 10^{-9}, 1\right)$$
với bộ trọng số điển hình là $w_{TP1} = 0.1$ (chuyên cần), $w_{TP2} = 0.3$ (giữa kỳ) và $w_{TP3} = 0.6$ (thi kết thúc học phần).

**c) Công thức suy diễn điểm thi cuối kỳ TP3 cần đạt**

Khi sinh viên đã biết điểm chuyên cần $s_{TP1}$ và điểm giữa kỳ $s_{TP2}$, việc xác định điểm thi kết thúc học phần $s_{TP3}$ cần đạt để đạt mốc điểm chữ mục tiêu (có ngưỡng cận dưới là $Target\_Min_{10}$) được suy diễn từ bất đẳng thức:
$$w_{TP1} \cdot s_{TP1} + w_{TP2} \cdot s_{TP2} + w_{TP3} \cdot s_{TP3} \ge Target\_Min_{10}$$
Biến đổi đại số thu được công thức tính điểm thi $TP3$ tối thiểu:
$$Req\_TP3 = \frac{Target\_Min_{10} - (w_{TP1} \cdot s_{TP1} + w_{TP2} \cdot s_{TP2})}{w_{TP3}} \tag{3.3}$$

Hệ thống phân loại kết quả tính toán $Req\_TP3$ theo 3 trạng thái toán học tường minh:
1. **Chắc chắn đạt ($Req\_TP3 \le 0.0$):** Tổng điểm quá trình đã đủ lớn để kéo điểm môn học vượt ngưỡng mục tiêu, sinh viên chỉ cần tham gia dự thi và không bị điểm $0$ (điểm liệt).
2. **Khả thi ($0.0 < Req\_TP3 \le 10.0$):** Mục tiêu nằm trong tầm với; hệ thống làm tròn $Req\_TP3$ lên 1 chữ số thập phân để khuyến nghị điểm số ôn luyện cụ thể cho sinh viên.
3. **Không khả thi ($Req\_TP3 > 10.0$):** Dù sinh viên có thi đạt điểm tuyệt đối ($10.0$) thì điểm tổng kết vẫn không thể đạt ngưỡng điểm chữ đó do điểm quá trình ($TP1, TP2$) quá thấp. Hệ thống đưa ra cảnh báo thực tế để sinh viên điều chỉnh kỳ vọng và tập trung vào mức điểm khả thi kế tiếp.

---

### 3.4.4. Thuật toán tìm kiếm quy chế dựa trên TF-IDF, Query Coverage và MMR Diversity

Nhằm giải quyết triệt để tình trạng mô hình ngôn ngữ lớn (LLM) trả lời sai lệch quy định học vụ do ảo giác, hệ thống cài đặt công cụ truy xuất thông tin quy chế (Regulation Retrieval) tại `services/regulation_service.py` dựa trên sự kết hợp giữa mô hình không gian vector TF-IDF, độ phủ từ khóa (Query Coverage), trọng số N-gram và giải thuật đa dạng hóa kết quả Maximal Marginal Relevance (MMR) [CITE_IEEE: carbonell1998use_mmr].

**a) Hàm tính điểm tương đồng văn bản đa thành phần**

Mỗi phân đoạn trong tập 380 chunks quy chế được chấm điểm tương đồng tổng hợp với câu hỏi của người dùng theo công thức đa thành phần:
$$Score = S_{\text{exact}} + S_{\text{article}} + S_{\text{TF-IDF}} + S_{\text{coverage}} + S_{\text{N-gram}} \tag{3.4}$$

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

1:  articles = load_regulations()
2:  words = extract_words(query); target_article = extract_article_number(query)
3:  scored_list = []
4:
5:  for each art in articles do:
6:      score = compute_exact_score(art, query)
7:      if target_article and art.article_number == target_article then:
8:          score += 250.0
9:      score += compute_tfidf_and_coverage(art, words)
10:     score += compute_ngram_boost(art, words)
11:     if score > 0 then:
12:         scored_list.append((score, art))
13: end for
14:
15: sort scored_list descending by score
16: results = []; article_counts = Counter()
17: max_per_article = (top_k if target_article else 2)  // Nguyên lý MMR Diversity
18:
19: for each (score, art) in scored_list do:
20:     art_id = art.article_number or art.title
21:     if article_counts[art_id] >= max_per_article then:
22:         continue                                     // Đa dạng hóa: Bỏ qua nếu quá 2 chunks
23:     results.append(art)
24:     article_counts[art_id] += 1
25:     if length(results) >= top_k then break
26: end for
27:
28: return results
```
