# Tiêu chuẩn Technical (Onsite)

Tiêu chuẩn dùng chung cho các skill `audit-technical` (bước 1.4), `ke-hoach-onsite` (4.1), `ticket-dev` (4.2, danh sách việc agent tự sửa), `soat-bo-cuc-web-ban-hang` (4.3), `audit-ky-thuat-dinh-ky` (C.4) của agent Technical SEO và `crawl-lai-onsite` (4.4) của agent QC. Các skill trỏ tới tệp này, không chép lại bảng.

Nguồn: `../cam-nang/tieu-chuan-technical-onsite.md`. Mọi con số trong bảng chép từ nguồn. Nguồn đổi ngưỡng thì sửa tệp này theo, không sửa ngưỡng ở đây trước.

Theo luật 11 của `../KHUON-SKILL.md` (Leader SEO chốt 12/11/2026), điều kiện đạt, ngưỡng và cấp của 26 hạng mục giữ nguyên theo nguồn nội bộ. Tài liệu Google (đối chiếu ngày 11/11/2026, danh sách ở cuối tệp) dùng cho ba việc: cách kiểm, 5 hạng mục bổ sung chấm riêng, và mục «Cảnh báo theo nguồn ngoài». Chỗ Google nói khác thì ghi cảnh báo kèm tư vấn cho Leader SEO; kết luận Đạt hay Không đạt giữ theo bảng.

## Số hạng mục

Nguồn có **26 hạng mục**: 13 «Quan trọng», 13 «Trung bình». Cột STT giữ theo nguồn, chạy từ 1 đến 27 và không có số 18. Quy trình v6.2 ghi «27 hạng mục», phần tóm tắt của nguồn ghi 26. Chấm theo 26 dòng có thật. Nguồn thiếu một hạng mục hay chỉ đánh số nhảy: chưa rõ, ghi vào mục «Cần Leader SEO quyết».

Ngày 11/11/2026 thêm **5 hạng mục bổ sung theo Google**, đánh số 28 đến 32, nằm ở bảng riêng phía dưới. Năm hạng mục này chấm riêng: không mang cấp P0, P1, P2, không tính vào tỉ lệ ở bước 4.4, không đổi tổng 13 P0 và 13 P1. Mỗi lần audit chấm 26 hạng mục, rồi chấm thêm 5 hạng mục bổ sung ở bảng riêng.

## Quy tắc quy đổi P0 / P1 / P2

> **Leader SEO đã chốt dùng quy tắc này.** Quy trình v6.2 bước 4.1 chỉ ghi «phân cấp P0/P1/P2 theo mức Quan trọng / Trung bình», không cho bảng quy đổi. Nguồn chỉ có hai mức, Quy trình cần ba cấp.

| Cấp | Gồm những gì | Ngưỡng chấm tại bước 4.4 (Quy trình v6.2) |
| --- | --- | --- |
| P0 | Hạng mục nguồn ghi «Quan trọng» | 100% đã thực thi và pass |
| P1 | Hạng mục nguồn ghi «Trung bình» | ≥ 80% đã thực thi và pass |
| P2 | Yêu cầu mà nguồn không gắn mức ưu tiên: phần khuyến nghị thêm trong Hướng dẫn Technical (nằm ngoài bảng này), Checklist Onpage, Bố cục các trang, Bộ tiêu chuẩn Web bán hàng, Yêu cầu tính năng CMS, Bảo mật & vận hành website | Quy trình không đặt ngưỡng, không tính vào tỉ lệ 4.4 |

Ngưỡng không đạt thì ghi rõ trong đầu ra, không chặn bước sau.

Bốn quy tắc đi kèm:

1. **Cấp đi theo hạng mục, không theo số URL lỗi.** Một hạng mục P0 lỗi ở một URL vẫn là P0, vì điều kiện đạt của nguồn viết cho toàn website.
2. **Agent không tự nâng, hạ cấp.** Thấy một dòng cần cấp khác (ví dụ một yêu cầu P2 đang chặn Google lập chỉ mục) thì ghi đề xuất đổi cấp kèm lý do vào mục «Cần Leader SEO quyết» của kế hoạch onsite; chấm theo cấp hiện tại tới khi Leader SEO quyết.
3. **Hạng mục không áp dụng** cho website (ví dụ phần đa ngôn ngữ của mục 7 với website một ngôn ngữ) thì ghi «Không áp dụng» kèm lý do và loại khỏi mẫu số.
4. **Cách tính tỉ lệ ở bước 4.4.** Đơn vị là hạng mục, tức một dòng của kế hoạch onsite. Hạng mục pass khi điều kiện đạt thoả trên toàn bộ URL đã crawl. Mẫu số là số hạng mục cùng cấp trong kế hoạch onsite phiên bản mới nhất. Hạng mục P0 của bảng dưới đây bị «Không đạt» khi crawl lại thì tính là P0 chưa pass, kể cả khi không nằm trong kế hoạch. «Chưa chấm được» tính như chưa pass.

Hai điểm giữ cho cách tính trên không đổi:

- **Hạng mục bổ sung 28–32** đứng ngoài bảng quy đổi: không có cấp, không vào tử số hay mẫu số của tỉ lệ 4.4.
- **«Đang chờ Google».** Tỉ lệ tính trên mọi điều kiện tại D+14. Điều kiện chưa thoả tại D+14 vì Google chưa thu thập lại hoặc chưa xác nhận vẫn tính là chưa pass. Biên bản ghi thêm ghi chú «đang chờ Google» kèm tư vấn cho Leader SEO theo mục «Ghi chú đang chờ Google ở bước 4.4». Ghi chú không đổi tỉ lệ.

## Quy ước chấm

Mỗi hạng mục nhận đúng một trạng thái:

- **Đạt:** mọi điều kiện trong ô «Điều kiện đạt» đều thoả. Ô có nhiều điều kiện (a), (b), (c) thì thiếu một điều kiện là Không đạt.
- **Không đạt:** kèm URL lỗi, bằng chứng kiểm lại được (mã trạng thái, đoạn mã nguồn, ảnh chụp, số đo từ công cụ, kết quả URL Inspection) và điều kiện nào không thoả.
- **Không áp dụng:** kèm lý do.
- **Chưa chấm được:** thiếu quyền hoặc thiếu dữ liệu; ghi thiếu gì, ai cấp.

Số đo lấy từ công cụ, ghi tên công cụ và ngày đo. Không gõ tay, không ước lượng. Điểm tổng kiểu Health Score của công cụ crawl không dùng làm kết luận, xem mục «Cấu hình crawl, trang mồ côi, 404 có backlink, log».

**Số cứng và số linh hoạt.** Mọi số trong bảng là số cứng: lệch là Không đạt. Riêng độ dài Title và Meta Description ở mục 17(c), 17(d) là số linh hoạt, chấm theo mục «Số linh hoạt ở mục 17».

**Cảnh báo** không phải là trạng thái thứ năm. Hạng mục vẫn nhận một trong bốn trạng thái trên theo ô «Điều kiện đạt»; cảnh báo ghi bên cạnh theo mục «Cảnh báo theo nguồn ngoài».

## Bảng 26 hạng mục

Ô «Điều kiện đạt», «Mức ưu tiên theo nguồn» và «Cấp» chép từ nguồn nội bộ. Cột «Kiểm bằng» ghi công cụ lấy bằng chứng và tên mục chi tiết ở phần «Cách kiểm theo Google»; cột này không thêm điều kiện.

| STT | Hạng mục | Điều kiện đạt | Mức ưu tiên theo nguồn | Cấp | Kiểm bằng |
| --- | --- | --- | --- | --- | --- |
| 1 | XML Sitemap | (a) Có sitemap XML tại `https://domain/sitemap.xml`; (b) đã khai báo trong Google Search Console; (c) tự cập nhật khi có trang mới; (d) không chứa URL lỗi (301, 302, 404…); (e) có priority: trang chủ 1, landing SEO quan trọng 0.9, danh mục chính 0.8, bài viết 0.7–0.5, URL còn lại 0.4 | Quan trọng | P0 | Tệp sitemap, bản crawl, Search Console. Mục «Sitemap» |
| 2 | Robots.txt | (a) Có tệp tại `https://domain.com/robots.txt`; (b) có dòng `sitemap: https://domain.com/sitemap.xml`; (c) chặn bot ở trang admin, đăng nhập, tài khoản quản trị, tìm kiếm nội bộ; (d) website bán hàng chặn thêm Giỏ hàng, Checkout, Cảm ơn, Admin; (e) không chặn Google đọc tệp CSS và JavaScript | Quan trọng | P0 | Tệp robots.txt, báo cáo robots.txt, URL Inspection. Mục «Robots.txt và noindex» |
| 3 | Breadcrumb | Breadcrumb đúng cấp bậc: danh mục cấp 2 là Trang chủ > Danh mục cấp 1 > Danh mục cấp 2; sản phẩm là Trang chủ > Danh mục cấp 1 > Danh mục cấp 2 > Danh mục cấp 3 > Sản phẩm; blog là Trang chủ > Danh mục blog cấp 1 > Danh mục blog cấp 2 | Quan trọng | P0 | Giao diện và mã nguồn từng khuôn trang. Mục «Structured data» |
| 4 | Link out | (a) Mọi link trỏ ra ngoài có nofollow, gắn cho từng link, không dùng chế độ mặc định; (b) không link out tới website kém chất lượng; (c) không link out lỗi (404, 301…) | Quan trọng | P0 | Bản crawl. Mục «Link ra ngoài, anchor, bình luận» |
| 5 | Open Graph | Các trang quan trọng khi chia sẻ lên mạng xã hội (Facebook, Zalo…) hiện đúng và đủ ba phần: ảnh đại diện, tiêu đề, mô tả | Trung bình | P1 | Công cụ xem trước chia sẻ của từng mạng |
| 6 | Rich Snippet | Có schema theo tiêu chuẩn E-E-A-T | Trung bình | P1 | Mã nguồn, Rich Results Test. Mục «Structured data» |
| 7 | Thẻ Language | (a) Bản tiếng Việt khai báo ngôn ngữ `vi`; (b) website đa ngôn ngữ khai báo đủ các phiên bản ngôn ngữ | Quan trọng | P0 | Mã nguồn (thuộc tính `lang`), bản crawl. Mục «Hreflang» |
| 8 | Favicon | (a) Favicon hình vuông, kích thước là bội số của 48px (48x48, 96x96…); (b) URL favicon cố định; (c) không bị robots.txt chặn | Quan trọng | P0 | Mã nguồn trang chủ, tệp favicon, robots.txt |
| 9 | Không trùng lặp H1, H2, thẻ Meta | H1, H2 và Title của mỗi trang là duy nhất, không trùng với trang khác | Trung bình | P1 | Bản crawl |
| 10 | Non-WWW và WWW | Hai phiên bản www và non-www được chuyển hướng 301 về duy nhất một phiên bản; không tồn tại song song | Trung bình | P1 | Bản crawl bốn phiên bản |
| 11 | Link 404 | Không có liên kết hỏng (404) nào trên website | Quan trọng | P0 | Bản crawl. Mục «Mã trạng thái, redirect, soft 404» |
| 12 | SSL | Có chứng chỉ SSL, website chạy trên HTTPS | Quan trọng | P0 | Bản crawl. Mục «Mã trạng thái, redirect, soft 404» |
| 13 | 301, 302, Redirect Chain | (a) Không có link 302; (b) không có chuỗi chuyển hướng (redirect chain); (c) không có link 301 không cần thiết | Trung bình | P1 | Bản crawl. Mục «Mã trạng thái, redirect, soft 404» |
| 14 | Canonical | (a) Mọi URL có thẻ canonical; (b) nội dung độc lập canonical về chính nó; (c) phân trang, sản phẩm trùng lặp canonical về trang gốc | Trung bình | P1 | Bản crawl, URL Inspection. Mục «Canonical» |
| 15 | Cấu trúc đường dẫn | URL sạch, ngắn, đúng cấp bậc: danh mục `domain/danh-muc/`; sản phẩm `domain/danh-muc-cap-1/san-pham/` (không làm được thì `domain/san-pham`); blog `domain/blog/`; thẻ tag `domain/tag/tu-khoa/` | Quan trọng | P0 | Bản crawl |
| 16 | Trang 404 tuỳ chỉnh | (a) Trang lỗi trả đúng mã HTTP 404; (b) có liên kết về trang chủ, danh mục và thanh tìm kiếm | Quan trọng | P0 | Lệnh tải một URL không có thật, hoặc bản crawl. Mục «Mã trạng thái, redirect, soft 404» |
| 17 | Meta Tags | (a) Mọi trang có Title và Meta Description; (b) nội dung đúng với trang; (c) Title 50–60 ký tự; (d) Meta Description 110–140 ký tự. Riêng bài viết làm theo brief của Luồng A: Title 55–65 ký tự theo Quy trình v6.2 bước A.2. Số ở (c), (d) là số **linh hoạt** | Trung bình | P1 | Bản crawl (đếm ký tự). Mục «Số linh hoạt ở mục 17» |
| 19 | Click Depth | Không trang nào có độ sâu click lớn hơn 4 | Trung bình | P1 | Bản crawl |
| 20 | Phân trang | Dùng một trong ba cách, theo thứ tự ưu tiên của nguồn: (1) tải thêm ngay trên trang chính; (2) đường dẫn dạng `?page=`; (3) phân trang thường (`/page1/`) có `rel="next"` và `rel="prev"`. Với cách 2 và 3: mọi trang phân trang canonical về link gốc | Quan trọng | P0 | Bản crawl, mã nguồn. Mục «Phân trang, URL lọc và sắp xếp» |
| 21 | Hiển thị ngoài Google | (a) Kết quả trên Google hiện đủ Title, mô tả, hình ảnh; (b) không có trang rác trong kết quả tìm kiếm | Trung bình | P1 | Tìm trên Google; trang rác xác nhận thêm bằng URL Inspection |
| 22 | Tốc độ load | (a) Thời gian tải trang ≤ 3 giây; (b) PageSpeed Insights Desktop ≥ 90/100; (c) PageSpeed Insights Mobile ≥ 70/100 | Quan trọng | P0 | Công cụ đo thời gian tải, PageSpeed Insights. Mục «Core Web Vitals: thực địa và lab» |
| 23 | Lỗi từ GSC | Không còn lỗi kỹ thuật nào Google Search Console đang báo mà chưa xử lý | Trung bình | P1 | Search Console. Mục «Page indexing» |
| 24 | Thân thiện di động | Trên điện thoại: (a) mọi phần tử đủ lớn, dễ bấm; (b) ảnh không vỡ, không mờ, đúng cỡ; (c) chữ, bảng dễ đọc, không lỗi hiển thị | Trung bình | P1 | Lighthouse, chế độ thiết bị của trình duyệt. Mục «Bản di động và máy tính» |
| 25 | Bình luận | (a) Phải đăng nhập mới bình luận được; (b) có bình luận ở product và post (page: nên có, thiếu không tính lỗi); (c) bật chế độ duyệt bình luận | Trung bình | P1 | Mã nguồn trang, cấu hình CMS |
| 26 | Noindex & Nofollow | (a) Trang admin, đăng nhập, trang rác có noindex; (b) trang quan trọng không có noindex, nofollow ngoài ý muốn, kiểm bằng `site:domain` | Trung bình | P1 | `site:domain`, mã nguồn; ghi thêm URL Inspection. Mục «Robots.txt và noindex» |
| 27 | Semantic HTML | Thẻ dùng đúng mục đích: `<main>` bọc nội dung chính; `<nav>` bọc khu điều hướng; `<article>` bọc nội dung độc lập (bài viết, sản phẩm); `<aside>` cho sidebar; anchor text của thẻ `<a>` mô tả được trang đích | Quan trọng | P0 | Mã nguồn, bản crawl. Mục «Link ra ngoài, anchor, bình luận» |

Tổng: 13 hạng mục P0, 13 hạng mục P1.

## Số linh hoạt ở mục 17

Độ dài Title (50–60 ký tự; bài viết theo brief Luồng A 55–65) và Meta Description (110–140 ký tự) là số linh hoạt. Số vẫn là tiêu chuẩn: khi viết mới và khi sửa, nhắm đúng số.

- Trang lệch số: agent không tự cho qua và không cắt, độn chữ chỉ để đủ số.
- Ghi «Cảnh báo»: số ký tự đo được, số chuẩn, số URL lệch (đính tệp xuất).
- Ghi «Tư vấn»: ở nhóm trang này lệch như vậy có phù hợp không, vì sao, nên làm gì (viết lại, giữ nguyên, sửa một phần).
- Đưa vào «Cần Leader SEO quyết». Leader SEO chưa quyết thì mục 17 ghi «Không đạt, số linh hoạt, chờ Leader SEO quyết» và tính là chưa pass ở bước 4.4. Leader SEO chấp nhận độ lệch thì ghi «Đạt, Leader SEO chấp nhận lệch» kèm ngày quyết.
- Điều kiện 17(a), 17(b) là điều kiện cứng.

## Hạng mục bổ sung theo Google (28–32), chấm riêng

Thêm ngày 11/11/2026. Bảng gốc không có dòng riêng cho các việc này. Năm hạng mục này chấm riêng: mỗi dòng nhận một trong bốn trạng thái ở «Quy ước chấm», ghi ở bảng riêng dưới bảng 26 hạng mục, không tính vào tỉ lệ 4.4.

| STT | Hạng mục | Điều kiện đạt | Xếp việc sửa cùng nhóm | Kiểm bằng |
| --- | --- | --- | --- | --- |
| 28 | Yêu cầu kỹ thuật tối thiểu của Google | Trên URL đại diện mỗi khuôn trang cần SEO: (a) Googlebot không bị chặn; (b) trang trả mã 200; (c) trang có nội dung lập chỉ mục được | P0 | URL Inspection. Mục «Yêu cầu kỹ thuật tối thiểu» |
| 29 | Render JavaScript | Website dựng nội dung bằng JavaScript: (a) nội dung chính và link `<a href>` có trong HTML đã render; (b) canonical và meta robots có sẵn trong HTML gốc, JavaScript không đổi chúng; (c) nội dung tải lười hiện ra khi vào khung nhìn, không chờ bấm hay cuộn. Website không dựng nội dung bằng JavaScript: Không áp dụng | P1 (tạm chọn) | URL Inspection, Rich Results Test. Mục «JavaScript rendering» |
| 30 | URL lọc và sắp xếp | Website có bộ lọc sản phẩm: (a) URL lọc không cần lên Google thì chặn crawl bằng robots.txt hoặc đưa bộ lọc vào phần sau dấu `#`; (b) URL lọc cần index thì dùng dấu `&` chuẩn giữa các tham số, thứ tự bộ lọc cố định, tổ hợp lọc không có kết quả trả 404. Website không có bộ lọc: Không áp dụng | P1 (tạm chọn) | Bản crawl. Mục «Phân trang, URL lọc và sắp xếp» |
| 31 | Ảnh | Ảnh nội dung dùng thẻ `<img>` có `src`, có alt mô tả đúng ảnh, định dạng Google hỗ trợ (BMP, GIF, JPEG, PNG, WebP, SVG, AVIF) | P2 (tạm chọn) | Bản crawl |
| 32 | Popup và lớp phủ | (a) Popup không che toàn trang; dùng băng nhỏ chiếm một phần màn hình; (b) lớp chắn bắt buộc (xác nhận tuổi, đồng ý cookie) phủ lên trên nội dung, không chuyển hướng sang trang khác | P2 (tạm chọn) | Mở trang trên điện thoại |

- Cột «Xếp việc sửa cùng nhóm» chỉ dùng để xếp thứ tự việc sửa. Kế hoạch onsite ghi cột Cấp của các dòng này là «Bổ sung»; tổng số dòng P0, P1 dùng làm mẫu số ở bước 4.4 không đếm dòng «Bổ sung». Nhóm xếp của mục 29 đến 32 là tạm chọn, skill dùng tệp này ghi vào «Cần Leader SEO quyết».
- Mục 28 Không đạt: ghi lên đầu báo cáo và báo Leader SEO, vì trang Google không vào được thì việc onsite khác chưa có tác dụng. Muốn đưa mục 28 vào tỉ lệ thì ghi «Đề xuất đổi cấp: P0» vào «Cần Leader SEO quyết»; Leader SEO chưa quyết thì vẫn chấm riêng.

## Chuẩn Crawl stats của SEODO (CS1–CS3), chấm riêng

Leader SEO chốt ngày 25/11/2026: đây là các chỉ số quan trọng nhất của báo cáo «Thống kê thu thập dữ liệu» (Crawl stats) trong Search Console. Ba mục này chấm riêng như mục 28–32: không mang cấp, không tính vào tỉ lệ 4.4, không đổi 26 hạng mục. Tỉ lệ và điều kiện dưới đây là chuẩn nội bộ SEODO; Google không đặt tỉ lệ này. Không chép sang chuẩn khác và không tự đổi số.

| STT | Hạng mục | Điều kiện đạt | Xếp việc sửa cùng nhóm | Kiểm bằng |
| --- | --- | --- | --- | --- |
| CS1 | HTML chiếm phần lớn yêu cầu thu thập | Bảng «Theo loại tệp»: HTML ≥ 60%. Website mà sản phẩm chính là để xem ảnh (ví dụ xăm hình, du lịch): ghi «Không áp dụng ngưỡng 60%», vẫn ghi số | P0 | Search Console, Thống kê thu thập dữ liệu, bảng «Theo loại tệp» |
| CS2 | JavaScript ở mức thấp nhất | Bảng «Theo loại tệp»: tỉ lệ JavaScript kỳ này thấp hơn kỳ trước. Leader SEO chốt 25/11/2026: không đặt ngưỡng số, chỉ yêu cầu giảm dần mỗi kỳ. Lần audit đầu (bước 1.4) chưa có kỳ trước: ghi tỉ lệ làm mốc, trạng thái «Ghi mốc». Agent không tự đặt ngưỡng | P0 | Như CS1 |
| CS3 | Ưu tiên Googlebot điện thoại và máy tính | Bảng «Theo loại Googlebot»: Điện thoại thông minh và Máy tính là hai loại có tỉ lệ cao nhất, cao hơn «Tải tài nguyên trang» và «Hình ảnh» | P0 | Search Console, Thống kê thu thập dữ liệu, bảng «Theo loại Googlebot» |

Cách đọc và ghi mỗi lần chấm:

- Mở báo cáo ở tài sản Tên miền (hoặc tiền tố URL cấp gốc). Ghi khoảng ngày báo cáo hiển thị, tổng yêu cầu thu thập, thời gian phản hồi trung bình, trạng thái máy chủ (lấy robots.txt, DNS, kết nối máy chủ), và đủ bốn bảng: theo trạng thái phản hồi, theo loại tệp, theo mục đích, theo loại Googlebot. Chụp màn hình làm bằng chứng.
- Bảng «Theo trạng thái phản hồi»: 304 (Chưa được sửa đổi) là tốt, không phải lỗi. Mở danh sách URL 404, 301, 5xx: link nội bộ trỏ tới các URL này chuyển sang mục 11 và 13; 5xx và lỗi máy chủ ghi lên đầu báo cáo.
- Chưa có quyền Search Console hoặc tài sản chưa đủ dữ liệu: ghi «Chưa chấm được», ghi thiếu gì và ai cấp.

Cách sửa khi CS1, CS2, CS3 không đạt (đưa vào kế hoạch onsite, mỗi việc ghi tệp sẽ sửa, cách kiểm, cách hoàn tác):

- Giảm số tệp JavaScript và CSS: bỏ script không dùng, gộp tệp, tắt plugin nạp script trên toàn site, chỉ nạp script trên trang cần nó.
- Đặt tên tệp tài nguyên theo nội dung (đổi tên chỉ khi nội dung đổi), không gắn tham số phiên bản đổi mỗi lần tải, để Google dùng lại bản đã lưu thay vì tải lại.
- Ảnh: tải lười ảnh nằm dưới màn hình đầu, bỏ ảnh trang trí không cần, không sinh nhiều cỡ ảnh không dùng tới.
- Nội dung chính và link có sẵn trong HTML (mục 29), sitemap cập nhật, link nội bộ tới trang quan trọng, để Googlebot dành lượt cho HTML.
- **Không** chặn CSS, JavaScript hay ảnh trong robots.txt để hạ tỉ lệ: Google cần các tệp này để dựng trang, chặn đi thì Google hiểu sai trang.
- Sau khi sửa, Crawl stats cần thời gian mới phản ánh. Chấm lại ở kỳ C.4 kế tiếp, so với số trước khi sửa.

## Cảnh báo theo nguồn ngoài

Các điểm dưới đây là chỗ tài liệu Google nói khác, hoặc nói thêm, so với điều kiện nội bộ. Luật áp:

1. Chấm Đạt hay Không đạt theo ô «Điều kiện đạt» của bảng 26 hạng mục. Cảnh báo không đổi trạng thái, không đổi cấp, không loại hạng mục khỏi mẫu số.
2. Mỗi cảnh báo ghi ba phần ở cột Ghi chú của bảng chấm: số đo hoặc hiện trạng theo cách của Google; Google nói gì; «Tư vấn» cho Leader SEO: ở website này làm đúng điều kiện nội bộ có rủi ro gì, nên làm gì.
3. Mọi cảnh báo có tư vấn đi vào «Cần Leader SEO quyết». Việc sửa vẫn lập theo điều kiện nội bộ và làm khi Leader SEO giao (`../LUAT-DUYET.md`, mục 5); agent không tự đổi cách sửa theo Google.

| Mục | Điều kiện nội bộ dùng để chấm | Google ghi gì | Ghi bên cạnh kết quả |
| --- | --- | --- | --- |
| 1 | (a) sitemap tại `/sitemap.xml`; (d) không chứa URL lỗi; (e) `priority` 1 / 0.9 / 0.8 / 0.7–0.5 / 0.4 theo loại trang | Google nhận sitemap ở mọi đường dẫn, khuyến nghị đặt ở gốc; `sitemap_index.xml` của plugin SEO là hợp lệ. Google bỏ qua `priority` và `changefreq`. Mỗi tệp tối đa 50.000 URL hoặc 50 MB chưa nén. Sitemap chỉ nên chứa URL canonical, dạng tuyệt đối, trả 200, không noindex | Trạng thái ở báo cáo Sitemaps (Success, Has errors, Couldn't fetch); số URL mỗi tệp; số URL noindex hoặc không canonical trong sitemap |
| 2, 26 | Mục 2(c)(d): chặn bot ở admin, đăng nhập, tài khoản quản trị, tìm kiếm nội bộ, giỏ hàng, checkout, cảm ơn. Mục 26(a): admin, đăng nhập, trang rác có noindex | Trang bị robots.txt chặn thì Google không đọc được noindex, URL vẫn có thể hiện trong kết quả. Google khuyên mỗi URL dùng một cách. Tệp robots.txt cần trả mã 200 | Danh sách URL vừa Disallow vừa noindex; URL có lý do «Indexed, though blocked by robots.txt» trong Page indexing |
| 3 | Breadcrumb đúng cấp bậc | Google đọc breadcrumb qua structured data `BreadcrumbList`, cần ít nhất hai `ListItem`. Google khuyến nghị breadcrumb thể hiện đường đi điển hình của người dùng | Kết quả Rich Results Test: số mục hợp lệ, số cảnh báo, số lỗi |
| 4 | (a) nofollow cho từng link ra ngoài | Link dẫn nguồn thông thường không cần `rel`. `rel="sponsored"` cho link trả tiền, `rel="ugc"` cho link do người dùng tạo, nofollow khi không tin nguồn | Số link trả tiền chưa có `sponsored`, số link người dùng tạo chưa có `ugc` |
| 5 | Chia sẻ hiện đủ ảnh, tiêu đề, mô tả | Đây là tiêu chuẩn cho mạng xã hội. Google chỉ dùng `og:title` làm một nguồn tạo tiêu đề hiển thị và `og:image` làm gợi ý ảnh | Không ghi thêm |
| 6 | Có schema theo tiêu chuẩn E-E-A-T | Google không có loại schema nào tên E-E-A-T. Rich result cần mã hợp lệ, dữ liệu khai đang hiển thị trên trang, trang không bị robots.txt chặn hay noindex; mã hợp lệ chưa bảo đảm có rich result | Kết quả Rich Results Test trên URL đại diện mỗi khuôn trang |
| 7 | (a) bản tiếng Việt khai `vi` | Google nhận ngôn ngữ từ nội dung trang, không dựa vào thuộc tính `lang`. Website đa ngôn ngữ: Google đọc hreflang theo luật ở mục «Hreflang» | Lỗi hreflang nếu website đa ngôn ngữ |
| 8 | (a) vuông, bội số của 48px | Google yêu cầu vuông (1:1), tối thiểu 8×8 px, khuyến nghị lớn hơn 48×48 px; thẻ khai favicon ở trang chủ; Googlebot-Image lấy được tệp favicon | Cỡ favicon đo được; trang chủ có thẻ khai favicon chưa |
| 9 | H1, H2 và Title duy nhất | Tài liệu Google đã đối chiếu không nêu yêu cầu H2 duy nhất giữa các trang | Số H2 trùng do khuôn trang («Sản phẩm liên quan», «Bình luận») tách khỏi số H2 trùng do nội dung |
| 11 | Không có liên kết hỏng (404) nào | URL đã gỡ, không có trang thay, trả 404 hoặc 410 là đúng theo Google. Soft 404 (trang lỗi, trang rỗng trả mã 200) là lỗi mà bản crawl không liệt kê | Số URL 404 của trang đã gỡ không có trang thay; số URL «Soft 404» trong Page indexing |
| 12 | Có SSL, chạy HTTPS | Báo cáo HTTPS của Search Console liệt kê URL HTTP còn được index và lý do | Số URL HTTP còn được index |
| 13 | (a) không có link 302 | 302, 303, 307 là chuyển hướng tạm hợp lệ, Google giữ URL nguồn. Theo Google, lỗi là dùng 302 cho việc chuyển vĩnh viễn. Crawler của Google theo tối đa 10 bước chuyển hướng | Số 302 dùng cho chuyển tạm có chủ đích (khuyến mãi ngắn ngày, chuyển theo vùng), kèm mục đích |
| 14, 20 | Mục 14(c), mục 20: trang phân trang canonical về link gốc. Mục 20: ưu tiên «tải thêm», rồi `?page=`, rồi phân trang thường có `rel="next"`, `rel="prev"` | Google coi mỗi trang phân trang là một trang riêng, khuyến nghị canonical về chính nó, không dùng trang đầu làm canonical. Google không còn dùng `rel="next"`, `rel="prev"`. Crawler không bấm nút «tải thêm» và không cuộn | Canonical hiện có của trang phân trang; «tải thêm» có URL phân trang kèm theo không. Tư vấn nêu rõ: canonical về trang gốc có thể làm sản phẩm và link từ trang 2 trở đi không được Google ghi nhận |
| 15 | URL đúng mẫu thư mục | Google không yêu cầu cấp thư mục trong URL; khuyến nghị từ dễ đọc, gạch ngang, bỏ tham số thừa. Đổi URL làm thứ hạng biến động tạm thời | Traffic tự nhiên của nhóm URL lệch mẫu |
| 17 | (c) Title 50–60, bài viết 55–65; (d) Meta Description 110–140 (số linh hoạt) | Google không giới hạn độ dài; phần hiển thị bị cắt theo bề rộng thiết bị, đoạn mô tả chủ yếu lấy từ nội dung trang. Google yêu cầu viết riêng cho từng trang, đúng nội dung, không nhồi từ khoá | Theo mục «Số linh hoạt ở mục 17» |
| 19 | Độ sâu click không lớn hơn 4 | Google không nêu con số độ sâu click; Google suy mức quan trọng của trang từ số bước link và số link nội bộ trỏ tới | Số trang mồ côi, theo bảng trang mồ côi |
| 22 | (a) tải ≤ 3 giây; (b) PageSpeed Desktop ≥ 90; (c) Mobile ≥ 70 | Google đánh giá bằng Core Web Vitals thực địa: LCP ≤ 2,5 giây, INP ≤ 200 ms, CLS ≤ 0,1 ở bách phân vị 75. INP đã thay FID. Thang điểm lab của Google: từ 90 là tốt, 50–89 cần cải thiện | LCP, INP, CLS thực địa, riêng di động và máy tính. Chưa ở mức Tốt thì ghi Cảnh báo kèm tư vấn. Không đủ dữ liệu thì ghi «không đủ dữ liệu thực địa» |
| 23 | Không còn lỗi Search Console đang báo mà chưa xử lý | Theo Google, lý do «Not indexed» không nhất thiết là lỗi; đích là bản canonical của trang quan trọng được index. Validate fix thường cần khoảng hai tuần | Số URL theo từng lý do và nhóm xử lý; ngày bấm Validate fix; Manual actions, Security issues |
| 24 | Phần tử dễ bấm, ảnh đúng cỡ, chữ dễ đọc trên điện thoại | Google lập chỉ mục theo bản di động: nội dung chính, heading, Title, Meta Description, meta robots, structured data, ảnh và alt trên di động cần tương đương bản máy tính | Điểm khác nhau giữa bản di động và bản máy tính |
| 25 | Đăng nhập mới bình luận; có bình luận; bật duyệt | Google khuyên gắn `rel="ugc"` hoặc nofollow cho link trong bình luận. Google không yêu cầu phải có bình luận hay phải đăng nhập | Link trong bình luận đã có `rel` chưa |
| 26 | (b) kiểm bằng `site:domain` | Toán tử `site:` không trả đủ mọi URL đã index | Kết quả URL Inspection trên URL mẫu |
| 27 | Bốn thẻ `<main>`, `<nav>`, `<article>`, `<aside>`; anchor mô tả trang đích | Tài liệu Google đã đối chiếu không yêu cầu bốn thẻ này. Google chỉ tìm ra link ở dạng thẻ `<a>` có `href` | Số link điều hướng không ở dạng `<a href>` |

Mục 10, 16, 21: tài liệu Google đã đối chiếu không nói khác điều kiện nội bộ.

## Cảnh báo riêng: bot AI, HTML 2 MB, chặn nút quay lại, lỗ hổng phần mềm

Thêm ngày 25/11/2026. Bốn mục dưới đây chỉ để ghi cảnh báo. Không thêm vào 26 hạng mục, không thêm vào 5 hạng mục bổ sung, không đổi trạng thái, cấp, mẫu số hay tỉ lệ ở bước 4.4. Mỗi cảnh báo ghi ba phần như luật 2 của mục «Cảnh báo theo nguồn ngoài» (hiện trạng, nguồn nói gì, «Tư vấn»), có tư vấn thì đưa vào «Cần Leader SEO quyết». Việc sửa làm khi Leader SEO giao (`../LUAT-DUYET.md`, mục 5).

### Bot AI: tách bot huấn luyện và bot tìm kiếm

Đi kèm mục 2 khi đọc robots.txt. Mục 2 vẫn chấm theo (a) đến (e).

- Đọc robots.txt, ghi từng bot dưới đây đang được phép, bị chặn toàn site, bị chặn một phần, hay không được nhắc tới.

| Bot (tên trong robots.txt) | Hãng | Dùng để | Chặn thì |
| --- | --- | --- | --- |
| `GPTBot` | OpenAI | Huấn luyện mô hình | Không ảnh hưởng ChatGPT Search |
| `OAI-SearchBot` | OpenAI | Tìm kiếm trong ChatGPT | Trang không được trích trong ChatGPT Search |
| `ChatGPT-User` | OpenAI | Tải trang khi người dùng ChatGPT yêu cầu | OpenAI ghi robots.txt có thể không áp với bot này |
| `ClaudeBot` | Anthropic | Huấn luyện mô hình | Không ảnh hưởng tìm kiếm của Claude |
| `Claude-SearchBot` | Anthropic | Tìm kiếm trong Claude | Trang không được trích trong kết quả tìm kiếm của Claude |
| `Claude-User` | Anthropic | Tải trang khi người dùng Claude yêu cầu | Có theo robots.txt |
| `PerplexityBot` | Perplexity | Chỉ mục tìm kiếm của Perplexity, không dùng để huấn luyện | Trang không hiện trong Perplexity |
| `Google-Extended` | Google | Huấn luyện và grounding Gemini, huấn luyện mô hình của tính năng AI trong Search | Không ảnh hưởng Google Search, AI Overviews; hai phần này do `Googlebot` |
| `Applebot-Extended` | Apple | Từ chối cho Apple Intelligence dùng dữ liệu huấn luyện; bot này không tự crawl | Không ảnh hưởng Siri, Spotlight, Safari; ba phần này theo `Applebot` |
| `Bytespider` | ByteDance | Huấn luyện mô hình | Không ghi thêm |
| `CCBot` | Common Crawl | Bộ dữ liệu mở, hay được dùng để huấn luyện | Không ghi thêm |

- Bot tải trang theo yêu cầu người dùng của Google (`Google-Agent`, `Google-GeminiNotebook`, `Google Messages`) không theo robots.txt. Muốn chặn thì chặn ở máy chủ.
- Ghi Cảnh báo khi: bot tìm kiếm AI (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`) bị chặn mà khách muốn hiện trên AI; hoặc luật chặn bot AI viết nhầm làm chặn luôn `Googlebot` (ví dụ chặn ở `User-agent: *`). Bot huấn luyện mở hay chặn là lựa chọn bản quyền của khách: ghi hiện trạng, không tính là lỗi.
- Tư vấn: chặn bot tìm kiếm AI là mất mặt trên công cụ đó; mở bot không bảo đảm có traffic hay được trích, không hứa với khách.
- Tên bot và mục đích lấy từ skill `seo-technical` và bảng bot của skill `seo-geo` (bộ claude-seo). Hai skill trỏ tới các trang chính thức: https://platform.openai.com/docs/bots · https://support.anthropic.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler · https://support.apple.com/en-us/119829 · https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers. SEODO chưa mở lại các trang này; hãng đổi tên bot khá thường, nên đối chiếu lại tên bot trước khi đưa bảng vào báo cáo cho khách.

### HTML vượt 2 MB

Đi kèm mục bổ sung 28(c) và dòng ghi nhận 2 MB ở mục «Yêu cầu kỹ thuật tối thiểu». Mục 28 vẫn chấm theo ba điều kiện.

- Đo dung lượng HTML chưa nén của URL đại diện mỗi khuôn trang (cột kích thước của bản crawl, hoặc tải trang về đo).
- Trang vượt 2 MB: kiểm nội dung chính, link nội bộ và khối JSON-LD có nằm trong 2 MB đầu không, vì phần sau ngưỡng Googlebot bỏ qua.
- Nguyên nhân hay gặp: ảnh base64 nhúng thẳng vào HTML, CSS hoặc JavaScript viết trong trang quá lớn, menu phình.
- Đây là giới hạn đã có từ lâu, không phải thay đổi mới.

### Chặn nút quay lại (back button hijacking)

Đi kèm mục bổ sung 32. Mục 32 vẫn chấm theo (a), (b).

- Theo skill `seo-technical`: Google đưa chiêu này vào chính sách spam (nhóm hành vi độc hại) ngày 13/4/2026, xử lý từ 15/6/2026 bằng tác vụ thủ công và hạ hạng tự động. Ngày này chưa đối chiếu trực tiếp với trang chính sách spam của Google; đối chiếu trước khi đưa cho khách.
- Dấu hiệu: bấm quay lại mà vẫn ở trang, hoặc bị đưa sang trang khác thay vì về trang trước. Thường do mã dùng `history.pushState` hoặc `history.replaceState` để chèn lịch sử giả, kể cả script của nền tảng quảng cáo hay thư viện bên thứ ba.
- Cách kiểm: vào trang từ kết quả Google hoặc từ trang khác trên điện thoại, bấm quay lại; tìm `pushState`, `replaceState` trong mã nguồn và các script bên thứ ba. Website một trang dùng hai lệnh này để đổi URL là bình thường; chỉ ghi khi nút quay lại bị vô hiệu.
- Thấy có: ghi Cảnh báo lên đầu báo cáo cạnh Manual actions và báo Leader SEO ngay, vì rủi ro bị tác vụ thủ công. Nâng thành điều kiện của mục 32 hay không: Leader SEO quyết.

### Lỗ hổng phần mềm máy chủ và plugin (chỉ đọc)

Đi kèm phụ lục «Bảo mật & vận hành website» (P2) và báo cáo Security issues. Không tính vào tỉ lệ.

- Chỉ đọc phản hồi bình thường của URL được giao audit: header `X-Powered-By` (phiên bản PHP), `Server`, cookie `PHPSESSID`, dấu hiệu WordPress (`wp-json`, thẻ `generator`), dấu hiệu website tĩnh hay Node (`_next/static`). Có quyền quản trị do khách cấp thì đọc phiên bản PHP, CMS, theme, plugin ngay trong trang quản trị.
- Không dò lỗi, không gửi dữ liệu tấn công, không thử mật khẩu. Chưa xác nhận khách là chủ site và đã cấp quyền (ví dụ audit đối thủ) thì không gọi thêm đường dẫn nào như `/wp-login.php`, `/xmlrpc.php`; chỉ đọc tín hiệu có sẵn.
- Đối chiếu phiên bản với thông báo bảo mật chính thức của nhà phát triển tại ngày kiểm. Cách ghi:
  - Phiên bản thấp hơn bản vá: «có thể bị lộ, cần xác nhận với hosting», vì bản phân phối có thể đã vá mà không đổi số phiên bản.
  - Chủ site xác nhận chưa vá: Cảnh báo nghiêm trọng, ghi lên đầu báo cáo, báo Leader SEO.
  - Không rõ phiên bản: ghi cách xem phiên bản chính xác.
  - Không thấy dấu hiệu: ghi «không thấy qua đọc từ ngoài», không kết luận là an toàn.
- Hosting dùng chung: việc vá PHP là của nhà cung cấp hosting; soạn sẵn tin để khách gửi hỗ trợ. Việc vá do chủ site hoặc hosting làm, agent không tự nâng cấp.
- Ví dụ trong skill nguồn (ảnh chụp ngày 21/10/2026, kiểm lại tại https://www.php.net/archive/2026.php#2026-10-21-5 trước khi dùng): CVE-2026-109618 và CVE-2026-109619 của PHP, mức nghiêm trọng, bản vá 8.5.12, 8.4.27, 8.3.36, 8.2.35.
- Thêm việc này thành một dòng của phụ lục `../cam-nang/bao-mat-van-hanh-website.md` hay không: Leader SEO quyết.

(Lấy từ skill seo-technical, bộ claude-seo, và bảng bot của skill seo-geo, 25/11/2026.)

## Cách kiểm theo Google

Ba skill audit, audit định kỳ và crawl lại dùng chung các mục dưới đây để lấy bằng chứng và để ghi cảnh báo. Có quyền Search Console thì bằng chứng từ Search Console đứng trước bằng chứng từ công cụ crawl, vì công cụ crawl chỉ phỏng đoán Google thấy gì. Câu nào dưới đây ghi «theo Google» là thông tin để ghi cảnh báo; điều kiện chấm vẫn ở bảng 26 hạng mục.

### Yêu cầu kỹ thuật tối thiểu

Hạng mục 28, chấm riêng. Chấm trước các hạng mục khác, vì trang hỏng ở đây thì mọi việc onsite khác không có tác dụng.

- Ba điều kiện: Googlebot không bị chặn (robots.txt, tường lửa, yêu cầu đăng nhập); trang trả mã 200; trang có nội dung lập chỉ mục được (chữ nằm trong loại tệp Google hỗ trợ, không vi phạm chính sách spam).
- Kiểm bằng URL Inspection trên URL đại diện mỗi khuôn trang: «Crawl allowed», «Page fetch», «Indexing allowed».
- Chưa có Search Console: dùng Rich Results Test để biết Google lấy được trang hay không, cộng mã trạng thái từ bản crawl; ghi «chưa có URL Inspection».
- Đạt ba điều kiện vẫn chưa bảo đảm trang được index.
- Ghi nhận trang có HTML chưa nén vượt 2 MB: theo Google, Googlebot chỉ lấy 2 MB đầu của mỗi tệp (tệp PDF là 64 MB), phần nội dung và link nằm sau ngưỡng bị bỏ.

### URL Inspection

- Chạy cho URL đại diện mỗi khuôn trang, không chạy cả site, vì mỗi tài sản có hạn mức kiểm mỗi ngày.
- Ghi từ kết quả index: URL có trên Google không; lần crawl cuối; crawl bằng bot di động hay máy tính; «Crawl allowed»; «Page fetch»; «Indexing allowed»; canonical khai báo (User-declared canonical); canonical Google chọn (Google-selected canonical); sitemap dẫn tới URL.
- Kết quả index là bản Google đã lưu ở lần crawl gần nhất, có thể khác bản đang chạy. Bấm «Test live URL» để kiểm bản đang chạy; «View tested page» cho HTML đã render, ảnh chụp và mã phản hồi.
- Live test không kiểm: URL có trong sitemap hay không, trang nào dẫn tới, trang có bị coi là trùng lặp không, tác vụ thủ công, yêu cầu gỡ. Kết quả live test là bằng chứng phía kỹ thuật của website.
- «Request indexing» là việc sửa, thuộc bước 4.3. Skill audit và skill QC không bấm.
- Mục 26(b) kiểm bằng `site:domain` như nguồn ghi. Theo Google, `site:` không trả đủ mọi URL đã index, nên ghi thêm kết quả URL Inspection trên URL mẫu bên cạnh.

### Page indexing

Dùng cho mục 23, 26 và 11.

- Kết luận mục 23 theo ô «Điều kiện đạt»: còn lỗi Search Console đang báo mà chưa xử lý là Không đạt. Ba nhóm dưới đây dùng để chọn cách xử lý và thứ tự sửa, không dùng để bớt lỗi khỏi điều kiện.
- Nguồn chưa định nghĩa «đã xử lý». Tạm chọn, ghi vào «Cần Leader SEO quyết»: một lý do là đã xử lý khi Search Console không còn liệt kê URL nào dưới lý do đó, hoặc các URL còn lại đang ở đúng trạng thái mà bảng 26 hạng mục yêu cầu (noindex theo mục 26, bị robots.txt chặn theo mục 2, chuyển hướng theo mục 10, trang trùng lặp có canonical theo mục 14) và báo cáo đã ghi lý do giữ nguyên.
- URL ngoài danh sách trang cần SEO còn nằm ở nhóm «Sửa nếu là trang cần index» mà không thuộc các trạng thái trên: theo cách hiểu chặt, mục 23 chưa đạt. Ghi số URL và đưa vào «Cần Leader SEO quyết» để Leader SEO quyết có tính các URL này hay không.
- Lỗi đã sửa trên site mà Search Console còn liệt kê tại ngày chấm: chưa pass, kèm ghi chú «đang chờ Google».
- Ghi số URL đã index và số URL chưa index theo từng lý do, đúng tên lý do trên báo cáo. Lọc «All submitted pages» để thấy URL đã nộp qua sitemap mà chưa index.
- Theo Google, đích là bản canonical của mọi trang quan trọng được index; Google không đặt đích 100% URL.
- Xếp lý do vào ba nhóm:

| Nhóm | Lý do trong báo cáo |
| --- | --- |
| Phải sửa | Server error (5xx) · Redirect error · Soft 404 · Blocked due to unauthorized request (401) · Blocked due to access forbidden (403) · URL blocked due to other 4xx issue · Indexed, though blocked by robots.txt · Page indexed without content |
| Sửa nếu là trang cần index | URL blocked by robots.txt · URL marked 'noindex' · Not found (404) · Crawled - currently not indexed · Discovered - currently not indexed · Duplicate without user-selected canonical · Duplicate, Google chose different canonical than user |
| Trạng thái Google coi là bình thường | Alternate page with proper canonical tag · Page with redirect · Not found (404) của trang đã gỡ không có trang thay |

- Chỉ sửa được lỗi có cột Source ghi «Website».
- Sau khi sửa, bấm Validate fix. Theo Google, việc xác nhận thường cần khoảng hai tuần, có khi lâu hơn. Ghi ngày bấm và kết quả: đạt, không đạt, còn chạy.
- Manual actions và Security issues: mở hai báo cáo mỗi lần audit. Có mục nào thì ghi lên đầu báo cáo và báo Leader SEO ngay, vì tác vụ thủ công làm trang bị hạ hạng hoặc gỡ khỏi kết quả.

### Core Web Vitals: thực địa và lab

Dùng cho mục 22. Kết luận mục 22 theo ba số nội bộ: thời gian tải ≤ 3 giây, PageSpeed Insights Desktop ≥ 90/100, Mobile ≥ 70/100. Core Web Vitals ghi bên cạnh làm cảnh báo, không đổi kết luận.

**Đo ba số nội bộ:**

- Điểm PageSpeed Insights: số lab (Lighthouse), ghi riêng Desktop và Mobile, trên trang chủ và URL đại diện từng khuôn trang.
- Thời gian tải: đo bằng công cụ Hướng dẫn chương 21 nêu (GTmetrix, WebPageTest). Nguồn chưa quy định công cụ và chỉ số; ghi tên công cụ, chỉ số đã lấy, địa điểm đo, đưa lựa chọn vào «Cần Leader SEO quyết». Bước 1.4, 4.4 và C.4 dùng cùng công cụ, cùng URL, cùng thiết bị.
- Điểm lab thay đổi giữa các lần chạy. Điểm sát ngưỡng thì đo lại, ghi mọi lần đo; các lần đo cho kết luận khác nhau thì ghi vào «Cần Leader SEO quyết».

**Số thực địa theo Google** (dữ liệu người dùng thật từ CrUX, 28 ngày gần nhất, bách phân vị 75), ghi riêng di động và máy tính:

| Chỉ số | Tốt | Cần cải thiện | Kém |
| --- | --- | --- | --- |
| LCP | ≤ 2,5 giây | ≤ 4 giây | > 4 giây |
| INP | ≤ 200 ms | ≤ 500 ms | > 500 ms |
| CLS | ≤ 0,1 | ≤ 0,25 | > 0,25 |

- Theo Google, đạt Core Web Vitals khi cả ba chỉ số ở mức Tốt. Một chỉ số chưa ở mức Tốt: ghi «Cảnh báo» (chỉ số, số đo, thiết bị, khuôn trang) kèm «Tư vấn», kể cả khi mục 22 Đạt theo số nội bộ.
- URL không đủ dữ liệu thì PageSpeed Insights lấy theo origin. Origin cũng không đủ thì ghi «không đủ dữ liệu thực địa».
- Google đã thay FID bằng INP; PageSpeed Insights không còn trả FID. Ngưỡng FID ≤ 100ms của Hướng dẫn chương 21 giữ nguyên ở mục «Chỗ các tài liệu lệch nhau»; công cụ không trả số thì ghi «chưa có số FID, công cụ đã ngừng đo» và ghi INP bên cạnh.
- Số lab không đo được INP; Lighthouse dùng TBT thay.
- Thang điểm lab của Google: từ 90 là tốt, 50–89 cần cải thiện, dưới 50 là kém.

**Báo cáo Core Web Vitals của Search Console:** ghi số URL Tốt, Cần cải thiện, Kém theo di động và máy tính. Báo cáo gom URL có trải nghiệm giống nhau thành nhóm; trạng thái của nhóm lấy theo chỉ số kém nhất. Theo Google, sau khi sửa cần 28 ngày theo dõi mới xác nhận.

### Robots.txt và noindex

Dùng cho mục 2 và 26. Chấm theo điều kiện của hai mục này. Phần dưới là cách kiểm và điều Google ghi, dùng để ghi cảnh báo.

- Theo Google, Disallow dùng cho trang không cần crawl; noindex (thẻ meta robots hoặc header `X-Robots-Tag`) dùng cho trang cần biến khỏi kết quả tìm kiếm. Trang bị robots.txt chặn thì Google không đọc được noindex, URL vẫn có thể hiện trong kết quả.
- Điều kiện nội bộ đòi cả hai cho trang admin, đăng nhập (mục 2 và mục 26): chấm theo điều kiện nội bộ, liệt kê URL vừa Disallow vừa noindex vào cảnh báo.
- Trang đã Disallow mà Page indexing báo «Indexed, though blocked by robots.txt»: ghi cảnh báo kèm tư vấn. Cách Google nêu: bỏ Disallow, đặt noindex, chờ URL rớt khỏi chỉ mục rồi mới Disallow lại.
- Bốn ca phải kiểm: (1) URL vừa Disallow vừa noindex; (2) trang cần SEO, tệp CSS hoặc JavaScript bị chặn; (3) robots.txt trả mã 5xx: theo Google, trong 12 giờ đầu Google ngừng crawl website, sau đó dùng bản lưu gần nhất tối đa 30 ngày; (4) tệp vượt 500 KiB (phần vượt bị bỏ qua) hoặc dùng trường Google không hỗ trợ như `crawl-delay`.
- Mỗi host, giao thức và cổng cần tệp robots.txt riêng. Đường dẫn trong tệp phân biệt chữ hoa, chữ thường.
- Kiểm bằng báo cáo robots.txt của Search Console (trạng thái lấy tệp, lỗi, cảnh báo). Một URL cụ thể có bị chặn hay không: URL Inspection.
- Gỡ một URL khỏi Google: theo Google, công cụ Removals chỉ ẩn URL khoảng sáu tháng. Muốn gỡ hẳn thì xoá nội dung cho trả 404 hoặc 410, đặt mật khẩu, hoặc noindex.

### Sitemap

Dùng cho mục 1. Chấm theo năm điều kiện (a) đến (e) của mục 1, gồm đường dẫn `/sitemap.xml` và `priority` theo loại trang.

- Theo Google: sitemap đặt ở đâu trên website cũng được; mỗi tệp tối đa 50.000 URL hoặc 50 MB chưa nén, lớn hơn thì tách và nộp sitemap index; chỉ liệt kê URL muốn hiện trên Google, dạng tuyệt đối, là URL canonical; `priority` và `changefreq` bị bỏ qua. Các điểm này ghi vào cảnh báo.
- `lastmod` chỉ được Google dùng khi giá trị nhất quán và đúng với lần sửa nội dung đáng kể gần nhất. `lastmod` tự đổi mỗi ngày thì ghi nhận.
- Website khoảng 500 trang trở xuống, link nội bộ đầy đủ, Google ghi là có thể không cần sitemap. Tiêu chuẩn nội bộ vẫn yêu cầu có.
- Báo cáo Sitemaps: ghi Status (Success, Has errors, Couldn't fetch), Last read, Discovered pages. Bấm «See index coverage» để mở Page indexing lọc theo sitemap đó.

### Mã trạng thái, redirect, soft 404

Dùng cho mục 11, 12, 13, 16. Chấm theo điều kiện của từng mục: không có liên kết hỏng (404) nào; không có link 302; không có chuỗi chuyển hướng; không có 301 không cần thiết.

- Theo Google: 301 và 308 là chuyển hướng vĩnh viễn, Google lấy URL đích làm canonical; 302, 303, 307 là chuyển hướng tạm, Google giữ URL nguồn. 302 có chủ đích (khuyến mãi ngắn ngày, chuyển theo vùng) vẫn làm mục 13 Không đạt; ghi mục đích vào cảnh báo để Leader SEO quyết giữ hay đổi.
- Theo Google, crawler theo tối đa 10 bước chuyển hướng. Tiêu chuẩn nội bộ: không có chuỗi chuyển hướng.
- Soft 404: trang báo «không tìm thấy», trang rỗng, trang tìm kiếm nội bộ không có kết quả mà trả mã 200. Công cụ crawl không liệt kê soft 404 trong danh sách link 404; kiểm bằng cách gọi một URL không có thật (cũng là cách kiểm mục 16) và xem lý do «Soft 404» trong Page indexing.
- Theo Google: không chuyển hàng loạt URL cũ về trang chủ, vì Google có thể coi đó là soft 404; mã 4xx (trừ 429) không làm giảm tốc độ crawl, mã 5xx và 429 làm Google crawl chậm lại.
- Theo Google, redirect đã đặt khi đổi URL giữ ít nhất 1 năm. Mỗi kỳ C.4 kiểm lại các redirect SEODO đã đặt còn chạy không.
- Báo cáo HTTPS: ghi số URL được index dạng HTTP và lý do: HTTP marked with canonical tag · HTTPS has invalid certificate · Sitemap points to HTTP · HTTPS has redirect · HTTPS URL is roboted.

### Canonical

Dùng cho mục 14. Chấm theo ba điều kiện của mục 14, gồm 14(c): phân trang, sản phẩm trùng lặp canonical về trang gốc.

- Theo Google: thẻ canonical chỉ được nhận khi nằm trong `<head>`; dùng URL tuyệt đối; không trỏ tới URL có dấu `#`; JavaScript không đổi thẻ canonical; các phương pháp (thẻ canonical, header, redirect, sitemap) cùng chỉ về một URL; không dùng robots.txt hay noindex để gộp trang trùng lặp. Điểm nào website chưa đúng thì ghi cảnh báo.
- So canonical khai báo với canonical Google chọn trong URL Inspection. Hai giá trị khác nhau thì ghi cả hai URL vào cảnh báo.

### Phân trang, URL lọc và sắp xếp

Dùng cho mục 20 và mục bổ sung 30. Mục 20 chấm theo điều kiện nội bộ: một trong ba cách theo thứ tự ưu tiên của nguồn; cách 2 và 3 thì mọi trang phân trang canonical về link gốc; cách 3 có `rel="next"`, `rel="prev"`.

- Theo Google: mỗi trang phân trang có URL riêng và canonical về chính nó; các trang nối nhau bằng link `<a href>`; crawler không bấm nút và không cuộn, nên nút «tải thêm» và cuộn vô hạn cần URL phân trang riêng cho từng phần nội dung; Google không còn dùng `rel="next"`, `rel="prev"`; không gắn noindex cho trang phân trang. Các điểm khác điều kiện nội bộ ghi vào cảnh báo kèm tư vấn.
- URL lọc (mục 30): không cần lên Google thì chặn crawl bằng robots.txt hoặc đưa bộ lọc vào phần sau dấu `#`. Cần index thì dùng dấu `&` chuẩn giữa các tham số, giữ thứ tự bộ lọc cố định, không lặp bộ lọc, tổ hợp không có kết quả trả 404.

### Hreflang

Dùng cho mục 7(b), website đa ngôn ngữ. Mục 7(a), khai `vi` cho bản tiếng Việt, kiểm ở thuộc tính `lang` trong mã nguồn.

- Mỗi phiên bản liệt kê chính nó và mọi phiên bản khác.
- Hai trang phải trỏ qua lại. Thiếu chiều về thì Google bỏ qua cả cặp.
- URL đầy đủ, có cả `https://`.
- Mã ngôn ngữ theo ISO 639-1, mã vùng theo ISO 3166-1 Alpha 2.
- Có `x-default` cho trang dùng khi không ngôn ngữ nào khớp, ví dụ trang chọn ngôn ngữ.

### JavaScript rendering

Dùng cho mục bổ sung 29 và để lấy bằng chứng cho mục 14, 26, 27 trên website dựng nội dung bằng JavaScript.

- So HTML gốc (bản tải về) với HTML đã render (URL Inspection «View tested page», hoặc Rich Results Test).
- Link điều hướng là thẻ `<a>` có `href`. Google chỉ tìm ra link ở dạng này.
- Canonical và meta robots có sẵn trong HTML gốc; JavaScript không đổi chúng. Trang có noindex trong HTML gốc có thể bị Google bỏ qua bước render, nên dùng JavaScript để gỡ noindex là không chắc chạy.
- Nội dung tải lười hiện ra khi vào khung nhìn, không chờ người dùng bấm hay cuộn.
- Trang lỗi của ứng dụng một trang phải trả mã 404 thật hoặc mang noindex, tránh soft 404.

### Bản di động và máy tính

Dùng cho mục 24. Mục 24 chấm theo ba điều kiện nội bộ. Theo Google, việc lập chỉ mục và xếp hạng dựa trên bản di động; phần lớn lượt crawl của Googlebot là bot di động.

- Cấu hình crawl chính dùng thiết bị di động (khung nhìn điện thoại). Đây là cấu hình thiết bị, không dùng để lách chặn bot.
- So bản di động với bản máy tính: nội dung chính, heading, Title, Meta Description, meta robots, structured data, ảnh và alt. Điểm khác nhau ghi vào cảnh báo.
- Nội dung chính trên di động không chờ người dùng bấm, vuốt hay gõ mới tải.
- Báo cáo Mobile Usability, công cụ Mobile-Friendly Test và API của nó đã ngừng từ 1/12/2023. Kiểm hiển thị bằng Lighthouse và chế độ thiết bị của trình duyệt.

### Structured data

Dùng cho mục 3 và 6.

- Mục 6 chấm theo ô «Điều kiện đạt»: có schema theo tiêu chuẩn E-E-A-T. Loại schema của tiêu chuẩn này nêu ở Hướng dẫn chương 6 (Organization và LocalBusiness, Person, Product, Article, Review, Breadcrumb) và ở `entity.md`, nhóm VIII.
- Mục 3 chấm theo cấp bậc breadcrumb hiển thị trên trang.
- Chạy Rich Results Test trên URL đại diện mỗi khuôn trang (mặc định dùng bot di động). Ghi số mục hợp lệ, số cảnh báo, số lỗi vào cảnh báo.
- Theo Google: dữ liệu khai phải đang hiển thị trên trang; trang không bị robots.txt chặn hay noindex; mã hợp lệ vẫn chưa bảo đảm có rich result; Google không có loại schema nào tên E-E-A-T; `BreadcrumbList` cần ít nhất hai `ListItem`.

### Link ra ngoài, anchor, bình luận

Dùng cho mục 4, 25, 27.

- Mục 4(a) chấm theo điều kiện nội bộ: mọi link trỏ ra ngoài có nofollow, gắn cho từng link, không dùng chế độ mặc định. Điều kiện này khớp KT-09 của `ky-thuat-viet-bai.md` cho link ra ngoài trong bài viết.
- Theo Google: link dẫn nguồn ra website khác không cần `rel`; `rel="sponsored"` cho link quảng cáo, link trả tiền; `rel="ugc"` cho link do người dùng tạo (bình luận, diễn đàn); `rel="nofollow"` khi không tin nguồn và hai giá trị kia không hợp. Ghi vào cảnh báo.
- Mục 27 chấm theo điều kiện nội bộ: bốn thẻ `<main>`, `<nav>`, `<article>`, `<aside>` dùng đúng mục đích và anchor text mô tả được trang đích. Ghi thêm số link điều hướng không ở dạng `<a href>`.
- Mục 25 chấm theo ba điều kiện nội bộ. Chống spam bình luận theo Google: duyệt thủ công, CAPTCHA, gắn `ugc` hoặc nofollow cho link trong nội dung chưa tin cậy, noindex bài của người dùng mới, theo dõi lạm dụng.

### Báo cáo Search Console theo dõi mỗi kỳ

Dùng cho bước C.4. Mỗi kỳ ghi bảy báo cáo (cộng Crawl stats theo CS1–CS3), mỗi số có giá trị kỳ trước và kỳ này:

| Báo cáo | Ghi gì |
| --- | --- |
| Page indexing | Số URL đã index; số chưa index theo từng lý do; lọc theo URL đã nộp |
| Sitemaps | Status, Last read, Discovered pages |
| Core Web Vitals | Số URL Kém, Cần cải thiện, Tốt theo di động và máy tính |
| HTTPS | Số URL HTTP còn được index, lý do |
| Manual actions | Có mục nào không |
| Security issues | Có mục nào không |
| robots.txt | Trạng thái lấy tệp, lỗi, cảnh báo |

- Ghi kết quả các lần Validate fix đã bấm ở kỳ trước: đạt, không đạt (kèm URL còn lỗi), còn chạy.
- Mục 22 mỗi kỳ chấm lại theo ba số nội bộ và so với kỳ trước; số thực địa ghi bên cạnh làm cảnh báo.
- **Crawl stats:** mở mỗi kỳ và chấm CS1–CS3 theo mục «Chuẩn Crawl stats của SEODO». Ghi số kỳ trước và kỳ này. Riêng việc «tối ưu ngân sách crawl» theo Google (website trên 1 triệu trang, trên 10.000 trang đổi nội dung hằng ngày, hoặc nhiều URL «Discovered - currently not indexed») vẫn theo mục «Crawl budget» của `thuc-thi-onsite.md`.
- **Traffic hoặc số index giảm:** tách nguyên nhân trước khi quy về kỹ thuật. Google nêu các nhóm: cập nhật thuật toán, lỗi kỹ thuật, vấn đề bảo mật, spam, mùa vụ, chuyển site. Lỗi cả website xem Page indexing; lỗi một nhóm trang xem URL Inspection trên vài URL. Mở báo cáo Performance với khoảng 16 tháng, so cùng kỳ, tách loại tìm kiếm. Đối chiếu trang Data anomalies của Search Console để loại trường hợp Google ghi nhận sai số liệu.

### Cấu hình crawl, trang mồ côi, 404 có backlink, log

- **Cấu hình crawl** ghi đủ: tên miền, thiết bị (di động là chính), user-agent, có render JavaScript không, nguồn URL, ngày giờ. Nguồn URL gồm link nội bộ, sitemap và danh sách URL có backlink, vì crawl chỉ từ trang chủ không thấy trang không có link nội bộ. Bước 4.4 và C.4 dùng lại đúng cấu hình và nguồn URL này.
- **Trang mồ côi:** lấy danh sách URL có lượt truy cập hoặc lượt hiển thị (GA4; Search Console qua Looker Studio để vượt giới hạn 1.000 dòng; log máy chủ nếu có), trừ đi danh sách URL bản crawl tìm được qua link nội bộ. Phần còn lại là trang mồ côi. Thiếu dữ liệu truy cập thì ghi «chưa có dữ liệu». Bảng trang mồ côi là bảng ghi nhận riêng, không đổi kết luận của mục 19.
- **Trang 404 đang có backlink:** lọc URL trả 404, sắp theo số tên miền trỏ về, mỗi dòng ghi URL tương đương để 301. Không có công cụ backlink trả tiền thì dùng báo cáo Links của Search Console đối chiếu mã trạng thái từ bản crawl.
- **Bốn số đếm link nội bộ** theo dõi mỗi kỳ: số trang mồ côi; số trang chỉ có một link nội bộ trỏ tới; số link nội bộ trỏ tới URL chuyển hướng; số link nội bộ gắn nofollow.
- **Log máy chủ** (kỳ quý, khi có quyền SSH hoặc hosting): tải log khoảng 30 ngày gần nhất, đọc năm thứ về Googlebot: lượt crawl theo ngày; tỉ lệ mã trạng thái; loại tệp được crawl; trang và thư mục ít được crawl nhất so với mức quan trọng; URL trả mã không ổn định (lúc 404, lúc 301). Hosting chỉ giữ log trong một thời gian, tải ngay khi vào kỳ.
- **Health Score của công cụ crawl** không dùng làm kết luận. Mỗi công cụ tính một cách; Ahrefs lấy tỉ lệ URL nội bộ không dính lỗi mức Error, bỏ qua Warning và Notice. Điểm của hai công cụ không so được với nhau và không cân mức nặng nhẹ của lỗi. Có nêu điểm thì ghi tên công cụ và cách tính.

### Ghi chú đang chờ Google ở bước 4.4

Tỉ lệ P0, P1 ở bước 4.4 tính theo quy tắc 4, trên mọi điều kiện, tại ngày chấm D+14. Không tách lớp kết quả.

Một số điều kiện cần thời gian để Google ghi nhận: theo Google, thu thập lại mất vài ngày tới vài tuần, xác nhận sửa lỗi khoảng hai tuần. Các điều kiện này gồm mục 21 (kết quả hiển thị trên Google), mục 23 (lỗi Search Console còn báo) và mục 26(b) (kiểm bằng `site:domain`).

- Điều kiện loại này chưa thoả tại D+14: ghi **Chưa pass**, tính vào tỉ lệ như mọi mục chưa pass.
- Ghi thêm ghi chú «đang chờ Google» gồm: bằng chứng việc sửa đã đúng trên site (bản crawl lại, «Test live URL», mã nguồn); ngày bấm Validate fix đọc từ Search Console; thời gian Google thường cần.
- Ghi «Tư vấn» cho Leader SEO: mục chưa pass vì chờ Google có nên chấm lại ở kỳ C.4 kế tiếp hay không, và ngày dự kiến chấm lại. Đưa vào «Cần Leader SEO quyết».
- Mục 22 chấm bằng ba số nội bộ đo tại D+14, cùng URL và cùng thiết bị như bước 1.4. Số Core Web Vitals thực địa tại D+14 còn chứa các ngày trước khi sửa; ghi rõ điều này trong cảnh báo.
- Mục 1(b) và mục 12 chấm bằng bản crawl và việc sitemap đã khai báo trong Search Console; số trong báo cáo Sitemaps và báo cáo HTTPS ghi vào cảnh báo.

### Tên công cụ đã đổi

Cẩm nang `huong-dan-technical-onsite.md` còn dùng tên cũ. Gặp tên cũ thì làm theo cột phải.

| Cẩm nang ghi | Dùng hiện nay |
| --- | --- |
| Báo cáo «Coverage» | Báo cáo Page indexing |
| «Robots Testing Tool» | Báo cáo robots.txt và URL Inspection |
| Google Mobile-Friendly Test, báo cáo Mobile Usability | Lighthouse, chế độ thiết bị của trình duyệt |
| «Chỉ thêm property cho phiên bản chuẩn» | Tài sản Tên miền (Domain property) gộp mọi tên miền con và giao thức |
| Kiểm index bằng `site:domain` | `site:domain` để dò theo mục 26; ghi thêm URL Inspection và Page indexing bên cạnh |
| FID | PageSpeed Insights không còn trả FID; ghi INP bên cạnh, ngưỡng FID của Hướng dẫn giữ nguyên |

## Chỗ các tài liệu lệch nhau

Quy trình và Cẩm nang lệch thì theo Quy trình. Hai tài liệu Cẩm nang lệch nhau thì bảng trên theo «Tiêu chuẩn Technical», vì đó là tài liệu Quy trình chỉ định làm tiêu chuẩn cho các bước 1.4, 4.1, 4.3, C.4. Tài liệu nội bộ lệch với Google thì giữ điều kiện nội bộ và ghi ở mục «Cảnh báo theo nguồn ngoài». Mỗi chỗ dưới đây đã chọn sẵn cách áp; skill dùng tệp này ghi chỗ liên quan vào mục «Cần Leader SEO quyết» của đầu ra.

- **Số hạng mục:** Quy trình ghi 27, nguồn có 26 dòng. Hướng dẫn Technical có 25 chương, thiếu chương cho mục 27. Tệp này thêm 5 hạng mục bổ sung 28–32, chấm riêng.
- **Mục 17, Title:** Tiêu chuẩn Technical ghi 50–60 ký tự; Quy trình bước A.2 ghi 55–65 ký tự cho bài viết. Bảng trên áp 55–65 cho bài viết theo brief, 50–60 cho các trang còn lại. Checklist Onpage ghi Meta Description 140–150, khác mức 110–140 của bảng.
- **Mục 19:** Hướng dẫn chương 18 ghi trang quan trọng ≤ 3 click, trang chính và sản phẩm chủ lực ≤ 2 click. Bảng giữ ngưỡng 4 của Tiêu chuẩn; mức ≤ 3 và ≤ 2 là khuyến nghị, xếp P2.
- **Mục 22:** Hướng dẫn chương 21 thêm LCP ≤ 2.5s, FID ≤ 100ms, CLS ≤ 0.1; Tiêu chuẩn chỉ ghi «đạt chuẩn Core Web Vitals» mà không có số. Ba ngưỡng này ghi nhận ở mức P2. Bộ tiêu chuẩn Web bán hàng ghi trang chính tải dưới 5s; bảng này giữ ≤ 3 giây.
- **Mục 4:** Tiêu chuẩn yêu cầu nofollow cho từng link, không dùng chế độ mặc định; tài liệu Plugin WordPress khuyến nghị lại gợi ý plugin đặt nofollow mặc định cho mọi external link.
- **Mục 8:** Hướng dẫn chương 8 khuyến nghị thêm cỡ 32x32px và 180x180px, không phải bội số của 48.
- **Mục 20:** Hướng dẫn chương 19 khuyến nghị noindex cho trang phân trang và không nhắc `rel="next"`, `rel="prev"`.
- **Mục 23 và nhịp kiểm:** Hướng dẫn chương 22 ghi xem GSC ít nhất 2 lần/tuần, sửa lỗi nghiêm trọng trong 24–48h; chương 4 ghi rà link out 3–6 tháng một lần; bảng «Các con Agent» (mẫu tab 4.2) ghi Audit Technical 2 tuần/lần. Quy trình bước C.4 ghi tháng sàng lọc, quý audit đầy đủ. Theo Quy trình.
- **Mục 24:** Hướng dẫn chương 23 dùng Mobile-Friendly Test và báo cáo Mobile Usability, hai công cụ đã ngừng; dùng công cụ ở mục «Tên công cụ đã đổi».

## Cách thực thi

Cách kiểm và cách sửa từng hạng mục nằm ở `../cam-nang/huong-dan-technical-onsite.md`, mỗi chương có phần «Tiêu chuẩn», «Quy trình thực thi», «File mẫu & Ví dụ». Bước của Cẩm nang dùng công cụ đã ngừng thì dùng công cụ ở mục «Tên công cụ đã đổi».

Cách lập việc, cách kiểm sau sửa và các cảnh báo của Google khi sửa (đổi URL, redirect, robots.txt, noindex và gỡ URL, canonical và phân trang, sitemap, 404, tạm đóng site, web bán hàng) nằm ở `thuc-thi-onsite.md`. Tệp này ghi điều kiện đạt và cách kiểm; tệp kia ghi cách sửa.

- STT 1–17 ứng với chương 1–17.
- STT 19–26 ứng với chương 18–25 (số chương nhỏ hơn STT một đơn vị).
- STT 27 không có chương; đọc `../cam-nang/cach-lam-html-ngu-nghia-technical-cho-ai.md`.
- STT 28–32 không có chương; làm theo phần «Cách kiểm theo Google».
- Chương 15, 19 và 22 không có phần «Quy trình thực thi», chỉ có tiêu chuẩn.

## Nguồn Google đã đối chiếu

Mở và xác nhận ngày 11/11/2026.

- Yêu cầu kỹ thuật: https://developers.google.com/search/docs/essentials/technical
- URL Inspection: https://support.google.com/webmasters/answer/9012289?hl=en
- Page indexing: https://support.google.com/webmasters/answer/7440203?hl=en
- Core Web Vitals: https://developers.google.com/search/docs/appearance/core-web-vitals · https://developers.google.com/speed/docs/insights/v5/about · https://support.google.com/webmasters/answer/9205520?hl=en · https://web.dev/blog/inp-cwv-launch · https://developers.google.com/search/docs/appearance/page-experience
- Sitemap: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap · https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview · https://support.google.com/webmasters/answer/7451001?hl=en
- Robots.txt và noindex: https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec · https://developers.google.com/search/docs/crawling-indexing/block-indexing · https://support.google.com/webmasters/answer/6062598?hl=en · https://support.google.com/webmasters/answer/9689846?hl=en · https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site
- Mã trạng thái và redirect: https://developers.google.com/crawling/docs/troubleshooting/http-status-codes · https://developers.google.com/search/docs/crawling-indexing/301-redirects · https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors · https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes · https://support.google.com/webmasters/answer/11396518?hl=en
- Canonical, phân trang, URL lọc: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls · https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading · https://developers.google.com/crawling/docs/faceted-navigation · https://developers.google.com/search/docs/crawling-indexing/special-tags
- Hreflang: https://developers.google.com/search/docs/specialty/international/localized-versions
- JavaScript và tải lười: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics · https://developers.google.com/search/docs/crawling-indexing/javascript/lazy-loading
- Di động và Googlebot: https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing · https://developers.google.com/search/docs/crawling-indexing/googlebot · https://developers.google.com/search/blog/2023/04/page-experience-in-search
- Structured data và breadcrumb: https://developers.google.com/search/docs/appearance/structured-data/sd-policies · https://developers.google.com/search/docs/appearance/structured-data/breadcrumb · https://support.google.com/webmasters/answer/7445569?hl=en
- Link, Title, mô tả, URL, favicon, ảnh, popup: https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links · https://developers.google.com/search/docs/crawling-indexing/links-crawlable · https://developers.google.com/search/docs/appearance/title-link · https://developers.google.com/search/docs/appearance/snippet · https://developers.google.com/search/docs/crawling-indexing/url-structure · https://developers.google.com/search/docs/appearance/favicon-in-search · https://developers.google.com/search/docs/appearance/google-images · https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials · https://developers.google.com/search/docs/monitor-debug/prevent-abuse
- Theo dõi: https://support.google.com/webmasters/answer/9679690?hl=en · https://developers.google.com/crawling/docs/crawl-budget · https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops · https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl · https://support.google.com/webmasters/answer/9044175?hl=en · https://support.google.com/webmasters/answer/9044101?hl=en
