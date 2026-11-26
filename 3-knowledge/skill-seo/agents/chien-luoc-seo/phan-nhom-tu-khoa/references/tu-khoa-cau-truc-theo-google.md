# Từ khoá và cấu trúc theo hướng dẫn của Google

Tiêu chuẩn dùng chung cho bảy skill: `cau-truc-silo` (bước 2.2), `ke-hoach-internal-link` (2.2), `phan-nhom-tu-khoa` (2.4), `bo-lsi` (2.5), `keyword-map` (2.6), `phan-tich-khach-hang` (1.3), `thuc-thi-internal-link` (A.6). Các skill trỏ tới tệp này theo số mục, không chép lại.

Nguồn: tài liệu chính thức của Google và bài của Semrush, Ahrefs, danh sách ở cuối mỗi mục, đã mở từng trang để kiểm ngày 11/11/2026. Con số trong tệp là số ghi trên trang nguồn. Cách làm riêng của Semrush hay Ahrefs thì ghi rõ tên.

Phạm vi: tệp này thêm cách kiểm, cách đọc số và bằng chứng cần ghi. Ngưỡng và định mức nội bộ (số LSI, số lần xuất hiện, số từ khoá mỗi nhóm, số link mỗi bài, tỉ lệ anchor, số cấp silo, cột Keyword Map) giữ theo Quy trình v6.2, Cẩm nang và các tệp khác trong `tieu-chuan/`. Tệp này lệch với nguồn nội bộ thì theo nguồn nội bộ và ghi chỗ lệch vào «Cần Leader SEO quyết».

Tệp liên quan, không chép lại ở đây: cách đọc số Search Console ở `do-luong.md` mục 13, 14; đổi URL, redirect, canonical ở `thuc-thi-onsite.md`; URL Inspection ở `technical.md`, mục «URL Inspection».

## 1. Cấu trúc site Google đọc qua link

- Google thường không dựa vào hình dạng URL để hiểu cấu trúc site. Google xét liên kết giữa các trang: số link phải đi qua để tới một trang, và số link trỏ về trang đó.
- Bảng silo có cột «Đường link từ Trang chủ» cho từng trang, ghi chuỗi link thật. Ví dụ: `Trang chủ → menu Sofa → Sofa da → Sofa da 3 chỗ`. Website không đổi được URL vẫn có silo đúng khi chuỗi này đúng.
- Đường chuẩn Google nêu: menu trỏ tới trang danh mục, trang danh mục trỏ tới danh mục con, danh mục con trỏ tới mọi trang sản phẩm.
- Mọi trang trong cây tới được bằng chuỗi link bắt đầu từ Trang chủ. Trang chỉ tới được qua ô tìm kiếm của website thì coi là chưa có đường link: nhãn «Cần chỉnh», ghi link cần thêm.
- Trang bán chạy và trang nhận từ khoá cam kết: ghi thêm link từ Trang chủ và từ bài viết liên quan, vì trang nhận nhiều link nội bộ hơn được Google hiểu là quan trọng hơn trong site.

Nguồn: [Ecommerce site structure](https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure) · [Trợ giúp Search Console: trang không xuất hiện trên Google](https://support.google.com/webmasters/answer/7474347).

## 2. Đặt URL và điều kiện đổi URL

**Sáu điều kiện của một URL đề xuất:**

1. Dùng từ ngữ đọc được, mô tả nội dung trang; không dùng dãy mã số dài.
2. Viết theo ngôn ngữ người đọc. Chữ chuyển tự (tiếng Việt không dấu) được chấp nhận.
3. Nối các từ bằng gạch ngang `-`, không dùng gạch dưới `_`.
4. Một kiểu chữ hoa thường thống nhất cả site, vì Google phân biệt chữ hoa và chữ thường trong URL.
5. Bỏ tham số không làm đổi nội dung.
6. Không dùng phần sau dấu `#` để đổi nội dung trang.

Sáu điều kiện này thêm vào, không thay điều kiện nội bộ ở `keyword-map.md` mục 3: URL tạo mới chứa từ khoá chính, phần tên trang dài 4–7 chữ. Đó là số cứng; lời Google về từ khoá và độ dài URL chỉ ghi ở «Cảnh báo» (`keyword-map.md` mục 7).

**Đổi URL trên website đang chạy.** Mỗi đề xuất đổi URL ghi đủ điều kiện ở `thuc-thi-onsite.md`, mục «Đổi URL và chuyển trang» và «Redirect»:

- Bảng URL cũ → URL mới.
- Redirect vĩnh viễn, một bước tới URL cuối, không chuỗi.
- Sửa toàn bộ link nội bộ và sitemap sang URL mới.
- Giữ redirect ít nhất 1 năm.
- Không dồn nhiều URL cũ về một trang không liên quan, vì Google có thể coi là soft 404.
- Báo trước cho Leader SEO: thứ hạng dao động trong lúc Google crawl và index lại. Với website cỡ vừa, Google ghi có thể mất vài tuần hoặc lâu hơn để URL mới thay URL cũ trên kết quả.

Nguồn: [URL structure best practices](https://developers.google.com/search/docs/crawling-indexing/url-structure) · [Site moves with URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) · [Redirects and Google Search](https://developers.google.com/search/docs/crawling-indexing/301-redirects).

## 3. Breadcrumb, tên menu, sitelink

- Mỗi trang Level 1–3 có một đường breadcrumb, kèm dữ liệu có cấu trúc `BreadcrumbList` (ít nhất hai `ListItem`).
- Breadcrumb đi theo đường người dùng thường đi tới trang. Google không yêu cầu breadcrumb chép cấu trúc URL.
- Trang hợp hai chuyên mục: vẫn một URL và một chuyên mục chính trong silo; khai thêm đường breadcrumb thứ hai, vì Google cho phép một trang có nhiều đường breadcrumb.
- Tên menu, tiêu đề trang, heading, anchor nội bộ: ngắn, đúng nội dung trang đích, không lặp giữa các mục.
- Google chọn sitelink tự động từ cấu trúc liên kết của site. Website không tự chỉ định được sitelink; việc làm được là giữ bốn thứ ở dòng trên gọn và đúng.
- Bảng silo và bảng menu chỉ ghi đường breadcrumb. Việc gắn mã chuyển vào kế hoạch onsite bước 4.1.

Nguồn: [Breadcrumb structured data](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) · [Sitelinks](https://developers.google.com/search/docs/appearance/sitelinks).

## 4. Đọc số từ khoá: Keyword Planner, Google Trends, Search Console

**Keyword Planner** (số của chính Google):

- «Avg. monthly searches»: số lần tìm trung bình của từ khoá cộng các biến thể gần, mặc định tính trên 12 tháng, đã làm tròn, theo vị trí và Search Network đã chọn.
- Không cộng lượng tìm của các biến thể gần nhau, vì số đã gộp sẵn.
- «Competition»: số nhà quảng cáo hiện trên từ khoá so với mọi từ khoá trên Google. Đây là mức cạnh tranh quảng cáo. Không dùng làm độ khó SEO.
- Cột «Nguồn số» ghi tên công cụ, ngày, vị trí địa lý đã chọn.

**Google Trends:**

- So tối đa 5 từ mỗi lần.
- Từ hay bị gõ sai hoặc có nhiều cách viết: chọn «chủ đề» (topic) thay «cụm từ tìm kiếm», vì chủ đề gộp cả lỗi chính tả, biến thể và từ viết tắt.
- Xem thẻ truy vấn liên quan: «Top» là truy vấn được tìm nhiều nhất, «Rising» là truy vấn đang tăng.
- Lọc theo quốc gia và thời gian. Mỗi thị trường xem riêng.
- Số Trends là chỉ số tương đối 0–100 tính trên một mẫu truy vấn. Không điền vào cột Search volume. Mỗi lần dùng ghi: «chỉ số tương đối», vùng, khoảng thời gian, ngày xem.
- Từ có đỉnh lặp lại theo năm: ghi «Có» ở cột «Mùa vụ» kèm tháng đỉnh, để Content Calendar xếp bài đăng trước mùa.

**Search Console:**

- Danh sách truy vấn không đầy đủ: truy vấn ít người tìm bị ẩn danh và không hiện trong bảng (`do-luong.md` mục 13); bảng xuất bị cắt dòng (`do-luong.md` mục 14).
- Từ khoá vắng trong Search Console: ghi «không có dữ liệu GSC». Không ghi «0», không kết luận «không ai tìm», không đổi URL đích dựa trên ô trống. Quy ước này dùng cho bảng phân nhóm và Keyword Map. Khi chấm tín hiệu ① ở B.0, từ khoá này tính là chưa có impression (`nguong-b0.md` mục 3).
- Mỗi lần lấy truy vấn ghi khoảng ngày, loại tìm kiếm Web, quốc gia.

Nguồn: [About Keyword Planner forecasts](https://support.google.com/google-ads/answer/3022575) · [Get started with Google Trends](https://developers.google.com/search/docs/monitor-debug/trends-start) · [FAQ about Google Trends data](https://support.google.com/trends/answer/4365533) · [Performance data deep dive](https://developers.google.com/search/blog/2022/10/performance-data-deep-dive).

## 5. Xem SERP để xác định intent

- **Điều kiện xem:** ghi địa điểm, thiết bị, ngôn ngữ, trạng thái đăng nhập, ngày xem. Kết quả đổi theo vị trí, lịch sử tìm kiếm và cài đặt. Cả bảng dùng một bộ điều kiện, ghi ở đầu bảng; từ khoá nào xem khác điều kiện thì ghi riêng.
- **Ba thứ đọc từ top 10** (cách của Ahrefs):
  - Loại nội dung: bài viết, video, trang sản phẩm, trang danh mục, landing page.
  - Định dạng: hướng dẫn, từng bước, danh sách, quan điểm, đánh giá, so sánh.
  - Góc tiếp cận: điểm lặp lại ở tiêu đề các trang top, ví dụ năm hiện tại.
- **SERP hỗn hợp:** top 10 lẫn nhiều intent thì lấy intent chiếm đa số làm intent của nhóm và ghi cờ «SERP hỗn hợp». Ahrefs chọn intent chính theo phần traffic bằng công cụ trả tiền; đếm trong top 10 là cách làm khi không có công cụ đó. Cờ này là thông tin cho bước B.0 và C.0: nhóm có cờ mà hai URL cùng hiện thì xem lại SERP và ghi ở «Cảnh báo» kèm «Tư vấn». Kết luận lệch URL và vi phạm chặn cứng vẫn theo ngưỡng ở `nguong-b0.md`.

Nguồn: [How Search works: Ranking results](https://www.google.com/search/howsearchworks/how-search-works/ranking-results/) · [Ahrefs: Search Intent](https://ahrefs.com/blog/search-intent/).

## 6. Gộp hay tách nhóm từ khoá

**Đếm trùng SERP** (ca phân vân gộp hay tách hai từ khoá):

1. Mở SERP của cả hai từ, cùng điều kiện xem ở mục 5.
2. Đếm số URL trùng nhau trong top 10. Ghi «trùng n/10» và ngày xem vào cột Ghi chú.
3. Trùng phần lớn: gộp một nhóm. Gần như không trùng: tách.
4. Khoảng giữa: agent chọn, đưa vào «Cần Leader SEO quyết» kèm câu trả lời cho hai câu hỏi. Tách ra thì mỗi trang có đủ nội dung riêng không? Người tìm có muốn đọc các ý này cùng một chỗ không?

Ahrefs không đưa ngưỡng số cho mức trùng; SEODO chưa quy định ngưỡng.

**Từ khoá dài** (phép thử «đủ lớn để đứng một mình»): xem trang đứng đầu SERP của từ đó.

| Trang đứng đầu | Loại | Xử lý |
| --- | --- | --- |
| Có hạng nhờ một truy vấn rộng hơn | Từ khoá dài «phụ trợ» | Làm từ khoá phụ của nhóm mẹ |
| Từ khoá dài là cách tìm phổ biến nhất của chính chủ đề đó | «Chủ đề riêng» | Lập nhóm riêng |
| Có từ bổ nghĩa mà SERP hiện tại chưa trả lời (ví dụ «tự nhiên», «cho bé») | Ứng viên tách nhóm | Ghi vào Ghi chú, đưa vào «Cần Leader SEO quyết» |

Xem SERP bằng mắt. Chỉ số Parent Topic của Ahrefs có sai sót, chính Ahrefs ghi vậy.

**Chốt chặn spam khi tách nhóm:** chỉ tách thành trang riêng khi trang đó phục vụ một nhu cầu riêng của người đọc. Hai kiểu Google xếp vào spam:

- Doorway abuse: loạt trang gần giống nhau nhắm các truy vấn na ná (ví dụ «dịch vụ + từng tỉnh») rồi dồn người dùng về một đích.
- Scaled content abuse: tạo nhiều trang cho từng biến thể truy vấn với mục đích chính là thao túng xếp hạng.

Nhóm rơi vào một trong hai kiểu thì gộp về nhóm mẹ.

**Từ ngữ theo trình độ:** người mới và người trong nghề gọi cùng một thứ bằng từ khác nhau. Lấy cả hai cách gọi từ dòng «Từ khách dùng khi tìm» của hồ sơ `phan-tich-khach-hang` (mục 12). Không liệt kê mọi biến thể chính tả, vì hệ thống ngôn ngữ của Google nối được trang với truy vấn không trùng từng chữ.

**Mức gắn với sản phẩm** (thang Business Potential của Ahrefs, chấm cho từng nhóm theo hồ sơ phân tích khách hàng, kèm một câu lý do):

| Điểm | Nghĩa |
| --- | --- |
| 3 | Sản phẩm của khách gần như là lời giải duy nhất cho truy vấn |
| 2 | Sản phẩm giúp được nhiều nhưng không bắt buộc |
| 1 | Sản phẩm chỉ nhắc thoáng qua được |
| 0 | Không có chỗ nhắc tới sản phẩm |

Nguồn: [Ahrefs: Keyword Clustering](https://ahrefs.com/blog/keyword-clustering/) · [Ahrefs: Long-tail Keywords](https://ahrefs.com/blog/long-tail-keywords/) · [Ahrefs: Keyword Research](https://ahrefs.com/blog/keyword-research/) · [Spam policies for Google web search](https://developers.google.com/search/docs/essentials/spam-policies) · [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide).

## 7. Bộ từ liên quan (LSI): căn cứ, nguồn lấy, cột thêm

**Căn cứ.** Google hiểu truy vấn và trang theo khái niệm: BERT đọc tổ hợp từ để hiểu nghĩa và ý định; neural matching khớp khái niệm giữa truy vấn và trang; RankBrain nối từ với khái niệm. Google có hệ thống từ đồng nghĩa nên tìm được trang không chứa đúng chữ người dùng gõ. Mục tiêu của bộ LSI vì vậy là phủ đủ chủ đề con và thực thể của chủ đề. Có đủ danh sách từ trong bài chưa chứng minh bài đã phủ đủ.

**Không cần phủ mọi biến thể.** Biến thể đuôi dài và từ đồng nghĩa của cùng một ý giữ một từ, vì hệ thống của Google và các tính năng AI hiểu nghĩa chung của truy vấn.

**Nguồn lấy ngoài công cụ chấm bài** (miễn phí, ghi nguồn của từng từ):

- Gợi ý tự hoàn thành của Google.
- «Tìm kiếm liên quan» cuối trang kết quả.
- Trang Wikipedia và mục Wikidata cùng chủ đề: mục lục, các thực thể được nhắc tới.
- Bảng tri thức Google hiện cho từ khoá.

**Phần giao của ba trang top đầu** (Ahrefs, cần bản trả tiền): báo cáo «Also rank for», hoặc Content Gap ba trang lấy phần cả ba cùng có hạng. Gom theo chủ đề con. Mỗi chủ đề con là một phần bài nên có.

**Ba mục thêm của bảng LSI:**

| Mục | Ghi ở đâu | Ghi gì | Căn cứ |
| --- | --- | --- | --- |
| Vị trí nổi bật | Cột, cho từng LSI ưu tiên | Từ này nên có ở đâu: title, heading chính, alt ảnh, anchor | Google khuyên dùng từ người ta hay tìm và đặt ở các vị trí nổi bật này |
| Nội dung ngoài chữ | Đầu bảng, một lần cho mỗi bài | Ảnh, video, bảng, danh sách mà bài cần có | Google xét trang có nội dung liên quan khác ngoài từ khoá. Ví dụ của Google: trang về chó có ảnh, video, danh sách giống chó |
| Điểm top 10 chưa có | Đầu bảng, một lần cho mỗi bài | Thông tin, số liệu, kinh nghiệm bài này có thêm so với top 10 | Bộ câu hỏi nội dung hữu ích của Google hỏi bài có chủ yếu tóm tắt lại người khác mà không thêm giá trị không |

Cột «Số lần tối thiểu» và khoảng 40–80 LSI giữ nguyên. Hai số này là số linh hoạt theo `ky-thuat-viet-bai.md` (KT-06): agent vẫn nhắm đúng số; lệch thì ghi «Cảnh báo» kèm số đo, số chuẩn và «Tư vấn», người duyệt quyết. Đoạn «Không cần phủ mọi biến thể» ở trên không là lý do lập bộ dưới 40 LSI.

Nguồn: [Ranking systems guide](https://developers.google.com/search/docs/appearance/ranking-systems-guide) · [How Search works: Ranking results](https://www.google.com/search/howsearchworks/how-search-works/ranking-results/) · [Google Search Essentials](https://developers.google.com/search/docs/essentials) · [Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Ahrefs: LSI Keywords](https://ahrefs.com/blog/lsi-keywords/).

## 8. URL nhận impression, canonical, gộp trang

**Lấy «URL đang nhận impression»:**

1. Mở báo cáo Performance (Search results), lọc Query bằng đúng từ khoá.
2. Mở tab Pages. Số ở tab này tính theo từng trang (`do-luong.md` mục 13).
3. Cố định loại tìm kiếm Web, quốc gia, khoảng ngày.
4. Ghi vào cột Ghi chú: URL, số impression, khoảng ngày.

**URL đích không có số.** Số Search Console gán cho URL canonical do Google chọn. Mở URL Inspection cho URL đích, so «User-declared canonical» với «Google-selected canonical»:

| Kết quả | Bệnh | Hướng sửa |
| --- | --- | --- |
| Google chọn canonical là URL khác | Trùng nội dung, Google đã gộp | Canonical, redirect vĩnh viễn (`thuc-thi-onsite.md`, mục «Canonical và phân trang») |
| Hai canonical trùng nhau, URL khác vẫn nhận impression | Hai trang khác nội dung cùng lên | Content, title, internal link (`../cam-nang/huong-dan-offpage-link-building.md` mục 7.4) |

**Từ khoá không hiện trong Search Console:** theo mục 4, ghi «không có dữ liệu GSC».

**Trước khi ghi «Tạo mới»:** dò `site:website-khach.vn <chủ đề>` và lọc truy vấn đó trong Search Console. Đã có trang phục vụ cùng intent thì lấy trang đó làm URL đích, Trạng thái URL ghi «Đã có». Toán tử `site:` chỉ để dò, không làm bằng chứng index.

**Trạng thái «Gộp và 301»:**

- Redirect vĩnh viễn và `rel="canonical"` là tín hiệu canonical mạnh. Sitemap là tín hiệu yếu.
- Việc kéo theo ghi đủ: sửa link nội bộ trỏ thẳng về URL giữ lại; đưa URL giữ lại vào sitemap, bỏ URL cũ khỏi sitemap.
- Không dùng robots.txt hay noindex để chọn canonical trong cùng site.

**Trùng title.** Mỗi URL đích một title riêng, mô tả đúng nội dung trang. H1 là tiêu đề chính rõ nhất của trang. Hai dòng cùng silo có từ khoá chính gần nhau tới mức title sẽ gần trùng: ghi điểm phân biệt title của từng dòng vào cột Ghi chú, hoặc gộp dòng.

Nguồn: [Performance report](https://support.google.com/webmasters/answer/7576553) · [What are impressions, position, and clicks?](https://support.google.com/webmasters/answer/7042828) · [URL Inspection tool](https://support.google.com/webmasters/answer/9012289) · [How to specify a canonical URL](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) · [Title links](https://developers.google.com/search/docs/appearance/title-link) · [Semrush: Keyword cannibalization](https://www.semrush.com/blog/keyword-cannibalization-guide/).

## 9. Anchor và hình thức link

- **Ba tiêu chí anchor của Google:** mô tả được trang đích; gọn; liên quan tới cả trang chứa link lẫn trang đích.
- **Phép thử:** đọc riêng anchor, không có ngữ cảnh, vẫn hiểu trang đích nói về gì.
- **Ba lỗi:** quá chung («xem thêm», «tại đây», «bấm vào đây»); quá dài; nhồi từ khoá.
- **Chữ quanh link:** chữ trước và sau link cũng quan trọng. Không đặt nhiều link sát nhau trong một câu, vì người đọc khó phân biệt và từng link mất ngữ cảnh. Cột «Vị trí chèn» ghi câu chứa link.
- **Hình thức:** link là thẻ `<a href>` với URL thật. Link ảnh (nút, banner) thì chữ `alt` của ảnh đóng vai anchor; kế hoạch ghi luôn chữ alt.
- **URL trong link:** mọi link nội bộ trỏ thẳng URL canonical cuối cùng. Không trỏ URL sẽ 301, không trỏ biến thể http, www hay tham số. Link nhất quán về một URL giúp Google hiểu URL nào là bản chính.
- **Sitelink:** anchor nội bộ gọn, đúng trang đích cũng là điều kiện để Google chọn sitelink (mục 3).
- Google không nêu số link lý tưởng cho một trang. Số link mỗi bài, tỉ lệ anchor và quy ước thêm `#` là định mức nội bộ theo Cẩm nang mục 2.7, giữ nguyên.

Nguồn: [Link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) · [How to specify a canonical URL](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) · [Sitelinks](https://developers.google.com/search/docs/appearance/sitelinks).

## 10. Chọn trang nguồn và số liệu link

- **Mỗi trang có link vào:** mỗi URL cần SEO có ít nhất một link nội bộ từ một trang khác, vì Google tìm phần lớn trang mới qua link.
- **Tìm trang nguồn cho một URL đích** (Ahrefs, Semrush):
  1. Tìm các trang đã nhắc tới từ khoá của URL đích trong thân bài. Ba cách: Page Explorer lọc «Page text» (miễn phí qua Ahrefs Webmaster Tools với site đã xác minh); lọc thân bài trong bản crawl; `site:website-khach.vn "từ khoá"`.
  2. Giữ các trang cùng silo, theo luật không link sang silo khác.
  3. Sắp theo traffic tự nhiên giảm dần, chọn từ trên xuống.
  4. Không lấy trang mồ côi làm trang nguồn, vì bot không tới được trang đó.
- **Backlink Support** (Semrush): xuất các trang có nhiều tên miền trỏ về nhất của website, lập link từ các trang này sang trang đích còn yếu và liên quan. Ghi số tên miền trỏ về của từng trang nguồn, tên công cụ, ngày. Semrush gợi ý lấy ít nhất 10 trang; SEODO chưa quy định số trang.
- **Số từ Google khi chưa có công cụ UR/PA:** báo cáo Links của Search Console (trang được link nội bộ nhiều nhất, trang được link ngoài nhiều nhất) và tab Pages của báo cáo Performance. Báo cáo Links là mẫu, mỗi bảng tối đa 1.000 dòng, gộp theo URL canonical. Cột «Nguồn số» ghi rõ số lấy từ nguồn nào.
- **Google thấy URL từ đâu:** URL Inspection có trường «Referring page», là trang Google có thể đã dùng để tìm ra URL.

Nguồn: [Link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) · [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) · [Links report](https://support.google.com/webmasters/answer/9049606) · [URL Inspection tool](https://support.google.com/webmasters/answer/9012289) · [Ahrefs: Internal Links for SEO](https://ahrefs.com/blog/internal-links-for-seo/) · [Semrush: Internal links](https://www.semrush.com/blog/internal-links/).

## 11. Kiểm link sau khi đăng và rà định kỳ

**Lượt 2 sau khi đăng, kiểm thêm:**

- `href` trỏ thẳng URL cuối cùng. Link đi qua redirect rồi mới tới trang trả mã 200 vẫn ghi «Lỗi: qua redirect».
- `href` không trỏ biến thể http, www hay tham số của URL đích.
- Link do JavaScript chèn (khối bài liên quan, mục lục của theme): kiểm trên HTML đã render bằng URL Inspection («Test live URL», rồi «View tested page»). Xem mã nguồn chưa đủ, vì mã nguồn không có phần JavaScript sinh ra.

**Đối chiếu báo cáo Links của Search Console:** xem trang đích đã được ghi nhận link nội bộ chưa. Báo cáo là mẫu, không đủ từng link; link vắng trong báo cáo chưa phải lỗi. Ghi ngày đối chiếu.

**Năm lỗi rà từ bản crawl ở nhịp rà giai đoạn 2** (danh mục của Semrush Site Audit):

1. Trang chỉ có đúng một link nội bộ trỏ tới.
2. Link trỏ tới URL đã chuyển hướng.
3. Link nội bộ gắn nofollow ngoài kế hoạch.
4. Link gãy 4xx.
5. Trang HTTPS link sang HTTP.

Mỗi kỳ ghi số lượng từng lỗi để so với kỳ trước.

Nguồn: [How to specify a canonical URL](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) · [Link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) · [URL Inspection tool](https://support.google.com/webmasters/answer/9012289) · [Links report](https://support.google.com/webmasters/answer/9049606) · [Semrush: Internal links](https://www.semrush.com/blog/internal-links/).

## 12. Dòng bổ sung của hồ sơ khách hàng

Các dòng dưới đứng sau 14 dòng của mẫu, có nhãn «dòng bổ sung, cần SEODO xác nhận». Luật nguồn như các dòng khác: lấy từ lời khách và tài liệu, không suy đoán, không có thì ghi «Chưa có dữ liệu».

| Dòng bổ sung | Ghi gì | Nguồn lấy |
| --- | --- | --- |
| Đối tượng của website | Ai sẽ thấy nội dung này có ích nếu họ vào thẳng website, không qua tìm kiếm. Đây là câu hỏi đầu trong bộ câu hỏi nội dung vì người đọc của Google | Lời khách, Phiếu bàn giao |
| Kinh nghiệm trực tiếp | Khách đã làm bao nhiêu ca, có ảnh, số liệu, quy trình riêng nào. Google hỏi nội dung có thể hiện chuyên môn trực tiếp không | Lời khách, hồ sơ năng lực |
| Người đứng tên nội dung | Ai đứng tên bài, chuyên môn gì. Google hỏi người đọc có thấy rõ ai viết không; trong E-E-A-T, độ tin cậy quan trọng nhất | Lời khách |
| Từ khách dùng khi tìm | Cách người mới gọi và cách người trong nghề gọi từng sản phẩm, dịch vụ | Lời khách; câu hỏi chăm sóc khách hàng; tab Queries của Search Console (website đang chạy); truy vấn liên quan trên Google Trends |
| Nguồn thông tin khách tin dùng | Website, báo, nhóm cộng đồng, mạng xã hội, người có ảnh hưởng, sự kiện mà khách hàng mục tiêu theo dõi | Lời khách, đội bán hàng của khách |
| Vai trò trong quyết định mua | Vai trò của từng nhóm người ở dòng «Ai» khi quyết định mua | Lời khách, đội bán hàng của khách |
| Ngành YMYL | Có hoặc Không: ngành ảnh hưởng lớn tới sức khoẻ, ổn định tài chính hoặc an toàn của người đọc. Google đặt nặng độ tin cậy hơn với nhóm này | Danh mục sản phẩm, dịch vụ khách chốt |

**Ba nguồn có sẵn phía khách** cho dòng «Thách thức & nỗi đau» và «thắc mắc trước và sau khi dùng»: ghi chép cuộc gọi bán hàng; tin nhắn hoặc ticket chăm sóc khách hàng; đánh giá sản phẩm. Danh sách câu hỏi gửi Account có một dòng xin khách cấp ba nguồn này. Không chép dữ liệu cá nhân của khách hàng cuối vào hồ sơ.

**Google Trends cho dòng «Vị trí địa lý» và thời điểm mua:** xem theo vùng và theo mùa như mục 4. Ghi «Google Trends, chỉ số tương đối», vùng, khoảng thời gian, ngày xem. Mỗi thị trường xem riêng. Số Trends đứng sau mọi nguồn từ khách và không thay lời khách.

Nguồn: [Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) · [Get started with Google Trends](https://developers.google.com/search/docs/monitor-debug/trends-start) · [Semrush: Buyer personas](https://www.semrush.com/blog/buyer-persona/) · [Semrush: Content gap analysis](https://www.semrush.com/blog/content-gap-analysis/).
