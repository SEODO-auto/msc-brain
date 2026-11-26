---
name: viet-bai
description: Viết bài SEO website của MSC theo brief, Compass và tài liệu MSC đã cấp ở Knowledge, đúng giọng thương hiệu, văn tự nhiên, soát hai lượt bằng máy soi văn bài dài, nộp Google Docs kèm ảnh và bản HTML ngữ nghĩa đúng bố cục blog. Dùng ở luồng 05 sau khi Team SEO duyệt outline, ở luồng 07 khi viết lại phần bài cũ, và khi QC trả bài về kèm danh sách lỗi.
---

# Viết bài theo brief

**Agent MSC:** Content · **Luồng:** 05 · Bài SEO website (viết bài); 07 · Cập nhật bài cũ (viết lại phần được duyệt) · **Người duyệt:** Team SEO · **Gốc:** SEODO 07-content/viet-bai · **Nguồn:** Kỹ thuật viết bài · Văn tự nhiên · Query Fan Out · HTML Ngữ Nghĩa · Bố cục trang blog
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Tham khảo:** [Tạo nội dung hữu ích, đáng tin cậy (Google)](https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=vi) · [Nội dung do AI tạo (Google)](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content) · [Chính sách spam của Google Search](https://developers.google.com/search/docs/essentials/spam-policies)

## Khi nào dùng

- Luồng 05: sau khi Team SEO duyệt brief của bài (skill `viet-brief`). Chạy lần lượt từng bài theo Content Calendar, không chờ ai khởi động.
- Luồng 07: viết lại phần bài cũ theo kế hoạch Leader SEO đã duyệt (skill `ke-hoach-toi-uu-lai`).
- Chạy lại khi QC (agent QC) trả bài về, hoặc Team SEO trả kèm lý do.
- Không dùng để soạn gói đăng (skill `dang-bai-website`) hay lập kế hoạch sửa bài cũ (skill `ke-hoach-toi-uu-lai`).

## Đầu vào

- Brief: heading, meta, URL, bộ LSI kèm số lần, khối tư liệu theo H2, luận điểm, nguồn, yêu cầu khác.
- Compass: giọng thương hiệu, khách hàng mục tiêu theo dịch vụ, Luật không làm, Bộ số chính thức.
- Knowledge: tài liệu dịch vụ, mô tả dịch vụ, bác sĩ, FAQ, ảnh được phép dùng.
- 3 bài mẫu giọng ở Knowledge, ưu tiên bài người viết. Bài agent viết gần nhất chỉ dùng để kiểm trùng khuôn (câu mở, câu kết, khung H2), không dùng học giọng, vì máy học lại văn máy làm khuôn đậm dần. Chưa có bài mẫu thì theo giọng thương hiệu ở Compass, ghi «giọng đề xuất».
- Sổ ghi chú tiêu chí ở Knowledge: các tiêu chí, góp ý của Team SEO và Leader SEO đã cập nhật ở những bài trước.
- Phụ lục ngành của dự án tại `../../../nganh/<ngành>/viet-bai.md` nếu có (cách xếp: `../../../nganh/README.md`).
- `../../../tieu-chuan/ky-thuat-viet-bai.md`, `../../../tieu-chuan/van-tu-nhien.md`, `../../../tieu-chuan/html-ngu-nghia-bo-cuc-blog.md`.
- `../../../tieu-chuan/y-te.md` (YT-01, YT-02, YT-03, YT-05).
- Khi sửa: danh sách lỗi của QC.

Thiếu brief thì không viết được: dừng, báo agent Content. Brief ghi «Chờ MSC trả lời phiếu hỏi, chưa sang viết» thì dừng, không viết tới khi phiếu hỏi có trả lời. Thiếu tài liệu MSC ở ý phụ thì vẫn viết, đặt `[cần MSC xác nhận: <cần gì>]` ở chỗ cần, nêu thiếu gì, ai cấp (Team SEO xin bổ sung vào Knowledge). Khi viết thấy chỗ trống rơi vào câu trả lời chính của intent hoặc thân bài quá 5 chỗ trống thì dừng, trả agent Content lập phiếu hỏi MSC (skill `viet-brief` bước 21). Không đoán, không tự điền.

## Cách làm

1. Đọc Compass › Luật không làm và Bộ số chính thức trước khi viết; nội dung y tế, giá, số liệu không có ở đó hoặc ở Knowledge thì ghi «[cần MSC xác nhận: …]», không tự viết.
2. Đọc phụ lục ngành nếu có (chưa có thì làm theo skill này), sổ ghi chú tiêu chí, giọng thương hiệu ở Compass và 3 bài mẫu giọng; giữ đúng xưng hô, cách gọi tên dịch vụ (VTN-17).
3. Kiểm brief. Thiếu bộ LSI, khối tư liệu, nguồn hay bảng «Khoảng trống đối thủ chưa có» thì trả về agent Content; không tự thêm LSI, vì QC chấm theo đúng bộ LSI của brief. Brief ghi «Không áp dụng số lần: chưa có công cụ» thì phủ đủ danh sách ý, không tự đếm hay quy đổi số lần. Brief ghi LSI dạng số thứ tự («LSI #23») mà không có cụm thì trả về agent Content.
4. Giữ nguyên heading, Meta Title, Meta Description, URL của brief. Heading sai intent, trùng ý hoặc phóng đại (PF-05) thì ghi đề xuất vào «Cần Leader SEO quyết», không tự đổi. H2 «Câu hỏi thường gặp», H2 «Nguồn tham khảo» và khối tác giả không tính vào tỉ lệ H2 (KT-05b); câu hỏi FAQ dùng cùng một dạng ở bản chữ và bản HTML (cùng là H3, hoặc cùng là chữ đậm), theo brief.
   **Khoảng trống đối thủ.** Viết đủ mọi heading lấp khoảng trống trong bảng «Khoảng trống đối thủ chưa có» của brief, bằng tư liệu hoặc nguồn brief đã gán. Lấp thật: người đọc tìm thấy câu trả lời hoặc bảng, danh sách cụ thể, không chỉ một câu nhắc. Khoảng trống nào không lấp được (thiếu tư liệu, nguồn không mở được) thì ghi lý do, không viết chung chung cho có.
5. **Lượt 1, viết theo brief và tư liệu.** Câu đầu sapo dùng chi tiết brief chỉ định (`../../../tieu-chuan/van-tu-nhien.md` VTN-09): nỗi lo hoặc tình huống của người đọc, không mở bằng thông số xét nghiệm, tiêu chuẩn kỹ thuật hay định nghĩa sách vở. Trả lời câu hỏi chính của intent trong 150 chữ đầu. Từ khoá chính trong sapo theo KT-04. Câu đầu mỗi H2 trả lời ngay (VTN-11). Phần hữu ích nhất lên đầu (PF-06). Viết nhắm đúng số lượng từ và số chữ mỗi H2 của brief; đủ ý mà còn thiếu số chữ thì không viết thêm cho đủ và không tự coi là đạt: ghi Cảnh báo và Tư vấn. Mỗi đoạn một ý rõ (AI-01).
6. **Tư liệu.** Viết phần «Giá trị riêng» của brief thành nội dung thật (PF-01). Mỗi H2 chính có ít nhất một ví dụ từ tư liệu, ghi mã trong chú thích ẩn `<!-- TL-07 -->` (VTN-01). Câu kinh nghiệm («chúng tôi đã thử»), nhân vật, lời trích, ca thực tế chỉ viết khi tư liệu có (PF-02), vì kinh nghiệm bịa là lỗi nặng hơn thiếu. Ví dụ giả định ghi rõ «giả sử», phép tính kiểm lại được. Bài đánh giá, so sánh, hướng dẫn có thử nghiệm: đầu bài có đoạn ngắn nói bài làm thế nào (ai thử, bao lâu, trên cái gì) khi Knowledge có thông tin đó.
7. **Định dạng theo nội dung** (AI-02, KT-08, VTN-14 đến VTN-16): bước dùng danh sách đánh số, so sánh dùng bảng, lời bác sĩ hay người bệnh dùng trích dẫn; không gạch đầu dòng nhãn đậm, không in đậm cả câu, không emoji. Heading brief chỉ định nhắm snippet: câu đầu trả lời thẳng, giọng khách quan, rồi mới giải thích; dạng danh sách thì mỗi bước một mục đánh số; dạng bảng thì bảng HTML sạch có heading ngay trên.
8. Query Fan Out: mỗi truy vấn con brief đã gán vào heading phải được trả lời trọn trong phần đó; truy vấn brief chưa có thì ghi đề xuất, không tự thêm H2.
9. Số liệu, dẫn chứng, trích dẫn: chỉ dùng thứ có trong Compass › Bộ số chính thức, Knowledge hoặc nguồn của brief, ghi nguồn bằng số chú thích cuối câu («[1]») trỏ tới mục «Nguồn tham khảo» cuối bài (AI-03). Không chen tên tổ chức, tên tài liệu vào câu; tên tổ chức chỉ viết trong câu khi chính tên đó là thông tin người đọc cần (vd «Bộ Y tế khuyến cáo…»), mỗi H2 không quá một lần; không viết tên viết tắt của hội nước ngoài trong thân bài. Số hiệu quả, tỉ lệ của nghiên cứu: chỉ dùng ở bài TT, ghi thiết kế nghiên cứu (có nhóm chứng hay không, cỡ mẫu, nơi làm); trang QC không dùng (YT-05). Nguồn tóm lược không viết như nguồn gốc. Chưa có thì đặt `[cần MSC xác nhận: <cần gì>]`; không bịa, vì số sai trong bài đứng tên MSC không thu hồi được sau khi đăng.
10. Câu và nhịp theo VTN-07, VTN-08; chỗ so sánh kết bằng khuyến nghị có điều kiện theo luận điểm của brief (VTN-17).
11. Ảnh theo KT-07 và H-13: thẻ `<img src>`, alt mô tả ảnh trong ngữ cảnh đoạn, không nhồi từ khoá, đặt cạnh đoạn liên quan; chỉ dùng ảnh được phép dùng ở Knowledge. Knowledge chưa có ảnh thì không đặt thẻ `<img>`, không viết alt cho ảnh không tồn tại: chỉ ghi chỗ đặt ảnh, ảnh cần xin (nội dung, nguồn MSC) vào danh sách «cần MSC xác nhận»; KT-07 ghi «chờ ảnh của MSC». Video có tiêu đề, mô tả; transcript tuỳ chọn (AI-04).
12. Từ khoá: rải từ khoá chính, LSI đủ số lần brief giao, dùng 40–80 LSI của brief, mật độ từ khoá chính dưới 3% (KT-06), câu đọc tự nhiên (PF-08). Đếm số LSI đã dùng, số lần từng LSI, mật độ, số chữ mỗi H2, ghi phép đếm. Số nào không đạt thì không nhồi cho đủ và không tự coi là đạt; đủ số thì câu gượng cũng vậy, không tự chọn bên nào. Ghi «Cảnh báo» (số đo, số chuẩn) và «Tư vấn» (lệch ở bài này có phù hợp không, vì sao, nên sửa hay giữ) theo mục «Cách chấm» của `../../../tieu-chuan/ky-thuat-viet-bai.md`, đưa vào «Cần Leader SEO quyết». Chèn internal link, external link theo brief và KT-09; anchor mô tả trang đích, ngắn (H-12). Bài TT không quá 3.000 chữ trừ khi brief ghi khác; vượt thì cắt ý ít cần nhất, không viết thêm khoảng trống ngoài brief.
13. Kết bài theo KT-11 và VTN-10: việc người đọc làm tiếp, một thông tin cụ thể, một CTA; không nhắc lại từng H2.
14. Kiểm trùng lặp theo KT-10; vượt 20% thì viết lại đoạn trùng bằng tư liệu hoặc xoá, không đổi từ đồng nghĩa cho qua công cụ. Sau khi viết lại vẫn vượt (ví dụ trích quy định, thông số bắt buộc giữ nguyên văn) thì ghi Cảnh báo và Tư vấn.
15. **Lượt 2, soát.** Chạy `node ../../../cong-cu/soi-van-bai-dai.cjs` theo mục «Công cụ» của `../../../tieu-chuan/van-tu-nhien.md`, chỉ trên phần thân bài (không gồm bảng tự chấm, danh sách nộp kèm), với `--quy-tac ../../../nganh/y-te/quy-tac-viet.md` và `--ho-so` là tệp ghép `../../../nganh/y-te/ho-so-cong-ty.md` + bảng số liệu và nguồn của brief, để số có nguồn không bị báo là số lạ. Không tự dựng hồ sơ tạm. Sửa hết lỗi nặng bằng chi tiết thật hoặc xoá câu; không thay từ đồng nghĩa, không dùng công cụ viết lại. Đọc lại theo các dòng VTN mục C, D, chạy lại máy soi.
16. Soát bằng Gemini chỉ khi Leader SEO cho phép, vì gửi nội dung bài của MSC ra Google: bỏ tư liệu «không công khai» trước khi gửi, chạy `~/.claude/skills/viet-dung-giong/scripts/soat-gemini.cjs` theo từng H2, chỉ nhận đề xuất không bị hàng rào chữ cảnh báo, ghi số đề xuất nhận và bỏ.
17. Tự kiểm sự thật (PF-03): mọi khẳng định trong bài, title, description, alt đối chiếu với nguồn của brief, Compass và Knowledge; ghi danh sách câu đã đối chiếu.
18. **Khối y tế** theo `../../../tieu-chuan/y-te.md`:
    - Đặt khối «Tác giả · Bác sĩ rà soát · Ngày cập nhật · Nguồn tham khảo» đúng như brief, hiển thị trên trang, có trong cả bản Docs và HTML (YT-02). Brief chưa có người rà thì ghi «chưa có», không điền tên.
    - Bài TT: cuối bài có dòng lưu ý: nội dung chỉ để tham khảo, không thay cho thăm khám và chỉ định của bác sĩ. Không bán dịch vụ trong thân bài theo định nghĩa YT-01: thân bài không lấy MSC Clinic làm chủ ngữ, tư liệu từ kịch bản tư vấn viết thành lời khuyên không nêu chủ thể; H2 cuối chỉ có lời mời khám, chuyên khoa, địa chỉ, link đặt lịch; giá và lịch khám của bác sĩ không đặt ở bài TT.
    - Cách gọi người đọc theo Compass › Nhận diện và giọng thương hiệu. Bài TT gọi theo tình trạng («người đau gối», «người có gan nhiễm mỡ») hoặc «bạn» khi Compass cho phép; «khách hàng» chỉ dùng ở câu nói về việc đến MSC. Không viết «người bị thoái hoá», «máu của khách hàng».
    - Soát câu cấm ở YT-05 và Compass › Luật không làm trong bài, title, description, alt, anchor: cam kết kết quả, tự xếp hạng, so sánh hạ thấp nơi khác, chẩn đoán, kê đơn, số liệu và giá ngoài Compass. Gặp thì viết lại bằng thông tin có nguồn hoặc xoá.
    - Ý chuyên môn chưa có nguồn theo YT-02 hay trong Knowledge thì không tự viết; đặt «[cần bác sĩ MSC xác nhận: …]» đúng chỗ (YT-03).
19. Xuất hai bản cùng nội dung, cùng heading, cùng câu: bản HTML không chứa ghi chú nội bộ, chỗ giữ chỗ hay thẻ trống (`<time datetime="">`, «[điền khi đăng]»); chỗ còn chờ MSC chỉ ghi ở danh sách nộp kèm, không nằm trong HTML gửi đăng. Hai bản: Google Docs kèm ảnh; HTML ngữ nghĩa có tên tác giả thật theo brief, ngày đăng và ngày cập nhật có nhãn (B-03, B-06). Không ghi AI là tác giả; câu ghi chú «AI hỗ trợ» soạn sẵn, đưa vào «Cần Leader SEO quyết».
20. Sửa sau QC hoặc sau khi người duyệt trả về: nộp bản mới có số phiên bản (v2, v3…) ở dòng đầu, sửa đủ từng lỗi trong phiếu QC và ghi chú của người duyệt, ghi cách sửa cạnh mỗi lỗi, rồi chạy lại máy soi và chấm lại cả bài, vì sửa một đoạn dễ làm lệch mật độ, số lần LSI và khuôn câu.
21. Team SEO hoặc Leader SEO đổi tiêu chí: áp ngay, ghi vào sổ ghi chú tiêu chí cho các bài sau.

Tỉ lệ H2 lệch Cẩm nang: xem KT-05. Chi tiết: `../../../cam-nang/query-fan-out.md`, mục II.

## Tiêu chuẩn đầu ra

- [ ] Mọi dòng KT-01 đến KT-12 trong `../../../tieu-chuan/ky-thuat-viet-bai.md` đạt, gồm cả các số linh hoạt: Meta Title 55–65 ký tự, Meta Description 150–160, 60–70% H2 chứa từ khoá, 80–90% H3 chứa LSI, mật độ dưới 3%, 40–80 LSI đủ số lần, trùng lặp không quá 20%, URL 4–7 từ, số chữ theo brief.
- [ ] Số linh hoạt nào không đạt đều có dòng «Cảnh báo» (số đo, số chuẩn) và dòng «Tư vấn», nằm ở «Cần Leader SEO quyết»; không dòng nào tự ghi «lệch nhưng đạt», không đoạn nào nhồi cho đủ số.
- [ ] PF-01 đến PF-08 và AI-01 đến AI-07 đạt, hoặc ghi Không áp dụng kèm lý do.
- [ ] VTN-01 đến VTN-17 trong `../../../tieu-chuan/van-tu-nhien.md` đạt hoặc Cảnh báo; lần soi cuối 0 lỗi nặng.
- [ ] Mọi dòng nhãn [Bài] trong `../../../tieu-chuan/html-ngu-nghia-bo-cuc-blog.md` đạt.
- [ ] Heading, Meta Title, Meta Description, URL trùng brief.
- [ ] Giọng khớp Compass › giọng thương hiệu và 3 bài mẫu giọng: cùng cách xưng hô và cách gọi tên dịch vụ; có ghi 3 bài đã đối chiếu, chưa đủ 3 thì ghi số bài đang có.
- [ ] Mỗi H2 chính có mã TL hoặc `[cần MSC xác nhận: …]`; không câu kinh nghiệm, nhân vật, lời trích nào ngoài tư liệu.
- [ ] Có danh sách câu đã đối chiếu sự thật.
- [ ] Bản Google Docs và bản HTML cùng nội dung; ảnh trong Docs đủ và đúng vị trí; link Docs mở được.
- [ ] Không số liệu, dẫn chứng, trích dẫn nào thiếu nguồn.
- [ ] Bản Docs và HTML có khối «Tác giả · Bác sĩ rà soát · Ngày cập nhật · Nguồn tham khảo» khớp brief (YT-02); bài TT có dòng lưu ý cuối bài, không bán dịch vụ trong thân bài.
- [ ] 0 câu thuộc danh sách cấm YT-05 và Compass › Luật không làm, kể cả title, description, alt, anchor.
- [ ] Mọi ý chuyên môn có nguồn theo YT-02 hoặc mang nhãn «[cần bác sĩ MSC xác nhận: …]».
- [ ] Khi sửa sau QC hoặc người duyệt trả về: bản nộp có số phiên bản mới; mỗi lỗi trong danh sách đều có ghi cách đã sửa.
- [ ] Đủ mọi heading lấp khoảng trống của brief; có bảng đối chiếu «khoảng trống → đoạn đã lấp»; khoảng trống chưa lấp có lý do.
- [ ] Câu mở theo nỗi lo của người đọc; câu hỏi chính được trả lời trong 150 chữ đầu.
- [ ] Nguồn ghi bằng số chú thích; tên tổ chức trong câu không quá một lần mỗi H2; trang QC không có số hiệu quả của nghiên cứu ngoài.
- [ ] Thân bài không quá 5 chỗ «[cần … xác nhận]» và không chỗ nào ở câu trả lời chính; bài TT không quá 3.000 chữ hoặc có Cảnh báo.
- [ ] Không thẻ `<img>` cho ảnh chưa có; HTML không còn ghi chú nội bộ, chỗ giữ chỗ, thẻ trống; bản chữ và bản HTML cùng heading.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp. Bảng tự chấm chỉ để nộp kèm; chấm độc lập thuộc agent QC.

## Đầu ra

Link Google Docs `bai-<url-bai>` (kèm ảnh) và tệp `bai-<url-bai>.html` cùng nội dung, đính vào việc trên MSC Workflow. Kèm:

- Bảng tự chấm (Mã dòng · Kết quả · Phép đếm · Số chuẩn) và các cặp dòng Cảnh báo, Tư vấn.
- Khối «Văn tự nhiên»: số lỗi nặng lần soi cuối, từng lỗi nhẹ giữ lại kèm lý do, mã TL đã dùng theo từng H2, số câu mỗi đoạn; kết quả Gemini nếu có chạy.
- Bảng đối chiếu khoảng trống đối thủ: # · Khoảng trống · Heading · Đoạn đã lấp (trích 1 câu) · Lấp đủ / một phần / chưa (lý do).
- Danh sách câu đã đối chiếu sự thật, danh sách «cần MSC xác nhận» và «cần bác sĩ MSC xác nhận», đề xuất sửa brief nếu có, mục «Cần Leader SEO quyết» (gồm mọi Cảnh báo về số linh hoạt, người duyệt quyết giữ hay sửa).

Nộp Team SEO.

Bước kế tiếp: sang QC của luồng 05 (agent QC, skill `qc-content-chuyen-mon` và `qc-content-tieu-chuan`). QC trả danh sách lỗi thì sửa ở skill này; lỗi do brief thì chuyển agent Content. Qua QC và Team SEO duyệt thì sang `thuc-thi-internal-link` rồi `dang-bai-website`; bài luồng 07 sang Team SEO cập nhật trên website. Team SEO trả kèm lý do thì sửa đúng chỗ bị trả.
