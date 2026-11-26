# Tiêu chuẩn HTML ngữ nghĩa và bố cục trang blog

Thước chung cho phần mã HTML và bố cục của bài blog. Ba bên dùng cùng một bộ dòng:

- Agent «Content» tự chấm khi xuất bài (bước A.3) và khi soạn bản đăng (bước A.6).
- Agent «QC» chấm độc lập ở lớp tiêu chuẩn (bước A.4), báo kết quả cho Leader SEO.

Các dòng H giữ vì người đọc và khả năng truy cập: thứ bậc heading giúp trình đọc màn hình, thẻ đúng loại giúp người đọc lướt bài. Google nói HTML ngữ nghĩa là khuyến nghị, Google vẫn hiểu HTML chưa hoàn hảo và không phụ thuộc thứ tự heading. Không có yêu cầu HTML riêng cho AI.

**Nguồn:** `../cam-nang/cach-lam-html-ngu-nghia-technical-cho-ai.md` (3 nhóm thẻ, mục «Tiêu đề mang sự tóm tắt») · `../cam-nang/bo-cuc-trang-blog.md` · Quy trình v6.2, bước A.3, A.4, A.6 · đối chiếu Google đợt 3 (`../bao-cao-google/2-content.md`, mục D), Leader SEO duyệt 12/11/2026.

## Cách chấm

- Mỗi dòng nhận đúng một kết quả: **Đạt**, **Không đạt**, hoặc **Không áp dụng** (kèm lý do một câu).
- Chấm trên mã HTML, không chấm bằng mắt trên giao diện: một dòng chữ to, đậm chưa chắc là thẻ heading.
- Dòng Không đạt phải trích đúng thẻ hoặc đoạn mã vi phạm và vị trí của nó.
- Mỗi dòng mang một nhãn nơi chấm:
  - **[Bài]** chấm trên tệp HTML của bài. Lỗi do người viết sửa, bài trả về bước A.3.
  - **[Trang]** chấm trên trang đã hiển thị: bản xem trước của bài, hoặc một bài đã đăng cùng chuyên mục khi chưa có bản xem trước. Lỗi thuộc khuôn giao diện, người viết không sửa được: ghi vào report và chuyển agent «Technical SEO» tự sửa khuôn (thêm vào danh sách việc của `ticket-dev`), không trả bài về A.3.
- Dòng ghi «quy ước giao diện SEODO» là quy ước nội bộ, không phải yêu cầu của Google. Vẫn chấm như các dòng khác.
- Nguồn không quy định điểm sàn. Bài đạt khi không còn dòng [Bài] nào Không đạt.

## A. HTML ngữ nghĩa

### Nhóm 1 · Cấu trúc và thứ bậc

- [ ] **H-01 [Bài]** Trang có đúng một thẻ `<h1>`, chứa chủ đề chính của bài.
- [ ] **H-02 [Bài]** Các phần của bài chia bằng `<h2>` đến `<h6>` theo đúng thứ bậc: mỗi H3 nằm trong một H2, mỗi H4 nằm trong một H3.
- [ ] **H-03 [Bài]** Không có tiêu đề nào dựng bằng `<div>` hoặc `<p>` rồi định dạng cho giống heading.
- [ ] **H-04 [Bài]** Mỗi đoạn văn nằm trong một cặp `<p>` … `</p>`, đủ thẻ mở và thẻ đóng.
- [ ] **H-05 [Bài]** Mỗi heading tóm tắt được nội dung phần bên dưới nó. Không có heading chung chung như «Một vài điều cần biết», «Lưu ý».

### Nhóm 2 · Thẻ trích xuất

- [ ] **H-06 [Bài]** Mọi nội dung liệt kê tính năng, lợi ích hoặc các bước dùng `<ul>` hoặc `<ol>` với `<li>`; các bước có thứ tự dùng `<ol>`. Không liệt kê bằng dấu gạch gõ tay trong `<p>`.
- [ ] **H-07 [Bài]** Dữ liệu so sánh, thông số kỹ thuật dùng `<table>` có `<thead>`, `<tbody>`, ô tiêu đề là `<th>`, ô dữ liệu là `<td>`.
- [ ] **H-08 [Bài]** Mỗi trích dẫn từ nguồn khác nằm trong `<blockquote>`, có ghi nguồn.

### Nhóm 3 · Phân vùng và ngữ cảnh

- [ ] **H-09 [Trang]** Nội dung chính của trang nằm trong `<main>`.
- [ ] **H-10 [Trang]** Khu vực liên kết điều hướng nằm trong `<nav>`.
- [ ] **H-11 [Trang]** Bài viết nằm trong `<article>`.
- [ ] **H-12 [Bài]** Mỗi link là thẻ `<a>` có `href`, không dựng link bằng sự kiện script. Anchor text mô tả trang đích, ngắn gọn, liên quan tới cả trang chứa link và trang đích; không dài thành cả câu; không nhồi từ khoá. Không có anchor kiểu «bấm vào đây», «tại đây». Ảnh làm link có alt mô tả trang đích.

### Nhóm 4 · Ảnh trong mã

- [ ] **H-13 [Bài]** Ảnh nội dung dùng thẻ `<img src>`, không đặt bằng ảnh nền CSS (Google không lập chỉ mục ảnh CSS). Định dạng là một trong BMP, GIF, JPEG, PNG, WebP, SVG, AVIF, đuôi tệp khớp loại tệp. Ảnh đặt gần đoạn văn liên quan.

## B. Bố cục trang blog

### Phần nội dung chính

- [ ] **B-01 [Trang]** Breadcrumb nằm trên cùng phần nội dung, theo dạng Trang chủ > Chuyên mục > Tên bài.
- [ ] **B-02 [Trang]** Tiêu đề H1 nằm ngay dưới breadcrumb.
- [ ] **B-03 [Trang]** Ngày hiển thị gần tiêu đề, có nhãn rõ («Đăng ngày», «Cập nhật ngày»); ngày hiển thị khớp `datePublished`, `dateModified` trong structured data; không dùng ngày tương lai. Ngày cập nhật chỉ đổi khi nội dung bài đổi thật.
- [ ] **B-04 [Bài]** Bài mở bằng sapo; mục lục đứng sau sapo và sinh từ các H2, H3 của bài. Vị trí mục lục là quy ước giao diện SEODO.
- [ ] **B-05 [Bài]** Thân bài nằm dưới mục lục, chia bằng H2, H3, H4; có hình ảnh hoặc video, infographic minh hoạ; có internal link tới bài liên quan. In đậm, in nghiêng, gạch đầu dòng dùng khi nội dung cần, theo KT-08 và VTN-15, VTN-16.
- [ ] **B-06 [Trang]** Cuối bài có thanh tác giả gồm đủ: ảnh đại diện, tên tác giả, mô tả ngắn về chuyên môn hoặc kinh nghiệm, liên kết tới trang giới thiệu tác giả hoặc danh sách bài của tác giả. Tác giả là người thật hoặc tổ chức thật; hồ sơ tác giả dựng lên là lừa dối người đọc. Markup tác giả thuộc bước 5.1.
- [ ] **B-07 [Trang]** Có biểu tượng chia sẻ mạng xã hội, đặt cạnh bài hoặc ngay trên, dưới thanh tác giả. Quy ước giao diện SEODO.
- [ ] **B-10 [Trang]** Nội dung chính dễ phân biệt với phần còn lại của trang; quảng cáo, popup, khung đăng ký không che hay chen vào nội dung chính.

### Phần sidebar

- [ ] **B-08 [Trang]** Trang có hai cột: nội dung chính chiếm phần lớn, sidebar nằm một bên. Quy ước giao diện SEODO.
- [ ] **B-09 [Trang]** Sidebar có khối 5 bài viết, thuộc một trong ba dạng: mới nhất, liên quan, xem nhiều nhất. Quy ước giao diện SEODO.

Các thành phần sidebar khác (form nhận bản tin, banner, CTA, danh mục bài viết) nguồn ghi là «có thể có», không bắt buộc: có thì ghi nhận, thiếu không tính lỗi.

## Ghi chú

- Thông tin tác giả và ngày cập nhật phải có sẵn trong dữ liệu bài (tên tác giả, ngày) thì khuôn trang mới hiển thị được. Thiếu dữ liệu là lỗi [Bài]; có dữ liệu mà trang không hiện là lỗi [Trang].
- Mục «Schema toàn diện» của Cẩm nang HTML ngữ nghĩa không chấm ở đây; schema thuộc bước 5.1 và C.5.
- Mục «Những tiêu chí cơ bản của content» (con số rõ ràng, trích nguồn) đã nằm ở dòng AI-03 và AI-06 của `ky-thuat-viet-bai.md`, không chấm lặp.
- Nguồn không quy định số lượng tối thiểu cho ảnh, bảng, danh sách trong một bài; con số theo brief, brief không ghi thì không chấm số lượng và ghi vào mục «Cần Leader SEO quyết».
- Mã B-10 thêm ngày 12/11/2026, đặt sau B-07 vì thuộc phần nội dung chính; các mã cũ giữ nguyên số.

**Tham khảo:** [Link best practices for Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) · [Google image SEO best practices](https://developers.google.com/search/docs/appearance/google-images) · [Influencing your byline dates](https://developers.google.com/search/docs/appearance/publication-dates)
