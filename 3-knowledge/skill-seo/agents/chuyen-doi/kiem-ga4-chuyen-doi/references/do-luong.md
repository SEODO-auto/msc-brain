# Tiêu chuẩn Đo lường

Tiêu chuẩn dùng chung cho bốn skill của agent Chuyển đổi: `kiem-gtm` (bước 3.1), `kiem-gsc-bing` (3.2), `kiem-ga4-chuyen-doi` (3.3), `keo-so-kpi` (D.1, D.2). Các skill trỏ tới tệp này theo số mục, không chép lại.

Nguồn: tài liệu chính thức của Google, danh sách ở cuối tệp, đã mở từng trang để kiểm ngày 11/11/2026. Mục 18 lấy từ Semrush và Ahrefs. Mọi con số và mốc ngày chép từ nguồn; nguồn đổi thì sửa tệp này theo, không sửa ở đây trước. Chỗ nào là quy ước của SEODO thì ghi rõ «SEODO chọn».

Số trong tệp này là số theo Google và theo công cụ, dùng để kiểm và đọc số cho đúng. Theo luật 11 của `../KHUON-SKILL.md`, các số này không thay một ngưỡng, định mức, thời hạn hay điều kiện đạt nào của Quy trình v6.2, Cẩm nang và các tệp khác trong `tieu-chuan/`. Chỗ Google nói khác số nội bộ thì ghi «Cảnh báo» kèm «Tư vấn» ở đầu ra của skill, kết luận theo số nội bộ.

Phạm vi: tệp này nói cách kiểm và cách đọc số cho đúng với Google. KPI nào, đo bằng công cụ nào vẫn theo phụ lục KPI của hợp đồng và Quy trình v6.2. Bing Webmaster: Google không có hướng dẫn, làm theo skill `kiem-gsc-bing`.

## 1. Mã cài GTM và trùng mã đo

**Hai dạng mã cài, cả hai hợp lệ:**

| Dạng | Nhận diện trong mã nguồn | Ghi chú |
| --- | --- | --- |
| Hiện hành | Một khối mã, dán cao nhất có thể trong `<head>`; có `googletagmanager.com/gtm.js` và mã `GTM-…` | Trang cài đặt của Google hiện chỉ đưa khối này |
| Trước | Hai phần: script trong `<head>` và `<noscript>` chứa iframe ở đầu `<body>` | Google ghi site đang dùng dạng này không cần cài lại |

- Thiếu `<noscript>` không tính lỗi.
- Tính lỗi: trang không có container; mã container khác mã của dự án; mã nằm ngoài `<head>` hoặc ở cuối trang.

**Trùng mã đo.** Google ghi chỉ dùng một trong hai cách: Google tag gắn thẳng vào trang, hoặc Tag Manager; không dùng cả hai. Bốn ca phải báo:

1. Mã GA4 cắm thẳng vào giao diện và đồng thời bắn qua GTM.
2. Plugin đo lường của website cắm thêm một lần.
3. Hai container cùng bắn một mã đo.
4. Measurement ID trong thẻ khác Measurement ID ở Stream details của luồng dữ liệu GA4.

Google tag đặt trong GTM dùng trigger loại Initialization.

**Tag coverage.** Mở Google tag → Admin → Tag coverage. Bảng liệt kê trang theo ba trạng thái: Tagged (đã tải thẻ trong 30 ngày gần nhất), No recent activity, Not tagged. Tối đa 10.000 trang; trạng thái có thể trễ tới 24 giờ. Dùng để bắt trang lẻ có mẫu riêng (landing, trang cảm ơn) mà danh sách khuôn trang bỏ sót.

## 2. Tag Assistant, DebugView, Realtime

**Preview trong GTM (cần quyền GTM):** ở Workspace bấm Preview → nhập URL website → Connect. Tag Assistant mở ở tab mới, website mở ở cửa sổ khác và hiện «Connected». Với mỗi trang và mỗi hành động, ghi: tag nào chạy, tag nào không chạy, trigger nào gây ra. Màn gỡ lỗi chỉ hiện trên trình duyệt đã bật Preview; khách truy cập không thấy.

**Chưa có quyền GTM:** mở tagassistant.google.com → Add domain → nhập URL → Connect. Cách này xem được thẻ Google chạy trên trang; phiên bản và danh sách tag của container vẫn cần quyền GTM.

**Phạm vi kiểm:** mỗi khuôn trang một URL và từng hành động chuyển đổi (gửi form, bấm gọi, đặt hàng). Đọc mã nguồn chỉ biết container có mặt; Preview cho biết tag chạy đúng trang, đúng lúc.

**DebugView của GA4:**
- Bật gỡ lỗi bằng Tag Assistant (Preview) hoặc tham số `debug_mode`.
- Chọn đúng thiết bị ở bộ chọn Debug Device.
- Cột Seconds: sự kiện trong 60 giây gần nhất. Cột Minutes: 30 phút gần nhất.
- Site dùng Consent Mode: DebugView không hiện sự kiện khi người dùng chưa đồng ý cookie Analytics. Bấm đồng ý ở banner trước khi bắn thử.

**Realtime của GA4:** hiện hoạt động trong 30 phút gần nhất; có thẻ «Key events by event name».

**Hai mốc thời gian sau khi cài hoặc sửa thẻ:** Realtime thường có số sau khoảng một phút; báo cáo chuẩn cần tới 24 giờ để xử lý. Kết luận ghi theo hai mốc: «Realtime đã nhận lúc …» và «báo cáo chuẩn: kiểm lại sau 24 giờ». Báo cáo chuẩn chưa có số trong 24 giờ đầu chưa phải là lỗi.

**Bằng chứng nộp:** ảnh chụp Tag Assistant (tag đã chạy) và ảnh DebugView hoặc Realtime, kèm giờ bắn thử.

## 3. Phiên bản và hoàn tác GTM

- **Publish là đẩy thay đổi của workspace lên website.** Không bấm Publish để «lưu mốc», vì thay đổi chưa kiểm trong workspace, kể cả của người khác, sẽ lên site khách.
- **Mốc hoàn tác trước khi sửa,** lấy cả hai:
  1. Phiên bản đang chạy: mở Versions, tìm dòng có ngày ở cột Published; ghi số phiên bản, tên, ngày, người xuất bản.
  2. Tệp sao lưu ngoài GTM: Admin → Export Container → Choose a version or workspace → chọn phiên bản đang chạy → Download. Lưu tệp JSON vào thư mục dự án. Tệp này dùng được cả khi mất quyền container.
- **Create Version** lưu trạng thái workspace thành một phiên bản mà không đẩy lên site. Dùng khi cần giữ bản nháp.
- Workspace đang có thay đổi chưa xuất bản mà agent không tạo ra: không xuất bản chung. Ghi vào «Cần Leader SEO quyết».
- **Mỗi lần xuất bản:** điền Version Name và Description nói rõ thay đổi gì.
- **Hoàn tác:** Versions → chọn phiên bản đã ghi ở mốc → Publish.
- **Trước khi gỡ hoặc thay container, hoặc gỡ mã Google Analytics:** kiểm tài sản Search Console có đang xác minh bằng container GTM hay mã Google Analytics không (mục 5). Có thì thêm một phương thức xác minh khác trước khi gỡ, vì mất mã là mất xác minh sau thời gian ân hạn.

## 4. Consent Mode

Site có banner xin đồng ý cookie thì ghi chế độ đang dùng:

| Chế độ | Thẻ Google | Khi người dùng từ chối | Dữ liệu mô hình hoá trong GA4 |
| --- | --- | --- | --- |
| Basic | Bị chặn tới khi người dùng đồng ý | Không thu dữ liệu | Không có |
| Advanced | Tải trước khi banner hiện | Gửi ping không cookie | Có: GA4 dùng ping để mô hình hoá hành vi và chuyển đổi |

- Cách nhận biết (SEODO chọn, suy từ định nghĩa trên): mở trang bằng Tag Assistant, chưa bấm gì ở banner. Thẻ Google chưa chạy là Basic; đã chạy là Advanced.
- Cách đọc số: người dùng từ chối làm phiên GA4 thấp hơn lượt nhấp Search Console. Ghi chế độ vào biên bản để giải thích chênh lệch, không quy cho lỗi cài đặt.

## 5. Tài sản, xác minh, quyền Search Console

**Loại tài sản:**
- Domain property: gồm mọi tên miền con và mọi giao thức; xác minh bằng bản ghi DNS.
- URL-prefix property: chỉ gồm URL đúng tiền tố đã nhập, kể cả giao thức.
- Website chỉ có URL-prefix: đưa «thêm Domain property» vào việc cần làm (cần quyền DNS từ khách), vì traffic vào biến thể khác không nằm trong số KPI.

**Thời điểm có dữ liệu:** Search Console thu dữ liệu từ lúc có người thêm tài sản, kể cả trước khi xác minh; mất vài ngày mới bắt đầu có số. «Ngày bắt đầu có dữ liệu» là ngày đầu tiên có số trong báo cáo Performance của tài sản.

**Xác minh:**
- Search Console kiểm định kỳ mã xác minh. Không xác nhận được thì có thông báo; không sửa thì quyền hết hạn sau thời gian ân hạn. Google không ghi thời gian ân hạn dài bao lâu.
- Ghi phương thức đang dùng. Chỉ có một phương thức thì đưa «thêm phương thức thứ hai» vào việc cần làm; Google cho thêm nhiều phương thức để phòng một phương thức hỏng.
- Thẻ meta, mã Google Analytics, container GTM nằm trong giao diện website, dễ mất khi đổi theme. DNS không phụ thuộc giao diện.

**Quyền:**

| Việc | Owner | Full user | Restricted user |
| --- | --- | --- | --- |
| Xem Performance và các báo cáo | Có | Có | Có |
| URL Inspection | Có | Có | «Fetch only» |
| Request indexing | Có | Có | Không |
| Nộp sitemap ở báo cáo Sitemaps | Có | Xem ghi chú | Không |

- Ghi chú: trang Sitemaps report ghi phải có quyền Owner mới nộp được; bảng quyền của Google lại đánh dấu cả Full user. Tài khoản Full user thì thử nộp; không được thì nhờ Owner nộp, hoặc khai sitemap trong robots.txt.
- Chuyên viên Content chỉ cần Restricted user. Tài khoản dùng để yêu cầu lập chỉ mục ở bước A.6 cần Full user hoặc Owner.
- Biên bản ghi mức quyền của từng tài khoản, gồm tài khoản agent dùng.

**Liên kết với GA4:**
- Cần vai trò Editor ở tài sản GA4 và là chủ sở hữu đã xác minh ở Search Console.
- Một web data stream chỉ liên kết một tài sản Search Console, và ngược lại.
- Bộ báo cáo Search Console trong GA4 mặc định chưa xuất bản; bật ở Library.
- Dữ liệu Search Console vào GA4 sau 48 giờ.
- Liên kết là đổi cấu hình: làm khi Leader SEO giao.

## 6. Sitemaps report

- Ghi ba trường: Status (Success, Has errors, Couldn't fetch), Last read, Discovered pages.
- Báo cáo chỉ hiện sitemap đã nộp qua chính báo cáo này hoặc qua API. Sitemap Google tự tìm qua robots.txt không hiện ở đây. Báo cáo trống chưa kết luận được Google không đọc sitemap.
- Xoá sitemap khỏi báo cáo: Google không quên sitemap và các URL trong đó.
- Điều kiện của bản thân sitemap chấm theo `technical.md`, mục 1.

## 7. Page indexing

- Báo cáo tên là **Page indexing** (tên cũ: Coverage).
- Điều kiện của Quy trình ở bước 3.2 là «không lỗi coverage nghiêm trọng», chấm trên cả báo cáo. Quy trình không định nghĩa mức nghiêm trọng; tạm chọn: lý do thuộc nhóm «Phải sửa» ở bảng dưới và các ca «cần xem ngay» là nghiêm trọng. Skill ghi cách xếp vào «Cần Leader SEO quyết».
- Theo Google: đích là bản canonical của mọi trang quan trọng được index; «Not indexed» không nhất thiết là xấu. Ghi làm cảnh báo, không dùng để bớt lỗi khỏi điều kiện trên.
- **Bộ lọc:** «All submitted pages» chỉ hiện URL có trong sitemap đã nộp; chọn được từng sitemap; «Unsubmitted pages only» là URL Google tự tìm thấy. Ghi số của cả báo cáo và số của «All submitted pages»; bộ lọc dùng để tách URL cần index khỏi URL rác.
- Bảng URL ví dụ của mỗi lý do tối đa 1.000 dòng, không nhất thiết đủ mọi URL.
- Cột Source: chỉ sửa được lý do có Source là «Website».

**Bảng xếp loại lý do** (SEODO xếp ba nhóm theo mô tả của Google cho từng lý do; tên lý do giữ nguyên như giao diện; cùng cách xếp với `technical.md`, mục «Page indexing»):

| Nhóm | Lý do |
| --- | --- |
| Phải sửa | Server error (5xx) · Redirect error · Soft 404 · Blocked due to unauthorized request (401) · Blocked due to access forbidden (403) · URL blocked due to other 4xx issue · Indexed, though blocked by robots.txt · Page indexed without content |
| Sửa nếu là trang cần index | URL blocked by robots.txt · URL marked 'noindex' · Not found (404) · Crawled - currently not indexed · Discovered - currently not indexed · Duplicate without user-selected canonical · Duplicate, Google chose different canonical than user |
| Bình thường | Alternate page with proper canonical tag · Page with redirect |

- URL ngoài sitemap bị 401 hoặc 403 do cố ý chặn (khu thành viên, bản thử) thì ghi «có chủ đích», không tạo việc sửa; Google chỉ yêu cầu mở khi muốn trang đó được index.
- Lý do chưa có trong bảng: đọc mô tả của Google ở trang nguồn rồi xếp, ghi vào «Cần Leader SEO quyết».
- Luôn báo «cần xem ngay»: URL đích trong Keyword Map bị noindex, bị robots.txt chặn, trả 5xx, hoặc Google chọn canonical khác URL đó.

**URL đích chưa index:** chạy URL Inspection cho từng URL, ghi các trường: lý do ở Page indexing · User-declared canonical · Google-selected canonical · Page fetch · Crawl allowed? · Indexing allowed? · Sitemaps.

**Validate fix:** sau khi lỗi đã sửa xong trên website, bấm Validate fix một lần cho mỗi lý do. Google ghi việc xác nhận thường mất tới khoảng hai tuần, có ca lâu hơn. Không bấm lại khi đang chạy. Thời gian chờ này không đổi cách tính tỉ lệ ở bước 4.4 (`technical.md`, quy tắc 4).

## 8. Báo cáo tình trạng site

Biên bản có một dòng (trạng thái, ngày xem) cho mỗi báo cáo:

| Báo cáo | Ghi gì | Ghi chú |
| --- | --- | --- |
| Manual actions | Có mục nào không | Có mục: báo Leader SEO ngay |
| Security issues | Có mục nào không | Có mục: báo Leader SEO ngay |
| HTTPS | Số URL HTTPS và HTTP đã index | Chỉ có ở Domain property và URL-prefix HTTPS |
| robots.txt | Tệp Google tìm thấy, trạng thái lấy tệp, lần kiểm cuối, lỗi phân tích | Chỉ có ở Domain property và URL-prefix không có đường dẫn con |
| Core Web Vitals | Số URL theo từng mức, tách di động và máy tính | Số theo Google, ghi làm cảnh báo. Mục 22 của `technical.md` chấm theo ba số nội bộ: tải ≤ 3 giây, PageSpeed Desktop ≥ 90, Mobile ≥ 70 |

Tài sản không có báo cáo nào thì ghi «không có ở loại tài sản này».

## 9. Yêu cầu lập chỉ mục

- Làm từng URL: URL Inspection → Request indexing. Cần Owner hoặc Full user.
- Có hạn mức số yêu cầu mỗi ngày. Gửi lại nhiều lần cho cùng một URL không làm Google crawl nhanh hơn.
- Nhiều URL: nộp sitemap.
- Crawl mất từ vài ngày tới vài tuần. Yêu cầu không bảo đảm trang được index.
- **Indexing API** chỉ dùng cho trang có JobPosting, hoặc BroadcastEvent nằm trong VideoObject. Google ghi lạm dụng có thể bị thu hồi quyền truy cập. Không dùng cho bài viết, trang dịch vụ, trang sản phẩm. Không viết script gửi yêu cầu hàng loạt.

## 10. Sự kiện chính và conversion trong GA4

**Thuật ngữ:**
- **Sự kiện chính (key event):** sự kiện đo một hành động quan trọng với việc kinh doanh. Hiện trong báo cáo GA4. KPI chuyển đổi của SEO lấy số này.
- **Conversion:** tạo từ sự kiện chính để đo hiệu quả quảng cáo, chia sẻ với Google Ads. Nằm ở mục Advertising; không hiện trong Reports và Explore. Không lấy làm KPI SEO.
- Trong skill và báo cáo: «hành động chuyển đổi» là việc khách hàng của khách làm (gửi form, gọi điện, đặt hàng); «sự kiện chính» là thứ GA4 đếm cho hành động đó.

**Đánh dấu:** Admin → Data display → Events → bấm ngôi sao cạnh sự kiện.
- Tài sản thường: tối đa 30 sự kiện chính.
- Báo cáo chuẩn cần tới 24 giờ mới hiện.
- Không áp ngược cho dữ liệu cũ: chuỗi số bắt đầu từ ngày đánh dấu. Ghi ngày này vào sổ mốc (mục 17).
- `purchase` là sự kiện chính mặc định.

**Phương pháp đếm,** ghi cho từng sự kiện chính:
- Once per event: đếm mỗi lần sự kiện xảy ra. Google khuyến nghị; là mặc định.
- Once per session: mỗi phiên đếm một lần. Kiểu cũ; là mặc định của sự kiện chính tạo từ goal Universal Analytics.
- Đổi phương pháp chỉ áp cho dữ liệu về sau. Ghi ngày đổi vào sổ mốc.

**Tên sự kiện:** dùng sự kiện khuyến nghị của Google khi có.
- Gửi form, để lại thông tin: `generate_lead`. Chuỗi lead có thêm `qualify_lead`, `close_convert_lead`.
- Đơn hàng: `purchase`.
- Hành động không có sự kiện khuyến nghị (bấm gọi, nhắn Zalo): tự đặt tên, ghi tên vào biên bản.

**`purchase` của web bán hàng:** gửi kèm `transaction_id`, `value`, `currency`, `items`.
- `transaction_id` duy nhất cho mỗi đơn, không để rỗng, không chứa thông tin nhận diện khách.
- GA4 khử trùng các `purchase` cùng `transaction_id`. Mã rỗng thì mọi `purchase` rỗng bị gộp làm một, số đơn bị hụt.

**Một hành động sinh hai sự kiện,** kiểm hai nguyên nhân: trùng mã đo (mục 1); `purchase` không có `transaction_id` nên tải lại trang cảm ơn là đếm thêm.

**Sự kiện đo lường nâng cao (enhanced measurement):** `page_view`, `scroll` (lần đầu cuộn tới 90% chiều dọc trang), `click` (bấm link ra ngoài), `view_search_results`, `video_start`, `video_progress`, `video_complete`, `file_download`, `form_start`, `form_submit`. Ghi sự kiện nào trong danh sách này đang được đánh dấu là sự kiện chính.

## 11. Cấu hình GA4 cần ghi

| Cấu hình | Ghi gì | Theo Google |
| --- | --- | --- |
| Lọc traffic nội bộ | Đã có quy tắc IP và bộ lọc chưa; trạng thái | Khai IP ở Configure tag settings → Define internal traffic; tạo bộ lọc ở Data filters. Trạng thái: Testing, Active, Inactive. Active là vĩnh viễn: dữ liệu bị loại không được xử lý và không lấy lại được |
| List unwanted referrals | Web có cổng thanh toán hoặc trang trung gian bên thứ ba: tên miền đó đã khai chưa | Tối đa 50 tên miền mỗi data stream. Chưa khai thì đơn hàng bị gán cho cổng thanh toán thay vì tìm kiếm tự nhiên |
| Data retention | 2 tháng hay 14 tháng | Chỉ ảnh hưởng Explorations và báo cáo phễu; báo cáo tổng hợp chuẩn không ảnh hưởng. Tăng thời hạn thì áp cả cho dữ liệu đã thu |

- Lọc traffic nội bộ: khai IP của SEODO và của khách; để Testing trước, kiểm đúng rồi mới Active. Đây là đổi cấu hình, làm khi Leader SEO giao; ngày bật Active ghi vào sổ mốc.
- Data retention đang 2 tháng: đưa đề xuất 14 tháng vào «Cần Leader SEO quyết», vì dự án 6 tháng cần so cùng kỳ ở mức chi tiết.

## 12. Kênh tìm kiếm tự nhiên trong GA4

- **Organic Search** trong nhóm kênh mặc định: nguồn thuộc danh sách trang tìm kiếm của Google Analytics, hoặc medium đúng bằng `organic`. Gồm mọi công cụ tìm kiếm, không riêng Google.
- **Riêng Google:** lọc Session source / medium bằng `google / organic`. Search Console chỉ có Google, nên cột GA4 đặt cạnh số Search Console dùng `google / organic`.
- **AI Assistant** là kênh riêng cho traffic từ ChatGPT, Gemini, Deepseek, Copilot, Grok. Không nằm trong Organic Search; có traffic thì ghi thành dòng riêng.
- Dùng chiều theo phiên (báo cáo Traffic acquisition, chiều có chữ «Session»). Không dùng báo cáo User acquisition, vì báo cáo đó chỉ nói người dùng mới đến từ đâu.
- Mỗi con số GA4 ghi kèm định nghĩa đã dùng. KPI trong phụ lục ghi định nghĩa nào thì theo định nghĩa đó.

## 13. Click, impression, position trong Search Console

- **Click:** lượt nhấp đưa người dùng tới trang ngoài Google Search, Discover, News.
- **Impression:** người dùng đã thấy, hoặc có thể đã thấy, một link tới site. Link chưa được cuộn tới vẫn tính, miễn là không cần bấm để mở thêm kết quả. Trong carousel thì mục phải được cuộn tới.
- **Position:** vị trí của link trên trang kết quả, 1 là cao nhất. **Average position** lấy vị trí cao nhất của link thuộc tài sản (hoặc thuộc trang) trong mỗi lần hiển thị, rồi tính trung bình.
- **AI Overview** chiếm một vị trí; mọi link bên trong chung vị trí đó.
- Average position khác «thứ hạng» của công cụ theo dõi từ khoá (đo một lần, một địa điểm). Hai số để hai cột. KPI ranking lấy theo công cụ phụ lục chỉ định; `nguong-b0.md` cũng không cho lấy average position thay rank tracker.

**Kiểu tổng hợp:**

| Kiểu | Áp cho | Cách tính impression |
| --- | --- | --- |
| Theo tài sản (by property) | Biểu đồ; bảng Queries, Countries, Devices, Dates | Nhiều link của site trong một kết quả tính một impression |
| Theo trang (by page) | Bảng Pages, Search appearance; API khi nhóm hoặc lọc theo page | Tính riêng cho từng trang |

Số cấp site dùng theo tài sản; số cấp URL dùng theo trang. Không so chéo. Không cộng impression của các trang để ra tổng site.

**Loại tìm kiếm:** web (mặc định của API), image, video, news; discover và googleNews là loại riêng. Mỗi con số ghi loại tìm kiếm; kỳ này và kỳ trước so cùng loại.

**Truy vấn ẩn danh:** truy vấn có quá ít người tìm trong hai đến ba tháng bị loại khỏi bảng. Chúng vẫn nằm trong tổng của biểu đồ; khi lọc theo truy vấn thì bị loại hẳn. Tổng click của bộ từ khoá cam kết vì vậy luôn nhỏ hơn tổng click của site.

## 14. Độ trễ và giới hạn dữ liệu

| Nguồn | Độ trễ | Giới hạn |
| --- | --- | --- |
| Search Console, giao diện | Dữ liệu mới nhất là sơ bộ, còn thay đổi | Xuất tối đa 1.000 dòng; giữ dữ liệu 16 tháng |
| Search Console API | Thường có sau 2–3 ngày. `dataState` mặc định `final` (chỉ dữ liệu đã chốt); `all` gồm dữ liệu mới còn thay đổi. Ngày tính theo giờ Thái Bình Dương | `rowLimit` mặc định 1.000, tối đa 25.000 mỗi lần gọi; trần 50.000 dòng mỗi ngày mỗi loại tìm kiếm, sắp theo click |
| GA4 | Xử lý 24–48 giờ, số có thể đổi trong thời gian đó. Sự kiện chính mới đánh dấu cần tới 24 giờ | Ngưỡng dữ liệu (data thresholds) giấu một số dòng |

**Cách kéo:**
1. Số báo cáo từ Search Console dùng `final`.
2. Trước khi kéo, chạy một truy vấn nhóm theo `date` cho 10 ngày gần nhất để biết ngày mới nhất đã có số. Ghi «ngày dữ liệu mới nhất» cạnh con số.
3. Tổng click và impression của site lấy từ truy vấn không có chiều `query` và `page` (hoặc nhóm theo `date`). Không cộng các dòng, vì bảng bị cắt dòng và thiếu truy vấn ẩn danh.
4. GA4: số chốt tuần, tháng kéo sau khi kỳ kết thúc ít nhất 48 giờ; kéo sớm hơn thì ghi «số tạm». Mốc 48 giờ lấy theo thời gian xử lý Google công bố (24–48 giờ), SEODO chọn dùng; ghi ở «Cần Leader SEO quyết». Mốc này không dời hạn nộp báo cáo của Quy trình: tới hạn mà chưa đủ 48 giờ thì vẫn nộp và ghi «số tạm».
5. Bảng số theo ngày: ngày chưa chốt ghi «sơ bộ». Không đọc các ngày cuối còn thiếu số thành «giảm».
6. GA4 báo «has applied thresholding»: một số dòng bị giấu khi khoảng ngày hẹp, khi báo cáo có dữ liệu nhân khẩu học hoặc truy vấn tìm kiếm. Mở rộng khoảng ngày và ghi chú. Không coi là «chưa có số» hay mất đo lường.
7. Baseline: Search Console chỉ giữ 16 tháng. Xuất và lưu số baseline ngày ký vào thư mục dự án ngay từ đầu.

## 15. Khác biệt số giữa Search Console và GA4

Hai công cụ cho số khác nhau là bình thường. Lý do theo Google:

1. Có trang thiếu thẻ Analytics.
2. Người dùng từ chối theo dõi (xem mục 4).
3. Múi giờ: Search Console cố định giờ Thái Bình Dương; GA4 theo cài đặt của tài sản.
4. Search Console đếm click, GA4 đếm phiên; hai số tính khác nhau.
5. Search Console đếm mọi click trên Google Search.
6. Search Console báo theo URL canonical Google chọn.
7. Search Console tách web, image, video, news, Discover.
8. Search Console tính cả trang không phải HTML (ví dụ PDF).
9. GA4 loại traffic từ bot đã biết; Search Console không nhất thiết loại.

Nguồn chuẩn cho hiệu suất tìm kiếm là Search Console; nguồn chuẩn cho hành vi trong site là Google Analytics. Giữ cả hai số, không cộng, không lấy trung bình; KPI lấy theo công cụ phụ lục chỉ định.

## 16. Số bất thường

Giữ nguyên số, thêm ghi chú, kiểm theo thứ tự trước khi kết luận về SEO:

1. **Nguyên nhân đo lường:** trùng mã đo (`kiem-gtm`), mất sự kiện (`kiem-ga4-chuyen-doi`), mốc trong sổ mốc thay đổi (mục 17) rơi vào kỳ.
2. **Trang Data anomalies của Search Console** (link ở cuối tệp): xem có mục nào chạm kỳ báo cáo hoặc kỳ baseline. Mục đang có ở ngày kiểm 11/11/2026: lỗi ghi nhận làm Search Console báo sai impression từ 13/5/2025 tới 27/4/2026; chỉ ảnh hưởng impression, CTR, average position; click không ảnh hưởng; Google ghi đã khắc phục và impression trong báo cáo có thể giảm. Baseline hoặc kỳ so sánh nằm trong khoảng này thì ghi chú và so bằng click.
3. **Trình tự của Google khi traffic giảm:** đổi khoảng ngày sang 16 tháng; so cùng kỳ năm trước; xem từng loại tìm kiếm; xem thay đổi nằm ở truy vấn, trang, quốc gia, thiết bị hay search appearance nào; đối chiếu Google Trends để biết là xu hướng chung hay riêng site.
4. **Trang giữ impression và position mà click giảm:** mở SERP của truy vấn chính, xem có AI Overview hay tính năng mới không; ghi chú vào ô số. Tham khảo: nghiên cứu của Ahrefs trên 300.000 từ khoá, so tháng 3/2024 với tháng 3/2025, ghi nhận CTR vị trí 1 thấp hơn khoảng 34,5% ở truy vấn có AI Overview. Số này tính trên máy tính, truy vấn tìm hiểu thông tin, so với mức dự báo; không dùng để suy ra mức giảm ở Việt Nam và không ghi vào báo cáo khách như số của dự án.

## 17. Sổ mốc thay đổi

Mỗi dự án giữ một bảng «Mốc thay đổi» kèm bảng KPI: Ngày · Thay đổi · Số nào bị ảnh hưởng · Nguồn ghi nhận. Ghi một dòng khi:

- Xuất bản một phiên bản GTM (số phiên bản, mô tả).
- Đánh dấu hoặc bỏ đánh dấu một sự kiện chính; đổi phương pháp đếm.
- Bật bộ lọc dữ liệu sang Active; thêm tên miền vào List unwanted referrals.
- Đổi banner cookie hoặc chế độ Consent Mode.
- Thêm tài sản Search Console, đổi phương thức xác minh, liên kết Search Console với GA4.
- Website đổi theme, đổi nền tảng, đổi URL hàng loạt.
- Trang Data anomalies có mục chạm kỳ báo cáo.
- Đổi công cụ theo dõi thứ hạng hoặc đổi bộ từ khoá theo dõi.

Cách dùng khi đọc số: kỳ có mốc nằm giữa thì ghi «chuỗi bắt đầu từ ngày …» hoặc «đổi cách đếm từ ngày …» cạnh con số. Không tính tăng trưởng giữa một kỳ thiếu dữ liệu và một kỳ đủ dữ liệu.

## 18. Chỉ số phụ trong báo cáo

Lấy từ Ahrefs và Semrush. Đây là số phụ để đọc kết quả; KPI hợp đồng vẫn đo theo phụ lục KPI.

| Chỉ số | Cách lấy | Ghi chú |
| --- | --- | --- |
| Click và impression có và không có tên thương hiệu | Search Console, bộ lọc Query: chứa và không chứa tên thương hiệu, gồm các cách viết tên | Dòng không thương hiệu phản ánh công SEO; dòng thương hiệu còn phụ thuộc quảng cáo và truyền thông |
| Phân bố vị trí của bộ từ khoá theo dõi | Công cụ theo dõi thứ hạng; đếm số từ khoá theo dải cho từng kỳ | Dải SEODO chọn cho khớp `nguong-b0.md` mục 6: 1–10, 11–30, 31–60, 61–100, trên 100. Ahrefs lấy ví dụ dải 1–5 và 6–10; có tách dải 1–10 hay không ghi ở «Cần Leader SEO quyết» |
| Tên miền trỏ về mới (dofollow) và tên miền mất trong kỳ | Công cụ backlink của dự án; ghi tên công cụ và ngày | Chỉ làm ở kỳ tháng. Search Console không cho số này theo kỳ |
| Thị phần hiển thị (share of voice) trên bộ từ khoá cam kết | Công cụ theo dõi thứ hạng trả tiền: phần trăm traffic ước tính của website trên tổng traffic ước tính của bộ từ khoá, đặt cạnh đối thủ | Chỉ làm khi dự án có công cụ. Là số ước tính; Semrush ghi không có mức «tốt» chung, đọc theo xu hướng và so với đối thủ |

## Nguồn

**Google Tag Manager và Tag Assistant**
- [Install a web container](https://support.google.com/tagmanager/answer/14847097?hl=en)
- [Preview and debug containers](https://support.google.com/tagmanager/answer/6107056?hl=en)
- [Publishing, versions, and approvals](https://support.google.com/tagmanager/answer/6107163?hl=en)
- [Container export and import](https://support.google.com/tagmanager/answer/6106997?hl=en)
- [Set up Google Analytics in Tag Manager](https://support.google.com/tagmanager/answer/9442095?hl=en)
- [Tag coverage summary](https://support.google.com/tagmanager/answer/12270036?hl=en)
- [Troubleshoot with Tag Assistant](https://support.google.com/tagassistant/answer/10039345?hl=en)

**Search Console**
- [Add a website property](https://support.google.com/webmasters/answer/34592?hl=en)
- [Verify your site ownership](https://support.google.com/webmasters/answer/9008080?hl=en)
- [Managing owners, users, and permissions](https://support.google.com/webmasters/answer/7687615?hl=en)
- [Sitemaps report](https://support.google.com/webmasters/answer/7451001?hl=en)
- [Page indexing report](https://support.google.com/webmasters/answer/7440203?hl=en)
- [URL Inspection tool](https://support.google.com/webmasters/answer/9012289?hl=en)
- [Ask Google to recrawl your URLs](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
- [Indexing API quickstart](https://developers.google.com/search/apis/indexing-api/v3/quickstart)
- [Manual actions report](https://support.google.com/webmasters/answer/9044175?hl=en) · [Security issues report](https://support.google.com/webmasters/answer/9044101?hl=en) · [HTTPS report](https://support.google.com/webmasters/answer/11396518?hl=en) · [robots.txt report](https://support.google.com/webmasters/answer/6062598?hl=en) · [Core Web Vitals report](https://support.google.com/webmasters/answer/9205520?hl=en)
- [Performance report (Search results)](https://support.google.com/webmasters/answer/7576553?hl=en)
- [What are impressions, position, and clicks?](https://support.google.com/webmasters/answer/7042828?hl=en)
- [Search Analytics: query (API)](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)
- [Getting your performance data (API)](https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data)
- [A deep dive into Search Console performance data filtering and limits](https://developers.google.com/search/blog/2022/10/performance-data-deep-dive)
- [Data anomalies in Search Console](https://support.google.com/webmasters/answer/6211453?hl=en)
- [Debugging drops in Google Search traffic](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)
- [Using Search Console and Google Analytics data for SEO](https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console)

**Google Analytics**
- [Troubleshoot tag setup on your website](https://support.google.com/analytics/answer/9311124?hl=en)
- [Consent mode on websites and mobile apps](https://support.google.com/analytics/answer/9976101?hl=en)
- [Connect Search Console to Google Analytics](https://support.google.com/analytics/answer/10737381?hl=en)
- [Mark events as key events](https://support.google.com/analytics/answer/13128484?hl=en)
- [Conversions vs. key events](https://support.google.com/analytics/answer/13965727?hl=en)
- [Change the counting method of key events](https://support.google.com/analytics/answer/13366706?hl=en)
- [Recommended events](https://support.google.com/analytics/answer/9267735?hl=en)
- [Measure ecommerce](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce) · [Minimize duplicate key events with transaction IDs](https://support.google.com/analytics/answer/12313109?hl=en)
- [Enhanced measurement events](https://support.google.com/analytics/answer/9216061?hl=en)
- [Monitor events in DebugView](https://support.google.com/analytics/answer/7201382?hl=en) · [Realtime report](https://support.google.com/analytics/answer/9271392?hl=en)
- [Filter out internal traffic](https://support.google.com/analytics/answer/10104470?hl=en)
- [Identify unwanted referrals](https://support.google.com/analytics/answer/10327750?hl=en)
- [Data retention](https://support.google.com/analytics/answer/7667196?hl=en)
- [Default channel group](https://support.google.com/analytics/answer/9756891?hl=en) · [Traffic acquisition report](https://support.google.com/analytics/answer/12923437?hl=en)
- [Data freshness](https://support.google.com/analytics/answer/11198161?hl=en)
- [About data thresholds](https://support.google.com/analytics/answer/9383630?hl=en)

**Semrush và Ahrefs (mục 16 và 18)**
- [Ahrefs: 14 SEO KPIs You Should And Shouldn't Track](https://ahrefs.com/blog/seo-kpis/)
- [Ahrefs: A Beginner's Guide to SEO Reporting](https://ahrefs.com/blog/seo-reporting/)
- [Ahrefs: AI Overviews Reduce Clicks by 34.5%](https://ahrefs.com/blog/ai-overviews-reduce-clicks/)
- [Semrush: How to measure SEO share of voice](https://www.semrush.com/blog/measure-seo-share-of-voice/)
