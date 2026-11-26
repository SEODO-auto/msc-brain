---
name: sang-loc-content
description: Sàng lọc hằng tháng các bài đã xuất bản đủ 2–3 tháng bằng số GSC và GA4, xếp từng URL vào 3 nhóm bệnh (ít hoặc không traffic, tụt hạng, time on page dưới 20 giây) và ghi nguyên nhân ngoài nội dung, mức tụt, truy vấn chính để Leader SEO chọn bài cập nhật và `ke-hoach-toi-uu-lai` chọn đúng cách xử lý. Dùng ở luồng 07 · Cập nhật bài cũ, trước khi lập kế hoạch tối ưu lại.
---

# Sàng lọc content định kỳ

**Agent MSC:** Content · **Luồng:** 07 · Cập nhật bài cũ, hằng tháng · **Người duyệt:** Leader SEO · **Gốc:** SEODO 07-content/sang-loc-content · **Nguồn:** SEO Audit Content
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Tham khảo:** [Debugging drops in Google Search traffic](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops) · [Google Search's core updates and your website](https://developers.google.com/search/docs/appearance/core-updates) · [Data anomalies in Search Console](https://support.google.com/webmasters/answer/6211453)

## Khi nào dùng

- Mỗi tháng một lần, sàng lọc URL có vấn đề. Đây là bước đầu của luồng 07: tìm bài tụt hạng để Leader SEO chọn bài cập nhật.
- Chỗ lệch: Quy trình ghi nhịp tháng, Cẩm nang ghi audit 6 tháng/lần, bảng «Các con Agent» ghi 3 tháng/lần. Theo Quy trình: tháng chỉ sàng lọc; audit đầy đủ 6 tháng/lần theo tài liệu gốc. Nhịp quý chưa chốt, đưa vào «Cần Leader SEO quyết».
- Không dùng để chấm cụm content mới (skill `nghiem-thu-bo-content`) hay lập việc sửa bài (skill `ke-hoach-toi-uu-lai`).

## Đầu vào

- Danh sách URL đã đăng kèm ngày xuất bản: file danh sách bài viết, cột NGÀY ĐĂNG (skill `dang-bai-website`).
- Số GSC và GA4 theo URL ở Nexus; chưa có thì ghi «chưa có trong Nexus». Keyword Map; nhật ký thay đổi của website và lịch sử chỉnh sửa trong CMS (chỉ đọc).
- Báo cáo Generative AI performance của Search Console nếu tài khoản đã có; công cụ backlink nếu MSC có (số tên miền trỏ về).
- Compass › dịch vụ và bảng giá, để xếp mức gắn với dịch vụ.
- `../../../tieu-chuan/y-te.md` (YT-01, YT-08); chu kỳ rà lại bài TT ở Compass nếu đã chốt; ngày rà chuyên môn gần nhất của từng bài (khối «Bác sĩ rà soát» trên trang hoặc ghi chép rà ở Knowledge).
- Nguồn chưa quy định: mốc tuổi bài 2 hay 3 tháng; ngưỡng «quá ít traffic»; ngưỡng «tụt hạng, giảm traffic nhiều»; khoảng ngày lấy số, kỳ so sánh. Leader SEO đã cho số thì dùng; chưa có thì agent chọn mức hợp lý, ghi lý do, đưa vào «Cần Leader SEO quyết».
- Danh sách URL đang chờ đo lại (từ `ke-hoach-toi-uu-lai`) và bảng sàng lọc các kỳ trước.
- Biểu mẫu: theo mẫu đính kèm `../../../bieu-mau/1Aj--65GC4-0.csv`.
- Phụ lục ngành của dự án tại `../../../nganh/<ngành>/sang-loc-content.md` nếu có (cách xếp: `../../../nganh/README.md`).

Thiếu đầu vào nào thì làm phần làm được, ghi «chưa có» cho phần thiếu, nêu rõ thiếu gì và ai cấp (số hoặc quyền GSC, GA4: Leader SEO). Không đoán số liệu.

## Cách làm

1. Đọc phụ lục ngành nếu có; chưa có thì làm theo skill này. Bài chưa đủ mốc tuổi ghi «chưa đủ tuổi», không phân nhóm, vì trước 2–3 tháng thứ hạng chưa ổn định.
2. URL đang trong 2–4 tuần chờ đo lại ghi «chờ đo lại», để không chẩn đoán chồng lên thay đổi chưa đo.
3. Kiểm số trước khi dùng. Mở trang Data anomalies của Search Console. Kỳ nào chạm khoảng 13/05/2025 đến 27/04/2026 thì ghi «Cảnh báo» ở đầu bảng: Google xác nhận lỗi ghi số ở Impressions, CTR, Average Position trong khoảng này; số Clicks đặt cạnh để đối chiếu. Kỳ có core update cũng ghi Cảnh báo: Google khuyên chờ ít nhất một tuần sau khi đợt cập nhật xong rồi so tuần sau với tuần trước khi bắt đầu; có số này thì ghi cạnh. Nhịp sàng lọc tháng và tiêu chí ba nhóm bệnh ở bước 7 giữ nguyên; URL vào nhóm 2 chỉ nhờ vị trí trung bình của kỳ có Cảnh báo thì vẫn ghi nhóm 2, kèm Cảnh báo ở cột Ghi chú.
4. Lấy số từng URL từ Nexus hoặc xuất bằng công cụ (ưu tiên Screaming Frog nối GSC, GA4), không gõ tay. GSC: Clicks, Impressions, Average Position, CTR. GA4: Users, Average Engagement Time, Bounce Rate. Lượt nhấp lấy hai kỳ liền nhau cùng độ dài như mẫu, ghi khoảng ngày từng kỳ. Lọc theo loại tìm kiếm (Web: text-based, Web: multimodal, Image, Video), ghi loại đã dùng ở đầu bảng.
5. URL thiếu số ở nguồn nào thì ô đó ghi «chưa có số», không điền 0. Thiếu GA4 vẫn xét nhóm 1, 2; nhóm 3 ghi «chưa chấm được».
6. URL không có impression: kiểm index bằng URL Inspection. Chưa index thì gắn cờ «chưa index», chuyển agent Technical SEO rà kỹ thuật (`../../../cam-nang/huong-dan-offpage-link-building.md`, mục 7.3, Bậc 1). Technical SEO đã loại lỗi kỹ thuật mà URL vẫn chưa index thì đưa sang `ke-hoach-toi-uu-lai` như một ca chất lượng nội dung.
7. Phân nhóm bệnh (tiêu chí giữ nguyên):
   - **Nhóm 1 · Ít hoặc không traffic:** clicks dưới ngưỡng đang dùng.
   - **Nhóm 2 · Tụt hạng, giảm traffic:** vị trí trung bình hoặc clicks kỳ này so kỳ trước giảm quá ngưỡng đang dùng.
   - **Nhóm 3 · Time on page < 20s:** lấy theo Average Engagement Time của GA4.
8. URL mắc nhiều nhóm thì ghi đủ các nhóm. URL không mắc nhóm nào ghi «TỐT». Nhãn theo mẫu: nhóm 1 «Content không có traffic», nhóm 2 «Content tụt traffic»; nhóm 3 mẫu chưa có nhãn, agent ghi «Time on page < 20s», đưa vào «Cần Leader SEO quyết».
9. Ghi nguyên nhân cho URL nhóm 2, để bước kế hoạch không viết lại bài khi lỗi nằm chỗ khác:
   - Một lần cho cả site: lỗi kỹ thuật (Page indexing, Crawl stats), Manual actions, Security issues, chuyển URL, Data anomalies, đợt cập nhật thuật toán. Ghi kết quả ở đầu bảng.
   - Mùa vụ: xem biểu đồ 16 tháng, so 3 tháng gần nhất với cùng kỳ năm trước, đối chiếu truy vấn chính trên Google Trends. Tụt theo mùa ghi «theo mùa».
   - Kiểu hình: hiển thị và nhấp cùng giảm là «suy giảm nội dung»; hiển thị giảm, CTR tăng là «mất vị trí»; hiển thị giữ, CTR giảm là «SERP đổi».
   - Đối chiếu ngày bắt đầu tụt với nhật ký thay đổi: tụt sau một lần sửa bài thì ghi «tụt sau thay đổi ngày …».
   - Mức tụt: Google lấy ví dụ vị trí 2 xuống 4 là tụt nhỏ, 4 xuống 29 là tụt lớn. Ngưỡng số nguồn chưa quy định: agent tạm chọn, đưa vào «Cần Leader SEO quyết».
10. Hiển thị cao hoặc giữ nguyên mà CTR thấp, lượt nhấp giảm: gắn nhãn phụ «CTR thấp» (nhãn mới, đưa vào «Cần Leader SEO quyết»), vì cách chữa là title và mô tả.
11. Mỗi URL có nhóm bệnh: xuất truy vấn trang đang hiển thị (tab Queries, lọc theo trang) và truy vấn mất nhiều lượt nhấp nhất.
12. URL nhóm 1 ghi thêm ba ô: có traffic từ kênh khác (GA4), có tên miền trỏ về, là trang tiện ích (chính sách, landing quảng cáo). Trang có backlink hoặc traffic kênh khác không đưa vào diện xét bỏ.
13. Xếp ưu tiên URL có nhóm bệnh theo mức gắn với dịch vụ MSC (Compass › dịch vụ và bảng giá), đỉnh traffic từng đạt, độ khó từ khoá: cao cả ba sửa trước, thấp cả ba vào danh sách xét gộp hoặc bỏ. Trang có nhiều tên miền trỏ về mà ít traffic xếp đầu, vì đã có sẵn sức mạnh link. Thiếu công cụ thì ô đó ghi «chưa có số».
14. Ghi số lần URL đã qua audit, đếm từ bảng các kỳ trước, vì một bài có thể cần audit 2–3 lần mới lên TOP. Bounce Rate chỉ ghi số, không dùng để phân nhóm, vì Cẩm nang không có ngưỡng.
15. URL nhận hạng không phải URL đích trong Keyword Map: ghi chú, chuyển agent Technical SEO (skill `xu-ly-cannibalization`).
16. **Rà lại bài TT** theo `../../../tieu-chuan/y-te.md` YT-08, vì bài y tế cũ có thể hại người đọc dù traffic còn tốt:
    - Ghi loại trang YT-01 cho từng URL. Bài TT ghi ngày rà chuyên môn gần nhất; không tìm thấy thì ghi «chưa có ngày rà».
    - Compass có chu kỳ rà lại: bài TT quá hạn gắn nhãn phụ «Quá hạn rà lại», kể cả bài «TỐT». Compass chưa chốt: đầu bảng ghi «chưa có chu kỳ rà lại ở Compass», xếp bài TT có ngày rà lâu nhất lên đầu, bài «chưa có ngày rà» đứng trước.
    - Có hướng dẫn chuyên môn mới, dịch vụ đổi quy trình, giá đổi (theo Compass, Knowledge hoặc Team SEO báo): bài liên quan gắn nhãn phụ «Cần rà lại ngay». Thông tin cũ có thể gây hại cho người bệnh thì cột Ưu tiên ghi «Gấp», đứng trên mọi mức ở bước 13.

Chỗ lệch thứ hai, Quy trình đã tự ghi: mốc chấm hiệu suất 14 và 30 ngày lệch với Cẩm nang (bài đủ 2–3 tháng). Skill này dùng mốc ≥ 2–3 tháng. Chi tiết: `../../../cam-nang/seo-audit-content.md`, bước 1 và bước 2.

## Tiêu chuẩn đầu ra

- [ ] Mọi URL được phân nhóm đã xuất bản ≥ 2–3 tháng; mốc đang dùng ghi ở đầu bảng.
- [ ] Mỗi URL có đủ 7 chỉ số hoặc «chưa có số»; không ô trống, không số gõ tay.
- [ ] Đầu bảng có khoảng ngày lấy số, kỳ so sánh, loại tìm kiếm, tên công cụ xuất, kết quả kiểm Data anomalies và nguyên nhân ngoài nội dung của cả site.
- [ ] Kỳ chạm khoảng lỗi ghi số hoặc có core update có Cảnh báo ở đầu bảng; URL xếp nhóm 2 chỉ nhờ vị trí trung bình của kỳ đó có Cảnh báo ở cột Ghi chú.
- [ ] Ngưỡng nhóm 1 và nhóm 2 ghi ở đầu bảng, kèm nguồn: Leader SEO cấp hay agent chọn và lý do.
- [ ] Nhóm 3 chỉ gồm URL có time on page < 20s.
- [ ] Mỗi URL có đúng một kết luận: nhóm bệnh (một hoặc nhiều), «TỐT», «chưa index», «chưa đủ tuổi», hoặc «chờ đo lại».
- [ ] Mỗi URL nhóm 2 có Mức tụt và Nguyên nhân; mỗi URL có nhóm bệnh có Truy vấn chính và Ưu tiên.
- [ ] Bảng đủ các cột của mẫu, đúng tên, có dòng THỜI GIAN; cột thêm đứng sau và có nhãn «cột bổ sung».
- [ ] URL «chưa index» và URL lên sai URL đã chuyển agent Technical SEO.
- [ ] Bảng ghi rõ là kỳ sàng lọc tháng hay kỳ audit đầy đủ.
- [ ] Mỗi URL có loại trang YT-01; mỗi bài TT có ngày rà gần nhất hoặc «chưa có ngày rà».
- [ ] Đầu bảng ghi chu kỳ rà lại ở Compass, hoặc «chưa có chu kỳ rà lại ở Compass» và bài TT đã xếp theo ngày rà lâu nhất lên đầu (YT-08).
- [ ] Bài liên quan tới hướng dẫn chuyên môn mới, quy trình hay giá đổi có nhãn «Cần rà lại ngay»; bài có thông tin cũ có thể gây hại có ưu tiên «Gấp».

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Bảng `sang-loc-content_<tên miền>_<tháng>` theo mẫu đính kèm, nộp làm kết quả bước trên MSC Workflow. Dòng đầu «THỜI GIAN: <kỳ>»; các cột: STT · URL · Từ khóa · Loại bài · Chủ đề · Ranking · Lượt nhấp <kỳ trước> · Lượt nhấp <kỳ này> · Chỉ số Tăng/ Tụt · Loại bài. Cột «Loại bài» thứ nhất là dạng trang (Blog hữu ích, Dịch vụ, Danh mục; mẫu ghi «Sản phẩm», web MSC ghi «Dịch vụ»); cột «Loại bài» cuối là kết luận.

Cột bổ sung, cần Leader SEO xác nhận: Ngày xuất bản · Impressions · CTR · Users · Engagement Time · Bounce Rate · Index · Lần audit · Mức tụt · Nguyên nhân · Nhãn phụ · Truy vấn chính · Kênh khác · Tên miền trỏ về · Trang tiện ích · Loại trang (YT-01) · Ngày rà gần nhất · Ưu tiên · Hiển thị trong tính năng AI (báo cáo Generative AI performance chỉ có lượt hiển thị theo trang, quốc gia, thiết bị, ngày; chưa có báo cáo thì ghi «chưa có số») · Ghi chú.

Cuối bảng có mục «Cần Leader SEO quyết»: mốc tuổi bài, ngưỡng nhóm 1 và nhóm 2, ngưỡng Mức tụt, nhãn «CTR thấp», nhịp audit, kèm phương án agent đã chọn.

Team SEO rà, nộp Leader SEO. Bước kế tiếp: Leader SEO chọn bài cập nhật trong các URL có nhóm bệnh và bài TT có nhãn rà lại; URL được chọn sang `ke-hoach-toi-uu-lai`. Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả.
