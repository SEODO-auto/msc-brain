---
name: xu-ly-cannibalization
description: Xác nhận từ khoá lệch URL, gắn nhãn ca trùng nội dung, xếp vào một trong bốn dạng lệch, đề xuất bước sửa theo chi phí tăng dần, đo lại sau 2–4 tuần, leo thang sau tối đa 2 vòng. Dùng khi `doc-tin-hieu-b0` hoặc `nghiem-thu-bo-content` ghi nhận từ khoá lệch URL, trượt test brand hoặc vi phạm điều kiện chặn cứng.
---

# Xử lý cannibalization

**Agent MSC:** Technical SEO · **Luồng:** hằng tháng, sau `doc-tin-hieu-b0` hoặc `nghiem-thu-bo-content`; việc sửa bài đi qua luồng 07 · Cập nhật bài cũ · **Người duyệt:** Leader SEO · **Gốc:** SEODO Technical SEO/xu-ly-cannibalization
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Nguồn:** Hướng dẫn Offpage & Link Building — mục 7.4, 7.6 · Quy trình v6.2
**Tham khảo:** [What is canonicalization](https://developers.google.com/search/docs/crawling-indexing/canonicalization) · [Specify a canonical URL](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) · [Redirects](https://developers.google.com/search/docs/crawling-indexing/301-redirects)

## Khi nào dùng

- `doc-tin-hieu-b0` hoặc `nghiem-thu-bo-content` ghi nhận từ khoá nhận sai URL, trượt test [từ khoá + brand], hoặc có ≥ 2 URL cùng nhận trên 10% impression.
- Chạy lại ở mốc đo lại của mỗi vòng.
- Không dùng cho từ khoá không lên TOP 100: dùng `nghiem-thu-bo-content`.

## Đầu vào

- Bảng tín hiệu B.0: từ khoá lệch URL, URL Google đang chọn, tỉ lệ impression từng URL, kết quả test brand, nhãn «cùng hiện / thay phiên / thoáng qua», «Cảnh báo» và «Tư vấn» đã ghi.
- Kết quả URL Inspection của các URL liên quan.
- Keyword Map bản mới nhất và nhật ký thay đổi (`../../../tieu-chuan/keyword-map.md` mục 5).
- Title, H1, meta description đang live và internal link có anchor chứa từ khoá chính của các URL liên quan.
- SERP top 10 của từ khoá; phiếu vòng trước.

Thiếu đầu vào nào thì làm phần làm được, ghi «chưa có» cho phần thiếu, nêu rõ thiếu gì và ai cấp (số liệu GSC: Nexus; bản crawl internal link: Team SEO). Chưa chạy đủ hai phép đo thì chưa kết luận, không đoán. Chưa có kết quả URL Inspection thì ghi «chưa có nhãn».

## Cách làm

1. Chạy đủ hai phép đo theo `../../../tieu-chuan/nguong-b0.md` mục 3, 4: GSC (≥ 2 URL cùng nhận trên 10% impression, hoặc URL nhận impression khác URL đích) và test brand (URL trả về khác URL đích), chạy đúng điều kiện ghi trong tệp ngưỡng. Một phép đo ra lệch là đủ xác nhận. Chạy kèm URL Inspection (canonical khai báo, canonical Google chọn) để gắn nhãn; URL Inspection không thay hai phép đo.
2. Gắn nhãn trước khi xếp dạng, theo `../../../tieu-chuan/tin-hieu-theo-google.md` (dưới đây gọi là tệp Google) mục 3 và 9. Google-selected canonical của URL này là URL kia: nhãn «trùng nội dung», sửa bằng canonical hoặc 301, Keyword Map ghi loại «Trùng nội dung (canonical)». Ca vi phạm có nhãn «cùng hiện» hoặc «thoáng qua», và ca chỉ lệch ở test brand: vẫn là lệch đã xác nhận, vẫn đi tiếp bước 3 và áp ba việc cấm. Ghi «Cảnh báo» (nhãn, số đo, nguồn ngoài nói gì theo tệp ngưỡng mục 12) và «Tư vấn» cho Leader SEO: nên theo dõi hay xử lý, vì sao. Leader SEO quyết «theo dõi» thì dừng bước sửa của từ khoá đó.
3. Xếp từ khoá vào một trong bốn dạng lệch theo dấu hiệu:
   - Hai bài cùng cụm tranh nhau: cùng intent, thứ hạng đổi chỗ nhau theo tuần.
   - Trang chủ hoặc trang danh mục nuốt trang dịch vụ.
   - Bài blog nuốt landing page thương mại (trang dịch vụ).
   - Google chọn URL khác và chọn hợp lý hơn: URL đó khớp intent tốt hơn URL mình định.

   Phương án của từng dạng: `../../../cam-nang/huong-dan-offpage-link-building.md` mục 7.4.
4. Dạng thứ tư: đề xuất đổi Keyword Map theo Google, ghi loại «Thay đổi chủ đích», không ghi là lỗi.
5. Ba dạng còn lại đi theo thứ tự chi phí tăng dần: (1) chỉnh title, H1, meta description để tách intent; (2) sửa internal link, dồn anchor chính và đích của link về URL đích; (3) gộp bài và 301 URL yếu về URL đích; (4) phân lại từ khoá trong Keyword Map. Tiêu chí của (1), (2): tệp Google mục 11. Ca hai bài cùng intent mà một bài yếu hẳn: Semrush khuyên phân biệt hai trang khi cả hai phải tồn tại, Ahrefs ưu tiên gộp và redirect. Vẫn đi theo thứ tự trên, ghi đề xuất «đi thẳng tới gộp» kèm bảng so hai URL vào «Cần Leader SEO quyết».
6. Mỗi vòng chỉ đề xuất một bước: bước rẻ nhất chưa làm mà phương án của dạng lệch có nêu. Làm nhiều bước cùng lúc thì không biết bước nào có tác dụng.
7. Trước khi đề xuất gộp, lập bảng so hai URL (tệp Google mục 10). URL sắp bỏ mạnh hơn URL đích: đề xuất đổi Keyword Map. URL sắp bỏ còn click từ truy vấn riêng: không gộp, vì gộp là mất traffic đó.
8. Ghi đề xuất tới mức làm được ngay: title cũ và mới, anchor nào gỡ ở trang nào, URL nào 301 về đâu, người làm. Đề xuất gộp ghi đủ việc ở `../../../tieu-chuan/thuc-thi-onsite.md`, mục «Đổi URL và chuyển trang», và ba dòng kiểm sau gộp. Agent không sửa website: soạn sẵn từng thay đổi kèm cách kiểm và cách hoàn tác. Sau khi Leader SEO duyệt, Team SEO sửa title, H1, meta, internal link qua luồng 07; Quản trị website MSC đặt 301 và gộp URL qua `ticket-dev`. Người làm báo xong thì agent kiểm lại live.
9. Ghi ba việc cấm tới khi đo lại đạt: không chạy user search vào từ khoá đó; không đẩy link ngoài link nền; không viết thêm bài mới vào cụm.
10. Sửa xong và agent kiểm live đạt thì Team SEO bấm Request indexing một lần cho mỗi URL đã sửa (`../../../tieu-chuan/do-luong.md` mục 9); agent ghi ngày vào phiếu. Đặt ngày đo lại trong 2–4 tuần kể từ ngày sửa xong, đo bằng hai phép đo ở bước 1.
11. Lặp tối đa 2 vòng. Hết vòng 2 vẫn lệch thì lập hồ sơ leo thang bốn thứ theo `../../../tieu-chuan/nguong-b0.md` mục 8, nộp Leader SEO.
12. Đổi Keyword Map đi qua nhật ký thay đổi, đưa vào «Cần Leader SEO quyết».

## Tiêu chuẩn đầu ra

- [ ] Mỗi từ khoá có đủ kết quả hai phép đo kèm số liệu và ngày đo; test brand ghi điều kiện chạy.
- [ ] Ca «cùng hiện», «thoáng qua» và ca chỉ lệch ở test brand vẫn ghi lệch đã xác nhận, có «Cảnh báo» kèm số đo và «Tư vấn» trong «Cần Leader SEO quyết».
- [ ] Mỗi từ khoá có kết quả URL Inspection và thuộc đúng một trong bốn dạng lệch, hoặc nhãn «trùng nội dung», kèm dấu hiệu đã thấy.
- [ ] Mỗi vòng chỉ có một bước sửa cho mỗi từ khoá, đi theo thứ tự chi phí tăng dần.
- [ ] Mỗi đề xuất ghi URL, thay đổi cụ thể, người làm, cách kiểm và cách hoàn tác.
- [ ] Đề xuất gộp có bảng so hai URL, truy vấn riêng của URL sắp bỏ và ba dòng kiểm sau gộp.
- [ ] Không đề xuất canonical, noindex hay «giảm tối ưu» cho ca hai bài cùng intent (tệp Google mục 9).
- [ ] Ngày đo lại nằm trong 2–4 tuần sau ngày sửa xong; phiếu có ngày Request indexing.
- [ ] Không từ khoá nào có vòng thứ ba; hết vòng 2 thì có hồ sơ leo thang đủ bốn thứ.
- [ ] Phiếu ghi đủ ba việc cấm trong lúc chưa sửa xong.
- [ ] Thay đổi Keyword Map có dòng nhật ký đúng `../../../tieu-chuan/keyword-map.md` mục 5.
- [ ] Agent không tự sửa website; mỗi bước đã sửa có kết quả agent kiểm lại live.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

«Phiếu xử lý cannibalization», nộp là kết quả bước trong việc trên MSC Workflow, kèm Google Sheets nếu cần; mỗi từ khoá một dòng: Từ khoá · URL đích · URL Google đang chọn · Hai phép đo (GSC · test brand kèm điều kiện chạy) · URL Inspection, Google-selected canonical · Nhãn · Dạng lệch · Cảnh báo · Vòng · Bước sửa · Người làm · Ngày Leader SEO duyệt · Ngày sửa xong · Kết quả agent kiểm live · Ngày Request indexing · Ngày đo lại · Kết quả đo lại.

Cuối phiếu có mục «Cần Leader SEO quyết»: các bước sửa chờ duyệt, từng «Cảnh báo» kèm «Tư vấn» nên theo dõi hay xử lý, ca đề xuất đi thẳng tới gộp, ca không gộp, thay đổi Keyword Map, hồ sơ leo thang, kèm phương án agent đã chọn.

Nộp Leader SEO. Bước kế tiếp: bước sửa đã duyệt chuyển Team SEO (luồng 07) hoặc `ticket-dev` (Quản trị website MSC). Ở mốc đo lại, cả hai phép đo trả đúng URL đích thì từ khoá quay lại `doc-tin-hieu-b0` kỳ kế tiếp; còn lệch thì làm bước sửa kế tiếp ở vòng 2 (bước 5); hết vòng 2 thì nộp hồ sơ leo thang, đề xuất dừng đổ nguồn lực vào cụm. Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả.
