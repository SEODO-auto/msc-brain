> Trích nguyên văn các mục skill này dùng, từ `tieu-chuan/thuc-thi-onsite.md` của kho msc-seo-skills. Không sửa chữ, không sửa số. Bản đầy đủ: `tieu-chuan/thuc-thi-onsite.md`.

# Thực thi onsite theo hướng dẫn của Google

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

## Redirect

- Dùng redirect phía máy chủ. Meta refresh chỉ khi nền tảng không làm được phía máy chủ; JavaScript chỉ khi không làm được cả hai cách kia, vì Google có thể không thấy redirect nếu dựng trang lỗi.
- Chuyển vĩnh viễn: 301 hoặc 308. Google hiện URL đích trong kết quả.
- Theo Google, chuyển tạm thật sự (khuyến mãi ngắn ngày, chuyển theo đăng nhập) dùng 302 hoặc 307; Google giữ URL nguồn trong kết quả.
- Gặp 302 trong báo cáo audit: mục 13 Không đạt, lập việc đổi sang 301. Hỏi mục đích trước khi sửa; 302 là chuyển tạm có chủ đích thì ghi cảnh báo và tư vấn, Leader SEO quyết giữ hay đổi.
- Đích là URL cuối, một bước (mục 13: không có chuỗi chuyển hướng). Theo Google, Googlebot theo tối đa 10 bước và nên tránh chuỗi dài.
- Sửa redirect thì sửa luôn link nội bộ trỏ thẳng tới URL đích.

Nguồn: [Redirects and Google Search](https://developers.google.com/search/docs/crawling-indexing/301-redirects) · [How HTTP status codes affect Google's crawlers](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes).

## Canonical và phân trang

- Thẻ `rel="canonical"` nằm trong `<head>` của HTML gốc, URL tuyệt đối. JavaScript không được đổi thẻ này.
- Không trỏ canonical tới URL có phần sau dấu `#`.
- Không khai hai canonical khác nhau bằng hai cách (thẻ, header, sitemap, redirect).
- Sửa canonical thì sửa luôn link nội bộ và sitemap về cùng URL đó.
- Phân trang: điều kiện nội bộ ở mục 14(c) và mục 20 là trang phân trang canonical về link gốc; làm theo điều kiện này. Theo Google: mỗi trang của chuỗi có URL riêng (ví dụ `?page=2`), canonical tự trỏ, các trang nối nhau bằng `<a href>`; ghi cảnh báo và tư vấn. Không dùng phần sau dấu `#` làm số trang. Trang 1 dùng thống nhất một dạng URL, có hoặc không có `?page=1`.
- «Tải thêm» và cuộn vô hạn phải có URL phân trang tương ứng, vì Google không bấm nút và không tương tác với trang.

Nguồn: [How to specify a canonical URL](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) · [Pagination and incremental page loading](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading) · [Fix lazy-loaded content](https://developers.google.com/search/docs/crawling-indexing/javascript/lazy-loading).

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

