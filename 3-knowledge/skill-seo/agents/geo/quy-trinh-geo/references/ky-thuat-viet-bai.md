# Tiêu chuẩn kỹ thuật viết bài

Thước chung cho mọi bài viết SEO của dự án. Ba bên dùng cùng một bộ dòng, cùng một ngưỡng:

- Agent «Content» dựng brief sao cho bài viết ra có thể đạt (bước A.2).
- Agent «Content» tự chấm trước khi nộp (bước A.3).
- Agent «QC» chấm độc lập ở lớp chuyên môn (bước A.4), báo kết quả cho Leader SEO.

**Nguồn:** `../cam-nang/ky-thuat-viet-bai-chuan-seo.md` (12 tiêu chí, đếm đúng 12 mục trong tài liệu) · `../cam-nang/outline-content-quy-trinh-9-buoc.md` · `../cam-nang/ky-thuat-viet-bai-cho-ai-7-phuong-phap.md` · Quy trình v6.2, bước 2.5, A.2, A.3, A.4 · đối chiếu Google đợt 3 (`../bao-cao-google/2-content.md`, mục «Tiêu chuẩn dùng chung cần sửa») · lệnh Leader SEO 12/11/2026 về tiêu chuẩn định lượng (luật 11 của `../KHUON-SKILL.md`).

## Cách chấm

- Mỗi dòng nhận đúng một kết quả: **Đạt**, **Không đạt**, hoặc **Không áp dụng** (kèm lý do một câu).
- Mọi con số trong tệp này là tiêu chuẩn nội bộ, lấy từ Quy trình v6.2 và Cẩm nang. Nguồn ngoài nói khác thì ghi ở mục «Cảnh báo theo nguồn ngoài», không đổi số và không đổi kết quả chấm. Số chia hai loại:
  - **Số cứng:** số không mang nhãn «linh hoạt». Lệch là Không đạt.
  - **Số linh hoạt:** số mang nhãn «(linh hoạt)», gom ở bảng «Số chuẩn linh hoạt». Agent viết nhắm đúng số. Số đo không đúng số chuẩn thì dòng đó nhận kết quả thứ tư: **Cảnh báo**, kèm **Tư vấn**.
- Mỗi Cảnh báo ghi hai dòng theo mẫu:
  - `Cảnh báo · KT-06a · đo 3,4% (12 lần ÷ 352 từ) · chuẩn dưới 3%`
  - `Tư vấn · <lệch như vậy ở bài này có phù hợp không> · <vì sao> · <nên sửa chỗ nào, hoặc nên giữ>`
- Agent viết và agent QC không tự kết luận «lệch nhưng vẫn đạt», không nhồi thêm và không cắt bớt cho đủ số. Mọi Cảnh báo vào mục «Cần Leader SEO quyết». Người duyệt quyết giữ hay sửa; quyết định ghi vào brief của bài. Trong lúc chờ: Tư vấn là «nên sửa» thì agent viết sửa theo Tư vấn và ghi đó là phương án đã chọn; Tư vấn là «nên giữ» thì giữ nguyên bài, không ghi Đạt cho dòng đó.
- Dòng có phần số cứng Không đạt thì ghi Không đạt. Dòng chỉ lệch ở phần linh hoạt thì ghi Cảnh báo.
- Số đếm trên bài, không ước lượng. Ghi phép đếm cạnh kết quả, ví dụ «5/8 H2 = 62,5%».
- Dòng Không đạt phải trích nguyên văn đoạn, heading hoặc thẻ vi phạm và vị trí của nó (dưới H2 nào).
- Từ khoá chính, từ khoá phụ, bộ LSI và số lần xuất hiện tối thiểu lấy từ brief bước A.2. Brief không ghi thì dòng liên quan là «không chấm được», trả brief về bước A.2; không tự chọn từ khoá để chấm.
- Số ký tự đếm cả dấu cách.
- Máy soi văn cho bài dài đo sẵn mật độ, % H2, % H3, số ký tự meta, số chữ mỗi H2: `node ../cong-cu/soi-van-bai-dai.cjs bai.html --tu-khoa "chính,phụ" --y-con lsi.txt` (tệp `lsi.txt` là bộ LSI của brief, mỗi dòng một LSI; cách dùng ở `van-tu-nhien.md`, mục «Công cụ»). Máy soi chưa đếm số LSI đã dùng, số lần của từng LSI, số từ của URL, tổng số từ so với brief: agent đếm bằng lệnh tìm chuỗi trên tệp bài, ghi phép đếm.
- Không cho điểm, không tính trung bình. Kết luận của một bài là một trong ba:
  - **Không đạt:** còn dòng Không đạt ở phần A, hoặc PF-02, PF-03 ở phần B Không đạt.
  - **Có Cảnh báo, chờ người duyệt quyết:** không còn dòng nào như trên, nhưng còn Cảnh báo về số linh hoạt mà người duyệt chưa quyết.
  - **Đạt:** không còn cả hai loại trên.
- Các dòng còn lại của phần B được chấm, Không đạt thì ghi việc sửa và báo riêng. Muốn nới một dòng cho một bài cụ thể thì Leader SEO quyết và ghi vào brief.
- Đạt các dòng này không phải lời hứa thứ hạng. Google nói E-E-A-T không phải một yếu tố xếp hạng cụ thể; agent không ghi lời hứa thứ hạng dựa trên bảng này.

## A. 12 tiêu chí kỹ thuật viết bài chuẩn SEO

- [ ] **KT-01 · Search intent.** Loại nội dung và định dạng của bài (hướng dẫn từng bước, danh sách, so sánh, trang sản phẩm…) trùng với kết luận intent trong brief, kết luận này rút từ 5–10 kết quả đầu của từ khoá chính.
- [ ] **KT-02 · Meta Title.** Dài 55–65 ký tự (linh hoạt); từ khoá chính nằm ở phần đầu; có ít nhất một yếu tố thu hút (số, năm, tính từ), đúng sự thật và có trong bài. Mô tả đúng nội dung bài; riêng cho trang này, không trùng trang khác của website; không lặp một từ hay cụm nhiều lần; tên thương hiệu nếu có thì ngắn, đặt đầu hoặc cuối, ngăn bằng dấu gạch, hai chấm hoặc dấu sổ. Không phóng đại, không hứa điều bài không có (PF-05).
- [ ] **KT-03 · Meta Description.** Dài 150–160 ký tự (linh hoạt); chứa từ khoá chính 1–2 lần, đọc tự nhiên; tóm tắt đúng nội dung bài. Riêng cho trang này; có ít nhất một thông tin cụ thể của bài (bước, số, đối tượng, điều kiện); đọc thành câu, không là chuỗi từ khoá.
- [ ] **KT-04 · Sapo.** Mở bằng vấn đề hoặc câu hỏi người đọc đang tìm, có chi tiết cụ thể theo VTN-09; từ khoá chính xuất hiện trong sapo. Quy ước trình bày, không phải yêu cầu của Google: từ khoá chính in đậm đúng một lần ở sapo.
- [ ] **KT-05 · Heading.** (a) Đúng một H1, chứa từ khoá chính. (b) 60–70% số H2 chứa từ khoá chính hoặc từ khoá phụ, số H2 còn lại chứa LSI (linh hoạt). Không tính vào mẫu số: H2 «Câu hỏi thường gặp», H2 «Nguồn tham khảo», khối tác giả; máy soi đếm cùng cách. (c) 80–90% số H3 chứa LSI, số H3 còn lại chứa từ khoá chính hoặc từ khoá phụ (linh hoạt). (d) Mỗi H2, H3 mô tả đúng phần bên dưới bằng từ người tìm dùng (như H-05); từ khoá nằm trong heading đọc lên tự nhiên, không ghép gượng. (e) Heading không theo khuôn lặp giữa các bài («X là gì», «Lợi ích của X», «Cách X») và giữ tỉ lệ H2 câu hỏi theo VTN-14.
- [ ] **KT-06 · Từ khoá và LSI.** (a) Mật độ từ khoá chính dưới 3% (linh hoạt). (b) Bài dùng 40–80 LSI lấy từ bộ LSI của brief (linh hoạt). (c) Mỗi LSI được giao số lần xuất hiện tối thiểu thì đạt đủ số lần đó (linh hoạt). Brief ghi «Không áp dụng số lần: chưa có công cụ» thì (c) ghi Không áp dụng; không tự đếm bằng script hay quy đổi. (d) Mỗi LSI brief gán vào một heading hoặc một phần được đề cập ở đúng phần đó. (e) Từ khoá và LSI đọc tự nhiên theo PF-08.
- [ ] **KT-07 · Hình ảnh.** Mỗi ảnh có tên tệp ngắn, mô tả đúng ảnh, không dấu, nối bằng gạch ngang, không dùng tên chung chung kiểu `image1.jpg`; mỗi ảnh có alt mô tả đúng nội dung ảnh và hợp ngữ cảnh đoạn, không nhồi từ khoá. Số lượng, định dạng ảnh theo brief. Knowledge chưa có ảnh được phép dùng thì không đặt thẻ ảnh, ghi «chờ ảnh của MSC» kèm danh sách ảnh cần xin; dòng này khi đó ghi Chờ dữ liệu, không tính là lỗi của người viết.
- [ ] **KT-08 · Định dạng văn bản.** Nội dung liệt kê hoặc theo bước được trình bày bằng danh sách gạch đầu dòng hoặc đánh số. Quy ước trình bày: ngoài lần in đậm từ khoá ở sapo, chỉ in đậm thuật ngữ lần đầu xuất hiện và con số người đọc cần để quyết; không in đậm mọi lần từ khoá xuất hiện, không in đậm cả câu (VTN-16).
- [ ] **KT-09 · Liên kết.** (a) Có internal link tới nội dung liên quan trên website, đúng danh sách trong brief. (b) External link chỉ trỏ tới nguồn uy tín và mang `rel="nofollow"`.
- [ ] **KT-10 · Không copy.** Tỉ lệ trùng lặp không vượt quá 20% (linh hoạt), đo bằng công cụ kiểm tra đạo văn; ghi tên công cụ và tỉ lệ đo được. Không có đoạn chép hoặc chép rồi đổi từ từ nguồn khác; tính gốc chấm thêm ở PF-01.
- [ ] **KT-11 · Kết bài.** Kết bài chốt điều người đọc cần quyết hoặc làm tiếp và có một lời kêu gọi hành động (CTA); không mở đoạn kết bằng «Tóm lại», «Kết luận», «Hy vọng bài viết» (VTN-10).
- [ ] **KT-12 · URL.** Dài 4–7 từ (linh hoạt); chứa từ khoá chính; không dấu, nối bằng gạch ngang; khớp URL đích trong Keyword Map.

### Số chuẩn linh hoạt

Các số dưới đây là tiêu chuẩn. Agent viết nhắm đúng số. Lệch thì ghi Cảnh báo và Tư vấn theo mục «Cách chấm»; người duyệt quyết. Mọi số khác trong tệp là số cứng.

| Dòng | Đo gì | Số chuẩn | Nguồn nội bộ |
|---|---|---|---|
| KT-02 | Số ký tự Meta Title | 55–65 | Quy trình v6.2 bước A.2; Outline Content bước 4 |
| KT-03 | Số ký tự Meta Description | 150–160 | Outline Content bước 4 |
| KT-05b | % H2 chứa từ khoá chính hoặc phụ | 60–70% | Quy trình v6.2 bước A.2; Outline Content bước 3 |
| KT-05c | % H3 chứa LSI | 80–90% | Quy trình v6.2 bước A.2; Outline Content bước 3 |
| KT-06a | Mật độ từ khoá chính | dưới 3% | Kỹ thuật viết bài chuẩn SEO mục 6 |
| KT-06b | Số LSI của brief mà bài đã dùng | 40–80 | Quy trình v6.2 bước 2.5; Outline Content bước 5 |
| KT-06c | Số lần xuất hiện của từng LSI | đủ số lần tối thiểu ghi trong brief | Quy trình v6.2 bước 2.5; Outline Content bước 5 |
| KT-10 | Tỉ lệ trùng lặp theo công cụ | không quá 20% | Kỹ thuật viết bài chuẩn SEO mục 10 |
| KT-12 | Số từ của URL | 4–7 từ | Outline Content bước 8 |
| Brief | Tổng số từ của bài; số chữ mỗi H2 | đúng con số ghi trong brief | Outline Content bước 9 |
| C.2 | Số từ viết thêm cho bài nhóm «tụt hạng» | 300–500 từ | SEO Audit Content mục 3.2 |
| C.2 | Số backlink đề xuất cho mỗi bài | 2–3 (nhóm ít traffic); 1–2 (nhóm tụt hạng) | SEO Audit Content mục 3.1, 3.2 |

Cách viết Tư vấn. Nêu đúng một trong các tình huống sau, hoặc tình huống khác kèm lý do:

- Đạt số thì câu hoặc heading thành gượng (PF-08), hoặc phải viết thêm đoạn không có ý mới (PF-06). Agent không tự chọn bên nào: ghi cả câu đang có và câu sẽ phải viết để đủ số, để người duyệt so.
- Bài ít heading nên không số heading nào cho tỉ lệ rơi đúng dải.
- Bộ LSI có từ trái cách nói của nghề hoặc lạc chủ đề của bài; nêu từng từ.
- Tên sản phẩm, tên thương hiệu bắt buộc làm title hoặc URL dài hơn chuẩn.
- Lệch do viết thiếu hoặc viết thừa, sửa được mà không hại bài: Tư vấn là «nên sửa», nêu chỗ sửa.

### Cảnh báo theo nguồn ngoài

Google nói khác số nội bộ ở các điểm dưới đây. Agent ghi phần này cạnh số đo khi có liên quan, nêu Google nói gì. Không dùng phần này để đổi số chuẩn, đổi kết quả Đạt hay Không đạt, hay bỏ một Cảnh báo.

| Dòng | Google nói gì | Agent ghi thêm gì |
|---|---|---|
| KT-02 | Không giới hạn độ dài thẻ title; phần hiển thị bị cắt theo bề rộng thiết bị. | Title có bị cắt trên trang kết quả không, khi xem được. |
| KT-02 | Không làm trang ra vẻ mới khi nội dung không đổi đáng kể (B-03). | Title dùng năm thì ghi năm đó phải sửa khi nào. |
| KT-03 | Không giới hạn độ dài; chỉ dùng meta description khi nó mô tả trang đúng hơn nội dung trên trang. | Không. |
| KT-05, KT-06 | Không công bố tỉ lệ heading chứa từ khoá, mật độ hay số từ liên quan; không dùng khái niệm LSI. Lặp từ tới mức câu gượng là nhồi từ khoá theo chính sách spam. | Kết quả PF-08 của bài. |
| Brief | Không có số chữ ưu tiên; viết cho đủ chữ là dấu hiệu nội dung làm cho máy tìm kiếm. | Kết quả PF-06 của bài. |
| KT-09 | `nofollow` dùng cho link không muốn bảo chứng; link trả tiền dùng `sponsored`, link người dùng tạo dùng `ugc`. | Không. Leader SEO giữ quy tắc nội bộ. |
| KT-10 | Qua công cụ kiểm trùng không có nghĩa là nội dung gốc; bài AI viết thường có tỉ lệ trùng chữ thấp. | Kết quả PF-01 của bài. |
| KT-12 | Khuyên URL mô tả, dễ đọc; không nêu số từ. | Không. |
| C.2 | Không nêu số từ cần thêm hay số link cho một bài; thay đổi lớn có thể cần vài tháng mới thấy. | Số đo lần thứ hai khoảng 8 tuần, cạnh kết luận ở mốc 2–4 tuần. |

### Ghi chú cho phần A

- **Chỗ lệch ở KT-05.** Cẩm nang «Kỹ thuật viết bài chuẩn SEO» mục 5 ghi H2 «ưu tiên 100% chứa từ khoá chính». Quy trình v6.2 bước A.2 và Cẩm nang «Outline Content» bước 3 ghi 60–70%. Chấm theo Quy trình: 60–70%.
- **KT-05 khi bài ít heading.** Có lúc không số heading nào cho tỉ lệ rơi đúng dải (ví dụ 4 H2 chỉ cho 50% hoặc 75%). Nguồn chưa quy định cách làm tròn: lấy số heading cho tỉ lệ gần dải nhất, ghi phép đếm, ghi Cảnh báo và Tư vấn, đưa vào mục «Cần Leader SEO quyết».
- **KT-06 mật độ.** Nguồn ghi ngưỡng dưới 3% nhưng chưa quy định công thức. Tạm tính: số lần cụm từ khoá chính xuất hiện ÷ tổng số từ của thân bài; ghi rõ phép tính. Dự án dùng cách khác thì Leader SEO chốt công thức.
- **KT-06 số LSI.** Con số 40–80 LSI mỗi bài và việc giao số lần tối thiểu lấy từ Quy trình v6.2 bước 2.5 và Cẩm nang «Outline Content» bước 5. «LSI» là cách gọi nội bộ cho từ, ý và thực thể con liên quan.
- **KT-09 giữ nguyên.** Leader SEO chọn giữ quy tắc mọi external link trong bài mang `rel="nofollow"`.
- **KT-10 công cụ.** Nguồn chưa quy định dùng công cụ nào. Agent chọn công cụ có sẵn, ghi tên và lý do, đưa vào mục «Cần Leader SEO quyết». Chưa có công cụ thì ghi «chưa có số», không ước lượng.
- **Độ dài bài, số chữ mỗi H2, số ảnh.** Nguồn chưa quy định con số chung; brief ghi theo bước 9 của «Outline Content». Chấm theo con số trong brief. Độ dài bài và số chữ mỗi H2 là số linh hoạt; số ảnh là số cứng.
- **Bài tối ưu lại (bước C.2).** Dùng cùng các dòng trên. Định mức «viết thêm 300–500 từ» cho bài nhóm tụt hạng và «2–3 backlink», «1–2 backlink» mỗi bài của Cẩm nang «SEO Audit Content» giữ nguyên, loại linh hoạt. Ngày cập nhật chỉ đổi khi nội dung đổi thật (B-03); title theo KT-02, alt theo KT-07. Tiêu chí chọn bài từ GA4 và Search Console, mốc tuổi bài 2–3 tháng, time on page dưới 20 giây và mốc đo lại 2–4 tuần giữ như skill `sang-loc-content`, `ke-hoach-toi-uu-lai` ghi; các số này là số cứng.

## B. Vì người đọc

Phần này thay phần «7 phương pháp viết cho AI». Google nói không có yêu cầu hay tối ưu riêng nào để xuất hiện ở AI Overviews và AI Mode; không cần viết theo cách riêng cho tìm kiếm AI; việc nên làm là nội dung riêng, do người có chuyên môn làm, có giá trị hơn hiểu biết chung. Dùng ở bước A.3 và A.4. Mỗi dòng chấm Đạt, Không đạt hoặc Không áp dụng. PF-02 và PF-03 Không đạt là lỗi phải sửa; các dòng khác Không đạt thì ghi việc sửa và báo riêng (phương án tạm, Leader SEO chốt).

### B1. Khối chấm vì người đọc

- [ ] **PF-01 · Giá trị riêng.** Bài có ít nhất một thông tin gốc lấy từ tài liệu khách (kinh nghiệm làm thật, số liệu nội bộ, ảnh hoặc quy trình thật, case, nhận định chuyên gia), ghi rõ nằm dưới heading nào. Không có đoạn chép hay diễn đạt lại nguồn khác mà không thêm gì.
- [ ] **PF-02 · Kinh nghiệm không dựng.** Mọi câu thể hiện kinh nghiệm trực tiếp đều có căn cứ trong tài liệu khách; không có tác giả, chuyên gia, khách hàng, đánh giá bịa.
- [ ] **PF-03 · Đúng sự thật.** Mọi khẳng định kiểm chứng được (trong bài, title, meta description, alt) đã đối chiếu với nguồn; không có lỗi sự thật dễ kiểm.
- [ ] **PF-04 · Xong việc.** Bài trả lời trọn câu «người đọc cần làm được gì» ghi trong brief; người đọc không phải tìm lại để có câu trả lời chính.
- [ ] **PF-05 · Tiêu đề đúng.** Title và H1 mô tả đúng nội dung, không phóng đại, không hứa điều bài không có.
- [ ] **PF-06 · Không độn.** Phần hữu ích nhất nằm đầu mỗi phần; không có đoạn viết cho đủ chữ. Xoá đoạn đó mà bài không mất ý thì là đoạn độn. Dòng này không miễn số chữ của brief: bài đủ ý mà thiếu số chữ thì ghi Cảnh báo và Tư vấn, không viết thêm cho đủ.
- [ ] **PF-07 · Ai viết.** Bài có tên tác giả là người thật hoặc tổ chức thật; bài có cờ YMYL có tên người rà chuyên môn.
- [ ] **PF-08 · Lặp tự nhiên.** Không chỗ nào trong title, heading, thân bài, alt, anchor lặp từ khoá làm câu gượng. Dòng này không thay và không miễn các số ở KT-05, KT-06: bài vẫn nhắm đúng số LSI, số lần và mật độ. Chỗ muốn đủ số thì câu gượng: agent không tự chọn bên nào, ghi Cảnh báo và Tư vấn, người duyệt quyết.
- [ ] **PF-09 · Theo lô.** Các bài trong một lô không dùng chung khuôn câu, khuôn đoạn chỉ đổi từ khoá. Chấm một lần mỗi lô, cách soát ở `van-tu-nhien.md`, mục «Theo lô».

### B2. Các dòng giữ lại từ «7 phương pháp», sửa theo Google

- [ ] **AI-01 · Đoạn rõ ý.** Mỗi đoạn nói một ý rõ, để người đọc theo được. Câu đầu của phần có nhắc thực thể chính của phần đó; không bắt mọi đoạn mở bằng tên thực thể, vì khuôn câu mở giống nhau đọc ra văn máy. Không cần chia nội dung thành mẩu nhỏ để AI hiểu.
- [ ] **AI-02 · Định dạng theo nội dung.** Bảng, danh sách, khối hỏi đáp, trích dẫn chỉ dùng khi nội dung có đúng dạng đó: so sánh, thông số dùng bảng; quy trình dùng danh sách đánh số; lời khách, chuyên gia dùng trích dẫn. Không yêu cầu mỗi bài có đủ bộ định dạng. Không kỳ vọng schema FAQ: kết quả FAQ đã ngừng hiển thị trên Google Search từ 07/05/2026, và không có markup nào đưa trang lên featured snippet.
- [ ] **AI-03 · Nêu rõ nguồn.** Mỗi số liệu, chứng nhận, khẳng định quan trọng, trích dẫn có nguồn, và nguồn đó nằm trong tài liệu MSC đã cấp hoặc danh sách nguồn của brief. Bài cho người bệnh ghi nguồn bằng số chú thích cuối câu («[1]») trỏ tới mục «Nguồn tham khảo»; tên tổ chức chỉ viết trong câu khi chính tên đó là thông tin người đọc cần, mỗi H2 không quá một lần. Chỗ cần số mà chưa có nguồn mang dấu `[cần MSC xác nhận: …]`, không điền số tự nghĩ.
- [ ] **AI-04 · Ảnh và video.** Ảnh, video chất lượng, hỗ trợ cho chữ; tên tệp và alt theo KT-07. Video có tiêu đề và mô tả đúng nội dung; bản ghi lời (transcript) là tuỳ chọn.
- [ ] **AI-05 · Heading đúng chủ đề.** H1 nói về chủ đề chính; H2, H3 nói về các phần con của chủ đề đó. Không bắt nhắc thực thể con dưới mỗi heading.
- [ ] **AI-06 · Định lượng hoá.** Không còn cụm mơ hồ về số lượng, chất lượng, mức phổ biến, nguồn gốc, thời gian («rất nhiều», «tốt nhất», «hàng đầu», «được cho là», «gần đây») ở những chỗ đã có số liệu có nguồn để thay. Quy kết mơ hồ («các chuyên gia cho rằng», «nhiều nghiên cứu cho thấy», «được nhiều người tin dùng») mà không có tên người, tên nguồn là lỗi phải sửa như số liệu thiếu nguồn ở AI-03 (VTN-13). Chỗ chưa có số thì xử lý theo AI-03, không tự đặt con số cho đủ.
- [ ] **AI-07 · Liên kết nội bộ.** Bài liên kết tới các trang có quan hệ trực tiếp với chủ đề của bài (sản phẩm, vật liệu, tác giả, danh mục) theo kế hoạch internal link. Schema thuộc bước 5.1, không chấm ở đây; schema phải khớp nội dung hiển thị và không có schema riêng cho AI.

### B3. Văn tự nhiên

Khối Văn tự nhiên: chấm theo `van-tu-nhien.md`, mã VTN-01 đến VTN-17. Các dòng VTN không miễn số nào ở phần A; hai bên vướng nhau thì ghi Cảnh báo và Tư vấn, người duyệt quyết.

### Ghi chú cho phần B

- **llms.txt.** Google Search không dùng tệp llms.txt; có hay không đều không ảnh hưởng hiển thị, thứ hạng. Agent không đề xuất tạo tệp này như một việc SEO.
- Ví dụ và bảng 5 nhóm cụm từ mơ hồ vẫn ở `../cam-nang/ky-thuat-viet-bai-cho-ai-7-phuong-phap.md`, mục «Phương pháp 3». Chỗ nào Cẩm nang nói khác phần B ở trên thì chấm theo phần B.

**Tham khảo:** [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
