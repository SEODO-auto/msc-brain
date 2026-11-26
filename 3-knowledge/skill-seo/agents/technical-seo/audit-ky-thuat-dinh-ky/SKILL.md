---
name: audit-ky-thuat-dinh-ky
description: Crawl lại website MSC theo định kỳ, so với lần crawl trước để tìm lỗi mới, hồi quy và thay đổi nằm ngoài nhật ký SEO. Là bước quét của luồng 06 · Technical SEO hằng tuần; mỗi tháng một lần sàng lọc và mỗi quý một lần audit đầy đủ 26 hạng mục, chấm riêng 5 hạng mục bổ sung theo Google và CS1–CS3.
---

# Audit kỹ thuật định kỳ

**Agent MSC:** Technical SEO · **Luồng:** 06 · Technical SEO hằng tuần (bước quét), tháng sàng lọc, quý đầy đủ · **Người duyệt:** Leader SEO · **Gốc:** SEODO Technical SEO/audit-ky-thuat-dinh-ky
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Nguồn:** Hướng dẫn Technical (Onsite) · Tiêu chuẩn Technical
**Tham khảo:** [Page indexing report (Search Console)](https://support.google.com/webmasters/answer/7440203?hl=en) · [Core Web Vitals report (Search Console)](https://support.google.com/webmasters/answer/9205520?hl=en) · [Debugging drops in Google Search traffic (Google Search Central)](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)

## Khi nào dùng

- Website đã có audit lần đầu (`audit-technical`) và đã qua lần crawl lại đầu tiên (`crawl-lai-onsite`). Mỗi tháng chạy một lần sàng lọc; mỗi quý chạy một lần audit đầy đủ.
- Không dùng cho audit lần đầu (skill `audit-technical`), kiểm việc sửa onsite (skill `crawl-lai-onsite`) hay audit schema và entity (skill `audit-entity` của agent Entity).

## Đầu vào

- Tệp crawl gốc, cấu hình crawl và báo cáo của lần gần nhất: `audit-technical`, `crawl-lai-onsite` hoặc kỳ định kỳ trước.
- Nhật ký việc đã làm trên website trong kỳ: danh sách việc sửa của `ticket-dev` kèm ngày người làm báo xong, danh sách bài đã đăng (luồng 05, 07).
- Quyền GSC, công cụ crawl, PageSpeed Insights; kỳ quý thêm quyền đọc log máy chủ nếu có (Quản trị website MSC cấp hoặc tải giúp).
- Tệp tiêu chuẩn: `../../../tieu-chuan/technical.md`.
- Biểu mẫu audit và onsite: theo mẫu đính kèm `../../../bieu-mau/1F5IAhk9MB.csv`.

Thiếu đầu vào nào thì làm phần làm được, đánh dấu «chưa có» cho phần thiếu, ghi thiếu gì và ai cấp. Chỉ dừng khi không làm được phần nào. Không đoán, không tự điền. Riêng thiếu lần crawl trước thì xử lý theo bước 9.

## Cách làm

1. Xác định loại kỳ: tháng sàng lọc hay quý đầy đủ, và lần crawl dùng để so.
2. Crawl toàn site bằng đúng cấu hình của lần trước, vì khác cấu hình thì chênh lệch không còn phản ánh thay đổi của website. Site chặn bot: xử lý như bước 3 của `audit-technical`.
3. So hai lần crawl, lập bảng chênh lệch: URL mới, URL mất, đổi mã trạng thái, redirect mới, thay đổi ở Title, H1, Meta Description, canonical, meta robots, `robots.txt`, sitemap, điểm PageSpeed và thời gian tải, bốn số đếm link nội bộ. Kiểm từng redirect đã đặt theo `ticket-dev` còn chạy không, vì đổi plugin hay hosting thường làm mất redirect.
4. Lập bảng theo dõi Search Console (bảy báo cáo, kết quả Validate fix của kỳ trước) theo mục «Báo cáo Search Console theo dõi mỗi kỳ» của tệp tiêu chuẩn. Mục 22 chấm lại theo ba số nội bộ (≤ 3 giây, Desktop ≥ 90, Mobile ≥ 70); điểm sát ngưỡng thì đo lại và ghi mọi lần đo, vì điểm lab đổi giữa các lần chạy. Số thực địa (LCP, INP, CLS) ghi bên cạnh; chưa ở mức Tốt thì ghi Cảnh báo kèm Tư vấn. Mỗi kỳ chấm lại CS1–CS3 (Crawl stats) theo mục «Chuẩn Crawl stats của SEODO», ghi số kỳ trước và kỳ này; JavaScript tăng hoặc HTML tụt dưới 60% thì ghi vào danh sách hồi quy.
5. Chấm theo bảng 26 hạng mục của tệp tiêu chuẩn; Đạt hay Không đạt theo ô «Điều kiện đạt», cảnh báo theo nguồn ngoài ghi bên cạnh như `audit-technical`.
   - Kỳ quý: chấm đủ 26 hạng mục như `audit-technical`, chấm riêng 5 hạng mục bổ sung; thêm log máy chủ và Crawl stats khi đủ điều kiện nêu trong tệp tiêu chuẩn.
   - Kỳ tháng: nguồn không nêu phạm vi sàng lọc. Skill này hiểu sàng lọc là chấm lại các hạng mục có URL nằm trong bảng chênh lệch, cộng mục 23 theo bảy báo cáo ở bước 4. Đưa cách hiểu này vào «Cần Leader SEO quyết».
6. Phân loại nguồn gốc từng thay đổi bằng cách đối chiếu nhật ký:
   - **Theo việc SEO:** khớp một việc của `ticket-dev` hoặc một bài đã đăng.
   - **Ngoài nhật ký SEO:** không khớp nhật ký nào và Quản trị website MSC đã xác nhận là thay đổi do MSC làm (đổi plugin, theme, hosting, team khác sửa trang).
   - **Nghi bị xâm nhập:** URL mới không khớp nhật ký, Quản trị website MSC không nhận, và báo cáo Security issues có mục hoặc trang có dấu hiệu bị chèn (trang lạ, link hay chữ lạ, chuyển hướng lạ). Không mở trang nghi nhiễm bằng trình duyệt; dùng URL Inspection hoặc lệnh tải. Báo Leader SEO ngay.
   - **Chưa rõ:** không khớp nhật ký, chưa có xác nhận, đã loại ca nghi bị xâm nhập; hỏi Quản trị website MSC.
7. Mỗi thay đổi ngoài nhật ký SEO ghi: URL, giá trị trước, giá trị sau, ngày phát hiện, hạng mục bị ảnh hưởng, cấp P0 / P1 / P2, để Leader SEO biết lỗi đến từ đâu và báo đúng người.
8. Hạng mục kỳ trước Đạt, kỳ này Không đạt thì ghi vào danh sách «hồi quy». Hồi quy cấp P0 báo Leader SEO ngay, không chờ nộp báo cáo. Traffic hoặc số URL đã index giảm thì tách nguyên nhân theo cùng mục với bước 4 trước khi ghi là hồi quy kỹ thuật.
9. Không có lần crawl trước (mất tệp, đổi công cụ): chạy audit đầy đủ, ghi «kỳ gốc, không có dữ liệu so sánh». Không dựng lại chênh lệch từ trí nhớ hay từ báo cáo tổng hợp; thay đổi tìm được qua GSC hoặc lịch sử chỉnh sửa của CMS thì ghi kèm nguồn.
10. Skill này chỉ đọc: không sửa website, không hoàn tác thay đổi ngoài nhật ký. Lỗi cần sửa chuyển `ke-hoach-onsite` rồi `ticket-dev`.
11. Nhịp kiểm theo nguồn: tháng sàng lọc, quý đầy đủ. Các tài liệu ghi nhịp khác nêu ở mục «Chỗ các tài liệu lệch nhau» của tệp tiêu chuẩn. Luồng 06 chạy hằng tuần: tuần không trùng kỳ tháng hay quý thì chỉ chạy khi Leader SEO giao, phạm vi như kỳ tháng, ghi rõ nhịp được giao; đưa cách hiểu này vào «Cần Leader SEO quyết».

## Tiêu chuẩn đầu ra

- [ ] Ghi rõ loại kỳ (tháng sàng lọc, quý đầy đủ hay tuần do Leader SEO giao) và lần crawl dùng để so.
- [ ] Cấu hình crawl trùng lần trước, hoặc ghi rõ điểm khác và lý do.
- [ ] Kỳ quý: đủ 26 dòng theo `../../../tieu-chuan/technical.md`, mỗi dòng một trạng thái; 5 hạng mục bổ sung ở bảng riêng.
- [ ] Mỗi dòng của bảng chênh lệch có URL, giá trị trước, giá trị sau.
- [ ] Bảng theo dõi Search Console đủ bảy báo cáo, mỗi số có kỳ trước và kỳ này; mỗi lần Validate fix của kỳ trước có kết quả.
- [ ] Mục 22 chấm theo ba số nội bộ, có số kỳ trước và kỳ này; số thực địa ghi bên cạnh làm cảnh báo, không đổi kết luận.
- [ ] CS1–CS3 có số kỳ trước và kỳ này, hoặc ghi «Chưa chấm được» kèm lý do.
- [ ] Mỗi thay đổi có đúng một nguồn gốc: Theo việc SEO, Ngoài nhật ký SEO, Nghi bị xâm nhập hoặc Chưa rõ.
- [ ] Không thay đổi nào ghi «Ngoài nhật ký SEO» mà thiếu đối chiếu nhật ký và xác nhận của Quản trị website MSC.
- [ ] Mỗi dòng Không đạt có URL và bằng chứng lấy từ lần crawl này.
- [ ] Có danh sách hồi quy, hoặc ghi «không có hồi quy».
- [ ] Mọi con số lấy từ công cụ, có ngày đo.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

«Báo cáo audit kỹ thuật định kỳ», tên `audit-dinh-ky_<ten-mien>_<ky>`, nộp là kết quả bước quét trong việc luồng 06 trên MSC Workflow, kèm Google Sheets, gồm:

- Bảng chênh lệch: URL · Thuộc tính · Trước · Sau · Nguồn gốc · Hạng mục bị ảnh hưởng · Cấp.
- Bảng theo dõi Search Console: Báo cáo · Chỉ số · Kỳ trước · Kỳ này · Kết quả Validate fix.
- Bảng CS1–CS3: kỳ trước · kỳ này · trạng thái.
- Bảng chấm đúng cột biểu mẫu như `audit-technical` (kể cả «Giải thích», «Đề xuất sửa»), kèm danh sách hồi quy.
- Tệp crawl gốc của kỳ này.
- Mục «Cần Leader SEO quyết» (từng điểm cần quyết và phương án agent đã chọn; mỗi cảnh báo kèm tư vấn).

Nộp Leader SEO. Bước kế tiếp trong luồng 06: lỗi cần sửa sang skill `ke-hoach-onsite` để xếp cấp, rồi `ticket-dev` soạn việc sửa cho Ops lập ticket; không có lỗi thì đóng kỳ, tệp crawl thành mốc so sánh cho kỳ sau. Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả.
