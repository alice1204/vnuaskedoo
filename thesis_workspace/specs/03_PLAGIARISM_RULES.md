# 03_PLAGIARISM_RULES: Quy Định Chống Đạo Văn & Checklist Kiểm Soát Văn Phong

> **Tài liệu kiểm soát liêm chính học thuật và phòng ngừa trùng lặp văn bản**  
> **Căn cứ pháp lý**: Quyết định số 6446/QĐ-HVN ngày 16/11/2022 của Giám đốc Học viện Nông nghiệp Việt Nam ban hành *Quy định về công tác chống đạo văn*.  
> **Công cụ kiểm soát bắt buộc**: Turnitin và iThenticate.

---

## 1. Bảng Thông Số & Ngưỡng Trùng Lặp Tối Đa (Theo QĐ 6446/QĐ-HVN)

| Tiêu chí định lượng | Ngưỡng vi phạm theo Quy định | Ngưỡng An Toàn Khuyến Nghị | Ghi chú kỹ thuật |
| :--- | :---: | :---: | :--- |
| **Tổng tỷ lệ trùng lặp toàn văn (Similarity Index)** | **$\ge 30\%$** | **$\le 15\% - 20\%$** | Tính trên toàn bộ văn bản từ Chương 1 đến Chương 5 (loại trừ danh mục Tài liệu tham khảo / References). |
| **Đoạn văn trùng tuyệt đối (Exact Match Block)** | **$\ge 100 \text{ từ}$ liên tục** | **$0 \text{ đoạn}$** | Bị xem là đạo văn ngay lập tức nếu có **ít nhất 01 đoạn văn $\ge 100$ từ trùng tuyệt đối** mà không trích dẫn nguồn, kể cả khi tổng tỷ lệ $< 30\%$. |
| **Tỷ lệ trích dẫn từ 01 nguồn đơn lẻ** | **$\ge 30\%$ nguồn gốc** | **$\le 3\% - 5\%$ / một nguồn** | Trích dẫn một tác phẩm chiếm $\ge 30\%$ tác phẩm đó bị coi là sao chép quá mức (trừ trích dẫn hợp lý để bình luận). |
| **Tái sử dụng tác phẩm cũ (Tự đạo văn)** | **$\ge 30\%$ tác phẩm cũ** | **Có trích dẫn minh bạch** | Sử dụng lại công trình, tiểu luận cũ của chính mình chiếm $\ge 30\%$ mà không dẫn nguồn bị tính là vi phạm. |
| **Biên dịch từ tài liệu ngoại ngữ** | **$\ge 30\%$ không ghi nguồn** | **$100\%$ ghi nguồn gốc** | Dịch từ tiếng nước ngoài sang tiếng Việt tạo thành từ $30\%$ tác phẩm của mình mà không ghi rõ nguồn gốc là đạo văn. |
| **Thời hạn nộp kiểm tra trùng lặp** | Trước ngày bảo vệ **2 tuần** | Trước ngày bảo vệ **3 tuần** | Nộp bản điện tử cho Hội đồng để chạy phần mềm Turnitin / iThenticate. |

---

## 2. Các Hành Vi Xác Định Là Đạo Văn (Điều 5)

Theo Điều 5 của Quy chế, các hành vi sau đây bị kết luận là vi phạm đạo văn:
1. **Trích dẫn sai thể thức**: Có chỉ dẫn nguồn gốc nhưng không tuân thủ thể thức trích dẫn chuẩn của Học viện (chuẩn IEEE).
2. **Sử dụng tài liệu không dẫn nguồn**:
   - Sử dụng đoạn văn, số liệu, thông tin, bảng biểu, hình ảnh của người khác (kể cả biên dịch) mà không trích dẫn hoặc cung cấp sai thông tin tác giả, nguồn gốc.
   - Diễn giải (paraphrase) đoạn văn, ý tưởng của người khác bằng ngôn ngữ của mình nhưng không chỉ dẫn nguồn gốc.
   - Tóm tắt nội dung tác phẩm của người khác mà không trích dẫn nguồn gốc.
3. **Sao chép và lạm dụng trích dẫn**: Trích dẫn một hoặc nhiều tác phẩm của người khác hoặc của mình để tạo thành tác phẩm mới chiếm $\ge 30\%$ nội dung tác phẩm được trích dẫn (kể cả có ghi nguồn trích dẫn).
4. **Mạo danh và nhờ viết hộ**: Sử dụng tác phẩm của người khác và cam đoan là của mình; nhờ viết hộ, thuê viết KLTN; dịch nguyên văn tác phẩm nước ngoài chiếm $\ge 30\%$ tác phẩm của mình mà không dẫn nguồn.

---

## 3. Nội Dung Miễn Trừ Trích Dẫn (Điều 4 - Khoản 4)

Tác giả **KHÔNG CẦN** trích dẫn đối với 3 nhóm nội dung sau:
* **Kiến thức khoa học phổ quát**: Định nghĩa nền tảng đã được thế giới công nhận (VD: *Python là ngôn ngữ thông dịch*, *FastAPI hỗ trợ bất đồng bộ qua asyncio*, *MongoDB lưu trữ dữ liệu dạng BSON*).
* **Ý kiến phân tích sáng tạo của tác giả**: Lập luận cá nhân, so sánh giải pháp, đánh giá ưu nhược điểm, đề xuất kiến trúc do chính sinh viên rút ra từ thực nghiệm.
* **Số liệu thực nghiệm của đề tài**: Toàn bộ dữ liệu đo đạc, log chạy thực tế, kết quả kiểm thử Pytest của hệ thống trong workspace (ghi nhận lời cảm ơn đơn vị hỗ trợ trong phần *Lời cảm ơn*).

---

## 4. Các "Bẫy" Quét Trùng Lặp Phổ Biến & Kỹ Thuật Phòng Tránh

| "Bẫy" quét trùng lặp của Turnitin | Nguyên nhân bị đánh dấu đỏ | Kỹ thuật phòng tránh dành cho tác giả KLTN |
| :--- | :--- | :--- |
| **1. Chép định nghĩa công nghệ nền tảng** | Sao chép nguyên văn các đoạn giới thiệu về FastAPI, MongoDB, Backtracking, Agent từ Wikipedia hoặc giáo trình. | **Kỹ thuật viết gắn liền bài toán**: Không định nghĩa chung chung. Luôn viết theo cấu trúc: *Đặc tính công nghệ + Lý do lựa chọn + Vai trò giải quyết bài toán cụ thể trong đề tài*. |
| **2. Chép nguyên văn điều khoản Quy chế** | Dán nguyên văn Điều 13, Điều 21, Điều 25 Quy chế đào tạo dài hàng trăm từ vào bài viết. | - Tóm lược điều khoản thành **Bảng thông số** hoặc sơ đồ logic.<br>- Trích dẫn từ khóa cốt lõi kèm mã nguồn: `[Nguồn: Điều 21 - QĐ 6446/QĐ-HVN]`. |
| **3. Paraphrase hời hợt (Word Substitution)** | Chỉ thay đổi vài từ đồng nghĩa nhưng giữ nguyên 100% cấu trúc câu ngữ pháp của tài liệu gốc. Turnitin phát hiện chuỗi n-gram trùng lặp. | **Kỹ thuật Tái cấu trúc tư duy (Restructuring)**:<br>1. Đọc hiểu trọn vẹn bản chất kỹ thuật.<br>2. Gập tài liệu lại, tự diễn đạt lại bằng văn phong của mình.<br>3. Đổi cấu trúc câu (chủ động $\leftrightarrow$ bị động, tách/gộp câu). |
| **4. Dịch máy thô từ tài liệu tiếng Anh** | Dịch nguyên xi từng câu bằng Google Translate từ bài báo IEEE/tài liệu Google GenAI. | Đọc tổng hợp, lược dịch ý chính, đối chiếu trực tiếp với bối cảnh triển khai tại Khoa CNTT - HVN và ghi trích dẫn nguồn cuối câu `[x]`. |
| **5. Dán đoạn mã nguồn & Schema quá dài** | Chèn hàng chục dòng code Python hoặc cấu hình YAML/JSON vào phần thân bài. | - Chỉ đưa vào thân bài mã giả (Pseudocode) hoặc đoạn logic then chốt ($\le 15$ dòng).<br>- Toàn bộ mã nguồn chi tiết đưa vào **Phần Phụ lục**. |
| **6. Trùng lặp mẫu KLTN khóa trước** | Dùng lại khung mẫu phần *Giới thiệu Học viện/Khoa* từ các bài khóa K65, K66 nộp vào thư viện trường. | Tự viết mới hoàn toàn, cập nhật số liệu và bối cảnh đào tạo mới nhất của các khóa hiện hành (K68 - K70). |

---

## 5. Quy Trình Nộp & Chế Tài Xử Lý Vi Phạm (Điều 8 & Phụ Lục 1, 2)

* **Thời hạn**: Nộp bản điện tử trước ngày bảo vệ tối thiểu **2 tuần**.
* **Xử lý vi phạm**:
  * **Trùng lặp $> 30\%$ hoặc có đoạn trùng $\ge 100$ từ**: Bắt buộc tác giả chỉnh sửa lần 1.
  * **Kiểm tra lại lần 2 vẫn vi phạm**: Đình chỉ 5 ngày để sửa; **Tạm dừng, chưa cho phép bảo vệ** trước Hội đồng chấm khóa luận.
  * **Hậu kiểm sau khi đã cấp bằng**: Nếu phát hiện đạo văn nghiêm trọng, Giám đốc Học viện thành lập Hội đồng xem xét **Hủy kết quả và thu hồi bằng tốt nghiệp**.

---

## 6. Checklist Tự Kiểm Soát Văn Phong Trước Khi Hoàn Thiện Từng Chương

Tác giả bắt buộc tự rà soát theo 7 tiêu chí sau trước khi hoàn thiện từng chương nội dung:

- [ ] **1. Không có đoạn văn trùng $\ge 100$ từ**: Rà soát toàn bộ các đoạn văn lý thuyết, đảm bảo không có câu văn nào sao chép nguyên xi quá 100 từ mà không trích dẫn.
- [ ] **2. Thể thức trích dẫn chuẩn IEEE**: Mọi số liệu, thuật toán, công thức tham khảo đều có ký hiệu `[x]` và có mặt chính xác trong danh mục Tài liệu tham khảo ở cuối bài.
- [ ] **3. Văn phong học thuật khách quan**: Sử dụng đại từ trung tính khách quan (*"hệ thống được thiết kế..."*, *"kết quả thực nghiệm cho thấy..."*), không dùng đại từ ngôi thứ nhất mang tính cá nhân (*"tôi làm..."*, *"chúng em thấy..."*).
- [ ] **4. Paraphrase sâu sắc**: Lý thuyết nền tảng (FastAPI, MongoDB, Backtracking, ReAct Agent) được diễn giải lại dựa trên sự thấu hiểu thực tế, không sao chép giáo trình.
- [ ] **5. Trung thực số liệu thực nghiệm**: 100% các bảng kết quả, biểu đồ phổ điểm, kết quả kiểm thử Pytest 49 test cases là số liệu đo đạc thực tế từ mã nguồn dự án.
- [ ] **6. Mã nguồn và cấu hình chuẩn mực**: Mã nguồn minh họa trong bài viết lấy trực tiếp từ dự án `KLTN/services/`, có giải thích từng dòng logic nghiệp vụ.
- [ ] **7. Tỷ lệ trùng lặp dự kiến an toàn**: Toàn bài duy trì mục tiêu tỷ lệ quét Turnitin dưới **$15\%$** (thấp hơn nhiều so với ngưỡng quy định $30\%$).
