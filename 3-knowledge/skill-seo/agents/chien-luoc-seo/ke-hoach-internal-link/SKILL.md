---
name: ke-hoach-internal-link
description: Lập kế hoạch internal link chi tiết theo từng tầng cấu trúc silo cho website MSC, kèm bảng link URL nguồn → URL đích, bảng anchor và bảng chấm 4 tiêu chuẩn vàng (Relevance, Traffic, Clickable, Backlink Support), nộp tệp .xlsx. Dùng khi dựng chiến lược lần đầu, sau khi có cấu trúc silo; kế hoạch này là căn cứ chèn link khi đăng bài.
---

# Kế hoạch internal link

**Agent MSC:** Chiến lược SEO · **Luồng:** lần đầu dựng chiến lược; cập nhật khi Keyword Map đổi · **Người duyệt:** Leader SEO · **Gốc:** SEODO Chiến lược SEO/ke-hoach-internal-link
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Nguồn:** Cấu trúc Silo / Topic Cluster & Internal Link (Phần 3) · Quy trình v6.2
**Tham khảo:** [Liên kết để Google thu thập được (Google)](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) · [Báo cáo Links (Search Console)](https://support.google.com/webmasters/answer/9049606) · [Internal Links for SEO (Ahrefs)](https://ahrefs.com/blog/internal-links-for-seo/)

## Khi nào dùng

- Lần đầu dựng chiến lược SEO: ngày 7 → ngày 15 kể từ ngày bắt đầu đợt SEO, sau khi có bảng cấu trúc silo. Bảng gốc xếp việc này sau Keyword Map, Quy trình đặt cùng bước silo: bảng link chi tiết và bảng anchor bổ sung khi có Keyword Map.
- Keyword Map đổi (thêm dòng, đổi URL đích): cập nhật bảng anchor và bảng link chi tiết cho các dòng đổi.
- Không dùng để chèn link vào bài: việc đó thuộc skill `thuc-thi-internal-link`.

## Đầu vào

- Bảng cấu trúc silo (skill `cau-truc-silo`).
- Keyword Map, để lấy anchor từ khoá cho từng URL đích (skill `keyword-map`). Chưa có thì làm bảng luật theo tầng và bảng 4 tiêu chuẩn vàng, hai bảng còn lại ghi «chưa có».
- Traffic theo trang từ GA4 hoặc GSC (đọc ở Nexus), chỉ số UR/PA theo trang từ công cụ backlink (Team SEO cấp). Chưa có công cụ backlink thì dùng báo cáo Links của Search Console.
- Tiêu chuẩn `../../../tieu-chuan/tu-khoa-cau-truc-theo-google.md`, mục 9, 10, 11.
- Biểu mẫu: [file internal link](https://docs.google.com/spreadsheets/d/1BtmddGH0ng_FKBcNyJIBcpyaylR88ZZDMtZdR5Kywp0/edit?gid=111485126#gid=111485126), chưa đọc được biểu mẫu (lỗi 400), cột theo đề xuất. Tab mẫu chung cùng tệp, theo mẫu đính kèm `../../../bieu-mau/1BtmddGH0n-1880750644.csv`, có cột «Nguyên tắc» theo tầng.

Thiếu đầu vào nào thì làm phần làm được, ghi «chưa có» ở phần thiếu, nêu thiếu gì và ai cấp; không đoán, không tự điền. Chỉ dừng khi không làm được phần nào. Trang mới hoặc Nexus chưa có số thì ghi «chưa có số» ở Traffic và Backlink Support, kèm thời điểm lấy lại số.

## Cách làm

Chi tiết: `../../../cam-nang/cau-truc-silo-topic-cluster-internal-link.md`, Phần 3 mục 2.2–2.7.

1. Xếp mọi trang vào tầng silo và nhóm content: trang giới thiệu, Money Page (trang dịch vụ), Big Content, Small Content, content social và toàn ngành.
2. Lập luật link cho từng tầng:
   - Level 0 trỏ xuống các trang Level 1.
   - Level 1 trỏ xuống Level 2 và bài Big Content quan trọng nhất.
   - Level 2, Level 3 và mọi bài vệ tinh bắt buộc có ít nhất 1 link trỏ ngược về danh mục cha hoặc Money Page, anchor từ khoá, vì link này báo cho Google trang nào quan trọng nhất của cụm.
   - Trang cùng cấp trong cùng silo trỏ ngang cho nhau.
   - Content social, viral, toàn ngành chỉ trỏ cho nhau hoặc về Trang chủ.
3. Không lập luật nào cho link sang silo khác. Ngoại lệ (bài combo, bài so sánh) ghi từng cái kèm lý do.
4. Điền cột «Nguyên tắc» của tab mẫu chung cho từng tầng của mẫu: loại link, số link, đích. Số link theo dòng mẫu của tầng; chỗ mẫu khác Cẩm nang mục 2.7 thì theo Cẩm nang, ghi vào «Cần Leader SEO quyết».
5. Lập bảng anchor: mỗi URL đích một anchor chính là từ khoá chính trong Keyword Map, kèm biến thể. Một anchor chính chỉ trỏ một URL, vì anchor chính nằm ở URL khác là nguyên nhân Google chọn sai URL. Mỗi anchor đạt ba tiêu chí và phép thử đọc riêng ở tiêu chuẩn mục 9; anchor gọn, đúng trang đích cũng là điều kiện để Google chọn sitelink.
6. Lập bảng link chi tiết cho từng URL trong Keyword Map: URL nguồn → URL đích, anchor text, vị trí chèn; bài chưa đăng dùng URL dự kiến. Chọn URL nguồn theo tiêu chuẩn mục 10: trang cùng silo đã nhắc tới từ khoá của URL đích, traffic cao chọn trước. Mọi link trỏ thẳng URL canonical cuối cùng, không trỏ URL sẽ 301 hay biến thể tham số, vì link nhất quán báo cho Google URL nào là bản chính. `thuc-thi-internal-link` chèn theo bảng này.
7. Ghi vị trí link trong bài theo mục 2.7: link về Trang chủ ở cuối bài; link về Money Page ở đoạn đầu, anchor từ khoá; dưới Sapo 2–3 link và trên Kết bài 2–5 link sang bài cùng tầng, dạng title; link lặp về cùng một trang thì từ lần hai thêm `#`. Cột «Vị trí chèn» ghi câu chứa link; không đặt nhiều link sát nhau trong một câu, vì từng link mất ngữ cảnh.
8. Chấm 4 tiêu chuẩn vàng cho từng tầng (mục 2.5): Relevance, nguồn và đích cùng silo, anchor mô tả đúng trang đích; Traffic, trang traffic cao nhất làm trang nguồn; Clickable, vị trí đặt, hình thức nổi bật, cách theo dõi click, link ảnh (nút, banner) ghi chữ alt vì alt đóng vai anchor; Backlink Support, trang UR/PA cao hoặc nhiều tên miền trỏ về nhất làm trang nguồn. Nguồn số theo tiêu chuẩn mục 10. Số trang nguồn Backlink Support nguồn chưa quy định: agent lấy 10 trang đầu theo gợi ý của Semrush, đưa vào «Cần Leader SEO quyết».
9. Chia ba giai đoạn theo mục 2.6: giai đoạn 1 hoàn thiện từng silo một, dùng anchor kết hợp từ khoá + title; giai đoạn 2 khi website có traffic ổn định, rà trang traffic cao tối thiểu 2 tuần/lần, mỗi lần kiểm năm lỗi link nội bộ từ bản crawl (tiêu chuẩn mục 11); giai đoạn 3 tối ưu chuyển đổi theo sự kiện chính đã kiểm ở `kiem-ga4-chuyen-doi`. Thứ tự silo nguồn chưa quy định: agent xếp silo chứa từ khoá ưu tiên lên trước, đưa vào «Cần Leader SEO quyết».

## Tiêu chuẩn đầu ra

- [ ] Có luật link cho từng tầng Level 0, 1, 2, 3 và cho vùng cách ly.
- [ ] Mỗi trang Level 2, Level 3 và mỗi bài vệ tinh có ít nhất 1 link về danh mục cha hoặc Money Page.
- [ ] 0 luật cho link sang silo khác; mỗi ngoại lệ có lý do.
- [ ] Content social, viral, toàn ngành chỉ trỏ cho nhau hoặc về Trang chủ.
- [ ] Mỗi anchor chính trỏ đúng một URL đích và khớp từ khoá chính trong Keyword Map.
- [ ] Mỗi dòng bảng link chi tiết đủ URL nguồn, URL đích, anchor text, vị trí chèn có câu chứa link; cả hai URL có trong Keyword Map.
- [ ] 100% URL trong Keyword Map có ít nhất 1 link nội bộ trỏ tới từ một trang khác.
- [ ] 0 link trỏ tới URL sẽ 301 hoặc biến thể tham số của URL đích.
- [ ] Cột «Nguyên tắc» của tab mẫu chung đã điền cho mọi tầng có trang.
- [ ] Vị trí link đúng mục 2.7: 2–3 link dưới Sapo, 2–5 link trên Kết bài, link về Trang chủ ở cuối bài.
- [ ] Relevance: 100% cặp nguồn, đích cùng silo; mỗi anchor đọc riêng vẫn hiểu trang đích; 0 anchor quá chung («bấm vào đây», «xem thêm»), quá dài hoặc nhồi từ khoá.
- [ ] Traffic: có danh sách trang nguồn kèm số traffic từ công cụ, hoặc «chưa có số» kèm thời điểm lấy lại.
- [ ] Clickable: mỗi loại link có vị trí đặt, hình thức hiển thị và cách theo dõi click; link ảnh có chữ alt.
- [ ] Backlink Support: có danh sách trang nguồn kèm UR/PA hoặc số tên miền trỏ về từ công cụ, hoặc số từ báo cáo Links, hoặc «chưa có số» kèm thời điểm lấy lại.
- [ ] Kế hoạch chia đủ 3 giai đoạn; giai đoạn 2 ghi nhịp rà tối thiểu 2 tuần/lần và năm lỗi cần rà.
- [ ] Lần đầu: nộp trong khoảng ngày 7 → ngày 15 kể từ ngày bắt đầu đợt SEO; lần cập nhật: nộp đúng hạn của việc.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Kết quả bước trên việc ở MSC Workflow, kèm tệp `ke-hoach-internal-link_<ten-mien>_v<n>.xlsx` (hoặc Google Sheets cùng tên), mỗi bảng một trang tính (cột theo đề xuất, vì chưa đọc được biểu mẫu):

- **Luật theo tầng:** Tầng nguồn · Tầng đích · Hướng · Bắt buộc · Loại anchor · Vị trí trong bài · Giai đoạn.
- **Link chi tiết:** URL nguồn · URL đích · Anchor text (link ảnh: chữ alt) · Vị trí chèn (câu chứa link).
- **Anchor:** URL đích · Anchor chính · Biến thể.
- **4 tiêu chuẩn vàng:** Tiêu chuẩn · Tầng áp dụng · Trang nguồn · Số liệu · Nguồn số.

Cuối tệp có mục «Cần Leader SEO quyết»: từng điểm agent đã tự chọn, phương án đã chọn và lý do.

Nộp Leader SEO.

- **Bước kế tiếp:** kế hoạch là căn cứ cho agent Content (skill `viet-brief`), `thuc-thi-internal-link` và `dang-bai-website` trong luồng 05. Chèn link vào bài do Team SEO làm.
- Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả. Chỗ bị trả do silo thì sửa ở `cau-truc-silo` trước.
