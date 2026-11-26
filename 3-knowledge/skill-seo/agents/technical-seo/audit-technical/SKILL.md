---
name: audit-technical
description: Crawl website MSC và chấm đủ 26 hạng mục Tiêu chuẩn Technical, chấm riêng 5 hạng mục bổ sung theo Google và CS1–CS3 (Crawl stats), ra báo cáo audit có URL và bằng chứng cho từng lỗi. Dùng một lần khi bắt đầu làm technical cho website, trước khi lập kế hoạch onsite và chạy luồng 06.
---

# Audit website chuyên sâu

**Agent MSC:** Technical SEO · **Luồng:** lần đầu, trước luồng 06 · Technical SEO hằng tuần · **Người duyệt:** Leader SEO · **Gốc:** SEODO Technical SEO/audit-technical
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Nguồn:** Tiêu chuẩn Technical · Hướng dẫn Technical (Onsite)
**Tham khảo:** [Yêu cầu kỹ thuật của Google Tìm kiếm](https://developers.google.com/search/docs/essentials/technical) · [URL Inspection (Search Console)](https://support.google.com/webmasters/answer/9012289?hl=en) · [Core Web Vitals (Google Search Central)](https://developers.google.com/search/docs/appearance/core-web-vitals)

## Khi nào dùng

- Lần đầu làm technical cho website MSC, hoặc khi Leader SEO giao audit lại toàn bộ. Chạy lại khi Leader SEO trả báo cáo.
- Không dùng cho audit lặp lại hằng tháng, hằng quý (skill `audit-ky-thuat-dinh-ky`) hay để kiểm việc sửa onsite (skill `crawl-lai-onsite` của agent QC).

## Đầu vào

- Tên miền chính thức và loại website (dịch vụ hay có giỏ hàng, CMS, một hay nhiều ngôn ngữ): lấy ở Hồ sơ dự án.
- Công cụ crawl toàn site, PageSpeed Insights, Rich Results Test; nếu có, danh sách URL có backlink và URL có lượt truy cập (GSC, GA4 ở Nexus).
- Quyền GSC, quyền xem admin website và hosting: ghi ở Hồ sơ dự án, Quản trị website MSC cấp.
- Tệp tiêu chuẩn: `../../../tieu-chuan/technical.md`.
- Biểu mẫu audit và onsite: theo mẫu đính kèm `../../../bieu-mau/1F5IAhk9MB.csv`.

Thiếu đầu vào nào thì làm phần làm được, đánh dấu «chưa có» cho phần thiếu, ghi thiếu gì và ai cấp (quyền: Quản trị website MSC; công cụ: Leader SEO). Chỉ dừng khi không làm được phần nào. Không đoán, không tự điền. Thiếu quyền GSC hoặc admin xử lý theo bước 3.

## Cách làm

1. Ghi cấu hình crawl theo mục «Cấu hình crawl, trang mồ côi, 404 có backlink, log» của tệp tiêu chuẩn. Thiết bị di động là cấu hình chính, vì Google lập chỉ mục theo bản di động. Skill `crawl-lai-onsite` và `audit-ky-thuat-dinh-ky` dùng lại đúng cấu hình này, vì khác cấu hình thì kết quả không so được.
2. Crawl toàn site, gồm cả bản www và non-www, http và https, sitemap, `robots.txt`. Lưu tệp crawl gốc.
3. Xử lý ca không crawl hoặc không đo được:
   - Site chặn bot (403, 429, tường lửa, CAPTCHA): không đổi user-agent để lách, không vượt CAPTCHA. Có GSC thì mở Crawl stats, vì bot crawl của agent bị 403 chưa có nghĩa Googlebot bị chặn. Báo Quản trị website MSC mở quyền cho IP crawl, ghi ngày yêu cầu. Trong lúc chờ, chấm tay trên URL mẫu và ghi rõ đó là mẫu.
   - Công cụ không crawl hết site: nguồn chưa quy định cỡ mẫu. Chọn mẫu phủ đủ mọi khuôn trang, ghi cỡ mẫu và lý do, đưa vào «Cần Leader SEO quyết».
   - Chưa có GSC: điều kiện cần GSC (mục 1 phần khai báo sitemap, mục 23) ghi «Chưa chấm được»; mục 28 chấm bằng Rich Results Test và bản crawl. Có GSC (skill `kiem-gsc-bing`) thì chấm bổ sung.
4. Chấm mục 28 trước (hạng mục bổ sung, chấm riêng), trên URL đại diện mỗi khuôn trang, theo mục «Yêu cầu kỹ thuật tối thiểu» và «URL Inspection» của tệp tiêu chuẩn. Không đạt thì ghi lên đầu báo cáo.
5. Chấm lần lượt 26 hạng mục theo bảng và «Quy ước chấm» của tệp đó; Đạt hay Không đạt theo ô «Điều kiện đạt», bằng chứng lấy theo cột «Kiểm bằng». Mục 29–32 chấm riêng ở bảng bổ sung, không cộng vào 26 dòng. Hạng mục có dòng ở mục «Cảnh báo theo nguồn ngoài»: ghi «Cảnh báo» (số đo theo cách của Google, Google nói gì) và «Tư vấn» ở cột Ghi chú; cảnh báo không đổi trạng thái. Hướng sửa: `../../../cam-nang/huong-dan-technical-onsite.md`, chương tương ứng.
6. Mục 22: đo thời gian tải và điểm PageSpeed Insights cả Desktop và Mobile, trên trang chủ và URL đại diện từng khuôn trang; chấm theo ba số của mục 22 (≤ 3 giây, Desktop ≥ 90, Mobile ≥ 70). Ghi LCP, INP, CLS thực địa bên cạnh theo mục «Core Web Vitals: thực địa và lab»; chỉ số chưa ở mức Tốt thì ghi Cảnh báo kèm Tư vấn. Nguồn chưa quy định số URL phải đo: đo ít nhất một URL mỗi khuôn trang, đưa vào «Cần Leader SEO quyết».
7. Mục 23: chấm theo ô «Điều kiện đạt»; ghi số URL theo từng lý do và nhóm xử lý, theo mục «Page indexing». Manual actions hoặc Security issues có mục nào thì ghi lên đầu báo cáo và báo Leader SEO ngay, không chờ nộp. Mục 17: trang lệch độ dài Title, Meta Description thì ghi theo mục «Số linh hoạt ở mục 17».
8. Chấm CS1–CS3 theo mục «Chuẩn Crawl stats của SEODO» của tệp tiêu chuẩn: HTML ≥ 60% (trừ website chủ yếu để xem ảnh), JavaScript thấp nhất có thể, Googlebot điện thoại và máy tính cao nhất. Ghi đủ bốn bảng, trạng thái máy chủ, thời gian phản hồi, kèm ảnh chụp. Bảng riêng, không cộng vào 26 dòng. Chưa có GSC thì ghi «Chưa chấm được».
9. Mỗi mục Không đạt ghi đủ: danh sách URL lỗi (nhiều thì đính tệp xuất), bằng chứng, điều kiện không thoả, «Giải thích» (viết cho người không chuyên) và «Đề xuất sửa». Skill `ticket-dev` và `crawl-lai-onsite` dùng lại đúng bằng chứng này.
10. Lập bảng trang mồ côi và bảng «404 đang có backlink» theo cùng mục với bước 1. Thiếu dữ liệu thì ghi «chưa có dữ liệu».
11. Lập phụ lục, chỉ ghi Có / Không / Chưa kiểm được: 6 tính năng CMS theo `../../../cam-nang/yeu-cau-tinh-nang-cms.md`; 7 mục theo `../../../cam-nang/bao-mat-van-hanh-website.md`; với WordPress, plugin đang cài so với `../../../cam-nang/plugin-wordpress-khuyen-nghi.md`.
12. Tổng hợp số mục theo từng trạng thái, tách «Quan trọng» và «Trung bình»; 5 hạng mục bổ sung tổng hợp riêng. Không dùng Health Score của công cụ crawl làm kết luận, không kết luận website đạt hay không đạt; xếp việc là phần của `ke-hoach-onsite`.
13. Audit chỉ đọc: không sửa website, không bấm «Request indexing» hay Validate fix, vì cần giữ hiện trạng làm mốc so. Việc sửa đi qua `ticket-dev`.

## Tiêu chuẩn đầu ra

- [ ] Đủ 26 dòng theo `../../../tieu-chuan/technical.md`, mỗi dòng đúng một trạng thái theo ô «Điều kiện đạt»; 5 hạng mục bổ sung 28–32 nằm ở bảng riêng.
- [ ] Mục 28 có kết quả URL Inspection trên URL đại diện mỗi khuôn trang, hoặc ghi rõ chấm bằng Rich Results Test vì chưa có GSC.
- [ ] Mỗi dòng Không đạt có ít nhất một URL, một bằng chứng kiểm lại được, điều kiện không thoả, «Giải thích» và «Đề xuất sửa».
- [ ] Mỗi dòng Không áp dụng có lý do; mỗi dòng Chưa chấm được ghi thiếu gì, ai cấp, ngày yêu cầu.
- [ ] Mục 22 có thời gian tải, điểm Desktop, điểm Mobile và kết luận theo ba số này; LCP, INP, CLS thực địa ghi bên cạnh, thiếu thì ghi «không đủ dữ liệu thực địa».
- [ ] Mỗi điểm Google nói khác điều kiện nội bộ có «Cảnh báo» kèm «Tư vấn»; không cảnh báo nào làm đổi trạng thái. Mục 17 lệch số có trong «Cần Leader SEO quyết».
- [ ] Có bảng CS1–CS3 (Crawl stats) với bốn bảng, trạng thái máy chủ, thời gian phản hồi và ảnh chụp, hoặc ghi «Chưa chấm được» kèm lý do.
- [ ] Mục 23 ghi số URL theo từng lý do của Page indexing, mỗi lý do thuộc một trong ba nhóm xử lý.
- [ ] Mọi con số (điểm PageSpeed, thời gian tải, số URL lỗi) lấy từ công cụ, có tên công cụ và ngày đo; phần kết luận không dùng Health Score.
- [ ] Có cấu hình crawl (thiết bị, nguồn URL), ngày giờ crawl, tổng số URL đã crawl; tệp crawl gốc đã lưu.
- [ ] Phần chấm trên mẫu, nếu có, được ghi rõ là mẫu.
- [ ] Có bảng trang mồ côi, bảng «404 đang có backlink», phụ lục CMS và bảo mật vận hành.
- [ ] Bảng chấm đúng cột biểu mẫu, nộp trên MSC Workflow kèm bản Google Sheets.
- [ ] Agent không thay đổi gì trên website và trong Search Console.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

«Báo cáo audit website», tên `audit-technical_<ten-mien>_<ngay-crawl>`, nộp là kết quả bước trong việc trên MSC Workflow, kèm Google Sheets. Đầu báo cáo ghi kết quả Manual actions và Security issues. Bảng chấm đúng cột biểu mẫu: STT · Task công việc · Tiêu chuẩn · Mức độ ưu tiên · Tình trạng · Cách xử lý · Người xử lý · Tình trạng xử lý · Ghi chú (nếu có); «Tình trạng» ghi trạng thái chấm và điều kiện không thoả, ba cột xử lý để trống cho `ke-hoach-onsite` và `ticket-dev`. Thêm: Giải thích · Đề xuất sửa. Cột bổ sung, cần Leader SEO xác nhận: URL lỗi · Bằng chứng (ghi nguồn: bản crawl, URL Inspection, Rich Results Test hay báo cáo Search Console).

Dưới bảng: dòng tổng hợp; bảng 5 hạng mục bổ sung 28–32 (chấm riêng, không tính vào tỉ lệ pass của `crawl-lai-onsite`); bảng CS1–CS3; bảng trang mồ côi; bảng «404 đang có backlink» (URL · Số tên miền trỏ về · URL tương đương để 301); phụ lục; mục «Cần Leader SEO quyết» (từng điểm và phương án agent đã chọn, gồm các cảnh báo có tư vấn, số linh hoạt ở mục 17 và nhóm xếp tạm chọn của mục 29–32). Đính kèm tệp crawl gốc và cấu hình crawl.

Nộp Leader SEO. Bước kế tiếp: báo cáo thành đầu vào để Leader SEO định hướng technical, rồi sang skill `ke-hoach-onsite`; từ đó việc chạy theo luồng 06 · Technical SEO hằng tuần. Leader SEO trả kèm lý do thì chấm lại đúng các dòng bị trả.
