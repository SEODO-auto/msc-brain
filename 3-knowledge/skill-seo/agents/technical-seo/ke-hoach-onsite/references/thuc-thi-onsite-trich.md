> Trích nguyên văn các mục skill này dùng, từ `tieu-chuan/thuc-thi-onsite.md` của kho msc-seo-skills. Không sửa chữ, không sửa số. Bản đầy đủ: `tieu-chuan/thuc-thi-onsite.md`.

# Thực thi onsite theo hướng dẫn của Google

## Cách dùng tệp này

- Chia việc giữa hai tệp: `technical.md` ghi điều kiện đạt và cách lấy bằng chứng khi audit, gọi theo số hạng mục (viết «mục 14» là hạng mục 14 của `technical.md`). Tệp này ghi cách lập việc, cách sửa, cách kiểm sau sửa và thời gian Google ghi nhận.
- Hai tệp lệch nhau về một điều kiện hay một con số thì theo `technical.md` và ghi chỗ lệch vào «Cần Leader SEO quyết».
- Thao tác theo từng nền tảng (WordPress, Haravan, code riêng) lấy ở `../cam-nang/huong-dan-technical-onsite.md`. Kết quả cần đạt của mỗi việc là điều kiện của `technical.md`. Cẩm nang và tệp này lệch nhau về cách thao tác mà không đụng điều kiện đạt thì theo tệp này.
- Việc có dòng trong mục «Cảnh báo theo nguồn ngoài»: vẫn lập việc theo điều kiện nội bộ, ghi «Cảnh báo» và «Tư vấn», đưa vào «Cần Leader SEO quyết». Agent không tự đổi cách sửa theo Google.
- Kế hoạch cũ hoặc Cẩm nang đòi một cách sửa nằm trong mục «Việc không làm»: không làm theo, ghi vào «Cần Leader SEO quyết».

## Ba yêu cầu tối thiểu

Google cần ba điều để một trang vào được kết quả tìm kiếm: Googlebot không bị chặn; trang trả mã 200; trang có nội dung index được. Đạt cả ba chưa bảo đảm trang được index.

| Yêu cầu | Lỗi tính là «đang chặn» trên trang cần SEO |
| --- | --- |
| Googlebot không bị chặn | robots.txt chặn trang, hoặc chặn CSS, JavaScript cần để dựng trang; trang đòi đăng nhập; tường lửa chặn bot |
| Trang trả mã 200 | Trả 4xx, 5xx; redirect về trang không liên quan; vòng lặp redirect |
| Có nội dung index được | Có `noindex`; canonical trỏ sang URL khác; soft 404; nội dung chính chỉ hiện sau khi người dùng bấm hoặc cuộn |

Ba yêu cầu này là mục 28 của `technical.md`: hạng mục bổ sung theo Google, chấm riêng, không tính vào tỉ lệ 4.4. Dòng kế hoạch của một trong 26 hạng mục mà lỗi thuộc bảng này, đang ở cấp P1 hoặc P2, thì ghi «Đề xuất đổi cấp: P0». Leader SEO chưa quyết thì chấm theo cấp hiện tại.

Nguồn: [Google Search technical requirements](https://developers.google.com/search/docs/essentials/technical).

## Thứ tự trong cùng cấp

1. Việc đang chặn một trong ba yêu cầu tối thiểu trên trang cần SEO.
2. Việc nền: SSL, gộp www và non-www (mục 12, 10). Làm cùng lúc: chọn tài sản Search Console theo mục «Xác minh Search Console».
3. Redirect, canonical, sitemap, robots.txt, vì các việc này viết theo phiên bản tên miền đã chốt ở nhóm 2.
4. 301 các trang đã chết có backlink về trang thay thế; link nội bộ (trang mồ côi, link trỏ tới URL chuyển hướng); structured data.
5. Tốc độ, hreflang, link gãy lẻ, chuỗi redirect còn lại.

Nhóm 4 đứng trước nhóm 5 theo cách xếp của Ahrefs: việc quanh index và link có tác động lớn hơn, nhóm 5 tốn công hơn mà lợi ít hơn. Google không xếp ưu tiên giữa các việc này. Leader SEO chưa xác nhận cách xếp thì vẫn áp và ghi vào «Cần Leader SEO quyết». Thứ tự này chỉ xếp việc trong cùng một cấp, không đổi cấp.

Trong một dòng có nhiều URL lỗi: sắp URL theo traffic tự nhiên giảm dần, ghi «sửa trước» cho nhóm đầu. Vẫn sửa trọn mọi URL của dòng trong một lượt, vì bước 4.4 chấm pass theo cả hạng mục.

Nguồn: [Ahrefs: Technical SEO](https://ahrefs.com/blog/technical-seo/) · [Ahrefs: SEO audit](https://ahrefs.com/blog/seo-audit/).

## Trạng thái Page indexing

Dòng lấy từ mục 23 ghi đúng tên lý do như báo cáo Page indexing hiện và ghi nhóm xử lý. Bảng xếp mọi lý do vào ba nhóm nằm ở `technical.md`, phần cách kiểm dùng cho mục 23.

- **Nhóm Google coi là bình thường:** không lập việc sửa; ghi lý do giữ nguyên trong kế hoạch. Ví dụ: «Alternate page with proper canonical tag»; «Page with redirect». «Not found (404)» của trang đã gỡ mà không có trang thay: gỡ mọi link còn trỏ tới URL đó theo mục 11.
- **Nhóm sửa nếu là trang cần index:** lập việc cho URL thuộc danh sách trang cần SEO. URL có noindex theo mục 26 hoặc bị robots.txt chặn theo mục 2 thì để nguyên, ghi lý do. URL khác còn lại trong nhóm này: ghi số URL, đưa vào «Cần Leader SEO quyết», vì mục 23 chấm theo điều kiện «không còn lỗi Search Console đang báo mà chưa xử lý».
- **Nhóm phải sửa:** lập việc cho mọi URL.

Ba nhóm chỉ để chọn cách xử lý. Kết luận mục 23 theo `technical.md`.

Chỉ sửa được lỗi có cột Source là «Website».

Nguồn: [Page indexing report](https://support.google.com/webmasters/answer/7440203?hl=en).

## Thời gian Google ghi nhận

| Loại việc | Google cần bao lâu | Bằng chứng trên site tại D+14 | Theo dõi tiếp ở C.4 |
| --- | --- | --- | --- |
| Thay đổi cần Google crawl lại (redirect, canonical, title, nội dung) | Vài ngày tới vài tuần; xin crawl lại nhiều lần không nhanh hơn | Mã trạng thái, mã nguồn, URL Inspection «Test live URL» | Bản index của URL |
| noindex mới đặt | Có thể nhiều tháng Googlebot mới quay lại trang; xin crawl lại bằng URL Inspection | Thẻ hoặc header có trong phản hồi, live test | URL đã rời kết quả |
| Lỗi trong Page indexing | «Validate fix» thường tới khoảng hai tuần, có ca lâu hơn | Mọi URL của lỗi đã sửa trên site, có ngày bấm «Validate fix» | Kết quả xác nhận |
| Core Web Vitals thực địa (cảnh báo của mục 22) | Dữ liệu là cửa sổ 28 ngày | Ba số nội bộ của mục 22 đo sau sửa: thời gian tải, điểm Desktop, điểm Mobile | Số thực địa sau 28 ngày |
| robots.txt | Google lưu bản đệm tới 24 giờ | Tệp live, báo cáo robots.txt | Không |
| Đổi URL | Site nhỏ và vừa: vài tuần để phần lớn trang chuyển sang URL mới; site lớn lâu hơn | Bảng ánh xạ, redirect chạy đúng từng URL | Index và traffic của URL mới |

Bảng này dùng để ghi cột «Thời gian Google ghi nhận» của kế hoạch và ghi chú «đang chờ Google» của biên bản 4.4. Bảng không đổi cách tính: tỉ lệ P0, P1 tính trên mọi điều kiện tại D+14 theo quy tắc 4 của `technical.md`; điều kiện chưa thoả vì Google chưa ghi nhận vẫn là chưa pass.

Nguồn: [Ask Google to recrawl your URLs](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl) · [Page indexing report](https://support.google.com/webmasters/answer/7440203?hl=en) · [Core Web Vitals report](https://support.google.com/webmasters/answer/9205520?hl=en).

## Đổi URL và chuyển trang

URL lệch mẫu của mục 15 là Không đạt và có dòng trong kế hoạch. Theo Google: URL nên dùng từ dễ đọc thay cho mã số, nối bằng gạch ngang, theo ngôn ngữ người dùng, bỏ tham số thừa, thống nhất một kiểu chữ hoa thường; Google không yêu cầu cấp thư mục; đổi URL làm thứ hạng biến động tạm thời. Dòng đổi URL đang có traffic đánh dấu «rủi ro cao», ghi cảnh báo và tư vấn theo mục «Cảnh báo theo nguồn ngoài»; đổi URL khi Leader SEO giao từng trường hợp.

Dòng đổi URL có đủ tám việc:

1. Bảng ánh xạ từng URL cũ sang URL mới, gồm cả URL nhúng (ảnh, tệp).
2. Redirect vĩnh viễn phía máy chủ (301 hoặc 308), một bước tới URL cuối.
3. Không dồn nhiều URL cũ về một trang không liên quan như trang chủ.
4. Sửa link nội bộ sang URL mới.
5. Mỗi URL mới có canonical tự trỏ.
6. Sitemap chứa URL mới, nộp lại.
7. Cập nhật hreflang nếu site có.
8. Giữ redirect càng lâu càng tốt, thường ít nhất 1 năm.

Site nhỏ và vừa chuyển mọi URL cùng lúc. Công cụ Change of Address chỉ dùng khi đổi tên miền hoặc tên miền con; chuyển HTTP sang HTTPS không cần.

Nguồn: [How to move a site](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) · [URL structure best practices](https://developers.google.com/search/docs/crawling-indexing/url-structure).

## Link và rel

- Link là thẻ `<a>` có `href`. Không dùng `onclick`, `routerLink` hay sự kiện JavaScript trên phần tử khác để điều hướng.
- Mọi trang cần SEO có ít nhất một link nội bộ trỏ tới.
- Anchor mô tả được trang đích, ngắn gọn. Không để «xem thêm», «tại đây», «bấm vào đây».
- Link ra ngoài: mục 4(a) đòi nofollow cho từng link, không dùng chế độ mặc định; làm theo điều kiện này.
- Theo Google: link ra ngoài thông thường, link dẫn nguồn không cần `rel`; link trả tiền, quảng cáo dùng `rel="sponsored"`; link do người dùng tạo (bình luận, diễn đàn) dùng `rel="ugc"`. Thêm `sponsored`, `ugc` cạnh nofollow cho hai loại link này và ghi cảnh báo.

Nguồn: [Link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) · [Qualify your outbound links to Google](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links).

## Trang mồ côi

Chia hướng xử lý theo từng trang:

| Loại trang | Cách làm |
| --- | --- |
| Có giá trị, cần SEO | Thêm link nội bộ từ một trang liên quan không mồ côi, hoặc từ menu |
| Cố ý tách khỏi cấu trúc site (landing quảng cáo) | noindex, vẫn cho crawl |
| Trang cũ đã có trang mới thay | 301 về trang mới |
| Hết giá trị | Xoá; có backlink thì 301 về trang gần nội dung nhất |
| Phục vụ chiến dịch ngắn ngày | Để nguyên, ghi lý do và ngày kết thúc chiến dịch |

Nguồn: [Semrush: Orphan pages](https://www.semrush.com/blog/orphan-pages/).

## Cảnh báo theo nguồn ngoài

Các việc dưới đây là điều kiện đạt của `technical.md`. Google nói khác. Agent lập việc theo điều kiện nội bộ; mỗi việc ghi «Cảnh báo» (Google nói gì, hiện trạng đo theo cách của Google) và «Tư vấn» (ở website này làm đúng điều kiện nội bộ có rủi ro gì, nên làm gì), đưa vào «Cần Leader SEO quyết». Leader SEO giao thì sửa đúng điều kiện nội bộ. Cảnh báo không đổi kết quả cần đạt, không đổi cấp.

| Việc theo điều kiện nội bộ | Google ghi gì | Tư vấn nêu gì |
| --- | --- | --- |
| Đặt `priority` theo loại trang trong sitemap (mục 1) | Google bỏ qua `priority` và `changefreq` | Việc này không đổi cách Google đọc sitemap; `lastmod` đúng ngày sửa thật mới được Google dùng |
| Gắn nofollow cho từng link ra ngoài (mục 4) | Link thường không cần `rel`; `sponsored` cho link trả tiền, `ugc` cho link người dùng tạo | Link trả tiền và link người dùng tạo nên có thêm `sponsored`, `ugc` |
| Không để link 302 (mục 13) | 302, 307 là chuyển tạm hợp lệ, Google giữ URL nguồn trong kết quả | 302 nào là chuyển tạm có chủ đích; đổi sang 301 thì Google lấy URL đích làm canonical |
| Trang phân trang canonical về link gốc (mục 14, 20) | Google ghi: không dùng trang đầu của chuỗi làm canonical; mỗi trang nên canonical về chính nó | Sản phẩm và link từ trang 2 trở đi có thể không được Google ghi nhận; số sản phẩm chỉ có link từ trang 2 trở đi |
| `rel="next"`, `rel="prev"` cho phân trang thường (mục 20) | Google không còn dùng, không ảnh hưởng index | Các trang nên nối nhau bằng `<a href>` |
| Admin, đăng nhập vừa bị robots.txt chặn (mục 2) vừa có noindex (mục 26) | Trang bị robots.txt chặn thì Google không đọc được noindex; URL vẫn có thể hiện trong kết quả, không có mô tả | URL nào đang hiện trên Google dù đã chặn; cách Google nêu ở mục «noindex và gỡ URL» |
| Đổi URL lệch mẫu thư mục (mục 15) | Google không yêu cầu cấp thư mục trong URL; đổi URL làm thứ hạng biến động tạm thời | Traffic tự nhiên của nhóm URL sẽ đổi; phương án giữ URL cũ và áp mẫu cho URL mới |
| Khai `lang="vi"` (mục 7) | Google nhận ngôn ngữ từ nội dung trang, không dựa vào `lang` | Thẻ có ích cho trình duyệt và trình đọc màn hình |

Nguồn: [Meta tags and attributes that Google supports](https://developers.google.com/search/docs/crawling-indexing/special-tags) · các nguồn dẫn ở từng mục dưới.

