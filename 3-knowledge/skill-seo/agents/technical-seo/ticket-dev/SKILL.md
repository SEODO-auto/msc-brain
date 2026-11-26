---
name: ticket-dev
description: Soạn danh sách việc sửa onsite từ kế hoạch onsite đã duyệt; mỗi việc có mô tả, tệp hoặc cấu hình sẽ sửa, người làm, cách kiểm sau sửa và cách hoàn tác, để Ops lập ticket cho Quản trị website MSC; sau khi người làm báo xong thì agent kiểm lại live. Dùng trong luồng 06 · Technical SEO hằng tuần, sau `ke-hoach-onsite`.
---

# Danh sách việc sửa onsite

**Agent MSC:** Technical SEO · **Luồng:** 06 · Technical SEO hằng tuần (soạn việc sửa cho Ops lập ticket, kiểm lại live) · **Người duyệt:** Leader SEO · **Gốc:** SEODO Technical SEO/ticket-dev
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Nguồn:** Quy trình v6.2 · Hướng dẫn Technical (Onsite)
**Tham khảo:** [Chuyển hướng 301 (Google Search Central)](https://developers.google.com/search/docs/crawling-indexing/301-redirects) · [Canonical (Google Search Central)](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) · [URL Inspection tool (Search Console)](https://support.google.com/webmasters/answer/9012289?hl=en)

## Khi nào dùng

- Đã có kế hoạch onsite được Leader SEO duyệt.
- Chạy lại khi `crawl-lai-onsite` trả về mục chưa pass, hoặc khi `audit-ky-thuat-dinh-ky` có lỗi mới đã được xếp cấp.
- Chạy phần kiểm lại (bước 13, 14) mỗi khi người làm báo xong một ticket.
- Không dùng để xếp cấp P0 / P1 / P2 (skill `ke-hoach-onsite`).

## Đầu vào

- Kế hoạch onsite đã duyệt, theo mẫu đính kèm `../../../bieu-mau/1F5IAhk9MB.csv`.
- Báo cáo audit website kèm URL lỗi và bằng chứng.
- Nền tảng website (WordPress, Haravan hay code riêng) và người quản trị: Hồ sơ dự án.
- Quyền xem: mã nguồn trang đã hiển thị, Search Console (để kiểm sau sửa bằng công cụ Google). Agent không cần và không dùng quyền ghi SSH, hosting, admin.
- Bảng tiêu chuẩn: `../../../tieu-chuan/technical.md`.
- Cách sửa, cách kiểm và cảnh báo theo Google: `../../../tieu-chuan/thuc-thi-onsite.md`. Các mục «…» nêu dưới đây thuộc tệp này.

Thiếu đầu vào nào thì làm phần làm được, đánh dấu «chưa có» cho phần thiếu, ghi thiếu gì và ai cấp. Chỉ dừng khi không làm được phần nào. Không đoán, không tự điền. Không biết chắc tệp hay cấu hình nào cần sửa (vì không có quyền xem) thì ghi «Quản trị website MSC xác nhận vị trí sửa». Thiếu quyền Search Console thì ghi «chưa kiểm được bằng công cụ Google».

## Cách làm

Agent không sửa website. Agent soạn việc sửa kèm cách kiểm và cách hoàn tác; Leader SEO duyệt; Ops lập ticket trên MSC Workflow; Quản trị website MSC (hoặc Team SEO với việc của Team SEO) sửa; agent kiểm lại live; Leader SEO xác nhận đã sửa. Quy trình v6.2 chỉ ghi «file task có mô tả, ảnh minh hoạ»; các bước dưới dựng từ đó và phần «Quy trình thực thi» của Hướng dẫn Technical.

1. Mỗi dòng kế hoạch thành một việc, không gộp, vì `crawl-lai-onsite` chấm pass theo từng hạng mục. Ghi người làm đúng như kế hoạch: Quản trị website MSC (mã nguồn, theme, plugin, cấu hình, hosting, DNS, redirect) hoặc Team SEO (nội dung trang, title, meta, link trong bài, thao tác trên Search Console).
2. Viết mô tả việc đủ bốn phần, viết cho người làm không chuyên SEO đọc là làm được:
   - Hiện trạng: lỗi gì, ở đâu.
   - Kết quả cần đạt: chép đúng điều kiện đạt của kế hoạch, giữ nguyên ngưỡng số.
   - Phạm vi URL: danh sách hoặc tệp đính.
   - Tệp hoặc cấu hình sẽ sửa: đường dẫn tệp, tên plugin, mục cài đặt, dòng `.htaccess`, bản ghi DNS; với redirect, robots.txt, canonical thì ghi sẵn giá trị mới.
3. Gắn hướng dẫn tham chiếu: chương tương ứng trong `../../../cam-nang/huong-dan-technical-onsite.md`, phần «Quy trình thực thi» đúng nền tảng. Việc về redirect, robots.txt, noindex, canonical, phân trang, sitemap, 404, link ra ngoài, structured data đọc thêm mục cùng tên của `thuc-thi-onsite.md` để lấy cách thao tác và cách kiểm; kết quả cần đạt vẫn là điều kiện của tệp tiêu chuẩn. Không tự viết cách sửa ngoài hai tài liệu này. Hạng mục không có phần quy trình thực thi (danh sách ở cuối tệp tiêu chuẩn) thì chọn cách sửa ít đụng nhất, ghi lý do, đưa vào «Cần Leader SEO quyết».
4. Việc có dòng ở mục «Cảnh báo theo nguồn ngoài» (ví dụ canonical trang phân trang về link gốc, nofollow từng link ra ngoài, đổi 302 thành 301, `priority` trong sitemap): kết quả cần đạt theo đúng điều kiện của tệp tiêu chuẩn. Ghi «Cảnh báo» (Google nói gì) và «Tư vấn» (ở website này có rủi ro gì, nên làm gì) vào việc đó và vào «Cần Leader SEO quyết», để Leader SEO quyết trước khi duyệt. Không dùng cách sửa thuộc mục «Việc không làm».
5. Chọn cách sửa: không sửa thẳng tệp theme gốc nếu có cách khác. Ưu tiên mu-plugin hoặc child theme riêng của MSC, mỗi bản sửa có ghi chú rõ, vì cập nhật theme sẽ xoá sửa đổi trong tệp gốc.
6. Đính ảnh minh hoạ hiện trạng cho từng việc, lấy từ bằng chứng audit hoặc bảng chấm bố cục.
7. Ghi cách kiểm sau sửa hai lớp. Trên site: mã trạng thái, giao diện máy tính và điện thoại, biểu mẫu đặt lịch, nút gọi, khung chat còn chạy, công cụ đo lại. Bằng công cụ Google: theo bảng ở mục «Kiểm sau sửa», vì mã trạng thái đúng chưa cho biết Google đọc trang ra sao.
8. Ghi cách hoàn tác để người làm theo: backup gì trước khi sửa, lưu ở đâu, thao tác khôi phục. Việc sửa `<head>`, theme, plugin, DNS: ghi phương thức xác minh Search Console đang dùng và yêu cầu giữ nguyên mã đó (mục «Xác minh Search Console»), vì gỡ mã thì mất quyền.
9. Ghi cấp và thứ tự làm đúng như kế hoạch, không đổi cấp.
10. Việc đụng tới URL, redirect, robots.txt hoặc noindex: giữ dấu «rủi ro cao» của kế hoạch và ghi bắt buộc backup trước khi sửa, vì sai ở các chỗ này làm trang rớt khỏi chỉ mục. Trang vừa noindex vừa bị robots.txt chặn theo mục 2 và 26: ghi cảnh báo, vì theo Google trang bị chặn thì Google không đọc được noindex. Việc cần tạm đóng site: ghi trả 503, không quá khoảng hai ngày (mục «Tạm đóng site khi sửa»).
11. Việc P0 khó xong trước mốc crawl lại trong kế hoạch: đánh dấu và báo Leader SEO, vì `crawl-lai-onsite` chấm 100% mục P0 pass trên mọi điều kiện tại mốc đó.
12. Nộp danh sách cho Leader SEO duyệt. Việc đã duyệt thì Ops lập ticket từ đúng nội dung việc (mô tả, cách kiểm, cách hoàn tác), giao người làm. Agent không đăng nhập SSH, admin, hosting, DNS để ghi, không bấm nút ghi trên Search Console.
13. Người làm báo xong thì agent kiểm lại live hai lớp theo bước 7, chụp ảnh màn hình sau sửa làm minh chứng, ghi kết quả và ngày kiểm. Đạt: ghi «Đã kiểm live: đạt» và cập nhật cột «Tình trạng xử lý» của kế hoạch onsite. Chưa đạt: ghi chỗ còn lỗi kèm bằng chứng, trả ticket về người làm. Việc sửa làm hỏng chỗ khác (trang lỗi, biểu mẫu không gửi được, mất mã xác minh): báo Leader SEO ngay, đề xuất hoàn tác theo cách đã ghi; Leader SEO quyết.
14. Sửa hết mọi URL của một lỗi trong Page indexing và agent kiểm live đạt thì Team SEO bấm «Validate fix» một lần; agent ghi ngày vào cột «Ngày kiểm lại trên Search Console». Không bấm lại khi đang chạy.

## Tiêu chuẩn đầu ra

- [ ] Mỗi dòng kế hoạch có đúng một việc, mỗi việc có người làm (Quản trị website MSC hoặc Team SEO); số việc khớp số dòng.
- [ ] Mỗi việc có mô tả đủ bốn phần: hiện trạng, kết quả cần đạt, phạm vi URL, tệp hoặc cấu hình sẽ sửa.
- [ ] Mỗi việc có ảnh minh hoạ hiện trạng.
- [ ] Mỗi việc có cách kiểm sau sửa và cách hoàn tác cụ thể, người làm đọc là làm theo được.
- [ ] Việc thuộc bảng «Kiểm sau sửa» có cách kiểm bằng công cụ Google.
- [ ] Việc thuộc «Cảnh báo theo nguồn ngoài» có «Cảnh báo» và «Tư vấn», kết quả cần đạt vẫn theo tệp tiêu chuẩn; không việc nào dùng cách sửa thuộc «Việc không làm».
- [ ] Không việc nào sửa thẳng tệp theme gốc khi có cách dùng mu-plugin hoặc child theme.
- [ ] Ngưỡng trong «Kết quả cần đạt» khớp `../../../tieu-chuan/technical.md`.
- [ ] Cấp P0 / P1 / P2 của từng việc khớp kế hoạch onsite.
- [ ] Việc P0 khó kịp mốc crawl lại đã được đánh dấu và báo.
- [ ] Việc đụng URL, redirect, robots.txt, noindex có ghi bắt buộc backup trước khi sửa.
- [ ] Việc sửa `<head>`, theme, plugin, DNS có ghi phương thức xác minh Search Console.
- [ ] Agent không tự sửa website, không ghi qua SSH, admin, hosting, DNS hay Search Console.
- [ ] Việc người làm đã báo xong có kết quả agent kiểm live hai lớp, ngày kiểm và ảnh chụp màn hình sau sửa.
- [ ] Lỗi Page indexing đã sửa hết URL có ngày bấm «Validate fix».

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Danh sách việc sửa, tên `viec-sua-onsite_<ten-mien>_<ngay>`, nộp là kết quả bước trong việc luồng 06 trên MSC Workflow, kèm Google Sheets, các cột: Mã việc · Cấp · Hạng mục · Người làm · Hiện trạng · Kết quả cần đạt · Phạm vi URL · Tệp / cấu hình sẽ sửa · Hướng dẫn tham chiếu · Ảnh minh hoạ · Cách kiểm sau sửa · Cách hoàn tác · Ngày Leader SEO duyệt · Mã ticket · Ngày người làm báo xong · Kết quả agent kiểm live · Ảnh minh chứng sau sửa · Trạng thái · Ngày kiểm lại trên Search Console. Bảng «Các con Agent» không dẫn biểu mẫu riêng cho danh sách này: cột theo đề xuất, cần Leader SEO xác nhận. Cuối tệp có mục «Cần Leader SEO quyết»: từng điểm cần quyết và phương án agent đã chọn, gồm các cảnh báo kèm tư vấn.

Nộp Leader SEO. Bước kế tiếp trong luồng 06: Leader SEO duyệt; Ops lập ticket giao Quản trị website MSC hoặc Team SEO; người làm sửa và báo xong; agent kiểm lại live từng việc; xong cả lượt thì sang skill `crawl-lai-onsite` của agent QC, rồi Leader SEO xác nhận đã sửa. Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả; lỗi nằm ở cấp hay phạm vi thì sửa ở `ke-hoach-onsite`.
