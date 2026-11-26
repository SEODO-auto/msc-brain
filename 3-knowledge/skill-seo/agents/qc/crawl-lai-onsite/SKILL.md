---
name: crawl-lai-onsite
description: Crawl lại toàn site sau khi Quản trị website MSC báo đã sửa xong các ticket onsite và chấm độc lập từng mục P0, P1 của kế hoạch onsite là pass hay chưa pass, ra biên bản có tỉ lệ pass làm bằng chứng để Leader SEO xác nhận đã sửa. Dùng trong luồng 06 · Technical SEO hằng tuần, ở mốc crawl lại của kế hoạch onsite.
---

# QC crawl lại onsite

**Agent MSC:** QC · **Luồng:** 06 · Technical SEO hằng tuần (bằng chứng để Leader SEO xác nhận đã sửa) · **Người duyệt:** Leader SEO · **Gốc:** SEODO QC/crawl-lai-onsite
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Nguồn:** Quy trình v6.2 · Tiêu chuẩn Technical
**Tham khảo:** [URL Inspection (Search Console)](https://support.google.com/webmasters/answer/9012289?hl=en) · [Page indexing report (Search Console)](https://support.google.com/webmasters/answer/7440203?hl=en) · [Rich Results Test (Google)](https://search.google.com/test/rich-results)

## Khi nào dùng

- Người làm (Quản trị website MSC, Team SEO) đã báo xong các ticket của `ticket-dev` và agent Technical SEO đã kiểm lại live, tới mốc crawl lại ghi trong kế hoạch onsite. Chạy lại sau mỗi lượt sửa bổ sung.
- Không dùng cho audit lần đầu (`audit-technical`) hay audit định kỳ (`audit-ky-thuat-dinh-ky`).

## Đầu vào

- Kế hoạch onsite: danh sách mục P0, P1 phải chấm, cũng là mẫu số.
- Danh sách việc sửa của `ticket-dev` kèm ngày người làm báo xong và kết quả agent Technical SEO kiểm live, chỉ để biết đã báo sửa gì.
- Báo cáo audit, cấu hình crawl và tệp crawl gốc của `audit-technical`.
- Công cụ crawl, quyền GSC, PageSpeed Insights, Rich Results Test.
- Tệp tiêu chuẩn: `../../../tieu-chuan/technical.md`.
- Biểu mẫu: không có tệp mẫu; cột biên bản theo đề xuất.

Thiếu kế hoạch onsite thì vẫn crawl và chấm đủ 26 hạng mục, phần tỉ lệ P0, P1 ghi «chưa có mẫu số». Thiếu đầu vào khác thì chấm phần làm được, nêu thiếu gì và ai cấp. Thiếu tệp crawl của `audit-technical` thì xử lý theo bước 8. Không đoán, không tự điền.

## Cách làm

1. Giữ độc lập: người QC không phải người làm. Trạng thái «đã xong» trên ticket, kết quả kiểm live của agent Technical SEO và báo cáo của người làm không phải bằng chứng; không chép lại ảnh, số đo của họ.
2. Crawl lại toàn site bằng cấu hình của `audit-technical`, không chỉ các URL có trong danh sách sửa, vì sửa một chỗ có thể làm hỏng chỗ khác (đổi URL sinh link 404 và redirect chain mới). Lần audit đầu chỉ crawl bản máy tính thì crawl thêm cấu hình di động, ghi là điểm khác cấu hình, vì Google lập chỉ mục theo bản di động.
3. Chấm lại đủ 26 hạng mục theo bảng và «Quy ước chấm» của tệp tiêu chuẩn, bằng dữ liệu của lần crawl này; Pass hay Chưa pass theo ô «Điều kiện đạt». Mục 22 đo lại thời gian tải và điểm PageSpeed, cùng URL và thiết bị như lần audit đầu. Chấm riêng 5 hạng mục bổ sung 28–32 ở bảng riêng, không tính vào tỉ lệ.
4. Tự lấy thêm bằng chứng từ công cụ Google theo phần «Cách kiểm theo Google»: mục đã sửa về robots.txt, noindex, canonical, redirect chạy «Test live URL» trên URL mẫu; mục 6 chạy Rich Results Test; mục 1 xem báo cáo Sitemaps; mục 26 kiểm `site:domain` và ghi thêm URL Inspection; mục 22 ghi LCP, INP, CLS thực địa bên cạnh. Chỗ Google nói khác điều kiện nội bộ ghi «Cảnh báo» kèm «Tư vấn»; cảnh báo không đổi kết quả.
5. Với mỗi mục P0, P1 trong kế hoạch, ghi một kết quả:
   - **Pass:** điều kiện đạt thoả trên toàn bộ URL đã crawl.
   - **Chưa pass:** còn ít nhất một URL vi phạm; kèm URL và bằng chứng mới.
   - **Chưa chấm được:** thiếu quyền hoặc dữ liệu; tính như chưa pass, vì tỉ lệ cần bằng chứng đo được.

   Điều kiện chưa thoả ở mốc crawl lại vì Google chưa ghi nhận (mục 21, 23, 26) vẫn là Chưa pass. Ghi thêm ghi chú «đang chờ Google» theo mục «Ghi chú đang chờ Google ở bước 4.4» của tệp tiêu chuẩn: bằng chứng đã đúng trên site, ngày Validate fix đọc từ Search Console, «Tư vấn» cho Leader SEO. Ghi chú không đổi tỉ lệ. QC không bấm Validate fix.
6. Tìm hồi quy: hạng mục Đạt ở lần audit đầu mà nay Không đạt. Hồi quy cấp P0 tính là P0 chưa pass, dù không nằm trong kế hoạch. Kiểm thêm ba ca việc sửa hay làm hỏng: URL không có thật trả đúng 404; URL cũ chuyển một bước tới URL cuối trả 200, không dồn về trang chủ; `robots.txt` trả 200 và không chặn CSS, JavaScript, trang cần SEO.
7. Tính tỉ lệ pass của P0 và của P1 theo quy tắc 4 trong tệp tiêu chuẩn, trên mọi điều kiện tại ngày chấm; đếm từ bảng, không ước lượng. Mục 17 lệch số linh hoạt mà Leader SEO chưa quyết tính là chưa pass. Ngưỡng của Quy trình: 100% mục P0 và ≥ 80% mục P1. Mục P2 không thuộc ngưỡng, không chấm ở bước này.
8. Xử lý ca thiếu điều kiện:
   - Site chặn bot hoặc không crawl hết: không lách chặn, không kết luận pass từ mẫu; ghi phần chưa crawl được vào «Cần Leader SEO quyết».
   - Không có tệp crawl của lần audit đầu: vẫn chấm theo tiêu chuẩn; phần hồi quy ghi «không có dữ liệu so sánh».
   - Người làm báo một mục «nền tảng không làm được»: không tự miễn, vẫn ghi Chưa pass kèm lý do người làm nêu, đưa vào «Cần Leader SEO quyết».
9. Không sửa website, không sửa danh sách việc của agent Technical SEO, không bấm «Request indexing».
10. Kết luận bằng số và một câu «đủ ngưỡng» hoặc «chưa đủ ngưỡng». Kết luận là căn cứ để Leader SEO xác nhận đã sửa, không chặn bước sau.

## Tiêu chuẩn đầu ra

- [ ] Đã crawl toàn site, có ngày giờ, cấu hình crawl, tổng số URL; tệp crawl gốc đã lưu.
- [ ] Mọi mục P0 và P1 của kế hoạch onsite đều có đúng một kết quả: Pass, Chưa pass hoặc Chưa chấm được.
- [ ] Mỗi mục Chưa pass có URL còn lỗi và bằng chứng lấy từ lần crawl này.
- [ ] Không kết quả Pass nào dựa trên ticket, báo cáo của người làm hay kết quả kiểm live của agent Technical SEO; mục về crawl và index có kết quả «Test live URL».
- [ ] Đủ 26 hạng mục của `../../../tieu-chuan/technical.md` được chấm lại để tìm hồi quy; ba ca kiểm thêm có kết quả; 5 hạng mục bổ sung chấm ở bảng riêng.
- [ ] Mục chưa pass vì chờ Google có ghi chú «đang chờ Google», ngày Validate fix và tư vấn; ghi chú không làm đổi tỉ lệ.
- [ ] Mục 22 chấm theo thời gian tải ≤ 3 giây, Desktop ≥ 90, Mobile ≥ 70; số thực địa ghi bên cạnh, có ghi chú còn chứa các ngày trước khi sửa.
- [ ] Có tỉ lệ P0 và tỉ lệ P1 bằng số, kèm tử số và mẫu số; mẫu số không đếm hạng mục bổ sung.
- [ ] Có danh sách mục chưa pass và danh sách hồi quy, hoặc ghi «không có».
- [ ] Kết luận đủ ngưỡng chỉ ghi khi P0 đạt 100% và P1 đạt ≥ 80%.
- [ ] Mọi con số lấy từ công cụ, có ngày đo.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

«Biên bản crawl lại onsite», tên `crawl-lai-onsite_<ten-mien>_<ngay-crawl>`, nộp là kết quả bước trong việc luồng 06 trên MSC Workflow, kèm Google Sheets: bảng gồm các cột Mã mục kế hoạch · STT tiêu chuẩn · Cấp · Người làm báo · Kết quả crawl lại · Ghi chú «đang chờ Google» · Ngày Validate fix · URL còn lỗi · Bằng chứng · Cảnh báo và tư vấn. Dưới bảng là tỉ lệ pass của P0 và P1 so với ngưỡng, danh sách mục chưa pass, danh sách hồi quy, bảng 5 hạng mục bổ sung (chấm riêng), mục «Cần Leader SEO quyết» (gồm các mục chưa pass vì chờ Google kèm tư vấn). Đính kèm tệp crawl gốc.

Nộp Leader SEO.

Bước kế tiếp trong luồng 06: Leader SEO dựa vào biên bản để xác nhận đã sửa. Mục chưa pass chuyển agent Technical SEO soạn việc sửa bổ sung ở `ticket-dev` (lỗi mới thì qua `ke-hoach-onsite` trước), Ops lập ticket, người làm sửa, rồi crawl lại. Mục P1 còn chưa pass sau mốc crawl lại và mục có ghi chú «đang chờ Google» chuyển `audit-ky-thuat-dinh-ky` theo dõi. Chưa đủ ngưỡng thì ghi rõ trong biên bản kèm kế hoạch bù đề xuất có ngày. Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả.
