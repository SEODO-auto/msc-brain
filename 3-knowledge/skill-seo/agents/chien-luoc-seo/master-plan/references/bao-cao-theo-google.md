# Tiêu chuẩn Báo cáo và kế hoạch theo Google

Tiêu chuẩn dùng chung cho năm skill: `bao-cao-tuan` (D.1), `bao-cao-thang` (D.2), `ho-so-nghiem-thu` (NT), `dong-goi-tri-thuc` (TT), `master-plan` (2.3). Các skill trỏ tới tệp này theo số mục, không chép lại.

Nguồn: tài liệu chính thức của Google và bài của Semrush, Ahrefs, danh sách ở cuối tệp, đã mở từng trang để kiểm ngày 11/11/2026. Mọi con số chép từ nguồn; nguồn đổi thì sửa tệp này theo. Chỗ nào là quy ước của SEODO thì ghi «SEODO chọn».

Phạm vi: cách đọc số, cách trình bày số và cách ghi căn cứ. Tệp này không đặt và không đổi KPI hợp đồng, ngưỡng nghiệm thu, đường cong kỳ vọng hay mốc của Master Plan. Ngưỡng 85%, mốc T-7, quy tắc 2/3 chỉ số đỏ, mốc 30% và 50%, lịch review 2 tuần là số cứng của Quy trình và bảng nội bộ. Nhãn và ghi chú theo Google ở tệp này (đợt cập nhật, lỗi số liệu, mùa vụ, «yếu tố ngoài kiểm soát») ghi cạnh số ở dòng «Cảnh báo», kèm «Tư vấn» khi cần Leader SEO quyết; không đổi kết luận đạt hay không đạt. Số trong báo cáo lấy từ bảng «KPI dự án» của `keo-so-kpi`. Quy tắc đọc số Search Console và GA4 nằm ở `do-luong.md`; tệp này chỉ trỏ số mục.

## 1. Kỳ số liệu và điều kiện đo

**Kỳ số liệu:**

- **Tuần:** hai cửa sổ 7 ngày trọn, liền nhau, cùng thứ trong tuần. Ngày cuối là «ngày dữ liệu mới nhất» đã chốt ghi trong bảng KPI (`do-luong.md`, mục 14). Search Console thường có số sau 2–3 ngày và tính ngày theo giờ Thái Bình Dương, nên báo cáo nộp thứ Sáu không có số của mấy ngày cuối tuần đó.
- **Tháng:** tháng dương lịch trọn theo ngày của Search Console. Lúc kéo mà ngày cuối tháng còn là dữ liệu sơ bộ thì ghi chú cạnh số.
- **GA4:** xử lý 24–48 giờ (`do-luong.md`, mục 14). Phần ghi công cho kênh của sự kiện chính (attribution credit) còn đổi tới 12 ngày sau khi sự kiện được ghi. Số chuyển đổi theo kênh của những ngày cuối kỳ ghi «có thể còn điều chỉnh».

**Điều kiện đo,** ghi cạnh mỗi KPI ở Master Plan, hồ sơ nghiệm thu, case study:

| KPI | Ghi |
| --- | --- |
| Thứ hạng | Công cụ · địa điểm · thiết bị · ngày đo |
| Traffic | Đơn vị (lượt nhấp Search Console hay phiên GA4) · tài sản (Domain hay URL-prefix; tài sản GA4) · loại tìm kiếm · bộ lọc · khoảng ngày · giờ kéo |
| Chuyển đổi | Tên sự kiện chính · kênh · khoảng ngày |

Vì sao phải ghi: kênh Organic Search của GA4 gồm mọi công cụ tìm kiếm, Search Console chỉ có Google (`do-luong.md`, mục 12 và 15); tài sản Domain và URL-prefix cho số khác nhau (mục 5); average position khác thứ hạng của công cụ theo dõi (mục 13). Thiếu điều kiện đo thì «Organic traffic» có ít nhất hai con số.

## 2. Tra trạng thái phía Google

Tra hai trang mỗi lần đọc một biến động (link ở cuối tệp). Skill không chép ngày của một đợt cập nhật; ngày ghi trong báo cáo lấy từ trang ở ngày tra.

1. **Google Search Status Dashboard, mục Ranking, trang History:** bảng Summary · Date · Duration. Ghi tên đợt, ngày bắt đầu, ngày xong hoặc «đang chạy».
2. **Data anomalies in Search Console:** xem có mục nào chạm kỳ báo cáo, kỳ so sánh hoặc kỳ baseline; ghi số nào bị ảnh hưởng. Mục đang có ở ngày kiểm: `do-luong.md`, mục 16.

Dòng ghi trong báo cáo: «Trạng thái Google (tra ngày …): đợt cập nhật <tên, bắt đầu …, xong … / đang chạy / không có> · lỗi số liệu <… / không có>». `bao-cao-tuan` chép dòng này từ cột Ghi chú của bảng «Rủi ro tuần» khi `giam-sat-tuan` đã tra.

**Đọc số khi có đợt cập nhật** (theo trang Core updates của Google):

- Chờ ít nhất một tuần trọn sau khi đợt xong mới phân tích trong Search Console. So tuần sau đó với tuần trước khi đợt bắt đầu.
- Đợt đang chạy, hoặc xong chưa đủ một tuần: vẫn báo số, gắn nhãn «đang trong đợt cập nhật <tên>». Nguyên nhân ghi «giả thuyết».
- Google ghi không bảo đảm thay đổi trên website sẽ tạo ra kết quả thấy được, và hệ thống có thể cần vài tháng để ghi nhận. Báo cáo không hứa thời điểm hồi phục.

## 3. Phân loại nguyên nhân tụt

Mỗi nguyên nhân tụt hạng, tụt traffic ghi một loại trong bảng và bằng chứng lấy từ báo cáo nào. Chưa kiểm xong các loại còn lại thì ghi «giả thuyết».

| Loại (theo Google) | Kiểm ở đâu |
| --- | --- |
| Cập nhật thuật toán | Search Status Dashboard (mục 2) |
| Kỹ thuật | Page indexing, URL Inspection (`do-luong.md`, mục 7) |
| Bảo mật | Security issues (`do-luong.md`, mục 8) |
| Spam | Manual actions (`do-luong.md`, mục 8) |
| Mùa vụ, nhu cầu tìm kiếm đổi | Khoảng 16 tháng, so cùng kỳ năm trước, Google Trends (`do-luong.md`, mục 16) |
| Chuyển site, đổi URL | Sổ mốc thay đổi (`do-luong.md`, mục 17) |
| Lỗi báo cáo | Data anomalies (mục 2) |

Hai loại SEODO thêm để quy trách nhiệm: «việc SEODO làm» (dẫn dòng trong timeline) và «việc chờ khách» (dẫn dòng trong sổ lịch sử). Nguyên nhân phía Google (cập nhật thuật toán, lỗi báo cáo) ghi nhãn «yếu tố ngoài kiểm soát» ở dòng «Cảnh báo»; không quy cho khách. Nhãn không trừ phần trượt khỏi tỷ lệ nghiệm thu và không đổi kết luận so với ngưỡng 85%: ở hồ sơ nghiệm thu, phần trượt không có dòng trong sổ lịch sử vẫn thuộc về SEODO cho tới khi Leader SEO quyết khác.

## 4. Tìm trang và truy vấn gây tụt

1. Báo cáo Performance → bộ lọc Date → Compare → chọn hai kỳ cùng độ dài. Mỗi lần chỉ có một phép so sánh.
2. Bảng Pages, sắp theo cột Clicks Difference: trang mất nhiều lượt nhấp nhất nằm trên cùng. Làm lại với bảng Queries.
3. Lặp cho từng loại tìm kiếm (web, image, video, news), vì mỗi loại là một chuỗi số riêng.
4. Lượt hiển thị giữ mà lượt nhấp giảm: xem `do-luong.md`, mục 16, điểm 4, trước khi kết luận tụt hạng.
5. Đối chiếu nhanh bằng báo cáo Insights của Search Console: trang và truy vấn «trending up», «trending down», xếp theo số lượt nhấp thay đổi so với kỳ liền trước. Ở ngày kiểm, Google ghi báo cáo này đang được mở dần; tài sản chưa có thì ghi «chưa có Insights» và bỏ qua.

## 5. Đặt các số cạnh nhau

- **Search Console cạnh GA4:** ghi một bên là lượt nhấp, một bên là phiên. Cột GA4 lọc `google / organic` (`do-luong.md`, mục 12). Chỉ so xu hướng: hai đường cùng hướng là đủ. Lệch hướng thì kiểm các lý do ở `do-luong.md`, mục 15.
- **Tên chỉ số GA4:** phiên (sessions) · người dùng hoạt động (active users; là số người dùng GA4 hiện trong báo cáo) · sự kiện chính (key event; `do-luong.md`, mục 10).
- **Kênh Organic Search của GA4** gồm cả lượt đến từ AI Overviews và AI Mode của Google. Kênh AI Assistant (ChatGPT, Gemini, Copilot…) là kênh riêng, không gồm hai nguồn đó.
- **Thứ hạng của công cụ theo dõi cạnh average position:** hai cột riêng (`do-luong.md`, mục 13). Lệch nhau thì ghi cả hai, không sửa. Lệch lớn kéo dài thì xem lại địa điểm, thiết bị cài trong công cụ theo dõi.

## 6. Dashboard Looker Studio

- **Bảng của trình kết nối Search Console:** mỗi nguồn dữ liệu chỉ dùng một bảng. Site Impression gộp theo tài sản; URL Impression gộp theo trang (`do-luong.md`, mục 13, «Kiểu tổng hợp»). KPI toàn site dùng Site Impression; phân tích theo URL dùng URL Impression; cần cả hai thì tạo hai nguồn dữ liệu. Dưới mỗi biểu đồ ghi bảng và loại tìm kiếm đang dùng.
- **Dòng truy vấn để trống:** các truy vấn bị ẩn vì quyền riêng tư, gộp thành một dòng. Tổng trên biểu đồ lớn hơn tổng các dòng có tên là đúng. Có lọc bỏ dòng trống thì ghi chú.
- **Ô chú giải ở trang đầu:** lượt nhấp, lượt hiển thị, CTR, vị trí trung bình theo định nghĩa ở `do-luong.md`, mục 13, kèm câu «Vị trí trung bình là số gần đúng, tính trên mọi lần hiển thị; khác với kết quả một lần tự tìm».
- **Khoảng ngày:** biểu đồ theo ngày dùng khoảng là bội số của 7; mặc định so 28 ngày với 28 ngày trước. Bảng KPI so với đường cong vẫn theo tháng dương lịch.
- **Bộ lọc cho người xem:** trang, quốc gia, thiết bị, loại tìm kiếm.
- **Thông tin xác thực của nguồn dữ liệu:** Owner's credentials thì người xem mở được mà không cần quyền Search Console. Viewer's credentials thì từng người xem phải có quyền trên tài sản. Ghi dashboard dùng kiểu nào và tài khoản nào là chủ nguồn dữ liệu.

## 7. Annotation

- **Search Console:** ghi chú trên biểu đồ Performance. Cần quyền Owner hoặc Full user. Tối đa 120 ký tự; không ghi tên người, số điện thoại, địa chỉ. Không hiện ở chế độ so sánh và chế độ 24 giờ. Tự xoá sau 500 ngày.
- **GA4:** cần vai trò Analyst trở lên để tạo, sửa, xoá.
- Dùng cho mốc việc lớn (xong onsite P0, đăng lô bài, đợt link). Annotation Search Console tự xoá, nên mốc vẫn phải có trong sổ mốc thay đổi (`do-luong.md`, mục 17). Phần nguyên nhân của báo cáo dẫn mốc theo ngày.

## 8. Báo cáo KPI gửi khách

Lấy từ Semrush và Ahrefs. Các điểm này là cách trình bày; số vẫn theo phụ lục KPI.

- **Tóm tắt đầu báo cáo:** vài gạch đầu dòng, viết sau cùng: đạt hay không đạt so với đường cong · nguyên nhân chính · việc tháng tới · việc cần khách làm.
- **Nhận xét dưới mỗi biểu đồ:** vài dòng, nói số này nghĩa là gì với việc kinh doanh của khách. Số giảm: nguyên nhân và cách xử lý. Số tăng: việc nào tạo ra, có nhân sang cụm khác được không.
- **Hai lớp chỉ số.** Chỉ số sớm: số trang đã index, lượt hiển thị, phân bố vị trí của bộ từ khoá (dải ở `do-luong.md`, mục 18), % từ khoá chính vào top 60 (`nguong-b0.md`, mục 9). Chỉ số kết quả: lượt nhấp, chuyển đổi. Các tháng đầu dự án nhận xét chủ yếu trên lớp sớm; % đạt so với đường cong vẫn tính trên KPI cam kết. Cách chia hai lớp là của Semrush; danh sách chỉ số sớm do SEODO chọn.
- **Cơ hội gần** trong «Kế hoạch tháng tới»: (a) từ khoá đang ở vị trí 4–15; (b) từ khoá ở vị trí 2–8 mà featured snippet do trang khác giữ; (c) trang giảm traffic trong sáu tháng gần nhất. Ba cách lọc này của Ahrefs, không thay dải ở `nguong-b0.md`, mục 6; việc đẩy link vẫn theo danh sách B.0. Mỗi mục dẫn về dòng trong bảng B.0 hoặc danh sách sàng lọc C.1. Mục (b) cần công cụ trả tiền; không có thì bỏ.
- **Điểm của công cụ bên thứ ba** (Domain Rating, Authority Score, Health Score và các điểm tương tự): không trình bày như kết quả của dự án. Khách yêu cầu thì ghi tên công cụ và câu «chỉ số ước tính của bên thứ ba, không phải số của Google».
- **Tháng có đợt cập nhật:** viết thẳng số tụt, tên đợt và ngày (mục 2), việc sẽ làm. Không hứa thời điểm hồi phục.

## 9. Nghiệm thu và bàn giao

Bảng «Quyền trên các nền tảng Google»: Nền tảng · Tài khoản SEODO · Vai trò · Giữ hay gỡ · Ghi chú. Nền tảng: Search Console, GA4, GTM, Google Business Profile, Looker Studio. Gỡ quyền là việc tác động ra ngoài: hồ sơ ghi phương án, agent gỡ khi Leader SEO giao.

- **Search Console:** liệt kê token xác minh SEODO đã đặt (tệp HTML, thẻ meta, bản ghi DNS; hoặc xác minh qua mã Google Analytics, container GTM). Gỡ một verified owner là xoá mọi token của người đó. Trước khi gỡ, kiểm phía khách đã là verified owner bằng token của chính khách: khi không còn verified owner nào, mọi người dùng và delegated owner còn lại mất quyền sau thời gian ân hạn. Không ghi đè, không xoá token của chủ sở hữu khác.
- **Google Business Profile:** chính sách bên thứ ba của Google ghi trong 7 ngày làm việc kể từ khi khách báo, bên thứ ba phải để khách tách tài khoản quản lý khỏi dịch vụ và lấy lại toàn quyền. Khách luôn giữ quyền sở hữu hoặc đồng sở hữu.
- **Looker Studio:** ghi nguồn dữ liệu dùng thông tin xác thực của ai (mục 6). Là tài khoản SEODO thì chuyển chủ sở hữu, hoặc dựng lại nguồn dữ liệu bằng tài khoản khách, trước khi gỡ quyền Search Console của SEODO. Đây là hệ quả SEODO suy ra từ cách thông tin xác thực hoạt động; trang của Google không ghi thành câu.
- **Số Search Console:** giao diện giữ 16 tháng (`do-luong.md`, mục 14). Bàn giao tệp xuất số của cả kỳ hợp đồng và tệp baseline. Hợp đồng cộng bảo hành dài hơn 16 tháng thì ghi phần nào không còn xem lại được trên giao diện. Muốn giữ lâu hơn: Google chỉ cách kéo số qua Search Console API hoặc bulk data export sang BigQuery rồi lưu ở hệ thống riêng.

## 10. Giả định và ước lượng của Master Plan

Các điểm dưới đây ghi vào bảng giả định và phần ước lượng của plan. Đường cong kỳ vọng (tổng bằng KPI hợp đồng) và các mốc của plan giữ nguyên.

- **Độ trễ:** Google ghi có thay đổi có hiệu lực sau vài giờ, có thay đổi mất vài tháng, và nên chờ vài tuần mới đánh giá. Google không cho số tháng cố định. Độ trễ dùng cho đường cong là giả định của agent, ghi ở «Cần Leader SEO quyết».
- **Mùa vụ:** mở 16 tháng số Search Console của site và Google Trends của nhóm truy vấn chính; ghi tháng cao điểm, thấp điểm. Site chưa có đủ dữ liệu thì ghi «chưa đủ dữ liệu mùa vụ».
- **Cập nhật xếp hạng:** đường cong không tính biến động do các đợt cập nhật. Có đợt thì ghi vào phiên bản plan theo mục 2.
- **Chỉ số dẫn dắt theo tháng,** đặt cạnh KPI cam kết, không có mục tiêu cam kết: lượt hiển thị và lượt nhấp Search Console của nhóm trang đích, tách có thương hiệu và không thương hiệu (`do-luong.md`, mục 18). Bộ lọc Branded, Non-branded có sẵn của Search Console: Google ghi có truy vấn bị phân loại sai; bộ lọc không có cho site ít lượt hiển thị và cho tài sản con.
- **Đường ước lượng:** đặt cạnh đường cong kỳ vọng, dựng từ baseline, khối lượng công việc theo tháng và mùa vụ; ghi cách tính. Google ghi một bản audit SEO cần đưa ra ước lượng cải thiện thực tế và ước lượng khối lượng việc. Đường này là ước lượng nội bộ: không là cam kết, không dùng để chấm % đạt.
  - CTR theo vị trí tính từ Search Console của chính website (CTR trung bình theo từng vị trí của truy vấn không thương hiệu), vì đường CTR chung có thể không đúng với site. Site mới chưa có số thì ghi «dùng CTR tham khảo, nguồn …».
  - Mốc tham khảo cho mỗi từ khoá cam kết: traffic ước tính của trang đang đứng đầu (Traffic Potential của Ahrefs, cần công cụ trả tiền; không có thì ghi «chưa có số»). Tổng mốc của bộ từ khoá đặt cạnh KPI traffic hợp đồng. Ahrefs không gọi số này là trần; đây là số ước tính của công cụ.
  - Ahrefs ghi mọi dự báo đều có độ bất định và cần cập nhật định kỳ.
- **Tốc độ lên hạng của trang mới** (nghiên cứu Ahrefs đăng ngày 15/5/2025): trong 1 triệu URL mới thấy tháng 9/2023, 1,74% vào top 10 trong một năm; với mẫu thứ hai 2 triệu URL có nội dung tiếng Anh là 6,11%; trong số trang vào được top 10, 40,82% vào trong tháng đầu; 72,9% trang top 10 đã hơn 3 năm tuổi (mẫu 1,3 triệu từ khoá ở Mỹ). Dữ liệu thị trường Mỹ, nội dung tiếng Anh; tác giả ghi một phần chênh lệch so với năm 2017 có thể do mẫu. Chỉ dẫn làm bối cảnh trong bảng giả định; không suy thành tỉ lệ cho dự án.

## Nguồn

**Google Search**
- [Google Search Status Dashboard: lịch sử mục Ranking](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history)
- [Google Search's core updates and your website](https://developers.google.com/search/docs/appearance/core-updates)
- [Debugging drops in Google Search traffic](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)
- [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Do you need an SEO?](https://developers.google.com/search/docs/fundamentals/do-i-need-seo)
- [Using Search Console and Google Analytics data for SEO](https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console)

**Search Console**
- [Data anomalies in Search Console](https://support.google.com/webmasters/answer/6211453)
- [Performance report: Troubleshooting data discrepancies](https://support.google.com/webmasters/answer/17010575)
- [Performance report: Dimensions and data groupings](https://support.google.com/webmasters/answer/17011259)
- [Performance report: Advanced filtering and comparison](https://support.google.com/webmasters/answer/17011165)
- [Performance report: Common tasks and use cases](https://support.google.com/webmasters/answer/17010961)
- [What are impressions, position, and clicks?](https://support.google.com/webmasters/answer/7042828)
- [Insights report](https://support.google.com/webmasters/answer/16308503)
- [Search Console annotations](https://support.google.com/webmasters/answer/16530728)
- [Managing owners, users, and permissions](https://support.google.com/webmasters/answer/7687615)
- [Verify your site ownership](https://support.google.com/webmasters/answer/9008080)
- [About bulk data export of Search Console data to BigQuery](https://support.google.com/webmasters/answer/12918484)

**Looker Studio, Google Analytics, Business Profile**
- [Connect to Search Console (Looker Studio)](https://docs.cloud.google.com/looker/docs/studio/connect-to-search-console)
- [Monitoring Search traffic with Data Studio (Search Central Blog)](https://developers.google.com/search/blog/2022/03/monitoring-dashboard)
- [Data freshness (Analytics)](https://support.google.com/analytics/answer/11198161)
- [Default channel group (Analytics)](https://support.google.com/analytics/answer/9756891)
- [Understand user metrics (Analytics)](https://support.google.com/analytics/answer/12253918)
- [About annotations (Analytics)](https://support.google.com/analytics/answer/15884203)
- [Business Profile third-party policies](https://support.google.com/business/answer/7353941)

**Semrush và Ahrefs (mục 8 và 10)**
- [Ahrefs: A Beginner's Guide to SEO Reporting](https://ahrefs.com/blog/seo-reporting/)
- [Ahrefs: 14 SEO KPIs You Should And Shouldn't Track](https://ahrefs.com/blog/seo-kpis/)
- [Ahrefs: SEO Forecasting](https://ahrefs.com/blog/seo-forecasting/)
- [Ahrefs: How Long Does It Take to Rank in Google?](https://ahrefs.com/blog/how-long-does-it-take-to-rank/)
- [Semrush: How to Create an Effective SEO Report](https://www.semrush.com/blog/seo-report/)
- [Semrush: 18 SEO KPIs](https://www.semrush.com/blog/seo-kpis/)
