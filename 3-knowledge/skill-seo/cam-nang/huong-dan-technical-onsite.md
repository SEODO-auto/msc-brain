# Hướng dẫn Technical (Onsite)

Danh mục: Kỹ thuật SEO Technical

Hướng dẫn chi tiết 25 hạng mục kỹ thuật: định nghĩa, lý do, tiêu chuẩn, quy trình thực thi và file mẫu.

### 1.1. Định nghĩa

XML Sitemap là một file có định dạng XML liệt kê tất cả các URL quan trọng trên website, đóng vai trò như một bản đồ chỉ dẫn cho công cụ tìm kiếm.

### 1.2. Tại sao SEO cần yếu tố đó?

Sitemap giúp công cụ tìm kiếm:

  - Khám phá nhanh chóng và lập chỉ mục đầy đủ tất cả các trang, kể cả những trang nằm sâu trong cấu trúc website mà bot khó có thể tìm thấy thông qua liên kết nội bộ thông thường.
  - Hiểu được tầm quan trọng tương đối của từng trang thông qua thẻ priority và tần suất cập nhật qua thẻ changefreq.
  - Nhận biết ngay lập tức khi có nội dung mới được xuất bản, rút ngắn thời gian index.

### 1.3. Tiêu chuẩn

- Website phải có file sitemap.xml tại đường dẫn cố định: <https://domain/sitemap.xml>.
  - Phải thông báo vị trí file sitemap.xml cho Google thông qua Google Search Console.
  - Sitemap phải được tự động cập nhật khi có trang mới được tạo ra.
  - Tuyệt đối không được chứa các URL bị lỗi (như 301, 302, 404,…).
  - Cần đánh trọng số ưu tiên (priority) cho các URL:

      - Trang chủ: 1.0
      - Các Landing SEO quan trọng: 0.9
      - Danh mục chính: 0.8
      - Bài viết: 0.7 - 0.5
      - Các URL còn lại: 0.4

### 1.4. Quy trình thực thi

Bước 1: Kiểm tra sitemap hiện có  
Truy cập <https://yourdomain.com/sitemap.xml> trên trình duyệt để xác định website đã có sitemap chưa.

Bước 2: Tạo sitemap (nếu chưa có)

  - WordPress (dùng Yoast SEO):

    1.  Vào SEO > General > Features
    2.  Chuyển trạng thái "XML sitemaps" sang ON
    3.  Lưu thay đổi
  - Haravan:

    1.  Vào Cài đặt > Công cụ SEO
    2.  Tìm mục Sitemap và kích hoạt tính năng
  - Website code tùy chỉnh: Yêu cầu lập trình viên triển khai cơ chế tự động tạo và cập nhật sitemap khi có nội dung mới.

Bước 3: Khai báo với Google Search Console

1.  Đăng nhập Google Search Console
2.  Chọn property website của bạn
3.  Vào mục Sitemaps trong menu bên trái
4.  Nhập "sitemap.xml" vào ô thêm sitemap mới
5.  Nhấn Submit

Bước 4: Kiểm tra và xác nhận  
Sau 24-48 giờ, kiểm tra lại mục Sitemaps trong GSC để đảm bảo không có lỗi và số URL được gửi đi khớp với thực tế.

#### 1.4.2 XML Sitemap với Plugin XML Sitemap Generator (cho WordPress)

Bước 1: Cài đặt và Kích hoạt Plugin

1.  Truy cập WordPress Dashboard > Plugins > Add New.
2.  Tìm kiếm "XML Sitemap Generator".
3.  Cài đặt và kích hoạt plugin (thường là "XML Sitemap & Google News" hoặc tương tự).

Bước 2: Cấu hình Sitemap

1.  Sau khi kích hoạt, tìm menu của plugin (thường ở setting hoặc menu chính).
2.  Điều hướng đến phần Sitemap Settings hoặc General Settings.
3.  Chọn loại nội dung cần đưa vào sitemap: Posts, Pages, Categories, Tags, v.v.
4.  Thiết lập mức độ ưu tiên (Priority):

      - Trang chủ: 1.0
      - Trang dịch vụ/giới thiệu: 0.9
      - Danh mục: 0.8
      - Bài viết/Sản phẩm: 0.6 - 0.7
5.  Thiết lập tần suất cập nhật (Change Frequency):

      - Trang chủ: daily
      - Bài viết: monthly
      - Danh mục: weekly

Bước 3: Tạo và Xác nhận Sitemap

1.  Lưu cấu hình và truy cập đường dẫn sitemap (thường là yourdomain.com/sitemap.xml).
2.  Kiểm tra kỹ để đảm bảo không có URL lỗi hoặc trùng lặp.

Bước 4: Khai báo với Google Search Console

1.  Đăng nhập GSC > Chọn property.
2.  Vào Sitemaps > Nhập sitemap.xml.
3.  Submit và theo dõi trạng thái.

### 1.5. File mẫu & Ví dụ

xml

<?xml version="1.0" encoding="UTF-8"?>

<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

  <url>

    <loc>https://example.com/</loc>

    <lastmod>2024-01-15</lastmod>

    <changefreq>daily</changefreq>

    <priority>1.0</priority>

  </url>

  <url>

    <loc>https://example.com/danh-muc-chinh</loc>

    <lastmod>2024-01-10</lastmod>

    <changefreq>weekly</changefreq>

    <priority>0.8</priority>

  </url>

</urlset>

## 2. Robots.txt



### 2.1. Định nghĩa

Robots.txt là file văn bản đặt tại thư mục gốc của website, cung cấp hướng dẫn cho bot công cụ tìm kiếm về khu vực được phép hoặc không được phép thu thập thông tin.

### 2.2. Tại sao SEO cần yếu tố đó?

Robots.txt có vai trò quan trọng trong việc:

  - Bảo vệ các khu vực nhạy cảm như trang quản trị, khu vực thanh toán khỏi việc bị index.
  - Tối ưu ngân sách thu thập của bot, hướng chúng tập trung vào các trang quan trọng có giá trị SEO.
  - Ngăn chặn việc lãng phí tài nguyên server khi bot truy cập vào các trang không cần thiết.
  - Chỉ đường trực tiếp tới vị trí của sitemap.

### 2.3. Tiêu chuẩn

- Phải có file robots.txt tại đường dẫn <https://domain.com/robots.txt>.
  - File Robots.txt cần chứa dòng khai báo sitemap.xml với cấu trúc: Sitemap: <https://domain.com/sitemap.xml>.
  - Cấu hình chặn các công cụ tìm kiếm quét qua những thư mục/đường dẫn không nên lập chỉ mục để tăng tính bảo mật.
  - Website Thương mại điện tử: Robot nên chặn các trang liên quan đến thanh toán.
  - Không được chặn Google đọc các file CSS và JavaScript.

### 2.4. Quy trình thực thi

Bước 1: Kiểm tra file robots.txt hiện tại  
Truy cập <https://yourdomain.com/robots.txt> để xem nội dung hiện có.

Bước 2: Tạo hoặc chỉnh sửa file robots.txt

  - WordPress (dùng Yoast SEO):

    1.  Vào SEO > Settings > Tools
    2.  Chọn File Editor
    3.  Chỉnh sửa nội dung theo mẫu chuẩn
    4.  Lưu thay đổi
  - Haravan:

    1.  Vào Cài đặt > Công cụ SEO
    2.  Tìm mục Robots.txt và chỉnh sửa nội dung
  - Website code: Tạo file robots.txt và upload lên thư mục gốc của hosting.

Bước 3: Kiểm tra bằng công cụ Google

1.  Truy cập Google Search Console
2.  Vào Settings > Robots.txt Tester
3.  Kiểm tra và xác nhận không có lỗi

Bước 4: Theo dõi và điều chỉnh  
Theo dõi các báo cáo thu thập trong GSC để điều chỉnh robots.txt nếu cần.

#### 2.4.1 Tạo Robots.txt bằng Share Hosting (cPanel)

Bước 1: Truy cập cPanel

1.  Đăng nhập vào tài khoản hosting.
2.  Tìm và click vào File Manager.

Bước 2: Tạo/Tìm file Robots.txt

1.  Trong File Manager, chọn public_html.
2.  Kiểm tra xem đã có file robots.txt chưa:

      - Nếu có: Click chuột phải > Edit.
      - Nếu chưa: Click + File > đặt tên robots.txt.

Bước 3: Chỉnh sửa Nội dung

1.  Sao chép và dán nội dung mẫu phù hợp (xem bên dưới).
2.  Lưu ý quan trọng:

      - Chỉnh sửa yourdomain.com thành domain thực tế.
      - Kiểm tra kỹ các thư mục cần chặn trên server thực tế.

Bước 4: Kiểm tra và Xác nhận

1.  Truy cập yourdomain.com/robots.txt.
2.  Sử dụng công cụ Robots Testing Tool trong Google Search Console để kiểm tra lỗi.

### 2.5. File mẫu & Ví dụ



#### Mẫu 1: Website Dịch Vụ Thông Thường

*(Phù hợp cho website giới thiệu công ty, dịch vụ tư vấn, portfolio)*



    User-agent: *
    Allow: /
    # Chặn truy cập vào các khu vực quản trị và file hệ thống
    Disallow: /admin/
    Disallow: /wp-admin/
    Disallow: /cms/
    Disallow: /backend/
    Disallow: /includes/
    Disallow: /config/
    Disallow: /logs/
    # Chặn các tham số URL và truy vấn tìm kiếm nội bộ
    Disallow: /*?
    Disallow: /search/
    Disallow: /?s=
    # Chặn truy cập file hệ thống quan trọng
    Disallow: /readme.html
    Disallow: /license.txt
    Disallow: /wp-json/
    # Cho phép thu thập các file tài nguyên quan trọng
    Allow: /wp-admin/admin-ajax.php
    Allow: /assets/css/
    Allow: /assets/js/
    # Khai báo Sitemap
    Sitemap: https://yourdomain.com/sitemap.xml
    Sitemap: https://yourdomain.com/sitemap-posts.xml
    Sitemap: https://yourdomain.com/sitemap-pages.xml


Giải thích chi tiết:

  - Cho phép toàn bộ site vì website dịch vụ thường không có khu vực nhạy cảm như thanh toán.
  - Tập trung chặn các khu vực quản trị, backend và file cấu hình để tăng bảo mật.
  - Chặn tham số URL và tìm kiếm nội bộ để tránh nội dung trùng lặp.
  - Cho phép CSS/JS để Google hiểu đầy đủ về giao diện website.

### Mẫu 2: Website Bán Hàng (E-commerce)

*(Tối ưu cho Shopify, Haravan, WooCommerce, Magento)*



    User-agent: *
    Allow: /
    # QUAN TRỌNG: Chặn toàn bộ khu vực thanh toán và tài khoản người dùng
    Disallow: /checkout/
    Disallow: /cart/
    Disallow: /gio-hang/
    Disallow: /thanh-toan/
    Disallow: /my-account/
    Disallow: /tai-khoan/
    Disallow: /user/
    Disallow: /login/
    Disallow: /dang-nhap/
    Disallow: /register/
    Disallow: /dang-ky/
    # Chặn khu vực quản trị
    Disallow: /admin/
    Disallow: /wp-admin/
    Disallow: /vendor/
    Disallow: /backend/
    # Chặn các bộ lọc sản phẩm và tham số tìm kiếm
    Disallow: /*?filter_
    Disallow: /*?sort=
    Disallow: /*?min_price=
    Disallow: /*?max_price=
    Disallow: /search/
    Disallow: /tim-kiem/
    # Chặn các trang hệ thống và báo cáo
    Disallow: /app/
    Disallow: /cgi-bin/
    Disallow: /private/
    Disallow: /reports/
    # Cho phép thu thập các file quan trọng
    Allow: /wp-admin/admin-ajax.php
    Allow: /static/css/
    Allow: /static/js/
    Allow: /assets/images/
    # QUAN TRỌNG: Khai báo đầy đủ các Sitemap
    Sitemap: https://yourdomain.com/sitemap.xml
    Sitemap: https://yourdomain.com/sitemap-products.xml
    Sitemap: https://yourdomain.com/sitemap-categories.xml
    Sitemap: https://yourdomain.com/sitemap-blogs.xml


Giải thích chi tiết cho E-commerce:

  - Bảo vệ tuyệt đối khu vực thanh toán và thông tin khách hàng.
  - Chặn các bộ lọc sản phẩm để tránh nội dung trùng lặp và lãng phí ngân sách thu thập.
  - Tập trung bot vào sản phẩm, danh mục, bài viết blog.
  - Khai báo nhiều Sitemap chuyên biệt để quản lý tốt hơn lượng lớn URL.

## 3. Breadcrumb



### 3.1. Định nghĩa

Breadcrumb là hệ thống điều hướng phụ hiển thị vị trí hiện tại của người dùng trong hệ thống phân cấp của website.

### 3.2. Tại sao SEO cần yếu tố đó?

Breadcrumb mang lại nhiều lợi ích SEO quan trọng:

  - Cải thiện trải nghiệm người dùng bằng cách cung cấp ngữ cảnh vị trí và cách thức điều hướng trở lại.
  - Giảm tỷ lệ thoát trang khi người dùng dễ dàng di chuyển giữa các cấp độ nội dung.
  - Google có thể hiển thị breadcrumb trong kết quả tìm kiếm, làm tăng tỷ lệ nhấp chuột.
  - Cung cấp cho Google cái nhìn rõ ràng về cấu trúc website, giúp thiết lập hệ thống phân cấp nội dung hợp lý.

### 3.3. Tiêu chuẩn

- Đường dẫn điều hướng phải rõ ràng, tuân thủ đúng cấp bậc:
  - Danh mục cấp 2: Trang chủ > Danh mục cấp 1 > Danh mục cấp 2
  - Sản phẩm/Danh mục cấp 3: Trang chủ > Danh mục cấp 1 > Danh mục cấp 2 > Danh mục cấp 3 > Sản phẩm
  - Blog: Trang chủ > Danh mục blog cấp 1 > Danh mục blog cấp 2

### 3.4. Quy trình thực thi

Bước 1: Đánh giá hiện trạng  
Truy cập các trang danh mục con và sản phẩm để kiểm tra breadcrumb đã được tích hợp chưa.

Bước 2: Triển khai breadcrumb

  - WordPress (dùng Yoast SEO):

    1.  Vào SEO > Search Appearance > Breadcrumbs
    2.  Chuyển trạng thái sang Enabled
    3.  Thêm code sau vào file functions.php: add_theme_support('yoast-seo-breadcrumbs');
    4.  Thêm code hiển thị vào vị trí mong muốn trong theme
  - Haravan:

    1.  Vào Giao diện > Customize
    2.  Tìm mục Breadcrumb hoặc Đường dẫn liên kết
    3.  Kích hoạt và cấu hình hiển thị
  - Website code: Yêu cầu lập trình viên tích hợp breadcrumb theo đúng cấu trúc phân cấp.

Bước 3: Triển khai Schema Markup  
Thêm structured data BreadcrumbList để Google hiểu rõ cấu trúc breadcrumb. (thường khi bật breadcrumb bằng plugin Yoast SEO hay Rank Math thì đã được cài sẵn luôn Schema Markup)

Bước 4: Kiểm tra và tối ưu  
Kiểm tra hiển thị trên nhiều thiết bị và đảm bảo tất cả liên kết trong breadcrumb đều hoạt động.

### 3.5. Ví dụ

Hiển thị: Trang chủ › Điện thoại & Máy tính bảng › iPhone › iPhone 15 Pro Max

Schema Markup, check bằng (<https://validator.schema.org/>):

json

{

  "@context": "https://schema.org",

  "@type": "BreadcrumbList",

  "itemListElement": [

    {

      "@type": "ListItem",

      "position": 1,

      "name": "Trang chủ",

      "item": "https://example.com"

    },

    {

      "@type": "ListItem", 

      "position": 2,

      "name": "Điện thoại",

      "item": "https://example.com/dien-thoai"

    }

  ]

}

## 4. Link Out



### 4.1. Định nghĩa

Link Out là các liên kết từ website của bạn trỏ đến các domain bên ngoài.

### 4.2. Tại sao SEO cần yếu tố đó?

Quản lý link out hiệu quả giúp:

  - Kiểm soát giá trị liên kết (link juice) được truyền đi, tránh lãng phí ranking power.
  - Bảo vệ website khỏi các vấn đề liên quan đến việc liên kết đến các website spam hoặc chất lượng thấp.
  - Tuân thủ nguyên tắc của Google về việc kiểm soát liên kết ra ngoài.
  - Xây dựng uy tín khi chỉ liên kết đến các nguồn đáng tin cậy và có giá trị.

### 4.3. Tiêu chuẩn

- Các liên kết trỏ ra ngoài website bắt buộc phải sử dụng thuộc tính rel="nofollow".
  - Áp dụng cho từng link, không dùng chế độ mặc định.
  - Không có link out ra các website kém chất lượng hoặc link bị lỗi (404, 301...).

### 4.4. Quy trình thực thi

Bước 1: Kiểm tra link out hiện tại  
Sử dụng công cụ như Ahrefs, Semrush hoặc Screaming Frog để quét toàn bộ link out trên website.

Bước 2: Phân loại và đánh giá link out

  - Phân loại link out thành các nhóm: liên kết cần nofollow, liên kết có thể dofollow, liên kết cần xóa.
  - Đánh giá chất lượng website đích bằng các chỉ số DA, Trust Flow.

Bước 3: Triển khai thuộc tính nofollow

  - Thủ công: Thêm rel="nofollow" vào từng thẻ <a> khi đăng bài.
  - WordPress: Các plugin SEO thường có tùy chọn tự động thêm nofollow cho link ngoài.
  - Haravan: Thiết lập trong cài đặt SEO hoặc thêm thủ công khi nhập nội dung.

Bước 4: Kiểm tra định kỳ  
Thiết lập lịch kiểm tra link out định kỳ 3-6 tháng một lần để phát hiện và xử lý link xấu.

### 4.5. Ví dụ

html

*<!-- Link out với thuộc tính nofollow -->*

<a href="https://website-ben-ngoai.com" rel="nofollow">Tìm hiểu thêm</a>



*<!-- Link out với nofollow và mở tab mới -->*

<a href="https://website-ben-ngoai.com" rel="nofollow noopener" target="_blank">Tài liệu tham khảo</a>

## 5. The Open Graph



### 5.1. Định nghĩa

Open Graph (OG) là một giao thức cho phép kiểm soát cách nội dung website xuất hiện khi được chia sẻ trên các nền tảng mạng xã hội như Facebook, LinkedIn, và Twitter.

### 5.2. Tại sao SEO cần yếu tố đó?

Mặc dù Open Graph không trực tiếp ảnh hưởng đến thứ hạng tìm kiếm, nó đóng vai trò quan trọng trong việc:

  - Tối đa hóa tỷ lệ nhấp chuột (CTR) từ mạng xã hội, gián tiếp tạo ra lưu lượng truy cập chất lượng và tín hiệu tương tác tích cực.
  - Đảm bảo hình ảnh đại diện, tiêu đề và mô tả hiển thị chính xác và hấp dẫn, tăng khả năng lan truyền nội dung.

### 5.3. Tiêu chuẩn

- Khi bài viết được chia sẻ lên các mạng xã hội (Facebook, Zalo...) phải đảm bảo hiển thị đúng và đầy đủ: Ảnh đại diện, Tiêu đề bài viết, Mô tả.
  - Cần cài đặt những thuộc tính này tối thiểu cho những trang quan trọng (Trang chủ, danh mục chính, sản phẩm, bài viết).

### 5.4. Quy trình thực thi

Bước 1: Xác định các trang cần triển khai Open Graph  
Ưu tiên các trang quan trọng: Trang chủ, landing page, sản phẩm chính, bài viết nổi bật.

Bước 2: Triển khai các thẻ OG cơ bản

  - WordPress (Dùng Plugin Yoast SEO hoặc Rank Math):

    1.  Vào SEO > Social.
    2.  Tại tab Facebook, kích hoạt "Add Open Graph meta data".
    3.  Thiết lập ảnh mặc định cho Open Graph.
    4.  Với từng bài viết/c trang, plugin sẽ cung cấp các ô riêng để nhập tiêu đề, mô tả và ảnh cho OG.

Hoặc vào phần chỉnh sửa từng page/post > Social > Cài đặt ảnh và Title cho Page/Post đó

  - Haravan:

    1.  Tính năng này thường được tích hợp sẵn.
    2.  Vào phần cài đặt SEO của từng sản phẩm/trang để tùy chỉnh.
  - Website Code:  
    Thêm thủ công các thẻ meta vào phần <head> của website.
  - html

<meta property="og:title" content="Tiêu đề hấp dẫn cho MXH">

<meta property="og:description" content="Mô tả ngắn gọn, lôi cuốn.">

<meta property="og:image" content="https://example.com/duong-dan-anh-chia-se.jpg">

<meta property="og:url" content="https://example.com/duong-dan-trang">

  - <meta property="og:type" content="website">

Bước 3: Kiểm tra kết quả  
Sử dụng công cụ Facebook Sharing Debugger (<https://developers.facebook.com/tools/debug/>):

1.  Dán URL cần kiểm tra.
2.  Nhấn "Debug".
3.  Công cụ sẽ hiển thị preview và thông báo lỗi nếu có.

### 5.5. File mẫu & Ví dụ

html

*<!-- Các thẻ Open Graph cơ bản cho một bài viết -->*

<meta property="og:title" content="Cách tối ưu SEO Onpage cho người mới bắt đầu">

<meta property="og:description" content="Hướng dẫn chi tiết từ A đến Z về SEO Onpage, giúp website của bạn tăng hạng nhanh chóng.">

<meta property="og:image" content="https://example.com/images/og-seo-onpage.jpg">

<meta property="og:url" content="https://example.com/blog/cach-toi-uu-seo-onpage">

<meta property="og:type" content="article">

<meta property="og:site_name" content="Tên Thương Hiệu Của Bạn">

## 6. Rich Snippet (Schema Markup)



### 6.1. Định nghĩa

Rich Snippet (Đoạn mã chi tiết) là kết quả tìm kiếm được tăng cường thêm thông tin bằng cách sử dụng dữ liệu có cấu trúc (Schema Markup). Đây là một đoạn code chuẩn hóa giúp công cụ tìm kiếm hiểu rõ hơn về nội dung trên trang.

### 6.2. Tại sao SEO cần yếu tố đó?

- Tăng Tỷ Lệ Nhấp Chuột (CTR): Kết quả tìm kiếm trở nên nổi bật, chiếm nhiều diện tích hơn và cung cấp nhiều thông tin hữu ích hơn (ví dụ: đánh giá sao, giá cả, thời gian nấu...), thu hút sự chú ý của người dùng.
  - Cải thiện Trải nghiệm Người dùng: Người dùng nhận được thông tin họ cần ngay trên trang kết quả tìm kiếm.
  - Hỗ trợ EEAT: Schema giúp Google xác định rõ ràng tác giả, tổ chức, và các thông tin chuyên môn, từ đó củng cố Độ tin cậy, Thẩm quyền và Tính chuyên môn (E-A-T) của website.

### 6.3. Tiêu chuẩn

- Bắt buộc có schema theo tiêu chuẩn EEAT, tập trung vào các loại schema như:

      - Organization (Tổ chức)& Local Business
      - Person (Tác giả)
      - Product (Sản phẩm)
      - Article (Bài viết)
      - Review (Đánh giá)
      - Breadcrumb (Điều hướng)

### 6.4. Quy trình thực thi

Bước 1: Xác định loại Schema phù hợp  
Chọn loại schema phù hợp với nội dung trang (ví dụ: "Article" cho bài blog, "Product" cho sản phẩm).

Bước 2: Tạo và Triển khai Schema Markup

  - WordPress (Dùng Plugin):

    1.  Sử dụng plugin chuyên dụng như Rank Math, Schema Pro, hoặc Yoast SEO (tính năng có thể giới hạn).
    2.  Các plugin này có giao diện trực quan để chọn loại schema và điền thông tin.
  - Haravan:

    1.  Nền tảng thường tự động thêm schema cơ bản cho sản phẩm (Product) và tổ chức (Organization).
    2.  Kiểm tra và bổ sung thủ công nếu cần.
  - Website Code (Sử dụng JSON-LD - Khuyến nghị):

    1.  Truy cập công cụ Schema Markup Generator (ví dụ: của Merkle).
    2.  Chọn loại schema, điền thông tin và sao chép đoạn code JSON-LD được tạo ra.
    3.  Đặt đoạn code này vào phần <head> của trang web.

Bước 3: Kiểm tra Tính hợp lệ  
Sử dụng công cụ Google Rich Results Test (<https://search.google.com/test/rich-results>):

1.  Dán URL hoặc đoạn code.
2.  Kiểm tra xem Google có nhận diện được schema và có cảnh báo lỗi nào không.

## 7. The Language (Khai báo Ngôn ngữ)



### 7.1. Định nghĩa

Khai báo ngôn ngữ là việc xác định ngôn ngữ chính của một trang web thông qua các thẻ meta và thuộc tính HTML, giúp công cụ tìm kiếm và trình duyệt hiểu được ngôn ngữ nội dung.

### 7.2. Tại sao SEO cần yếu tố đó?

- Nhắm mục tiêu Ngôn ngữ & Khu vực chính xác: Giúp Google hiển thị website của bạn cho đúng đối tượng người dùng sử dụng ngôn ngữ đó, cải thiện khả năng xếp hạng trong khu vực mục tiêu.
  - Cải thiện Trải nghiệm Người dùng: Trình duyệt có thể đề xuất dịch trang nếu cần, hoặc áp dụng các quy tắc hiển thị phù hợp với ngôn ngữ.
  - Tránh các vấn đề Trùng lặp Nội dung: Với website đa ngôn ngữ, việc khai báo rõ ràng giúp Google phân biệt các phiên bản ngôn ngữ khác nhau, tránh coi là nội dung trùng lặp.

### 7.3. Tiêu chuẩn

- Khai báo ngôn ngữ chính xác: meta language là "vi" cho phiên bản tiếng Việt.
  - Đối với website đa ngôn ngữ cần khai báo các phiên bản ngôn ngữ khác nhau một cách rõ ràng.

### 7.4. Quy trình thực thi

Bước 1: Khai báo ngôn ngữ trong thẻ HTML  
Đảm bảo thẻ <html> ở đầu mỗi trang có thuộc tính lang được khai báo.

html

<!DOCTYPE html>

<html lang="vi">

<head>

...

</head>

</html>

Bước 2: Khai báo ngôn ngữ trong thẻ Meta (Tùy chọn, nhưng khuyến khích)  
Thêm thẻ meta sau vào phần <head>:

html

<meta http-equiv="content-language" content="vi">

<meta name="language" content="Vietnamese">

Bước 3: Xử lý Website Đa ngôn ngữ

  - Sử dụng thẻ hreflang để thông báo cho Google về các phiên bản ngôn ngữ/ khu vực khác nhau của cùng một trang.
  - Ví dụ: Trang tiếng Việt và trang tiếng Anh cùng nội dung.
  - html

*<!-- Trên trang tiếng Việt -->*

<link rel="alternate" hreflang="vi" href="https://example.com/vi/san-pham" />

<link rel="alternate" hreflang="en" href="https://example.com/en/product" />

  - <link rel="alternate" hreflang="x-default" href="https://example.com/" />
  - WordPress: Các plugin đa ngôn ngữ (như WPML, Polylang) thường tự động xử lý việc này.
  - Haravan: Tính năng cần được kích hoạt và cấu hình trong phần cài đặt ngôn ngữ.

Bước 4: Kiểm tra  
Kiểm tra mã nguồn trang web để đảm bảo các khai báo ngôn ngữ đã được thêm đúng.

### 7.5. Ví dụ

Cho website tiếng Việt:

html

<html lang="vi">

<head>

    <meta charset="UTF-8">

    <meta http-equiv="content-language" content="vi">

    <meta name="language" content="Vietnamese">

## 8. Favicon



### 8.1. Định nghĩa

Favicon (Favorite Icon) là một biểu tượng nhỏ, thường là logo hoặc biểu tượng đại diện cho website, được hiển thị trên thanh địa chỉ của trình duyệt, tab trang web, và danh sách bookmark.

### 8.2. Tại sao SEO cần yếu tố đó?

- Tính Chuyên nghiệp và Nhận diện Thương hiệu: Một website có favicon trông chuyên nghiệp hơn, giúp xây dựng và củng cố hình ảnh thương hiệu trong mắt người dùng.
  - Trải nghiệm Người dùng: Giúp người dùng dễ dàng nhận ra và tìm thấy tab của website bạn khi mở nhiều tab, từ đó gián tiếp hỗ trợ giữ chân người dùng.
  - Hiển thị trên Kết quả Tìm kiếm: Đôi khi, Google có thể hiển thị favicon của bạn trong một số kết quả tìm kiếm, làm tăng độ nhận diện.

### 8.3. Tiêu chuẩn

- Biểu tượng trang web (favicon) phải là hình vuông và có kích thước là bội số của 48px (ví dụ: 48x48px, 96x96px). Kích thước khuyến nghị hiện đại là 32x32px và 180x180px (cho các thiết bị Apple).
  - URL của biểu tượng phải cố định và không được chặn BOT Google thu thập (robot.txt).

### 8.4. Quy trình thực thi

Bước 1: Tạo hình ảnh Favicon

  - Sử dụng một hình ảnh logo hoặc biểu tượng dạng vuông.
  - Xuất file ở các kích thước khuyến nghị: 32x32px, 180x180px.
  - Định dạng: ICO, PNG, SVG.

Bước 2: Upload và Triển khai Favicon

  - WordPress:

    1.  Vào Giao diện (Appearance) > Tùy biến (Customize) > Nhận diện Site (Site Identity).
    2.  Tìm mục Site Icon và tải lên hình ảnh favicon.
  - Haravan:

    1.  Vào Giao diện (Theme) > Tùy chỉnh (Customize).
    2.  Tìm mục Favicon hoặc Biểu tượng website và tải lên hình ảnh.
  - Website Code:  
    Upload file favicon.ico (hoặc favicon.png) vào thư mục gốc của hosting (cùng cấp với file index.html). Sau đó, thêm các dòng sau vào phần <head>:
  - html

<link rel="icon" type="image/x-icon" href="/favicon.ico">

<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">

  - <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">

Bước 3: Kiểm tra

1.  Mở website trên trình duyệt, kiểm tra xem favicon có hiển thị trên tab không.
2.  Kiểm tra file robots.txt để đảm bảo không chặn thư mục chứa favicon.

## 9. Không trùng lặp H1, H2, thẻ Meta



### 9.1. Định nghĩa

Đây là nguyên tắc đảm bảo tính duy nhất của các thẻ tiêu đề (H1, H2) và thẻ Meta (đặc biệt là Title và Description) trên toàn bộ website, nghĩa là không có hai trang nào có cùng nội dung cho những thẻ quan trọng này.

### 9.2. Tại sao SEO cần yếu tố đó?

- Tránh Vấn đề Nội dung Trùng lặp: Google có thể gặp khó khăn trong việc xác định đâu là trang "gốc" cần xếp hạng nếu nhiều trang có cùng tiêu đề và mô tả, dẫn đến giảm hiệu suất SEO cho tất cả các trang đó.
  - Truyền tải Rõ ràng Chủ đề từng Trang: Mỗi thẻ duy nhất giúp Google và người dùng hiểu rõ chủ đề cụ thể và độc nhất của trang đó.
  - Tăng Tỷ lệ Nhấp Chuột (CTR): Thẻ Title và Meta Description duy nhất, hấp dẫn, phù hợp với nội dung trang sẽ khuyến khích người dùng nhấp chuột hơn.

### 9.3. Tiêu chuẩn

- Đảm bảo H1, H2 và Title giữa các trang là duy nhất, không được trùng lặp.

### 9.4. Quy trình thực thi

Bước 1: Kiểm tra Hiện trạng  
Sử dụng công cụ quét website như Screaming Frog SEO Spider:

1.  Nhập domain của bạn.
2.  Chờ công cụ thu thập dữ liệu.
3.  Vào tab "Directives" > "H1", "H2", "Title", "Meta Description".
4.  Sắp xếp các cột này để tìm các giá trị trùng lặp.

Bước 2: Lập kế hoạch sửa

  - Lập danh sách các URL có thẻ H1, Title, Description bị trùng.
  - Lên kế hoạch viết lại nội dung cho các thẻ này, đảm bảo chúng duy nhất và mô tả chính xác nội dung trang.

Bước 3: Thực hiện Chỉnh sửa

  - WordPress (Dùng Plugin Yoast SEO/ Rank Math):

      - Vào từng bài viết/trang có vấn đề.
      - Ở khu vực plugin SEO phía dưới, chỉnh sửa Title, Meta Description, và kiểm tra thẻ H1 trong nội dung.
  - Haravan:

      - Vào từng sản phẩm/trang.
      - Chỉnh sửa tiêu đề (H1) và phần mô tả SEO.
  - Website Code: Cần truy cập trực tiếp vào code hoặc CMS của từng trang để chỉnh sửa.

Bước 4: Kiểm tra lại  
Chạy lại công cụ Screaming Frog sau khi chỉnh sửa để xác nhận vấn đề trùng lặp đã được giải quyết.

### 9.5. Ví dụ

Tình huống xấu (Trùng lặp):

  - Trang A (Giày thể thao nam): H1 = "Sản phẩm", Title = "Cửa hàng của chúng tôi"
  - Trang B (Áo thun nam): H1 = "Sản phẩm", Title = "Cửa hàng của chúng tôi"

Tình huống tốt (Duy nhất):

  - Trang A (Giày thể thao nam): H1 = "Giày Thể Thao Nam Chính Hãng", Title = "Giày Thể Thao Nam - Mẫu Mới 2024 | Tên Thương Hiệu"
  - Trang B (Áo thun nam): H1 = "Áo Thun Nam Cotton Cao Cấp", Title = "Áo Thun Nam Co Giãn Tốt, Giá Rẻ | Tên Thương Hiệu"

## 10. Non-WWW và WWW



### 10.1. Định nghĩa

Đây là việc chuẩn hóa phiên bản domain chính của website, lựa chọn sử dụng phiên bản có www ([www.example.com](https://www.example.com/)) hoặc không có www ([example.com](https://example.com/)) làm phiên bản chuẩn, và thiết lập chuyển hướng 301 cho phiên bản còn lại.

### 10.2. Tại sao SEO cần yếu tố đó?

- Tránh Nội dung Trùng lặp: Nếu không chuẩn hóa, Google sẽ coi http://example.com và http://www.example.com là hai website riêng biệt có nội dung giống hệt nhau, dẫn đến vấn đề trùng lặp nội dung nghiêm trọng, làm loãng giá trị liên kết (link juice).
  - Tập trung Sức mạnh Xếp hạng: Chuyển hướng 301 chuyển toàn bộ "sức mạnh" liên kết (link equity) từ phiên bản không chuẩn về phiên bản chuẩn, giúp tập trung nỗ lực SEO.
  - Nhất quán Trải nghiệm Người dùng và Thương hiệu: Đảm bảo người dùng và công cụ tìm kiếm luôn truy cập vào một URL duy nhất.

### 10.3. Tiêu chuẩn

- Website có hai phiên bản giao thức là non-www và [www](https://www/). Bắt buộc phải điều hướng 301 (chuyển hướng vĩnh viễn) về duy nhất một phiên bản và tuyệt đối không để tồn tại cả hai phiên bản cùng lúc.

### 10.4. Quy trình thực thi

Bước 1: Lựa chọn Phiên bản Chuẩn  
Quyết định sử dụng https://example.com (không www) hoặc https://www.example.com (có www) làm phiên bản chính. Thường không có sự khác biệt về SEO, chọn phiên bản bạn muốn thương hiệu hướng tới.

Bước 2: Thiết lập Chuyển hướng 301  
Cách thiết lập tùy thuộc vào nền tảng hosting/server:

  - Thông qua File .htaccess (Apache Server):

      - Truy cập file .htaccess trong thư mục gốc website.
      - Thêm đoạn code sau (thay example.com bằng domain của bạn):
  - apache


    # Chuyển hướng non-www sang www
    RewriteEngine On
    RewriteCond %{HTTP_HOST} ^example\.com [NC]
    RewriteRule ^(.*)$ https://www.example.com/$1 [L,R=301]
    # HOẶC: Chuyển hướng www sang non-www
    RewriteEngine On
    RewriteCond %{HTTP_HOST} ^www\.example\.com [NC]
    RewriteRule ^(.*)$ https://example.com/$1 [L,R=301]


  - WordPress:

      - Một số plugin SEO (như Rank Math) có tính năng thiết lập trong cài đặt chung.
      - Hoặc, nhiều hosting control panel (như cPanel) có tính năng "Redirects" để thiết lập dễ dàng.
  - Haravan:

      - Tính năng này thường được thiết lập mặc định. Kiểm tra trong phần cài đặt domain hoặc liên hệ bộ phận hỗ trợ nếu cần thay đổi.
  - Cloudflare:

      - Vào Rules > Page Rules, tạo rule mới với URL pattern (ví dụ: http://example.com/*) và thiết lập "Forwarding URL" (chuyển hướng 301) đến phiên bản chuẩn.

Bước 3: Kiểm tra Kỹ lưỡng

1.  Truy cập cả hai phiên bản (có www và không www) trên trình duyệt.
2.  Đảm bảo trình duyệt tự động chuyển hướng (URL thay đổi) về phiên bản chuẩn và hiển thị mã trạng thái 301 (có thể kiểm tra bằng tab Network trong Developer Tools).
3.  Trong Google Search Console, chỉ thêm property cho phiên bản chuẩn bạn đã chọn.

### 10.5. Ví dụ

Chuyển hướng non-www sang www:

  - Người dùng gõ example.com → trình duyệt tự động chuyển hướng đến https://www.example.com.
  - Người dùng gõ www.example.com → truy cập trực tiếp.

Chuyển hướng www sang non-www:

  - Người dùng gõ www.example.com → trình duyệt tự động chuyển hướng đến https://example.com.
  - Người dùng gõ example.com → truy cập trực tiếp.

## 11. Link 404 (Liên kết lỗi)



### 11.1. Định nghĩa

Link 404 là những liên kết trên website khi người dùng nhấp vào sẽ dẫn đến một trang báo lỗi "404 Not Found", thông báo rằng trang đích không tồn tại hoặc không thể tìm thấy.

### 11.2. Tại sao SEO cần yếu tố đó?

- Trải nghiệm người dùng kém: Người dùng sẽ thất vọng và mất niềm tin khi gặp phải liên kết chết, làm tăng tỷ lệ thoát trang và giảm thời gian onsite.
  - Lãng phí ngân sách thu thập: Googlebot dành thời gian thu thập những trang không tồn tại thay vì các trang quan trọng có giá trị SEO.
  - Mất giá trị liên kết: Nếu liên kết nội bộ dẫn đến trang 404, giá trị liên kết (link juice) sẽ bị ngắt và không được truyền đi.
  - Ảnh hưởng đến uy tín website: Website có nhiều link 404 được coi là không được bảo trì tốt.

### 11.3. Tiêu chuẩn

- Không được phép xuất hiện bất kỳ liên kết hỏng (lỗi 404) nào trên website.

### 11.4. Quy trình thực thi

Bước 1: Phát hiện liên kết 404

  - Sử dụng công cụ SEO: Dùng Screaming Frog SEO Spider, quét toàn bộ website và lọc các trang có mã trạng thái 404.
  - Google Search Console: Vào "Trang" > "Lỗi thu thập dữ liệu" > "Lỗi không tìm thấy" để xem các URL lỗi 404 mà Google đã phát hiện.
  - Kiểm tra thủ công: Dùng extension trình duyệt như "Check My Links" để kiểm tra nhanh trên một trang cụ thể.

Bước 2: Phân loại và xử lý  
Với mỗi URL lỗi 404, thực hiện một trong các hành động sau:

  - Chuyển hướng 301: Nếu trang đã bị xóa nhưng có nội dung thay thế tương tự, thiết lập chuyển hướng 301 đến trang mới có liên quan.
  - Sửa liên kết gốc: Nếu liên kết trong bài viết/trang bị sai, cập nhật lại URL đúng.
  - Khôi phục trang: Nếu trang bị xóa nhầm, khôi phục lại trang đó.
  - Để nguyên với trang 404 tùy chỉnh: Nếu trang thực sự không còn tồn tại và không có trang nào phù hợp để chuyển hướng, đảm bảo nó trả về mã 404 và hiển thị trang 404 thân thiện.

Bước 3: Kiểm tra lại  
Sau khi xử lý, chạy lại công cụ quét để đảm bảo tất cả lỗi 404 đã được khắc phục.

### 11.5. Ví dụ

Tình huống: Một bài viết có liên kết dẫn đến "<https://example.com/san-pham-cu>" nhưng sản phẩm này không còn tồn tại.  
Cách xử lý:

  - Tìm sản phẩm mới tương tự: "<https://example.com/san-pham-moi>"
  - Thiết lập chuyển hướng 301 từ "/san-pham-cu" sang "/san-pham-moi"

## 12. SSL/HTTPS



### 12.1. Định nghĩa

SSL (Secure Sockets Layer) là một công nghệ bảo mật tiêu chuẩn để thiết lập kết nối được mã hóa giữa máy chủ web và trình duyệt. HTTPS (Hyper Text Transfer Protocol Secure) là phiên bản bảo mật của HTTP, được kích hoạt khi website cài đặt chứng chỉ SSL.

### 12.2. Tại sao SEO cần yếu tố đó?

- Yếu tố xếp hạng trực tiếp: Google đã xác nhận HTTPS là một tín hiệu xếp hạng tích cực.
  - Bảo mật và tin cậy: Bảo vệ thông tin truyền giữa người dùng và website, đặc biệt quan trọng với các trang có đăng nhập, thanh toán.
  - Dữ liệu giới thiệu (Referral Data): Trong Google Analytics, traffic từ HTTPS sang HTTP sẽ bị mất dữ liệu giới thiệu, hiển thị là "direct traffic". HTTPS giữ nguyên dữ liệu này.

### 12.3. Tiêu chuẩn

- Đảm bảo website được cài đặt chứng chỉ bảo mật SSL để chạy trên giao thức HTTPS.

### 11.4. Quy trình thực thi

Bước 1: Mua và cài đặt chứng chỉ SSL

  - Hosting thông thường: Mua chứng chỉ SSL từ nhà cung cấp hosting hoặc bên thứ ba (Comodo, Symantec). Sau đó, yêu cầu kỹ thuật hỗ trợ cài đặt hoặc cài đặt qua Control Panel (cPanel/Plesk).
  - Hosting có tích hợp sẵn: Nhiều nhà cung cấp (ví dụ: Cloudflare, một số gói hosting) cung cấp SSL miễn phí (Let's Encrypt). Kích hoạt nó trong phần quản lý hosting.

Bước 2: Chuyển hướng toàn bộ website sang HTTPS  
Sau khi SSL được cài đặt, cần đảm bảo mọi truy cập HTTP đều được chuyển hướng sang HTTPS.

  - Sử dụng file .htaccess (Apache):
  - apache

RewriteEngine On

RewriteCond %{HTTPS} off

  - RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
  - WordPress: Có thể sử dụng plugin "Really Simple SSL" để tự động xử lý chuyển hướng và cập nhật URL.
  - Haravan: Nền tảng thường tự động hỗ trợ và chuyển hướng.

Bước 3: Cập nhật tất cả Internal Links  
Đảm bảo mọi liên kết nội bộ trong website (menu, bài viết, v.v.) đều sử dụng URL bắt đầu bằng https://.

  - WordPress: Khi chuyển hướng thành công, có thể cần dùng plugin hoặc công cụ tìm kiếm và thay thế để cập nhật database (thận trọng, nên backup trước).

Bước 4: Cập nhật các công cụ bên ngoài

  - Google Search Console: Thêm property mới với prefix là https://.
  - Google Analytics: Kiểm tra cài đặt Property Settings để đảm bảo URL mặc định là https://.

Bước 5: Kiểm tra

  - Truy cập website bằng http:// và đảm bảo nó tự động chuyển hướng đến https://.
  - Kiểm tra trên trình duyệt: Biểu tượng ổ khóa xuất hiện bên cạnh URL.

### 12.5. Ví dụ

- URL không an toàn (cũ): http://example.com
  - URL an toàn (mới): https://example.com

## 13. 301, 302 Redirect, Redirect Chain



### 13.1. Định nghĩa

- 301 Redirect: Chuyển hướng vĩnh viễn, thông báo cho công cụ tìm kiếm rằng trang đã di chuyển vĩnh viễn và chuyển gần như toàn bộ "sức mạnh" liên kết (link equity) đến URL mới.
  - 302 Redirect: Chuyển hướng tạm thời, thông báo rằng sự di chuyển này chỉ là tạm thời và không chuyển giao link equity.
  - Redirect Chain: Một chuỗi các chuyển hướng xảy ra liên tiếp (ví dụ: Trang A → 301 → Trang B → 301 → Trang C). Điều này làm chậm tốc độ tải trang và có thể làm hao hụt link equity.

### 13.2. Tại sao SEO cần yếu tố đó?

- Bảo toàn Link Equity (Sức mạnh Xếp hạng): Sử dụng đúng 301 redirect giúp chuyển hầu hết sức mạnh liên kết từ URL cũ sang URL mới, bảo vệ giá trị SEO.
  - Tránh làm loãng Sức mạnh: Redirect chain làm giảm lượng link equity được truyền đến URL đích cuối cùng.
  - Tốc độ Website: Mỗi lần chuyển hướng đều làm tăng thời gian tải trang, ảnh hưởng đến trải nghiệm người dùng và điểm số Core Web Vitals.
  - Google Index đúng trang: Sử dụng sai 302 cho chuyển hướng vĩnh viễn có thể khiến Google chậm index URL mới.

### 13.3. Tiêu chuẩn

- Ưu tiên 1 (Tránh tuyệt đối): Không xuất hiện tình trạng link 302 (chuyển hướng tạm thời) và Redirect Chain (chuỗi chuyển hướng dài) trên website.
  - Ưu tiên 2 (Hạn chế): Không xuất hiện link 301 (chuyển hướng vĩnh viễn) một cách không cần thiết.

### 13.4. Quy trình thực thi

Bước 1: Kiểm tra và Phát hiện

  - Sử dụng công cụ SEO: Screaming Frog có báo cáo riêng cho "Redirect Chain" và "Redirect Loops". Lọc các trang có mã trạng thái 3xx.
  - Google Search Console: Báo cáo "Coverage" có thể hiển thị các lỗi liên quan đến chuyển hướng.

Bước 2: Phân loại và Xử lý

  - Với Redirect Chain (A → B → C):

      - Tìm tất cả các liên kết nội bộ và backlink trỏ đến A và B.
      - Cập nhật các liên kết này để trỏ thẳng đến C (URL đích cuối cùng).
      - Tạo một chuyển hướng 301 trực tiếp từ A sang C và xóa chuyển hướng từ A sang B.
  - Với 302 Redirect nên là 301: Nếu một URL được chuyển hướng 302 nhưng sự thay đổi là vĩnh viễn (ví dụ: thay đổi cấu trúc URL), thay đổi nó thành chuyển hướng 301.

Bước 3: Kiểm tra lại  
Chạy lại công cụ quét để đảm bảo các chuỗi chuyển hướng và lỗi đã được giải quyết.

### 13.5. Ví dụ

Tình huống xấu (Redirect Chain):

  - User/Google truy cập: https://example.com/old-page (301) → https://example.com/temporary-new-page (302) → https://example.com/final-permanent-page  
    Cách xử lý tốt:
  - Tạo 1 chuyển hướng 301 trực tiếp: https://example.com/old-page → https://example.com/final-permanent-page

## 14. Canonical URL



### 14.1. Định nghĩa

Thẻ Canonical (rel="canonical") là một thẻ HTML được đặt trong phần <head> của trang web, dùng để chỉ định đâu là phiên bản "chính thức" hoặc "ưu tiên" của một nhóm các trang có nội dung tương tự nhau hoặc trùng lặp.

### 14.2. Tại sao SEO cần yếu tố đó?

- Giải quyết vấn đề Nội dung Trùng lặp: Khi có nhiều URL có thể truy cập được và hiển thị nội dung giống hoặc rất giống nhau, thẻ canonical giúp Google biết nên tập trung thu thập thông tin và xếp hạng URL nào.
  - Tập trung Sức mạnh Liên kết: Các liên kết trỏ đến các URL không phải canonical (các bản sao) sẽ được hợp nhất và chuyển giá trị về cho URL canonical.
  - Kiểm soát Index: Giúp ngăn chặn Google index các trang không mong muốn (như phiên bản có tham số URL, phiên bản cho máy in, v.v.).

### 14.3. Tiêu chuẩn

- Tất cả các URL đều phải có thẻ canonical.
  - Cách đặt:

      - Canonical về chính nó (đối với nội dung độc lập).
      - Canonical về trang gốc (đối với phân trang, sản phẩm trùng lặp,...).

### 14.4. Quy trình thực thi

Bước 1: Xác định các trang cần thẻ Canonical

  - Trang có nội dung độc nhất: Canonical trỏ về chính nó.
  - Các trang có nội dung trùng lặp hoặc gần giống: Phân trang (page/2/), các URL với tham số lọc/sắp xếp, phiên bản HTTP và HTTPS (nếu chưa chuyển hướng), phiên bản có/không www (nếu chưa chuyển hướng).

Bước 2: Triển khai Thẻ Canonical

  - WordPress (Yoast SEO/ Rank Math): Các plugin này thường tự động thêm thẻ canonical cho mọi trang, trỏ về chính nó. Với các trang cần canonical về trang khác, bạn có thể tùy chỉnh trong cài đặt SEO của từng trang.
  - Haravan: Nền tảng thường tự động xử lý canonical. Kiểm tra trong mã nguồn để đảm bảo.
  - Website Code: Thêm thủ công thẻ <link> vào phần <head> của từng trang.

      - Canonical về chính nó:
      - html
      - <link rel="canonical" href="https://example.com/url-hien-tai/" />
      - Canonical về trang gốc (ví dụ: phân trang):  
        Trên trang https://example.com/category/page/2/:
      - html
      - <link rel="canonical" href="https://example.com/category/" />

Bước 3: Kiểm tra

  - Kiểm tra mã nguồn trang web để đảm bảo thẻ canonical tồn tại và chính xác.
  - Sử dụng công cụ kiểm tra URL trong Google Search Console để xem Google nhận diện canonical URL nào.

### 14.5. Ví dụ

Trang chính: https://example.com/ao-thun-nam  
Trang phân trang 2: https://example.com/ao-thun-nam?page=2  
→ Thẻ canonical trên trang phân trang 2 nên là:

html

<link rel="canonical" href="https://example.com/ao-thun-nam" />

## 15. Cấu trúc đường dẫn (URL Structure)



### 15.1. Định nghĩa

Cấu trúc đường dẫn (URL Slug) là phần cuối của URL, sau tên miền, mô tả nội dung cụ thể của trang đó. Một cấu trúc URL tốt phải sạch, ngắn gọn, dễ đọc và phản ánh rõ ràng hệ thống phân cấp nội dung của website.

### 15.2. Tại sao SEO cần yếu tố đó?

- Khả năng đọc và Trải nghiệm Người dùng: URL rõ ràng giúp người dùng dễ dàng hiểu trang nói về gì và có thể dự đoán nội dung trước khi nhấp chuột. Điều này có thể cải thiện CTR.
  - Từ khóa trong URL: Việc sử dụng từ khóa chính xác trong URL có thể là một tín hiệu xếp hạng nhỏ nhưng tích cực, đồng thời giúp anchor text tự nhiên khi người dùng chia sẻ link.
  - Thu thập thông tin: URL có cấu trúc logic giúp bot công cụ tìm kiếm hiểu được cấu trúc website và khám phá nội dung dễ dàng hơn.

### 15.3. Tiêu chuẩn

URL cần phải sạch, ngắn gọn và phản ánh đúng cấp bậc nội dung.

  - Danh mục: Domain/danh-muc/.
  - Sản phẩm: Domain/danh-muc-cap-1/san-pham/ (trường hợp không làm được như vậy thì Domain/san-pham)
  - Blog: Domain/blog/.
  - Thẻ tag: Domain/tag/tu-khoa/

### 15.4. Ví dụ

URL không tốt:

  - https://example.com/p=123
  - https://example.com/category/phone/samsung_galaxy_s24_ultra_5g_256gb_new_2024/
  - https://example.com/TinTuc/ChiTiet/123

URL tốt:

  - https://example.com/danh-muc/dien-thoai/
  - https://example.com/dien-thoai/samsung-galaxy-s24-ultra/
  - https://example.com/blog/cach-toi-uu-seo-onpage/

## 16. Trang 404 tùy chỉnh



### 16.1. Định nghĩa

Trang 404 tùy chỉnh là một trang được thiết kế riêng, hiển thị thay cho trang báo lỗi 404 mặc định (thường trống trơn và khó hiểu với người dùng) khi ai đó truy cập vào một URL không tồn tại trên website.

### 16.2. Tại sao SEO cần yếu tố đó?

- Giữ chân Người dùng: Thay vì để người dùng thất vọng và rời đi ngay lập tức, một trang 404 thân thiện có thể xin lỗi, giải thích và cung cấp các lựa chọn khác (như liên kết về trang chủ, danh mục phổ biến, thanh tìm kiếm) để họ tiếp tục ở lại website.
  - Giảm Tỷ lệ Thoát (Bounce Rate): Bằng cách cung cấp các lối thoát, bạn có thể giảm tỷ lệ thoát từ các lỗi 404.
  - Cơ hội Chuyển đổi: Bạn vẫn có cơ hội dẫn dắt người dùng đến các trang có giá trị và thậm chí thực hiện chuyển đổi.
  - Chuyên nghiệp: Thể hiện rằng bạn quan tâm đến trải nghiệm người dùng ngay cả khi họ gặp lỗi.

### 16.3. Tiêu chuẩn

- Trang báo lỗi 404 phải trả về mã trạng thái HTTP 404 chuẩn.
  - Trải nghiệm người dùng: Trang 404 cần cung cấp các liên kết quan trọng (như trang chủ, danh mục, thanh tìm kiếm) để giúp người dùng quay lại và không thoát khỏi website.

### 16.4. Quy trình thực thi

Bước 1: Tạo một Trang 404 Tùy chỉnh

  - WordPress:

    1.  Vào Giao diện (Appearance) > Theme Editor.
    2.  Tìm file 404.php trong danh sách file theme. Nếu không có, bạn có thể tạo mới.
    3.  Chỉnh sửa file này bằng HTML/PHP để thiết kế trang 404 theo ý muốn. Nhiều theme hiện đại đã có sẵn trang 404 có thể tùy chỉnh thông qua Customize.
  - Haravan:

    1.  Vào Giao diện (Theme) > Customize.
    2.  Tìm kiếm mục "Trang 404" trong trình tùy chỉnh. Hầu hết theme Haravan đều cho phép bạn tùy chỉnh nội dung và hình ảnh cho trang 404 tại đây.
  - Website Code: Tạo một file HTML/PHP mới đặt tên là 404.html hoặc 404.php và upload nó lên thư mục gốc của website. Cấu hình server để sử dụng file này cho mọi lỗi 404.

Bước 2: Đảm bảo Trang trả về Mã trạng thái 404  
Điều này là CỰC KỲ QUAN TRỌN.

  - Kiểm tra: Sử dụng công cụ như Screaming Frog (chế độ 'List Mode') hoặc HTTP Status Code Checker online. Nhập URL của trang 404 tùy chỉnh và đảm bảo nó trả về mã 404 Not Found, không phải 200 OK.
  - Lý do: Nếu trang 404 trả về mã 200, Google sẽ hiểu nhầm đây là một trang nội dung bình thường và cố gắng index nó, dẫn đến các vấn đề về nội dung trùng lặp hoặc chất lượng thấp.

Bước 3: Thiết kế Nội dung Trang 404 Hữu ích

  - Thông báo rõ ràng: "Xin lỗi, trang này không tồn tại." hoặc "Lỗi 404 - Không tìm thấy trang."
  - Cung cấp các liên kết điều hướng:

      - Link về Trang chủ.
      - Link đến một số Danh mục/Sản phẩm phổ biến.
      - Thanh tìm kiếm để họ tự tìm kiếm.
  - Giữ lại thiết kế chung: Sử dụng header, footer, menu giống các trang khác để duy trì nhận diện thương hiệu.
  - Có thể thêm một chút hài hước hoặc hình ảnh thân thiện để giảm bớt căng thẳng.

Bước 4: Kiểm tra tổng thể  
Truy cập thử một URL không tồn tại trên website để trải nghiệm trang 404 và kiểm tra xem tất cả liên kết có hoạt động không.

### 16.5. Ví dụ

Nội dung trang 404 tốt:

  - Tiêu đề: "Oops! Trang không tìm thấy."
  - Thông báo: "Có vẻ như liên kết bạn truy cập không còn tồn tại hoặc đã bị di chuyển."
  - Các nút/link hành động:

      - "Về trang chủ"
      - "Xem sản phẩm bán chạy"
      - "Khám phá danh mục"
      - (Kèm theo ô tìm kiếm)

## 17. Meta Tags (Thẻ Meta)



### 17.1. Định nghĩa

Meta Tags là các đoạn mã HTML cung cấp thông tin chi tiết về nội dung trang web cho công cụ tìm kiếm. Hai thẻ meta quan trọng nhất bao gồm:

  - Title Tag: Tiêu đề chính của trang, hiển thị trên tab trình duyệt và kết quả tìm kiếm
  - Meta Description: Đoạn văn bản tóm tắt nội dung trang, xuất hiện ngay dưới title trong SERP

### 17.2. Tại sao SEO cần yếu tố đó?

- Ảnh hưởng trực tiếp đến thứ hạng: Title tag là một trong những yếu tố xếp hạng quan trọng nhất
  - Quyết định tỷ lệ nhấp chuột (CTR): Meta description hấp dẫn có thể tăng CTR lên đến 30-40%
  - Định hướng người dùng: Giúp người dùng hiểu rõ nội dung trang trước khi nhấp vào

### 17.3. Tiêu chuẩn

- Mọi trang phải có đầy đủ Title và Meta Description
  - Nội dung phải chính xác, phản ánh đúng nội dung trang
  - Độ dài tối ưu:

      - Title: 50-60 ký tự
      - Meta Description: 110-140 ký tự
  - Không trùng lặp giữa các trang
  - Chứa từ khóa chính một cách tự nhiên

### 17.4. Quy trình thực thi

Bước 1: Audit hiện trạng

  - Export toàn bộ URL và meta tags hiện có (Sử dụng Screaming Frog)
  - Phát hiện trang thiếu meta tags
  - Xác định trang có meta tags trùng lặp

Bước 2: Thực hiện (Viết, xoá, tối ưu)

## 18. Click Depth (Độ sâu nhấp chuột)



### 18.1. Định nghĩa

Click Depth là số lần nhấp chuột tối thiểu cần thiết để người dùng truy cập từ trang chủ đến một trang cụ thể trong website.

### 18.2. Tại sao SEO cần yếu tố đó?

- Tối ưu trải nghiệm người dùng: Trang quan trọng dễ tìm thấy hơn
  - Cải thiện khả năng thu thập: Googlebot dễ dàng truy cập trang sâu
  - Phân bổ sức mạnh liên kết hiệu quả: Link juice được truyền tải tốt hơn
  - Giảm tỷ lệ thoát: Người dùng không mất nhiều thời gian tìm kiếm

### 18.3. Tiêu chuẩn

- Tất cả trang quan trọng có độ sâu ≤ 3 click
  - Trang chính, sản phẩm chủ lực: ≤ 2 click
  - Không có trang nào quan trọng bị "chôn vùi" sau 4 click

### 18.4. Quy trình thực thi

Bước 1: Phân tích cấu trúc hiện tại

  - Sử dụng Screaming Frog với tính năng Click Depth
  - Đánh dấu trang có độ sâu > 3

Bước 2: Tối ưu cấu trúc điều hướng

  - Tối ưu menu chính:

      - Giới hạn 2 cấp menu
      - Sử dụng mega menu cho danh mục lớn
  - Thêm liên kết trực tiếp từ trang chủ
  - Tạo landing page trung gian có liên kết sâu

Bước 3: Xây dựng internal linking

  - Content hub: Tạo trang tổng quan liên kết đến content liên quan
  - Contextual links: Liên kết trong nội dung bài viết
  - Related posts: Bài viết liên quan cuối trang
  - Sitemap HTML: Trang sitemap dành cho người dùng và đặt ở Footer

## 19. Phân trang (Pagination)



### 19.1. Định nghĩa

Pagination là kỹ thuật chia nhỏ danh sách nội dung dài thành nhiều trang con để cải thiện trải nghiệm người dùng và hiệu suất website.

### 19.2. Tại sao SEO cần yếu tố đó?

- Tránh duplicate content: Ngăn Google đánh giá trùng lặp nội dung
  - Tối ưu ngân sách thu thập: Googlebot không lãng phí resource vào trang phân trang
  - Tập trung link equity: Tất cả link juice tập trung về trang chính
  - Cải thiện tốc độ tải: Trang nhỏ hơn tải nhanh hơn

### 19.3. Tiêu chuẩn

- Ưu tiên 1: Infinite scroll/Load more (tốt nhất)
  - Ưu tiên 2: Phân trang dạng ?page=2
  - Ưu tiên 3: Phân trang dạng /page/2/
  - Bắt buộc: Canonical trỏ về trang gốc
  - Khuyến nghị: Meta robots noindex cho trang phân trang

## 20. Hiển thị ngoài Google (Google Snippet)



### 20.1. Định nghĩa

Google Snippet là phần thông tin hiển thị trên kết quả tìm kiếm, bao gồm title, URL, description và có thể có các rich elements như review stars, breadcrumbs, FAQ.

### 20.2. Tại sao SEO cần yếu tố đó?

- Tăng CTR: Snippet hấp dẫn thu hút nhiều click hơn
  - Cạnh tranh trên SERP: Nổi bật hơn đối thủ
  - Cung cấp thông tin đa chiều: Người dùng có đủ thông tin để ra quyết định
  - Cải thiện brand awareness: Thương hiệu xuất hiện ấn tượng

### 20.3. Tiêu chuẩn

- Title và description hiển thị đầy đủ, không bị cắt
  - Không có "trang rác" trong kết quả tìm kiếm

### 20.4. Quy trình thực thi

Bước 1: Audit hiện tại

  - Search brand name + main keywords
  - Chụp screenshot tất cả snippets
  - Đánh giá điểm mạnh/yếu so với competitor

Bước 2: Tối ưu cơ bản

  - Viết meta title/description hấp dẫn
  - Tối ưu URL slug: Ngắn gọn, chứa keyword
  - Sử dụng breadcrumbs schema
  - Thêm FAQ schema cho câu hỏi liên quan
  - Xoá index cho những trang rác, vô giá trị

## 21. Tốc độ load của website



### 21.1. Định nghĩa

Website loading speed là thời gian từ khi người dùng request đến khi trang hiển thị hoàn toàn và có thể tương tác được.

### 21.2. Tại sao SEO cần yếu tố đó?

- Core ranking factor: Trực tiếp ảnh hưởng thứ hạng
  - User experience: Tốc độ chậm làm tăng bounce rate
  - Crawl budget: Googlebot crawl ít trang hơn trên site chậm

### 21.3. Tiêu chuẩn

- Tốc độ tải thực tế: ≤ 3 giây
  - PageSpeed Insights:

      - Desktop: ≥ 90/100
      - Mobile: ≥ 70/100
  - Core Web Vitals:

      - LCP: ≤ 2.5s
      - FID: ≤ 100ms
      - CLS: ≤ 0.1

### 21.4. Quy trình thực thi

Bước 1: Đo lường hiệu suất

  - Google PageSpeed Insights
  - GTmetrix
  - WebPageTest
  - Google Search Console - Core Web Vitals

Bước 2: Tối ưu technical

  - Image optimization:

      - Convert to WebP/AVIF
      - Responsive images
  - Code minification: CSS, JS, HTML
  - Browser caching: Leverage caching headers
  - CDN implementation: Cloudflare, AWS CloudFront

Bước 3: Server optimization

  - Hosting upgrade: SSD, more RAM
  - PHP version: Update latest stable
  - Database optimization: Clean up, indexing

Công cụ:

  - WordPress:

      - Caching plugin: WP Rocket, W3 Total Cache
      - Image optimization: ShortPixel, Imagify
      - CDN: Cloudflare, StackPath

## 22. Chỉnh sửa lỗi web từ GSC



### 22.1. Định nghĩa

Google Search Console (GSC) là công cụ miễn phí của Google giúp webmaster monitor và fix các lỗi kỹ thuật ảnh hưởng đến SEO.

### 22.2. Tại sao SEO cần yếu tố đó?

- Early problem detection: Phát hiện lỗi trước khi ảnh hưởng ranking
  - Data-driven decisions: Dựa vào data thực tế từ Google

### 22.3. Tiêu chuẩn

- Check GSC ít nhất 2 lần/tuần
  - Fix critical issues trong vòng 24-48h

## 23. Thân thiện di động (Mobile-Friendly)



### 23.1. Định nghĩa

Mobile-Friendly là thiết kế website tối ưu cho thiết bị di động, đảm bảo trải nghiệm người dùng tốt trên mọi kích thước màn hình thông qua kỹ thuật Responsive Web Design.

### 23.2. Tại sao SEO cần yếu tố đó?

- Mobile-First Indexing: Google ưu tiên index phiên bản mobile của website
  - Yếu tố xếp hạng trực tiếp: Là một trong những tín hiệu ranking quan trọng
  - Trải nghiệm người dùng: 70% traffic internet đến từ mobile
  - Tỷ lệ chuyển đổi: Website mobile-friendly có tỷ lệ chuyển đổi cao hơn 30%

### 23.3. Tiêu chuẩn

- Hiển thị hoàn hảo trên thiết bị di động
  - Tất cả phần tử có kích thước phù hợp và dễ nhấp chuột
  - Hình ảnh không bị vỡ, méo và có kích thước phù hợp
  - Nội dung (text, bảng) dễ đọc, không bị lỗi

### 23.4. Quy trình thực thi

Bước 1: Kiểm tra hiện trạng

  - Sử dụng Google Mobile-Friendly Test
  - Google Search Console > Mobile Usability
  - PageSpeed Insights đánh giá mobile performance
  - Test thủ công trên nhiều thiết bị

Bước 2: Tối ưu trải nghiệm người dùng mobile

  - Kích thước tap target: ≥ 44px
  - Font size: ≥ 16px cho input fields
  - Khoảng cách giữa các elements: Đủ rộng để tránh nhấn nhầm
  - Navigation: Menu hamburger, dễ sử dụng bằng một tay
  - Touch-friendly buttons: Kích thước phù hợp ngón tay

## 24. Tạo bình luận



### 24.1. Định nghĩa

Hệ thống bình luận là tính năng cho phép người dùng tương tác, thảo luận và đóng góp ý kiến về nội dung trên website.

### 24.2. Tại sao SEO cần yếu tố đó?

- Fresh content signal: Bình luận mới tạo content động, báo hiệu website đang hoạt động
  - User engagement: Tăng thời gian onsite và tương tác
  - Long-tail keywords: Bình luận chứa từ khóa tự nhiên
  - Social proof: Tăng độ tin cậy với người dùng và công cụ tìm kiếm

### 24.3. Tiêu chuẩn

- Hệ thống yêu cầu người dùng đăng nhập để bình luận
  - Bắt buộc có cho product và post
  - Nên có cho page
  - Bật chế độ duyệt bình luận để chống spam

### 24.4. Quy trình thực thi

Lựa chọn giải pháp bình luận, thường là plugin của Wordpress

  - Native comment system: WordPress comments, Haravan reviews
  - Third-party services: Facebook Comments, Disqus
  - Custom built system: Phát triển riêng cho nhu cầu đặc biệt

## 25. Noindex & Nofollow



### 25.1. Định nghĩa

Noindex và Nofollow là các directives thông báo cho công cụ tìm kiếm cách xử lý việc index và theo dõi liên kết trên trang.

### 25.2. Tại sao SEO cần yếu tố đó?

- Kiểm soát indexation: Ngăn index trang low-value, trùng lặp
  - Bảo vệ ngân sách thu thập: Tập trung crawl budget vào trang quan trọng
  - Bảo vệ link equity: Kiểm soát giá trị liên kết được truyền đi
  - Privacy protection: Ẩn trang nhạy cảm khỏi kết quả tìm kiếm

### 25.3. Tiêu chuẩn

- Sử dụng thẻ meta robot để kiểm soát lập chỉ mục
  - Noindex: Chặn lập chỉ mục trang không cần thiết
  - Kiểm tra không có thẻ noindex/nofollow không mong muốn trên trang quan trọng
  - Cách kiểm tra: Sử dụng Site:domain để kiểm tra indexing status

### 25.4. Quy trình thực thi

Xác định trang cần noindex

  - Trang administration: /wp-admin/, /admin/ -> Disallow vào robots.txt
  - Trang đăng nhập: /login/, /signin/ -> Disallow vào robots.txt
  - Trang tìm kiếm nội bộ: /search/?q=query -> Disallow vào robots.txt
  - Trang lọc sản phẩm phức tạp: /products/?color=red&size=large -> Disallow vào robots.txt
  - Trang giỏ hàng, thanh toán -> Disallow vào robots.txt
  - Trang tác giả, tag không quan trọng -> Noindex bằng Yoast SEO, Rank Math
  - Sử dụng Site:Domain và truy cập hết các page ở Google Search, gặp trang vô giá trị -> Noindex bằng Yoast SEO, Rank Math, đồng thời xoá Index trong
