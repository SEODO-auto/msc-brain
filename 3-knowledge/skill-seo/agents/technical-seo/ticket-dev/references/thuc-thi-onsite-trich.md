> Trích nguyên văn các mục skill này dùng, từ `tieu-chuan/thuc-thi-onsite.md` của kho msc-seo-skills. Không sửa chữ, không sửa số. Bản đầy đủ: `tieu-chuan/thuc-thi-onsite.md`.

# Thực thi onsite theo hướng dẫn của Google

## Cách dùng tệp này

- Chia việc giữa hai tệp: `technical.md` ghi điều kiện đạt và cách lấy bằng chứng khi audit, gọi theo số hạng mục (viết «mục 14» là hạng mục 14 của `technical.md`). Tệp này ghi cách lập việc, cách sửa, cách kiểm sau sửa và thời gian Google ghi nhận.
- Hai tệp lệch nhau về một điều kiện hay một con số thì theo `technical.md` và ghi chỗ lệch vào «Cần Leader SEO quyết».
- Thao tác theo từng nền tảng (WordPress, Haravan, code riêng) lấy ở `../cam-nang/huong-dan-technical-onsite.md`. Kết quả cần đạt của mỗi việc là điều kiện của `technical.md`. Cẩm nang và tệp này lệch nhau về cách thao tác mà không đụng điều kiện đạt thì theo tệp này.
- Việc có dòng trong mục «Cảnh báo theo nguồn ngoài»: vẫn lập việc theo điều kiện nội bộ, ghi «Cảnh báo» và «Tư vấn», đưa vào «Cần Leader SEO quyết». Agent không tự đổi cách sửa theo Google.
- Kế hoạch cũ hoặc Cẩm nang đòi một cách sửa nằm trong mục «Việc không làm»: không làm theo, ghi vào «Cần Leader SEO quyết».

## Việc không làm

Các việc dưới đây không thuộc điều kiện đạt nào của `technical.md`. Không dùng làm cách sửa.

| Việc | Vì sao | Làm thay |
| --- | --- | --- |
| Gắn nofollow cho link nội bộ để chặn crawl | Google ghi: muốn chặn lấy một trang trên chính site thì dùng robots.txt | `Disallow` trong robots.txt |
| Đặt noindex cho trang phân trang | Trang Google chỉ nêu noindex cho URL lọc và sắp xếp | Để trang phân trang index bình thường |
| Dùng robots.txt, noindex hay công cụ Removals để xử lý trùng lặp | Google ghi không dùng các cách này để gộp URL trùng | Redirect hoặc `rel="canonical"` |
| Chuyển hàng loạt URL lỗi về trang chủ | Google ghi: không chuyển nhiều URL cũ về một đích không liên quan | 301 về trang thay thế đúng nội dung, không có thì 404 hoặc 410 |
| Thêm `crawl-delay`; dùng 401, 403 để giảm tải crawl | Google không hỗ trợ `crawl-delay`; 4xx (trừ 429) không đổi tốc độ crawl | 503 hoặc 429 tạm thời theo mục «Tạm đóng site khi sửa» |

## Kiểm sau sửa

Mỗi việc kiểm hai lớp: trên site, rồi bằng công cụ Google.

| Loại việc | Kiểm trên site | Kiểm bằng công cụ Google |
| --- | --- | --- |
| Redirect | Lệnh xem header từng URL cũ (`curl -sIL`): mã trả về, số bước, URL cuối | URL Inspection «Test live URL» trên URL đích |
| robots.txt | Tệp trả 200, nội dung đúng bản đã sửa | Báo cáo robots.txt, sửa gấp thì bấm «Request a recrawl»; URL Inspection «Test live URL» một URL cần mở và một URL cần chặn |
| noindex | Thẻ meta robots hoặc header `X-Robots-Tag` trong phản hồi | URL Inspection «Test live URL»: trang có cho index không |
| Canonical | Thẻ trong `<head>` của HTML gốc và của HTML đã dựng | URL Inspection «Test live URL»: canonical khai báo. Canonical Google chọn chỉ có ở bản index, xem lại ở C.4 |
| Sitemap | Tệp trả 200; mọi URL trong tệp trả 200 và là canonical | Báo cáo Sitemaps: trạng thái «Success», số trang đọc được |
| 404, soft 404 | URL không tồn tại trả 404; URL đã chuyển trả 301 | URL Inspection «Test live URL» |
| Structured data | JSON-LD có trong HTML ban đầu | Rich Results Test trước và sau sửa |
| Tốc độ | Thời gian tải đo bằng cùng công cụ với bước 1.4 | PageSpeed Insights: điểm Desktop và Mobile theo ngưỡng mục 22; ghi thêm LCP, INP, CLS, tách di động và máy tính, làm cảnh báo |
| Lỗi Page indexing | Mọi URL của lỗi đã sửa | «Validate fix» một lần, ghi ngày; không bấm lại khi đang chạy |

- URL Inspection mặc định hiện bản index gần nhất. Bấm «Test live URL» để thấy bản đang chạy, «View tested page» để lấy HTML đã dựng và ảnh chụp.
- Live test không kiểm trang trùng lặp, không xét sitemap, tác vụ thủ công hay yêu cầu gỡ URL.
- Chưa có quyền Search Console: ghi «chưa kiểm được bằng công cụ Google», ai cấp quyền. Rich Results Test và PageSpeed Insights không cần quyền.

Nguồn: [URL Inspection tool](https://support.google.com/webmasters/answer/9012289?hl=en) · [Sitemaps report](https://support.google.com/webmasters/answer/7451001?hl=en) · [Page indexing report](https://support.google.com/webmasters/answer/7440203?hl=en).

## Tạm đóng site khi sửa

- Ưu tiên sửa không đóng site. Bật chế độ bảo trì chỉ khi việc sửa làm site hỏng giao diện hoặc mất đơn trong lúc làm.
- Khi phải đóng: trả 503 (hoặc 429). Không trả 200 kèm trang «đang bảo trì», vì mã 200 báo với Google rằng đó là nội dung thật của trang.
- Không để 503 hoặc 429 quá khoảng hai ngày. Quá mốc này Google giảm crawl lâu dài và loại URL khỏi chỉ mục.
- Ghi giờ bật và giờ tắt chế độ bảo trì vào danh sách việc.

Nguồn: [Troubleshoot crawling errors](https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors) · [Crawl stats report](https://support.google.com/webmasters/answer/9679690?hl=en).

## Xác minh Search Console

- Tài sản loại Tên miền (Domain) gộp mọi tên miền con, giao thức và đường dẫn, xác minh bằng bản ghi DNS. Dùng loại này trước khi gộp www và non-www hoặc lên HTTPS, vì tài sản tiền tố URL chỉ phủ đúng một tiền tố và dữ liệu sẽ đứt sau khi đổi phiên bản.
- Quyền chỉ còn khi Google còn thấy mã xác minh: tệp HTML, thẻ meta, mã Google Analytics, container Google Tag Manager, bản ghi DNS. Mã bị gỡ mà không khôi phục thì quyền hết hạn sau thời gian ân hạn; Google không ghi số ngày.
- Trước khi sửa `<head>`, đổi theme, gỡ plugin, sửa DNS: ghi phương thức xác minh đang dùng và giữ nguyên mã đó. Sau khi sửa: mở Search Console kiểm còn quyền.

Nguồn: [Add a website property](https://support.google.com/webmasters/answer/34592?hl=en) · [Verify your site ownership](https://support.google.com/webmasters/answer/9008080?hl=en).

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

## Redirect

- Dùng redirect phía máy chủ. Meta refresh chỉ khi nền tảng không làm được phía máy chủ; JavaScript chỉ khi không làm được cả hai cách kia, vì Google có thể không thấy redirect nếu dựng trang lỗi.
- Chuyển vĩnh viễn: 301 hoặc 308. Google hiện URL đích trong kết quả.
- Theo Google, chuyển tạm thật sự (khuyến mãi ngắn ngày, chuyển theo đăng nhập) dùng 302 hoặc 307; Google giữ URL nguồn trong kết quả.
- Gặp 302 trong báo cáo audit: mục 13 Không đạt, lập việc đổi sang 301. Hỏi mục đích trước khi sửa; 302 là chuyển tạm có chủ đích thì ghi cảnh báo và tư vấn, Leader SEO quyết giữ hay đổi.
- Đích là URL cuối, một bước (mục 13: không có chuỗi chuyển hướng). Theo Google, Googlebot theo tối đa 10 bước và nên tránh chuỗi dài.
- Sửa redirect thì sửa luôn link nội bộ trỏ thẳng tới URL đích.

Nguồn: [Redirects and Google Search](https://developers.google.com/search/docs/crawling-indexing/301-redirects) · [How HTTP status codes affect Google's crawlers](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes).

## robots.txt

- robots.txt dùng để quản lý crawl. Không dùng để giữ trang khỏi kết quả tìm kiếm.
- Mỗi giao thức, host và cổng một tệp riêng; tệp của `https://www.website-khach.vn` không áp cho bản non-www.
- Tệp không được trả lỗi 5xx, vì khi đó Google có thể ngừng crawl cả site. Tệp trả 4xx (trừ 429) thì Google coi như không có luật chặn.
- Google hỗ trợ bốn trường: `user-agent`, `allow`, `disallow`, `sitemap`. Dòng `Sitemap:` ghi URL đầy đủ có giao thức và host.
- Không chặn CSS, JavaScript cần để dựng trang.
- Google lưu bản đệm tới 24 giờ. Sửa gấp (lỡ chặn nhầm trang cần SEO, vừa sửa lỗi lấy tệp) thì bấm «Request a recrawl» trong báo cáo robots.txt của Search Console.
- Kiểm một URL có bị chặn bằng URL Inspection.

Nguồn: [How Google interprets the robots.txt specification](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec) · [robots.txt report](https://support.google.com/webmasters/answer/6062598?hl=en) · [Introduction to robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro).

## noindex và gỡ URL

Cách Google nêu cho mỗi nhóm trang. Điều kiện nội bộ ở mục 2 và mục 26 đòi cả `Disallow` và noindex cho trang admin, đăng nhập: làm theo điều kiện nội bộ và ghi cảnh báo theo mục «Cảnh báo theo nguồn ngoài».

| Nhóm trang | Cách làm theo Google |
| --- | --- |
| Không cần Google crawl (admin, đăng nhập, giỏ hàng, thanh toán, tìm kiếm nội bộ, URL lọc) | `Disallow` trong robots.txt. Không đặt thêm noindex |
| Đang nằm trong kết quả và cần biến mất (trang rác, trang mỏng, trang thử) | `noindex`, và mở cho Google crawl tới khi URL rời kết quả |
| Có dữ liệu riêng tư | Đặt mật khẩu |

- Tệp không phải HTML (PDF, ảnh, video) đặt noindex bằng header `X-Robots-Tag`.
- Nhiều quy tắc robots mâu thuẫn trên một trang thì quy tắc chặt hơn thắng. Kiểm cả thẻ meta và header trước khi kết luận trang index được.
- Công cụ Removals chỉ ẩn URL khoảng sáu tháng và cần quyền chủ sở hữu. Muốn gỡ hẳn: xoá nội dung để trả 404 hoặc 410, đặt mật khẩu, hoặc noindex.

Nguồn: [Block Search indexing with noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing) · [Robots meta tag specifications](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag) · [Removals tool](https://support.google.com/webmasters/answer/9689846?hl=en).

## Canonical và phân trang

- Thẻ `rel="canonical"` nằm trong `<head>` của HTML gốc, URL tuyệt đối. JavaScript không được đổi thẻ này.
- Không trỏ canonical tới URL có phần sau dấu `#`.
- Không khai hai canonical khác nhau bằng hai cách (thẻ, header, sitemap, redirect).
- Sửa canonical thì sửa luôn link nội bộ và sitemap về cùng URL đó.
- Phân trang: điều kiện nội bộ ở mục 14(c) và mục 20 là trang phân trang canonical về link gốc; làm theo điều kiện này. Theo Google: mỗi trang của chuỗi có URL riêng (ví dụ `?page=2`), canonical tự trỏ, các trang nối nhau bằng `<a href>`; ghi cảnh báo và tư vấn. Không dùng phần sau dấu `#` làm số trang. Trang 1 dùng thống nhất một dạng URL, có hoặc không có `?page=1`.
- «Tải thêm» và cuộn vô hạn phải có URL phân trang tương ứng, vì Google không bấm nút và không tương tác với trang.

Nguồn: [How to specify a canonical URL](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) · [Pagination and incremental page loading](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading) · [Fix lazy-loaded content](https://developers.google.com/search/docs/crawling-indexing/javascript/lazy-loading).

## Sitemap

- Sitemap làm đủ năm điều kiện của mục 1, gồm đường dẫn `/sitemap.xml` và `priority` theo loại trang.
- Chỉ chứa URL muốn hiện trên Google: URL canonical, trả 200, dạng tuyệt đối.
- `lastmod` ghi ngày sửa đáng kể gần nhất. Google chỉ dùng khi giá trị nhất quán và kiểm chứng được.
- Theo Google, mỗi tệp tối đa 50.000 URL hoặc 50 MB chưa nén; vượt thì chia tệp và dùng sitemap index. Tệp `sitemap_index.xml` do plugin sinh hợp lệ với Google; mục 1(a) vẫn đòi sitemap tại `/sitemap.xml`.
- Nộp ở báo cáo Sitemaps (cần quyền chủ sở hữu) và khai dòng `Sitemap:` trong robots.txt.
- Nộp sitemap là một gợi ý, không bảo đảm Google crawl các URL đó.

Nguồn: [Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) · [Sitemaps report](https://support.google.com/webmasters/answer/7451001?hl=en).

## 404 và soft 404

Chọn theo từng URL lỗi:

| Tình trạng URL | Cách làm |
| --- | --- |
| Đã chuyển sang URL khác hoặc có trang thay thế đúng nội dung | 301 về trang đó, sửa link nội bộ |
| Đã gỡ hẳn, không có trang thay | Trả 404 hoặc 410, gỡ link nội bộ trỏ tới |
| Trang báo lỗi hoặc trang rỗng đang trả 200 (soft 404) | Trả đúng 404, hoặc bổ sung nội dung nếu là trang cần giữ |

Trang 404 tuỳ chỉnh giữ giao diện site, trả đúng mã 404, có link về trang chủ và nội dung phổ biến.

Nguồn: [Troubleshoot crawling errors](https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors).

## Link và rel

- Link là thẻ `<a>` có `href`. Không dùng `onclick`, `routerLink` hay sự kiện JavaScript trên phần tử khác để điều hướng.
- Mọi trang cần SEO có ít nhất một link nội bộ trỏ tới.
- Anchor mô tả được trang đích, ngắn gọn. Không để «xem thêm», «tại đây», «bấm vào đây».
- Link ra ngoài: mục 4(a) đòi nofollow cho từng link, không dùng chế độ mặc định; làm theo điều kiện này.
- Theo Google: link ra ngoài thông thường, link dẫn nguồn không cần `rel`; link trả tiền, quảng cáo dùng `rel="sponsored"`; link do người dùng tạo (bình luận, diễn đàn) dùng `rel="ugc"`. Thêm `sponsored`, `ugc` cạnh nofollow cho hai loại link này và ghi cảnh báo.

Nguồn: [Link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) · [Qualify your outbound links to Google](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links).

## Structured data

- Định dạng Google khuyến nghị là JSON-LD.
- Dữ liệu khai báo khớp nội dung đang hiển thị trên trang. Không đánh dấu nội dung người đọc không thấy.
- Trang có structured data không bị robots.txt chặn.
- Mã `Product` nằm trong HTML ban đầu. Khi sửa qua mu-plugin thì in JSON-LD từ phía máy chủ, không sinh bằng JavaScript, vì Google ghi mã sinh động làm việc lấy dữ liệu sản phẩm kém tin cậy.
- Chạy Rich Results Test trước và sau khi sửa. Mã hợp lệ không bảo đảm Google hiện rich result.

Nguồn: [General structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) · [Merchant listing structured data](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing).

