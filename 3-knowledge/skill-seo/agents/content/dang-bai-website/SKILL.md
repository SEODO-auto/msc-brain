---
name: dang-bai-website
description: Soạn sẵn gói đăng cho bài đã qua QC và Team SEO đã duyệt (HTML, meta, danh mục, ảnh, các bước đăng, cách hoàn tác) theo file danh sách bài viết; sau khi Team SEO đăng thì kiểm bài live, kiểm điều kiện yêu cầu index và cập nhật file danh sách. Dùng ở luồng 05 · Bài SEO website, bước đăng bài, theo lô.
---

# Đăng bài lên website

**Agent MSC:** Content · **Luồng:** 05 · Bài SEO website, bước đăng bài · **Người duyệt:** Team SEO · **Gốc:** SEODO 07-content/dang-bai-website · **Nguồn:** Bố cục trang blog · Quy trình v6.2
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Tham khảo:** [Application Passwords, hướng dẫn tích hợp (WordPress)](https://make.wordpress.org/core/2020/11/05/application-passwords-integration-guide/) · [REST API: Posts (WordPress)](https://developer.wordpress.org/rest-api/reference/posts/) · [Yêu cầu Google thu thập lại URL (Google)](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)

## Khi nào dùng

- Bài đã có report QC hai lớp (agent QC), Team SEO đã duyệt trên MSC Workflow và đã chèn link ở lượt 1 của skill `thuc-thi-internal-link`.
- Chạy hai lần cho mỗi lô: soạn gói đăng trước khi đăng; kiểm live sau khi Team SEO báo đã đăng.
- Không dùng để chèn hay sửa internal link: việc đó thuộc `thuc-thi-internal-link`. Bài còn lỗi QC thì quay về skill `viet-bai`.

## Đầu vào

- File danh sách bài viết của website theo mẫu đính kèm `../../../bieu-mau/1vz1xxhUJZ.csv`: mỗi dòng một bài, có link Google Docs và URL dự kiến.
- Bản bài cuối đã chèn link, kèm bảng link xem trước (skill `thuc-thi-internal-link`); report QC hai lớp.
- Bằng chứng Team SEO đã duyệt bài trên MSC Workflow, có ngày.
- Brief và Keyword Map: tiêu đề, Meta Description, danh mục theo silo, vì file mẫu không có ba cột này.
- Compass › Luật không làm và Bộ số chính thức.
- Quyền đọc: mở URL và mã nguồn trang, xem Search Console (URL Inspection). Request indexing cần quyền GSC mức Owner hoặc Full user, nên Team SEO bấm.

Thiếu đầu vào nào thì làm phần làm được, ghi «chưa có» ở phần thiếu, nêu thiếu gì và ai cấp (file danh sách: Team SEO; quyền Search Console: Leader SEO). Không đoán, không tự điền. Chưa có bằng chứng Team SEO duyệt thì dừng ở gói đăng.

## Cách làm

1. Đọc Compass › Luật không làm và Bộ số chính thức trước khi viết; nội dung y tế, giá, số liệu không có ở đó hoặc ở Knowledge thì ghi «[cần MSC xác nhận: …]», không tự viết. Bài còn chỗ «[cần MSC xác nhận: …]» thì không đưa vào gói đăng, ghi vào phần nộp.
2. Kiểm điều kiện đăng. Bản Team SEO duyệt khác bản đã qua QC thì trả về `viet-bai` rồi QC, vì phần sửa chưa qua QC.
3. Đọc file danh sách. Với từng dòng của lô, lấy nội dung và ảnh từ cột LINK BÀI VIẾT; URL lấy ở cột URL DỰ KIẾN và phải khớp Keyword Map.
4. **Soạn gói đăng**, chưa đụng website: URL, tiêu đề, Meta Title, Meta Description, H1, danh mục đúng silo, ảnh kèm tên tệp và alt, tác giả, ngày cập nhật; bản HTML giữ nguyên cấu trúc heading, bảng, danh sách, ảnh và các link đã chèn, kể cả `rel` của từng link. Ảnh chèn bằng thẻ `<img>` có `src`; ngày đăng không đặt ở tương lai. Kèm các bước Team SEO làm trong WordPress (tạo bản nháp, dán HTML, điền meta, chọn danh mục, xem trước, xuất bản) và cách hoàn tác (chuyển bài về nháp). Agent không đăng nhập WordPress, không giữ mật khẩu, không ghi mật khẩu vào tệp nộp hay báo cáo.
5. Soát gói đăng: so bản HTML với Google Docs, soát bảng link xem trước. Meta Title hoặc Meta Description trùng một trang đã có trên website thì ghi vào phần nộp, chuyển agent Content, không tự sửa chữ. Đo lại độ dài hai thẻ: Meta Title 55–65 ký tự, Meta Description 150–160 ký tự (số linh hoạt, KT-02, KT-03 của `../../../tieu-chuan/ky-thuat-viet-bai.md`). Lệch mà hồ sơ bài đã có quyết định giữ của người duyệt thì đưa vào gói đúng bản đó. Lệch mà chưa có quyết định thì không tự cắt hay thêm chữ cho vừa và không tự coi là đạt: ghi «Cảnh báo» (số ký tự, số chuẩn) và «Tư vấn», đưa vào «Cần Leader SEO quyết». Team SEO tạo bản nháp và gửi link xem trước thì chấm các dòng [Trang] của tiêu chuẩn bố cục blog trên bản xem trước; chưa có link thì chấm ở bước 7.
6. Đăng bài là việc ghi ra ngoài: Team SEO xuất bản theo gói đăng. Agent không tự đăng.
7. Sau khi Team SEO báo bài đã lên: mở URL, kiểm đúng URL và bản cuối, ảnh hiển thị đủ, số link đã chèn còn đủ, giao diện không vỡ. Mở thêm bằng khung nhìn điện thoại: đủ nội dung, heading, ảnh, bảng như bản máy tính, vì Google index bản di động. Kiểm mã nguồn theo `../../../tieu-chuan/tin-hieu-theo-google.md` (dưới đây gọi là tệp Google) mục 12: title, ngày tháng, ảnh đại diện. Mỗi lô chạy Rich Results Test cho một bài; lỗi khuôn trang chuyển agent Technical SEO. Kiểm chi tiết từng link thuộc lượt 2 của `thuc-thi-internal-link`. Chỗ sai so với gói đăng: ghi cách sửa, Team SEO sửa, agent kiểm lại.
8. Cập nhật file danh sách trong phần nộp: điền cột AI CẬP NHẬT LINK ĐĂNG và NGÀY ĐĂNG. Cột URL FOUND file mẫu không giải thích: agent hiểu là URL đã có sẵn trên website cho từ khoá đó, chỉ điền khi tìm thấy, đưa vào «Cần Leader SEO quyết».
9. Yêu cầu index: agent chạy «Test live URL» trong URL Inspection trước. Page fetch thành công, cho phép index, User-declared canonical là chính URL bài thì báo Team SEO bấm Request indexing, một lần cho mỗi URL; chưa đạt thì ghi lý do và chuyển đúng nơi sửa trước, vì Google không nhận yêu cầu cho trang không index được. Kiểm URL có trong sitemap. Hạn mức, lô lớn: `../../../tieu-chuan/do-luong.md` mục 9.
10. Lưu bằng chứng: URL, ngày giờ đăng, ảnh chụp trang, ảnh chụp live test và yêu cầu index.
11. Kiểm lại bằng URL Inspection, không bằng `site:`. Thấy «URL is on Google» thì ghi ngày kiểm vào hồ sơ bằng chứng; skill `doc-tin-hieu-b0` dùng ngày này làm mốc index. Bài chưa index: không gửi yêu cầu lặp. Ghi đúng lý do ở Page indexing rồi chuyển theo tệp Google mục 6: lỗi kỹ thuật (robots.txt, noindex, canonical, sitemap, link trỏ tới) sang `ke-hoach-onsite`, trùng lặp sang `xu-ly-cannibalization`, chất lượng nội dung về `viet-bai`; báo Team SEO. Mốc kiểm lại nguồn chưa quy định; agent chọn mốc theo thời gian Google ghi ở tệp Google mục 12, ghi lý do, đưa vào «Cần Leader SEO quyết».

## Tiêu chuẩn đầu ra

- [ ] Có report QC hai lớp và bằng chứng Team SEO duyệt, ghi ngày.
- [ ] URL, Meta Title, Meta Description, H1 trùng bản cuối và Keyword Map; danh mục đúng silo.
- [ ] Gói đăng có HTML, bảng meta, các bước đăng cho Team SEO và cách hoàn tác.
- [ ] Bài đã đăng giữ nguyên heading, bảng, danh sách, ảnh của bản Google Docs; không ảnh nào lỗi; bản di động đủ như bản máy tính.
- [ ] Số link trong bài đã đăng bằng số link của bảng link xem trước; `rel` của từng link đúng bản cuối.
- [ ] Mọi dòng [Trang] trong `../../../tieu-chuan/html-ngu-nghia-bo-cuc-blog.md` đã chấm; dòng không đạt đã ghi vào phần nộp.
- [ ] Mỗi bài đã đăng có link ở cột AI CẬP NHẬT LINK ĐĂNG và ngày ở cột NGÀY ĐĂNG; không sửa các cột khác của file.
- [ ] Live test trước khi yêu cầu index: Page fetch thành công, cho phép index, canonical khai báo là chính URL bài.
- [ ] Đã yêu cầu index đúng một lần, có ảnh chụp; URL có trong sitemap.
- [ ] Ngày hiển thị khớp `datePublished`, `dateModified`; mỗi lô có kết quả Rich Results Test của một bài.
- [ ] Đủ bằng chứng: URL, ngày giờ đăng, ảnh chụp trang.
- [ ] Không tệp nộp nào chứa mật khẩu hay thông tin đăng nhập.
- [ ] Agent không tự đăng, không tự sửa gì trên website hay Search Console.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Nộp làm kết quả bước trên MSC Workflow:

- **Gói đăng** (trước khi đăng): bản HTML, bảng meta, danh mục, ảnh kèm alt, các bước đăng cho Team SEO, cách hoàn tác, bảng link xem trước, mục «Cần Leader SEO quyết».
- **File danh sách bài viết** đã cập nhật, đúng cột của mẫu: KEYWORD · VOLUME · Nhóm 2 · Nhóm 1 · LINK BÀI VIẾT · URL FOUND · URL DỰ KIẾN · AI CẬP NHẬT LINK ĐĂNG · NGÀY ĐĂNG.
- **Hồ sơ bằng chứng** `dang-<url-bai>-<ngày>`, có ngày đầu tiên URL Inspection ghi «URL is on Google».

Nộp Team SEO.

Bước kế tiếp: Team SEO đăng theo gói; agent kiểm live; lượt 2 của `thuc-thi-internal-link` kiểm link trên bài đã lên; `social-share` (agent Offpage) chia sẻ bài. Cột NGÀY ĐĂNG là căn cứ để `sang-loc-content` ở luồng 07 tính tuổi bài. Lỗi nội dung thì chuyển `viet-bai`. Team SEO trả kèm lý do thì sửa đúng chỗ bị trả.
