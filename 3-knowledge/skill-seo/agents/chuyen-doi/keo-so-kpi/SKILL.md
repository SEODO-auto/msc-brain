---
name: keo-so-kpi
description: Cập nhật bảng KPI SEO của website MSC trong Nexus (ranking, organic traffic, chuyển đổi đặt lịch, để lại số điện thoại, gọi, nhắn Zalo) bằng số kéo thẳng từ GSC, GA4, công cụ theo dõi thứ hạng và Nexus, so với baseline, đường cong kỳ vọng của Master Plan và mục tiêu quý ở Compass. Dùng mỗi tuần, đầu tháng và cuối quý.
---

# Kéo số vào bảng KPI

**Agent MSC:** Chuyển đổi · **Luồng:** hằng tuần; đầu tháng; cuối quý; giao lẻ qua MSC Workflow · **Người duyệt:** Leader SEO · **Gốc:** SEODO Chuyển đổi/keo-so-kpi
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Nguồn:** Quy trình v6.2; Tiêu chuẩn Đo lường
**Tham khảo:** [Search Console API: query](https://developers.google.com/webmaster-tools/v1/searchanalytics/query) · [Impressions, position, clicks](https://support.google.com/webmasters/answer/7042828?hl=en) · [Search Console và Google Analytics cho SEO](https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console)

## Khi nào dùng

- Hằng tuần, trước buổi Leader SEO rà số tuần.
- Đầu tháng, trước khi Leader SEO rà số tháng và chạy `doc-tin-hieu-b0`.
- Cuối quý, trước khi Quản lý Marketing chấm mục tiêu quý ở Compass.

## Đầu vào

- Compass › Mục tiêu quý từng team: KPI của Team SEO, con số, cách đo; mục tiêu lead, lịch hẹn của team khác mà SEO góp phần nếu Compass ghi. Chưa có thì ghi «chưa có mục tiêu ở Compass».
- Master Plan Quản lý Marketing đã duyệt (skill `master-plan`): bảng KPI, baseline tại ngày bắt đầu, đường cong kỳ vọng theo tháng. Theo Google, Search Console chỉ giữ 16 tháng: chưa có tệp xuất baseline lưu cùng Master Plan hoặc ở Nexus thì xuất ngay và nộp kèm kết quả bước.
- Từ khoá ưu tiên trong Keyword Map (skill `keyword-map`): bộ từ khoá theo dõi thứ hạng.
- Nexus: số GSC, GA4, lead, lịch hẹn, tin nhắn, cuộc gọi. Quyền đọc GSC, GA4 và công cụ theo dõi thứ hạng (Leader SEO cấp) cho phần Nexus chưa có.
- Sự kiện chính đã kiểm ở `kiem-ga4-chuyen-doi`.
- Biểu mẫu dashboard theo mẫu đính kèm: ba ảnh mô tả ([1](https://prnt.sc/G1qjnGYaKymF) · [2](https://prnt.sc/z_JH4YUH4CGm) · [3](https://prnt.sc/pCiqaKCbDZ-Z)). Chưa đọc được biểu mẫu, cột theo đề xuất.
- Tiêu chuẩn Đo lường `../../../tieu-chuan/do-luong.md`; «mục» ở dưới là mục của tệp này. Sổ mốc thay đổi của website MSC (mục 17).

Thiếu đầu vào nào thì làm phần làm được, ghi «chưa có» ở phần thiếu, nêu thiếu gì và ai cấp; không đoán, không tự điền. Chỉ dừng khi không làm được phần nào. Số Nexus chưa có và không có quyền kéo thẳng thì ghi «chưa có trong Nexus».

## Cách làm

1. Với mỗi KPI, đọc **cách đo** ở Compass (hoặc bảng KPI của Master Plan) và kéo số theo đúng cách đó: công cụ nào, khoảng thời gian nào, bộ lọc nào. Compass không ghi cách đo thì agent chọn cách đo hợp lý nhất, ghi lý do, kéo số và đưa điểm này vào mục «Cần Leader SEO quyết», vì đo khác cách Compass thì số không dùng được khi chấm mục tiêu quý.
2. Kéo số cho kỳ:
   - Thứ hạng từng từ khoá ưu tiên, kèm URL đang xếp hạng. Average position của GSC để cột riêng, không thay cho thứ hạng (mục 13).
   - Traffic tìm kiếm tự nhiên từ GSC (lượt nhấp, lượt hiển thị), dùng dữ liệu đã chốt, tổng của site không cộng dòng (mục 14); và GA4 (phiên từ kênh tìm kiếm tự nhiên theo định nghĩa ở mục 12; cột đặt cạnh số GSC dùng `google / organic`, vì GSC chỉ có Google).
   - Chuyển đổi từ kênh tìm kiếm tự nhiên theo sự kiện chính đã kiểm, mỗi hành động một cột: đặt lịch, để lại số điện thoại, bấm gọi, bấm Zalo.
   - Số thật ở Nexus: lead, lịch hẹn, cuộc gọi, tin nhắn. Nexus có trường nguồn thì lọc nguồn tìm kiếm tự nhiên; không có thì ghi «Nexus chưa tách nguồn», không tự gán. Đặt cạnh sự kiện GA4, không cộng, vì sự kiện GA4 là hành động trên web, số Nexus là việc đã xảy ra.
   - Kỳ tháng: thêm các chỉ số phụ ở mục 18.
3. Ghi cạnh mỗi con số: nguồn (Nexus hay công cụ), khoảng ngày, giờ kéo. Số GSC ghi thêm ngày dữ liệu mới nhất, loại tìm kiếm, kiểu tổng hợp (mục 13).
4. Tính cho mỗi KPI: chênh lệch so với baseline, so với kỳ trước, phần trăm đạt so với đường cong kỳ vọng của tháng trong Master Plan, và phần trăm đạt so với mục tiêu quý ở Compass. Không so với số nào khác. Kỳ có mốc thay đổi nằm giữa thì ghi «chuỗi bắt đầu từ ngày …», không tính tăng trưởng với kỳ thiếu dữ liệu (mục 17).
5. Công cụ lỗi, mất kết nối, hoặc dữ liệu chưa đủ kỳ: ghi «chưa có số» kèm lý do. Không lấy số kỳ trước điền vào, không ước lượng. Số GA4 kéo khi kỳ kết thúc chưa đủ 48 giờ ghi «số tạm» (48 giờ là thời gian xử lý theo Google; mốc này không dời hạn nộp); GA4 báo đã áp ngưỡng dữ liệu thì mở rộng khoảng ngày và ghi chú (mục 14).
6. Số bất thường (tăng hoặc giảm đột ngột): giữ nguyên số, thêm ghi chú và kiểm theo thứ tự ở mục 16 trước khi kết luận về SEO: nguyên nhân đo lường (`kiem-gtm`, `kiem-ga4-chuyen-doi`), trang Data anomalies của Search Console, trình tự so sánh của Google, SERP có AI Overview.
7. GSC và GA4 cho số khác nhau cho cùng một việc là bình thường; lý do ở mục 15. Giữ cả hai, không cộng, không lấy trung bình; KPI lấy theo công cụ mà Compass chỉ định. Tổng lượt nhấp của bộ từ khoá ưu tiên nhỏ hơn tổng của site vì truy vấn ẩn danh; ghi chú điều này trong bảng.
8. Không sửa tay bất kỳ ô số nào trong bảng. Cần đính chính thì kéo lại và ghi lý do.
9. Ghi bảng vào Nexus (bảng «KPI SEO»), kèm dữ liệu dashboard: chuỗi số từng kỳ của mỗi KPI kèm mục tiêu cùng kỳ (để vẽ đường thực tế so với mục tiêu); bảng thống kê ranking; bảng thống kê traffic, có traffic từng ngày trong tháng, ngày chưa chốt ghi «sơ bộ». Agent chưa có quyền ghi Nexus thì nộp bảng đúng cột trên việc ở MSC Workflow để Team SEO nhập. Phần «Phân tích» viết thành mục riêng, mỗi nhận định dẫn về con số trong bảng. Được gọi cho một KPI thì chỉ kéo lại KPI đó.

## Tiêu chuẩn đầu ra

- [ ] Mỗi KPI của Team SEO ở Compass có một dòng trong bảng; Compass chưa có thì ghi «chưa có mục tiêu ở Compass».
- [ ] Mỗi con số có nguồn, khoảng ngày, giờ kéo; số GSC có ngày dữ liệu mới nhất, loại tìm kiếm, kiểu tổng hợp; số GA4 có định nghĩa kênh.
- [ ] Không có ô nào gõ tay hay ước lượng; ô thiếu ghi «chưa có số» hoặc «chưa có trong Nexus» kèm lý do; số chưa chốt ghi «số tạm» hoặc «sơ bộ».
- [ ] Tổng lượt nhấp, lượt hiển thị của site không lấy bằng cách cộng dòng; thứ hạng và average position của GSC ở hai cột riêng.
- [ ] Chuyển đổi tách bốn cột sự kiện GA4; số lead, lịch hẹn, cuộc gọi, tin nhắn ở Nexus đặt cạnh, không cộng.
- [ ] Có phần trăm đạt so với đường cong kỳ vọng của tháng và so với mục tiêu quý ở Compass.
- [ ] Cách đo từng KPI khớp Compass; KPI Compass không ghi cách đo có cách đo agent chọn kèm lý do.
- [ ] Có đủ dữ liệu dashboard: chuỗi thực tế và mục tiêu theo kỳ, bảng ranking, bảng traffic theo ngày; phần «Phân tích» tách riêng.
- [ ] Bảng đã ghi vào Nexus, hoặc đã nộp trên MSC Workflow để Team SEO nhập.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Bảng «KPI SEO» trong Nexus gồm: KPI · Cách đo · Baseline · Kỳ trước · Kỳ này · Kỳ vọng tháng · Mục tiêu quý (Compass) · % đạt tháng · % đạt quý · Nguồn và giờ kéo · Ghi chú. Kèm dữ liệu dashboard: chuỗi thực tế và mục tiêu theo kỳ · bảng ranking (Từ khoá · Vị trí · URL xếp hạng · Thay đổi so với kỳ trước · Average position GSC) · bảng traffic (Ngày · Lượt nhấp · Lượt hiển thị · Phiên tự nhiên · Trạng thái dữ liệu) · bảng chuyển đổi (Hành động · Sự kiện GA4 · Số sự kiện · Số thật ở Nexus · Nguồn) · kỳ tháng thêm bảng chỉ số phụ (mục 18) · bảng «Mốc thay đổi» · mục «Phân tích». Kết quả bước trên việc ở MSC Workflow ghi link bảng trong Nexus. Dưới bảng có mục «Cần Leader SEO quyết»: từng điểm agent đã tự chọn, phương án đã chọn và lý do, gồm mốc chốt số GA4 sau 48 giờ và dải phân bố vị trí. Công cụ đo ranking: nguồn chưa quy định, hỏi Leader SEO; agent dùng công cụ Team SEO đang có và ghi tên công cụ.

Nộp Leader SEO; cuối quý Leader SEO chuyển Quản lý Marketing.

- **Bước kế tiếp:** `doc-tin-hieu-b0` đọc số tháng từ bảng này. Còn KPI «chưa có số» thì ghi rõ KPI đó chưa đo được và lý do; nguyên nhân do đo lường thì chạy lại `kiem-gtm` hoặc `kiem-ga4-chuyen-doi`.
- Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả.
