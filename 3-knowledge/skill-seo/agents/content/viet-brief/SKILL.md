---
name: viet-brief
description: Viết brief (outline) cho từng bài SEO website của MSC theo quy trình 9 bước, từ Keyword Map, bộ LSI kèm số lần tối thiểu, Compass và tài liệu MSC đã cấp ở Knowledge, nộp file Google Docs và trang tính theo mẫu đính kèm. Dùng ở luồng 05 · Bài SEO website, bước dựng outline, trước khi giao bài cho agent Content.
---

# Viết brief bài viết

**Agent MSC:** Content · **Luồng:** 05 · Bài SEO website, bước dựng outline · **Người duyệt:** Team SEO · **Gốc:** SEODO 07-content/viet-brief · **Nguồn:** Outline Content (quy trình 9 bước) · Kỹ thuật viết bài · Văn tự nhiên
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Tham khảo:** [Tạo nội dung hữu ích, đáng tin cậy (Google)](https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=vi) · [AI optimization guide (Google)](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Search Intent (Ahrefs)](https://ahrefs.com/blog/search-intent/)

## Khi nào dùng

- Content Calendar tới lô bài. Mỗi bài một brief. Đây là bước đầu của luồng 05; Team SEO duyệt outline rồi mới sang viết bài.
- Không dùng để viết bài (skill `viet-bai`), không dùng để lập Keyword Map hay bộ LSI (skill `keyword-map`, `bo-lsi`).

## Đầu vào

- Danh sách bài của lô, Chiến lược Content (skill `chien-luoc-hub-spoke`), Content Calendar (skill `content-calendar`).
- Keyword Map: từ khoá chính, từ khoá phụ, URL đích, theo `../../../tieu-chuan/keyword-map.md`.
- Bộ LSI từng bài kèm số lần xuất hiện tối thiểu (skill `bo-lsi`).
- Cấu trúc silo và kế hoạch internal link (skill `cau-truc-silo`, `ke-hoach-internal-link`).
- Compass: khách hàng mục tiêu theo dịch vụ, nhận diện và giọng thương hiệu, Luật không làm, Bộ số chính thức, dịch vụ và bảng giá.
- Knowledge: tài liệu dịch vụ, mô tả dịch vụ, bác sĩ (tác giả, người rà chuyên môn), bài mẫu giọng, FAQ, ảnh được phép dùng, chân dung khách hàng.
- Truy vấn Search Console của URL ở Nexus khi URL đã có dữ liệu; chưa có thì ghi «chưa có trong Nexus».
- `../../../tieu-chuan/ky-thuat-viet-bai.md` và `../../../tieu-chuan/van-tu-nhien.md`.
- `../../../tieu-chuan/y-te.md` (YT-01, YT-02, YT-03, YT-05); cột «Loại trang (YT-01)» của Keyword Map.
- Biểu mẫu: theo mẫu đính kèm `../../../bieu-mau/1vwk04pGpO-1540877308.csv`; mẫu đã điền của một dự án `../../../bieu-mau/1frB2FS7wl-1795372818.csv`, chỉ xem cách điền, không chép nội dung.
- Phụ lục ngành của dự án tại `../../../nganh/<ngành>/viet-brief.md` nếu có (cách xếp: `../../../nganh/README.md`).

Thiếu đầu vào nào thì làm phần làm được, ghi «chưa có» ở mục thiếu, nêu thiếu gì và ai cấp (Keyword Map, LSI, silo: agent Chiến lược SEO, Leader SEO duyệt; tài liệu dịch vụ, bác sĩ, bài mẫu giọng: Team SEO xin bổ sung vào Knowledge). Không đoán, không tự điền. Bài không có từ khoá chính trong Keyword Map thì không viết brief cho bài đó.

## Cách làm

1. Đọc Compass › Luật không làm và Bộ số chính thức trước khi viết; nội dung y tế, giá, số liệu không có ở đó hoặc ở Knowledge thì ghi «[cần MSC xác nhận: …]», không tự viết.
2. **Loại trang (YT-01).** Gán một loại cho bài theo `../../../tieu-chuan/y-te.md` YT-01: TT, QC, BS hoặc CT. Lấy ở cột «Loại trang (YT-01)» của Keyword Map; chưa có thì agent gán, ghi lý do. Trang vừa thông tin vừa bán dịch vụ xếp QC. Ghi loại trang ở dòng đầu brief, vì cách viết, người rà và chỗ nhắc dịch vụ khác nhau theo loại. Bài TT không bán hàng trong thân bài; dịch vụ MSC chỉ ở phần cuối, dạng mời thăm khám (dùng ở bước 15). Trang QC chỉ dùng nội dung MSC đã xác nhận đủ điều kiện quảng cáo; chưa có thì ghi «[cần MSC xác nhận: nội dung quảng cáo]».
3. Đọc phụ lục ngành nếu có; chưa có thì làm theo skill này.
4. **Dò trang có sẵn trước.** Tìm trong sitemap và tìm `site:` website MSC theo từ khoá chính và 2–3 cách gọi khác. MSC đã có trang cùng ý định tìm kiếm thì không viết brief bài mới: ghi «viết lại trang có sẵn [URL]», chuyển sang luồng 07 · Cập nhật bài cũ, đưa vào «Cần Leader SEO quyết» kèm phương án viết lại toàn bài hay từng phần. Trang có sẵn đang có câu trái Compass › Luật không làm (hứa kết quả, tự xếp hạng, giá sai, tên khách) thì ghi từng câu kèm URL vào mục «Báo gỡ ngay», không chờ bài mới. Trang đích đang chuyển hướng (301) sang trang khác chủ đề thì ghi Cảnh báo cho Technical SEO.
   Lấy từ khoá, URL đích từ Keyword Map. Từ khoá chính đã có URL khác nhận thì không viết brief, ghi vào «Cần Leader SEO quyết», vì hai URL sẽ tranh nhau. URL đã có dữ liệu: lấy truy vấn thật ở Search Console (tab Queries, lọc theo trang) để chọn cách gọi đặt ở title, H1, alt, anchor.
5. **Search intent.** Xem 5–10 kết quả đầu; ghi loại nội dung, định dạng, góc tiếp cận chung của tiêu đề; kết luận một intent và câu «Người đọc cần làm được gì sau khi đọc» (PF-04), dùng câu này định phạm vi bài. Intent trái loại trang trong Keyword Map thì dựng theo intent thực tế, đưa vào «Cần Leader SEO quyết».
6. **SERP hiện có gì.** Ghi featured snippet (dạng, trang giữ), câu People Also Ask, khối video, ảnh. Có snippet thì chỉ định heading nhắm snippet và dạng trả lời khớp dạng đang hiện. Câu PAA hợp chủ đề gán vào heading hoặc FAQ.
7. **Đối thủ.** Mở thật 10 kết quả đầu. Mỗi đối thủ một dòng: URL · loại trang · các H2 (và H3 chính) · tư liệu dùng (bác sĩ, nguồn y khoa, bảng, ảnh, FAQ) · điểm mạnh · chỗ thiếu hoặc nói sai · ngày mở. Trang không mở được thì ghi lý do và lấy kết quả kế tiếp. Dàn bài không chỉ gộp heading top 10, vì diễn đạt lại nguồn khác là chất lượng thấp (PF-01).
8. **Khoảng trống đối thủ chưa có.** Từ bảng đối thủ, lập danh sách những gì người tìm kiếm cần mà các trang đứng đầu chưa có hoặc làm chưa tới. Ba loại khoảng trống:
   - Câu hỏi người tìm có (lấy từ chân dung khách và câu hay hỏi ở Compass, kịch bản tư vấn ở Knowledge, PAA, truy vấn Search Console) nhưng chưa trang nào trả lời đủ.
   - Góc chuyên môn hoặc tư liệu MSC có mà đối thủ không có (bác sĩ, dịch vụ, quy trình, bảng giá được phép nói ở Compass).
   - Dạng trình bày còn thiếu (bảng so sánh, danh sách việc cần làm, hộp dấu hiệu cần đi khám, ví dụ theo tình huống).
   Mỗi khoảng trống phải qua đủ 3 câu kiểm, thiếu một câu thì bỏ:
   (a) đã mở ít nhất 3 trang đứng đầu và không thấy ý đó, ghi URL và ngày mở;
   (b) ý đó trả lời một câu hỏi có thật của người đọc, ghi mã câu hỏi hoặc nguồn câu hỏi;
   (c) MSC có tư liệu ở Knowledge hoặc có nguồn đạt YT-02 để lấp; chưa có thì ghi «chờ tư liệu», đưa vào phiếu hỏi MSC ở bước 21.
   Tối đa 6 khoảng trống mỗi bài, xếp theo mức người đọc cần. Không tính là khoảng trống: khối tác giả, dòng lưu ý, số liệu có nguồn, đổi tên gọi bệnh, lịch sử tiêu chuẩn chẩn đoán, những ý người đọc không hỏi.
   Ghi bảng «Khoảng trống đối thủ chưa có»: # · Khoảng trống · Loại · Trang đã kiểm (URL, ngày) · Câu hỏi người đọc (mã) · Tư liệu, nguồn để lấp · Heading lấp (H2/H3 ở bước 11). Mỗi khoảng trống giữ lại phải có ít nhất một heading lấp; khoảng trống nào bỏ thì ghi lý do.
9. **Tư liệu.** Ghi «Giá trị riêng của bài»: bài có gì top 10 không có, lấy từ tài liệu MSC đã cấp ở Knowledge (dịch vụ, bác sĩ, FAQ, ảnh được phép dùng) và bảng khoảng trống ở bước 8. Gán mã TL cho mỗi H2 chính kèm cách dùng, theo `../../../tieu-chuan/van-tu-nhien.md` VTN-01. Chấm mức tư liệu: Đủ · Mỏng · Không có. Bài «Không có», và trang QC mức «Mỏng», đi qua cổng dừng ở bước 21.
10. **Luận điểm và dàn bài.** Ghi luận điểm theo VTN-02; chưa có căn cứ thì «cần bác sĩ MSC xác nhận», không tự nghĩ. Chọn một góc nhìn: kể ca thật (khi Knowledge cho phép dùng) · so sánh có khuyến nghị · phá hiểu lầm · theo tình huống · số liệu nội bộ · hỏi đáp bác sĩ. Chọn dạng dàn bài theo VTN-03; bài liền trước cùng cụm đã dùng thì đổi khi intent cho phép. Ghi «Khi nào lời khuyên không đúng» bằng một mã TL.
11. **Heading.** Dựng H1, H2, H3: 60–70% số H2 chứa từ khoá chính hoặc phụ, 80–90% số H3 chứa LSI (KT-05), đúng VTN-14. Ghi phép đếm % H2, % H3, H2 câu hỏi. Hai tỉ lệ là số linh hoạt: không số heading nào cho tỉ lệ đúng dải, hoặc đủ tỉ lệ thì heading gượng, thì không ép và không tự cho qua; ghi «Cảnh báo» (số đo, số chuẩn) và «Tư vấn» theo mục «Cách chấm» của `../../../tieu-chuan/ky-thuat-viet-bai.md`. Truy vấn con bổ trợ thì thêm heading (`../../../cam-nang/query-fan-out.md`, mục II). Bài vệ tinh chỉ đề xuất khi có mục đích riêng cho người đọc, không tách theo từng biến thể truy vấn, vì đó là scaled content abuse. Câu FAQ lấy từ FAQ ở Knowledge (câu người bệnh hay hỏi) hoặc truy vấn Search Console, ghi mã.
12. Cột Ghi chú mỗi H2: intent của phần, ý phải viết, mã TL; cột Tham Khảo: link.
13. **Meta.** Meta Title 55–65 ký tự, Meta Description 150–160 ký tự, một H1 chứa từ khoá chính; các ý còn lại theo KT-02, KT-03. Title theo góc ở bước 5 trừ khi giá trị riêng chọn góc khác. Ghi số ký tự; lệch thì Cảnh báo và Tư vấn. Dòng Sapo ghi «Mở bài bằng gì»: mã TL cho câu đầu (VTN-09). Câu mở lấy từ nỗi lo hoặc câu hay hỏi của đúng chân dung khách ở Compass › Khách hàng mục tiêu; không mở bằng thông số xét nghiệm, tiêu chuẩn kỹ thuật, tên hướng dẫn hay định nghĩa sách vở. Câu hỏi chính của intent phải được trả lời trong 150 chữ đầu. Sapo và câu đầu mỗi H2 tự tóm được ý, vì snippet thường lấy từ nội dung trang.
14. **LSI và từ ngữ.** Chép bộ LSI của bài, gán vào H3 hoặc phần, giữ số lần tối thiểu đã giao (KT-06). Bộ LSI dưới 40 từ thì trả agent Chiến lược SEO bổ sung; không tự nghĩ LSI, vì QC chấm theo đúng bộ này. Bộ dưới 40 từ đã có quyết định giữ của Leader SEO ở skill `bo-lsi` thì dùng, chép quyết định vào brief. Bộ LSI ghi «chưa có số» vì chưa có công cụ đo (Ahrefs, Semrush, Website Auditor): không trả về, không tự viết script đếm hay quy đổi; brief giao danh sách ý phải phủ, ghi «Không áp dụng số lần: chưa có công cụ» và một dòng Cảnh báo. Trong brief ghi NGUYÊN CỤM LSI (kèm số lần nếu có), không ghi số thứ tự kiểu «LSI #23», vì bước viết không nhận bảng LSI gốc. «Từ ngữ của bài»: từ chuyên môn, cách gọi người đọc theo giọng thương hiệu ở Compass; LSI trái cách nói của nghề thì ghi Cảnh báo và Tư vấn cho Leader SEO, không tự bỏ.
15. **Thông điệp.** Điều cần nhấn mạnh, nỗi lo của người bệnh, người đọc là ai và đã biết tới đâu, «Dịch vụ MSC xuất hiện ở đâu» (phần nhắc tự nhiên, chỗ không chèn), theo Compass › khách hàng mục tiêu theo dịch vụ và chân dung khách hàng ở Knowledge.
16. **Nguồn và người.** Chọn 3–4 nguồn uy tín, gán cho từng H2; số liệu MSC chưa có ghi «[cần MSC xác nhận: …]». Chủ đề sức khoẻ, tài chính, an toàn, pháp lý: ghi cờ YMYL đầu brief, bắt buộc bác sĩ MSC rà chuyên môn và nguồn chính thống. Ghi tác giả thật, bác sĩ rà chuyên môn lấy từ Knowledge (PF-07); chưa có thì «chưa có», không dựng tác giả ảo.
    Số liệu bài sẽ dùng ghi vào **bảng số liệu và nguồn**: STT · Số liệu hoặc khẳng định · Nguồn gốc (tổ chức, tên tài liệu đúng như thấy trên trang, URL) · Năm hoặc kỳ của số liệu · Cách đo (khi ảnh hưởng cách hiểu số) · Nguồn chép lại · H2 dùng · Ngày mở nguồn.
    - Chỉ ghi số đã mở nguồn và thấy đúng số đó. Số không kiểm được thì bỏ, không mang vào brief như một khẳng định yếu.
    - Nguồn gốc là nơi công bố số lần đầu (báo cáo, nghiên cứu, bộ dữ liệu, trang chính thức). Bài báo, bài blog nhắc lại số đó ghi ở cột «Nguồn chép lại», gán link nguồn gốc cho H2. Nhiều trang cùng chép một nghiên cứu chỉ tính là một nguồn, kể cả khi đếm 3–4 nguồn ở trên. Trang chép lại chỉ giữ khi có thêm phân tích riêng.
    - Không tự đặt tên tài liệu khi chưa thấy tên thật trên trang nguồn; chưa thấy thì ghi tên tổ chức và URL.
    - Số của MSC chưa có ở Compass › Bộ số chính thức hoặc Knowledge thì ghi «[cần MSC xác nhận: …]»; không lấy số nguồn ngoài thay cho số của MSC.
    (lấy từ skill blog-brief và tệp research-quality.md, synthesis-contract.md của bộ claude-blog, 25/11/2026)
17. **Nguồn y khoa và người rà (YT-02, YT-03).** Mỗi H2 có ý chuyên môn gán ít nhất một nguồn theo thứ tự ưu tiên YT-02: tài liệu MSC đã cấp ở Knowledge → hướng dẫn chuyên môn của Bộ Y tế, cơ quan y tế quốc gia, WHO → tạp chí y khoa có bình duyệt, sách giáo khoa y. Nguồn khác chỉ ghi làm bối cảnh, không làm căn cứ cho câu khẳng định y khoa. H2 chưa có nguồn đạt thì ghi «[cần bác sĩ MSC xác nhận: …]».
    - Bài TT bắt buộc có người rà chuyên môn là bác sĩ trong Knowledge, ghi chuyên khoa. Chưa có thì ghi «chưa có người rà» vào «Cần Leader SEO quyết», vì bài TT không được sang bước đăng khi chưa qua bác sĩ rà. Trang QC: bác sĩ rà phần mô tả dịch vụ, quy trình, chống chỉ định, thời gian hồi phục.
    - Brief ghi khối «Tác giả · Bác sĩ rà soát · Ngày cập nhật · Nguồn tham khảo» để agent viết đặt lên trang. Ngày rà, ngày cập nhật điền khi bác sĩ rà xong.
18. **URL.** 4–7 từ, chứa từ khoá chính, khớp Keyword Map (KT-12). URL trong Keyword Map ngoài 4–7 từ thì không tự đổi, ghi Cảnh báo và Tư vấn.
19. **Yêu cầu khác.** Số lượng từ, số chữ tối thiểu mỗi H2, quy tắc bôi đậm, yêu cầu ảnh: lấy từ Chiến lược Content. Không ghi thì nguồn chưa quy định; agent đặt mức theo bài top đầu SERP, đưa vào «Cần Leader SEO quyết». Số chữ chốt SAU khi chốt danh sách heading (đã gồm heading lấp khoảng trống), trước khi viết; trần 3.000 chữ cho bài TT, vượt thì tách ý thành bài vệ tinh có mục đích riêng hoặc bỏ bớt khoảng trống ít cần nhất. Brief khoá khi nộp duyệt: agent viết không sửa brief, mọi sửa sau đó ghi ngày giờ và lý do. Số chữ ghi riêng từng H2. H2 có lượng ý và tư liệu ít hơn mức tối thiểu thì không tự hạ số và không giao viết thêm cho đủ: ghi Cảnh báo và Tư vấn (PF-06). Bôi đậm theo KT-08. Ảnh lấy từ ảnh được phép dùng ở Knowledge: mã ảnh, vị trí, chú thích; phần chưa có ảnh thật ghi «[cần MSC xác nhận: ảnh …]», không thay ảnh minh hoạ chung.
20. Ghi internal link dự kiến (trang đích, anchor) theo skill `ke-hoach-internal-link`.
21. **Cổng dừng và phiếu hỏi MSC.** Đếm mọi chỗ bài sẽ phải ghi «[cần MSC xác nhận]» hoặc «[cần bác sĩ MSC xác nhận]». Không giao viết, chỉ nộp brief kèm phiếu hỏi, khi có một trong các điều sau:
    - chỗ trống rơi vào câu trả lời chính của intent (vd số mũi, quy trình một buổi, chăm sóc sau tiêm, chống chỉ định, cách đặt lịch, hotline);
    - tổng số chỗ trống trong thân bài quá 5;
    - mức tư liệu «Không có», hoặc trang QC mức «Mỏng».
    Phiếu hỏi MSC gom mọi câu cần hỏi vào một bảng, gửi một lần: # · Câu hỏi · Vì sao cần (H2 nào) · Ai trả lời (Marketing MSC / bác sĩ chuyên khoa nào / pháp chế) · Hạn đề xuất. Brief ghi rõ «Chờ MSC trả lời phiếu hỏi, chưa sang viết» ở dòng đầu và ở «Cần Leader SEO quyết».
22. **Soát theo lô.** Đặt khung H2 mọi brief trong lô cạnh nhau; hai brief cùng trình tự loại H2 thì đổi dạng dàn bài của một brief (PF-09).
23. **Bàn giao cho bước viết.** Bước viết chỉ nhận brief, không nhận kết quả nghiên cứu. Brief tự đủ: nguyên cụm từ khoá và LSI (kèm số lần nếu có), URL nội bộ đầy đủ, link nguồn y khoa đầy đủ cho từng H2, bảng khoảng trống kèm heading lấp, các lưu ý luật cần giữ. Phần bàn giao (từ khoá, loại trang, góc bài, khoảng trống, lưu ý luật) đặt ở ĐẦU brief; bảng đối thủ đặt cuối, mỗi đối thủ một dòng, vì kết quả quá dài có thể bị cắt khi chuyển bước.
24. Tạo file Google Docs của brief và điền trang tính theo mẫu đính kèm, đính cả hai vào việc trên MSC Workflow.

Chỗ lệch: Cẩm nang ghi H2 100% chứa từ khoá chính và để người làm outline tự lên LSI; theo Quy trình (60–70%, LSI ở skill `bo-lsi`). Cảnh báo theo nguồn ngoài (Google nói khác số nội bộ ở đâu): bảng cùng tên trong `../../../tieu-chuan/ky-thuat-viet-bai.md`; không dùng để đổi số. Chi tiết 9 bước: `../../../cam-nang/outline-content-quy-trinh-9-buoc.md`.

## Tiêu chuẩn đầu ra

- [ ] Mỗi bài một brief; từ khoá chính và URL khớp Keyword Map; không từ khoá chính nào ở hai brief.
- [ ] Có intent, 5–10 kết quả đã xem, câu «Người đọc cần làm được gì», «SERP hiện có gì».
- [ ] Đã dò trang có sẵn của MSC (sitemap, `site:`); trang cùng ý định đã có thì brief ghi «viết lại trang có sẵn», không tạo URL mới; câu trái luật trên trang cũ nằm ở «Báo gỡ ngay».
- [ ] Có bảng 10 đối thủ đã mở thật, mỗi đối thủ một dòng kèm ngày mở.
- [ ] Có bảng «Khoảng trống đối thủ chưa có» tối đa 6 mục; mỗi mục qua đủ 3 câu kiểm (đã mở ≥ 3 trang, có câu hỏi thật của người đọc, có tư liệu hoặc nguồn để lấp) và gắn ít nhất một heading lấp; mục bỏ có lý do.
- [ ] Có giá trị riêng, mức tư liệu; mỗi H2 chính có mã TL hoặc «[cần MSC xác nhận: …]».
- [ ] Có luận điểm, góc nhìn, dạng dàn bài, «Khi nào lời khuyên không đúng», «Mở bài bằng gì», hoặc ghi «chưa có»; câu mở lấy từ nỗi lo của chân dung khách, không mở bằng thông số kỹ thuật.
- [ ] Đúng một H1 chứa từ khoá chính; 60–70% số H2 chứa từ khoá chính hoặc phụ; 80–90% số H3 chứa LSI; có ghi phép đếm; heading đúng VTN-14.
- [ ] Meta Title 55–65 ký tự; Meta Description 150–160 ký tự; có ghi số ký tự; các ý còn lại của KT-02, KT-03 đạt.
- [ ] Có 40–80 LSI ghi nguyên cụm, mỗi LSI kèm số lần tối thiểu (hoặc «Không áp dụng số lần: chưa có công cụ» kèm Cảnh báo) và đã gán vào heading hoặc phần; không có chỗ ghi «LSI #số».
- [ ] URL 4–7 từ, chứa từ khoá chính.
- [ ] Mỗi câu FAQ có mã TL hoặc truy vấn; mỗi bài vệ tinh đề xuất có mục đích riêng.
- [ ] Có 3–4 nguồn gán theo H2; mỗi H2 có intent ở cột Ghi chú và ít nhất một link ở cột Tham Khảo.
- [ ] Có tác giả, bác sĩ rà chuyên môn hoặc «chưa có»; bài YMYL có cờ.
- [ ] Dòng đầu brief có loại trang YT-01 (TT, QC, BS, CT), khớp Keyword Map hoặc có lý do gán.
- [ ] Bài TT có người rà chuyên môn là bác sĩ trong Knowledge kèm chuyên khoa, hoặc «chưa có người rà» nằm ở «Cần Leader SEO quyết» (YT-03).
- [ ] Mỗi H2 có ý chuyên môn có nguồn theo thứ tự ưu tiên YT-02 hoặc «[cần bác sĩ MSC xác nhận: …]»; không câu khẳng định y khoa nào dựa vào nguồn chỉ làm bối cảnh.
- [ ] Brief có khối «Tác giả · Bác sĩ rà soát · Ngày cập nhật · Nguồn tham khảo».
- [ ] Trang tính đủ ba khối của mẫu đính kèm, đúng tên nhãn; có link Google Docs.
- [ ] Đủ bốn yêu cầu khác (số lượng từ, số chữ tối thiểu mỗi H2, bôi đậm, ảnh), mỗi yêu cầu ghi lấy từ đâu.
- [ ] Không số liệu, dẫn chứng nào thiếu nguồn.
- [ ] Có bảng số liệu và nguồn; mỗi số có nguồn gốc, năm, H2 dùng, ngày mở; nguồn chép lại đã gộp về nguồn gốc.
- [ ] Không hai brief trong lô cùng trình tự loại H2.
- [ ] Đã đếm chỗ «[cần … xác nhận]»; nếu rơi vào câu trả lời chính, quá 5 chỗ, hoặc tư liệu «Không có» / trang QC «Mỏng» thì có phiếu hỏi MSC và dòng «Chờ MSC trả lời phiếu hỏi, chưa sang viết».
- [ ] Số chữ chốt sau danh sách heading; bài TT không quá 3.000 chữ hoặc có Cảnh báo và phương án tách.
- [ ] Phần bàn giao nằm đầu brief; brief tự đủ cho bước viết (nguyên cụm LSI, URL, link nguồn, khoảng trống, lưu ý luật).
- [ ] KT-01, KT-02, KT-03, KT-05, KT-12 đạt ngay ở mức brief.
- [ ] Số linh hoạt nào lệch (tỉ lệ H2, H3, số ký tự meta, số LSI, số từ URL, số chữ) đều có dòng «Cảnh báo» kèm số đo, số chuẩn và dòng «Tư vấn», nằm ở «Cần Leader SEO quyết»; không dòng nào ghi «lệch nhưng đạt», không chỗ nào ép cho đủ số.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Mỗi bài một file Google Docs `brief-<url-bai>` và một trang tính theo mẫu đính kèm, tải về được dạng .xlsx, đính vào việc trên MSC Workflow:

- **Khối từ khoá:** Từ khóa SEO · Volume; bên dưới Từ khóa phụ/ LSI · Volume · Phân nhóm.
- **Khối Brief,** mỗi dòng một nhãn kèm nội dung: Title (Tiêu đề) · Meta Description (Mô tả) · URL · Số lượng từ · < Heading 1 > · Sapo · < Heading 2 > · < Heading 3 >.
- **Ghi chú · Tham Khảo** theo từng dòng heading.
- **Mục bổ sung, cần Leader SEO xác nhận:** intent và người đọc cần làm được gì · SERP hiện có gì · bảng 10 đối thủ · khoảng trống đối thủ chưa có (kèm heading lấp) · phiếu hỏi MSC · báo gỡ ngay · giá trị riêng, tư liệu theo H2, mức tư liệu · luận điểm, góc nhìn, dạng dàn bài · khi nào lời khuyên không đúng · từ ngữ của bài · thông điệp, dịch vụ MSC xuất hiện ở đâu · loại trang (YT-01) · tác giả, bác sĩ rà chuyên môn, cờ YMYL · khối «Tác giả · Bác sĩ rà soát · Ngày cập nhật · Nguồn tham khảo» · bảng số liệu và nguồn · internal link dự kiến · cần MSC xác nhận · số lần tối thiểu của LSI · đề xuất bài vệ tinh · Cảnh báo và Tư vấn · Cần Leader SEO quyết.

«Cần Leader SEO quyết» luôn có dòng về mức chi tiết brief: agent dựng đủ H1–H3 vì agent viết làm theo checklist; phương án khác là chỉ chốt H2.

Nộp Team SEO duyệt outline trên MSC Workflow.

Bước kế tiếp: sang bước viết bài của luồng 05 (agent Content, skill `viet-bai`). Team SEO trả kèm lý do thì sửa đúng chỗ bị trả.
