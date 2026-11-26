---
name: qc-content-tieu-chuan
description: Chấm độc lập lớp tiêu chuẩn của bài viết theo HTML ngữ nghĩa, bố cục trang blog và dấu vết văn máy trên mã HTML, nêu đúng thẻ và vị trí không đạt. Dùng trong luồng 05 và 07 (lớp 2), mỗi khi agent Content nộp bài hoặc nộp lại bài đã sửa, trước khi Team SEO duyệt.
---

# QC content lớp 2: tiêu chuẩn HTML và bố cục

**Agent MSC:** QC · **Luồng:** 05 · Bài SEO website và 07 · Cập nhật bài cũ (lớp 2, chấm trước khi Team SEO duyệt) · **Người duyệt:** Team SEO · **Gốc:** SEODO QC/qc-content-tieu-chuan
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Nguồn:** HTML Ngữ Nghĩa · Bố cục trang blog
**Tham khảo:** [Link best practices for Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) · [Google image SEO best practices](https://developers.google.com/search/docs/appearance/google-images) · [Influencing your byline dates](https://developers.google.com/search/docs/appearance/publication-dates)

## Khi nào dùng

- Bài vừa được agent Content nộp (skill `viet-bai`), lần đầu hoặc sau khi sửa. Mỗi bài một report.
- Chạy trên cùng phiên bản bài với skill `qc-content-chuyen-mon` (lớp 1), kể cả khi lớp kia không đạt, vì trả lỗi từng phần làm tăng số vòng sửa.
- Không dùng để chấm từ khoá, LSI, meta, khớp Compass (thuộc lớp 1); không dùng để sửa bài.

## Đầu vào

- Tệp HTML của bài (bản đi kèm Google Docs), số phiên bản; 3 bài mẫu giọng ở Knowledge.
- `../../../tieu-chuan/html-ngu-nghia-bo-cuc-blog.md` (H-01 đến H-13, B-01 đến B-10); `../../../tieu-chuan/van-tu-nhien.md` (VTN-06, VTN-14 đến VTN-16); máy soi `../../../cong-cu/soi-van-bai-dai.cjs`.
- `../../../tieu-chuan/y-te.md` (YT-02, YT-06); loại trang YT-01 ghi trong brief.
- Trang để chấm các dòng [Trang]: bản xem trước của bài, hoặc URL một bài đã đăng cùng chuyên mục trên website MSC.
- Sổ theo dõi QC.

Thiếu tệp HTML thì không chấm được: dừng, báo agent Content. Bài chỉ nộp Google Docs, không có thẻ HTML, thì trả về `viet-bai` ngay, vì không có mã để chấm. Thiếu trang để chấm [Trang] thì vẫn chấm các dòng [Bài], dòng [Trang] ghi «chưa chấm được». Không đoán, không tự điền.

## Cách làm

1. Ghi phiên bản bài và lần chấm thứ mấy theo sổ theo dõi.
2. Chưa mở bảng tự chấm của agent viết. Người QC không phải người làm; đọc trước thì dễ chấm theo.
3. Chấm trên mã HTML, không chấm bằng mắt trên giao diện, vì dòng chữ to, đậm chưa chắc là thẻ heading. Heading và HTML ngữ nghĩa chấm vì người đọc và trình đọc màn hình; report không ghi lý do «để AI hiểu».
4. H-01 đến H-05: đếm `<h1>` (một H1 để Google chọn đúng tiêu đề chính); lập cây heading để soát thứ bậc; tìm tiêu đề dựng bằng `<div>`, `<p>`; soát cặp thẻ `<p>`; đọc từng heading xem có tóm tắt được phần bên dưới không.
5. H-06 đến H-08, H-12, H-13: soát mọi chỗ liệt kê, các bước, so sánh, trích dẫn, link, ảnh. Link là `<a href>` trỏ URL thật, anchor mô tả trang đích, ảnh làm link có alt. Ảnh nội dung dùng `<img src>`, định dạng hợp lệ, đuôi khớp loại tệp. Bảng giá, thông số, các bước phải có ở dạng chữ, không chỉ nằm trong ảnh; vi phạm ghi lỗi [Bài] «nội dung chỉ có trong ảnh».
6. Mở từng link ngoài: link chết, hoặc trang đích không nói điều bài dẫn, ghi lỗi [Bài] «nguồn không kiểm được» (AI-03). Link ngoài mang nofollow là đúng KT-09, không ghi lỗi.
7. Chạy máy soi trên tệp HTML. Mỗi ký tự cấm, heading viết hoa mỗi chữ đầu, dấu vết công cụ (tham số `utm_source` của công cụ AI, `oaicite`, `contentReference`, markdown sót, chỗ giữ chỗ, câu trò chuyện với người ra đề) là một lỗi [Bài] theo VTN-04, VTN-06, VTN-14. Ghi số `<strong>`, `<b>` trên 1.000 chữ, số `<li>` mở bằng nhãn đậm kèm hai chấm, tỉ lệ chữ trong danh sách, đặt cạnh số 3 bài mẫu (VTN-15, VTN-16).
8. B-03 đến B-05: soát sapo, mục lục, thân bài; dữ liệu ngày và tên tác giả có trong bài. Không yêu cầu khối FAQ hay schema FAQ (AI-02 của `ky-thuat-viet-bai.md`).
9. Các dòng [Trang]: chấm trên trang đã hiển thị. B-03 ngày có nhãn, khớp `datePublished`, `dateModified`, không ở tương lai; B-06 tên tác giả có link tới trang tác giả, markup tác giả chấm ở skill `schema` của agent Entity; B-10 quảng cáo, popup, khung chat hay đặt lịch không che nội dung chính. B-07 đến B-09 ghi kèm «quy ước giao diện SEODO». Chưa có trang thì ghi «chưa chấm được», chuyển chấm sau khi đăng (skill `dang-bai-website`); không suy từ ảnh thiết kế.
10. **Khối y tế** theo `../../../tieu-chuan/y-te.md`. [Bài]: bài TT và trang QC có khối «Tác giả · Bác sĩ rà soát · Ngày cập nhật · Nguồn tham khảo» ở dạng chữ trong HTML, không chỉ nằm trong ảnh hay schema (YT-02); bài TT có dòng lưu ý cuối bài. Thiếu là lỗi [Bài]. [Trang]: so schema của bài TT với khối đang hiển thị theo YT-06: `MedicalWebPage` (hoặc `Article` đặt trong `MedicalWebPage`) có `author`, `reviewedBy`, `lastReviewed`, `datePublished`, `dateModified` trùng tên và ngày trên khối; không có đánh giá sao, số ca, giá, câu khẳng định y khoa mà trang không hiển thị. Lệch thì ghi lỗi [Trang], chuyển skill `schema` của agent Entity.
    Soát thêm trên HTML gửi đăng: không còn ghi chú nội bộ (`<!-- … -->` ngoài mã TL), chỗ giữ chỗ («[điền khi đăng]», «[cần … xác nhận]»), thẻ trống (`<time datetime="">`); không có thẻ `<img>` cho ảnh Knowledge chưa có; bản HTML cùng heading, cùng câu với bản chữ (FAQ cùng một dạng ở hai bản). Mỗi chỗ ghi lỗi [Bài] kèm trích đoạn mã.
11. Đánh mỗi dòng Đạt, Không đạt hoặc Không áp dụng. Dòng Không đạt ghi đủ đoạn mã vi phạm và vị trí, vì agent viết chỉ sửa trúng khi biết đúng chỗ.
12. Lỗi [Trang] thuộc khuôn giao diện, người viết không sửa được: ghi ở mục riêng để chuyển agent Technical SEO soạn việc sửa khuôn qua `ticket-dev` (Quản trị website MSC sửa sau khi Leader SEO duyệt); không tính vào kết luận bài và chỉ số sửa lần 2.
13. Kết luận lớp 2: Đạt khi không dòng [Bài] nào Không đạt. Không cho điểm, không nhận xét cảm tính.
14. Không sửa mã, không viết lại hộ; chỉ nêu lỗi và dòng tiêu chuẩn phải đạt.
15. Kết luận xong mới mở bảng tự chấm; dòng agent viết tự chấm Đạt mà QC chấm Không đạt thì ghi vào report.
16. Cập nhật sổ theo dõi và tỉ lệ bài phải sửa lần 2 của tháng (ngưỡng ≤ 20%), tính như ở skill `qc-content-chuyen-mon`, mỗi bài một lần cho cả hai lớp.

## Tiêu chuẩn đầu ra

- [ ] Đủ 13 dòng H-01 đến H-13 và 10 dòng B-01 đến B-10, mỗi dòng đúng một kết quả hoặc «chưa chấm được» kèm lý do.
- [ ] Mỗi dòng Không đạt có trích đoạn mã và vị trí.
- [ ] HTML gửi đăng không còn ghi chú nội bộ, chỗ giữ chỗ, thẻ trống, thẻ ảnh cho ảnh chưa có; bản HTML khớp bản chữ.
- [ ] Không còn ký tự cấm, dấu vết công cụ trong HTML, hoặc mỗi chỗ đã ghi lỗi [Bài] kèm trích dẫn.
- [ ] Mọi link ngoài đã mở; link chết, nguồn sai ghi «nguồn không kiểm được».
- [ ] Nội dung quan trọng có ở dạng chữ, không chỉ trong ảnh.
- [ ] Có kết quả khối YT-02 trên HTML (và dòng lưu ý với bài TT), có kết quả so schema với khối hiển thị theo YT-06, hoặc «chưa chấm được» kèm lý do.
- [ ] Số đo định dạng (in đậm, nhãn đậm, chữ trong danh sách) có số 3 bài mẫu đặt cạnh.
- [ ] Lỗi [Bài] và lỗi [Trang] nằm ở hai mục riêng; kết luận chỉ dựa trên các dòng [Bài].
- [ ] Report không chứa đoạn mã sửa hộ và không có nhận xét nào thiếu mã dòng tiêu chuẩn.
- [ ] Có lần chấm thứ mấy của bài và tỉ lệ bài phải sửa lần 2 của tháng, so với ngưỡng ≤ 20%.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Report `qc-lop-2-<url-bai>-v<phiên bản>`, nộp là kết quả bước QC trong việc luồng 05 hoặc 07 trên MSC Workflow: dòng đầu ghi kết luận và lần chấm; bảng Mã dòng · Nhãn · Kết quả · Đoạn mã vi phạm · Vị trí; các mục «Dấu vết văn máy trong HTML», «Khối y tế (YT-02, YT-06)», «Lỗi khuôn giao diện», «Chỉ số tháng», «Cần Team SEO quyết».

«Cần Team SEO quyết» luôn có: dòng «nội dung chỉ có trong ảnh» chưa có mã trong tiêu chuẩn, agent tạm chấm là lỗi [Bài].

Nộp Team SEO và agent Content. Report là báo cáo chất lượng, không chặn bước sau.

Bước kế tiếp: lỗi [Bài] chuyển agent Content sửa (skill `viet-bai`); bài nộp lại thì chấm lại toàn bộ lớp 2. Lỗi khuôn giao diện chuyển agent Technical SEO. Không còn dòng [Bài] Không đạt ở cả hai lớp thì bài sang bước Team SEO duyệt của luồng, rồi đăng (skill `dang-bai-website`). Team SEO trả kèm lý do thì sửa đúng chỗ bị trả.
