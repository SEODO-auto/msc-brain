---
name: kiem-gsc-bing
description: Kiểm Google Search Console và Bing Webmaster của website MSC - đã xác minh sở hữu, đã gửi sitemap, không có lỗi coverage nghiêm trọng trong báo cáo Page indexing, số GSC đã về Nexus. Dùng khi dựng đo lường lần đầu và trong các đợt sàng lọc kỹ thuật hằng tháng.
---

# Kiểm Search Console và Bing

**Agent MSC:** Chuyển đổi · **Luồng:** lần đầu dựng đo lường; hằng tháng; giao lẻ qua MSC Workflow · **Người duyệt:** Leader SEO · **Gốc:** SEODO Chuyển đổi/kiem-gsc-bing
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Nguồn:** Quy trình v6.2; Tiêu chuẩn Đo lường; Tiêu chuẩn Technical (hạng mục sitemap, robots)
**Tham khảo:** [Page indexing report](https://support.google.com/webmasters/answer/7440203?hl=en) · [URL Inspection tool](https://support.google.com/webmasters/answer/9012289?hl=en) · [Bing Webmaster Tools](https://www.bing.com/webmasters)

## Khi nào dùng

- Lần đầu dựng đo lường: ngày 3 → ngày 6 kể từ ngày bắt đầu đợt SEO.
- Hằng tháng, trong đợt sàng lọc kỹ thuật.
- Khi cần xác nhận GSC đã đủ dùng cho `doc-tin-hieu-b0` (cần tối thiểu 4 tuần dữ liệu GSC).

## Đầu vào

- Quyền Google Search Console và Bing Webmaster của website MSC, mức xem (Leader SEO cấp).
- Địa chỉ website (Hồ sơ dự án), sitemap và robots.txt.
- Keyword Map (skill `keyword-map`), nếu đã có.
- Tiêu chuẩn Đo lường `../../../tieu-chuan/do-luong.md`; «mục» ở dưới là mục của tệp này.

Thiếu đầu vào nào thì làm phần làm được, ghi «chưa có» ở phần thiếu, nêu thiếu gì và ai cấp; không đoán, không tự điền. Chỉ dừng khi không làm được phần nào.

## Cách làm

1. Kiểm **xác minh sở hữu** trên GSC và trên Bing. Ghi loại tài sản (Domain hay URL-prefix) và phương thức xác minh. Chỉ có URL-prefix, hoặc chỉ một phương thức xác minh, thì đưa «thêm tài sản Domain» và «thêm phương thức thứ hai» vào việc cần làm (mục 5), vì dữ liệu thiếu biến thể còn lại và mất xác minh là mất kênh số KPI.
2. Kiểm **sitemap**: GSC ghi Status, Last read, Discovered pages; Bing ghi trạng thái gửi. Báo cáo Sitemaps trống chưa kết luận được Google không đọc sitemap (mục 6). Điều kiện của sitemap chấm theo `../../../tieu-chuan/technical.md`, hạng mục sitemap và robots.
3. Mở báo cáo **Page indexing** (tên cũ: coverage): ghi từng lý do kèm số URL của cả báo cáo và của bộ lọc «All submitted pages», xếp nhóm theo bảng ở mục 7. Quy trình yêu cầu «không lỗi coverage nghiêm trọng» nhưng không định nghĩa mức nghiêm trọng: tạm xếp lý do nhóm «Phải sửa» là nghiêm trọng, ghi lý do, đưa cách xếp vào «Cần Leader SEO quyết». Theo Google, «Not indexed» không nhất thiết là lỗi; ghi điều này làm cảnh báo, không dùng để bớt lỗi. Luôn báo «cần xem ngay»: trang trong Keyword Map bị noindex, bị robots.txt chặn, trả mã lỗi máy chủ, hoặc Google chọn canonical khác.
4. Ghi một dòng trạng thái cho năm báo cáo ở mục 8: Manual actions, Security issues, HTTPS, robots.txt, Core Web Vitals.
5. Đối chiếu URL đích trong Keyword Map (nếu đã có) với trạng thái index. Mỗi URL đích chưa index chạy URL Inspection, ghi các trường ở mục 7 để `ke-hoach-onsite` có sẵn nguyên nhân.
6. Ghi mức quyền của từng tài khoản trên tài sản GSC, gồm tài khoản agent dùng (mục 5). Thành viên Team SEO chưa có quyền xem thì đưa vào việc cần làm, vì thiếu quyền này họ không lấy được dữ liệu audit content. Tài khoản Team SEO dùng để yêu cầu lập chỉ mục khi đăng bài (skill `dang-bai-website`) cần Full user trở lên.
7. Ghi ngày tài sản bắt đầu có dữ liệu. Ngày này dùng để tính mốc 4 tuần dữ liệu của `doc-tin-hieu-b0`.
8. Kiểm số GSC đã về Nexus cho `keo-so-kpi`: đọc thử một truy vấn ở Nexus và so với giao diện GSC cùng khoảng ngày, ghi kết quả. Nexus chưa có số GSC thì ghi «chưa có trong Nexus» vào việc cần làm, nêu ai nối dữ liệu. Ghi GSC đã liên kết GA4 chưa (mục 5).
9. Gửi lại sitemap, yêu cầu lập chỉ mục, liên kết GA4, thêm tài sản hay phương thức xác minh: agent không tự làm. Soạn danh sách việc, mỗi việc ghi cách làm, người làm (Team SEO, hoặc Quản trị website MSC với việc đặt mã xác minh trên website), cách kiểm và cách hoàn tác nếu có; người làm sau khi Leader SEO duyệt, agent kiểm lại. Yêu cầu lập chỉ mục làm từng URL trong URL Inspection; nhiều URL thì nộp sitemap, không dùng script hay Indexing API (mục 9).

## Tiêu chuẩn đầu ra

- [ ] GSC đã xác minh sở hữu; Bing đã xác minh sở hữu.
- [ ] Sitemap đã gửi trên cả hai, trạng thái đọc thành công.
- [ ] Có bảng Page indexing kèm số URL từng lý do, xếp nhóm theo mục 7; không còn lỗi xếp loại nghiêm trọng; còn thì từng lỗi có trong việc cần làm.
- [ ] Mỗi URL đích chưa index có kết quả URL Inspection.
- [ ] Có dòng trạng thái của năm báo cáo ở mục 8.
- [ ] Có mức quyền từng tài khoản; Team SEO có quyền xem GSC.
- [ ] Có ngày bắt đầu có dữ liệu GSC.
- [ ] Số GSC ở Nexus đã đọc thử khớp giao diện GSC, hoặc có trong việc cần làm.
- [ ] Mỗi việc ghi ra ngoài có người làm, cách kiểm, và chờ Leader SEO duyệt; agent không tự làm.
- [ ] Mỗi kết luận có ngày kiểm.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Kết quả bước trên việc ở MSC Workflow: biên bản «Kiểm GSC và Bing» gồm trạng thái xác minh · trạng thái sitemap · bảng Page indexing (Lý do · Source · Số URL · Ví dụ URL · Nhóm xếp loại) · năm báo cáo tình trạng site · URL đích chưa index (kèm các trường URL Inspection) · mức quyền từng tài khoản · trạng thái số GSC ở Nexus · việc cần làm (cách làm · người làm · cách kiểm) · Cần Leader SEO quyết (từng điểm agent đã tự chọn, phương án đã chọn và lý do, gồm cách xếp loại lỗi nghiêm trọng).

Nộp Leader SEO.

- **Bước kế tiếp:** biên bản thuộc bộ biên bản đo lường của website MSC, cùng `kiem-gtm` và `kiem-ga4-chuyen-doi`. Lỗi kỹ thuật chuyển cho `ke-hoach-onsite` xử lý; sửa xong người làm bấm Validate fix một lần cho mỗi lý do (theo Google, thường tới khoảng hai tuần; không bấm lại khi đang chạy) rồi agent chạy lại skill này.
- Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả.
