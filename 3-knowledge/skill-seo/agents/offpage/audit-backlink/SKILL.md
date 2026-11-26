---
name: audit-backlink
description: Rà toàn bộ sổ theo dõi offpage và hồ sơ backlink của website MSC để tìm backlink độc hại, backlink không index, backlink chết, kèm đề xuất xử lý từng link. Dùng mỗi tháng để sàng lọc, mỗi quý để audit đầy đủ.
---

# Audit Backlink

**Agent MSC:** Offpage · **Luồng:** giao lẻ qua MSC Workflow (hằng tháng sàng lọc, hằng quý audit đầy đủ) · **Người duyệt:** Leader SEO · **Gốc:** SEODO 09-offpage/audit-backlink · **Nguồn:** SEO Audit Offpage (Audit Backlink), mục A.1, A.2 · Quy trình v6.2
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Tham khảo:** [Chính sách spam của Google Search](https://developers.google.com/search/docs/essentials/spam-policies) · [Từ chối backlink, disavow (Google)](https://support.google.com/webmasters/answer/2648487) · [Link Building (Ahrefs)](https://ahrefs.com/blog/link-building/)

## Khi nào dùng

- Mỗi tháng sàng lọc, mỗi quý audit đầy đủ.
- Chạy thêm khi `qc-link-7-ngay` chuyển link không thấy qua site:, website tụt hạng trong lúc build, hoặc `chien-luoc-offpage` chuyển danh sách link cũ.
- Không dùng để chấm một đợt build ở ngày thứ 7: việc đó thuộc `qc-link-7-ngay`.

## Đầu vào

- Sổ theo dõi offpage theo mẫu đính kèm và sổ Thao tác thủ công (`../../../tieu-chuan/dinh-muc-offpage.md` mục 5, 10).
- Bản xuất backlink từ công cụ (DR/DA, anchor, ngày xuất) và từ báo cáo Liên kết của Search Console (cách đọc: mục 11 tệp định mức).
- Chiến lược Offpage và các kế hoạch đợt mới nhất, để đối chiếu link do team SEO mua hoặc đặt.
- Kết quả `qc-link-7-ngay` của các đợt trong kỳ.
- Biểu mẫu audit backlink theo mẫu đính kèm `../../../bieu-mau/1Zjuh3sLg7-807964650.csv`.

Thiếu đầu vào nào thì làm phần làm được, ghi «chưa có» cho phần thiếu, nêu rõ thiếu gì và ai cấp: bản xuất và quyền công cụ do Team SEO cấp. Chưa có DR/DA từ công cụ thì ghi «chưa có số», không ước lượng.

## Cách làm

1. Mở báo cáo Thao tác thủ công, ghi ngày kiểm và kết quả ở đầu tệp audit và vào sổ. Xem trong kỳ có spam update nào trên Google Search Status Dashboard. Có thao tác thủ công «Unnatural links to your site» thì làm nhánh ở mục 13 tệp định mức trước mọi việc khác.
2. Xác định kỳ. Sàng lọc tháng: kiểm từng dòng sổ theo dõi offpage (trang sống, link còn, index); soát link mới trong «Latest links». Audit quý: đánh giá toàn hồ sơ. Rà cả link đã qua QC, vì QC một lần ở ngày 7 không bắt được link bị gỡ ở tháng 3–6.
3. Bảng tổng hợp theo tài liệu Google, chấm riêng, không thuộc ba vấn đề: mỗi dòng sổ có «Có trả tiền», «rel thực tế»; tổng hợp số link trả tiền không gắn rel theo loại hình, vì Google nêu mua link là lý do của thao tác thủ công về liên kết.
4. Vấn đề 1, backlink độc hại. Gắn cờ khi gặp một trong các dấu hiệu: DR/DA < 10; nội dung rác; link tạo hàng loạt, spam; website khác ngành; website cờ bạc, khiêu dâm, bán thuốc không rõ nguồn gốc hoặc bị Google cấm; link ngoài kế hoạch; anchor thương mại quá đà hoặc anchor độc hại; thêm theo Google: site bán link. Ngưỡng «quá đà» nguồn chưa quy định: lập bảng phân bố anchor năm nhóm theo tên miền trỏ về, agent chọn ngưỡng, ghi lý do, đưa vào «Cần Leader SEO quyết». Link chỉ dính DR/DA < 10, khác ngành hoặc ngoài kế hoạch: cờ vẫn giữ, ghi thêm «Cảnh báo»: theo Google các dấu hiệu này chưa đủ để disavow, link tự nhiên ngoài kế hoạch là loại nên giữ; mở xem tay rồi mới đề xuất. Điểm toxic của công cụ chỉ là cột thông tin. Kỳ quý soi thêm bốn mẫu hình ở mục 13 tệp định mức.
5. Link độc hại: đề xuất liên hệ chủ website gỡ link trước. Disavow chỉ đề xuất khi đủ ba điều kiện ở mục 13 tệp định mức, vì Google ghi dùng sai có thể hại website. Tệp disavow đề xuất theo quy cách mục 13, luôn là bản gộp. Team SEO nộp tệp sau khi Leader SEO duyệt.
6. Vấn đề 2, backlink không index. Kiểm bằng công cụ hoặc `site:<URL trang đặt link>`, ghi «không thấy qua site:, ngày kiểm» theo mục 12 tệp định mức. Đánh giá chất lượng trước; link rác thì bỏ. Link đáng giữ thì theo dõi, kiểm lại sau 1–2 tuần; không đề xuất ép index. Kiểm nhiều lần vẫn không thấy thì bỏ khỏi danh sách theo dõi, ghi là dấu hiệu chất lượng nguồn, báo skill build để loại nguồn ở đợt sau.
7. Vấn đề 3, backlink chết. Chẩn đoán trước khi đề xuất. Lỗi từ website MSC (URL đích 404, 410): lọc trang 404 của cả site, sắp theo số tên miền trỏ về; soạn đề xuất 301 về trang tương đương kèm cách kiểm và cách hoàn tác. Quản trị website MSC làm sau khi Leader SEO duyệt; agent kiểm lại mã trạng thái live, rồi đề nghị nguồn cập nhật link. Lỗi từ website nguồn: link chất lượng cao thì đề xuất tìm bài thay thế trên chính website đó; link chất lượng thấp thì bỏ qua.
8. Link mua bị gỡ sau ngày 7: không tự bù link tương đương vào đợt kế. Đổi hay hoàn tiền nguồn chưa quy định; agent chọn phương án, ghi lý do, đưa vào «Cần Leader SEO quyết». Tụt hạng trùng spam update: đề xuất dừng nguồn đó, không mua bù, vì lợi ích mất do link bị vô hiệu không lấy lại được.
9. Lập bảng theo referring domain đúng biểu mẫu: «Loại link» (Chất lượng, Kém chất lượng), «Hành động» (Giữ lại, Disavow link), «Disavow», «Lý do»; «Disavow link» chỉ ghi khi đủ điều kiện ở bước 5.
10. Cập nhật cột «Index», «rel thực tế», «Trạng thái hiện tại», «Ngày kiểm gần nhất» trong sổ theo dõi offpage. Không sửa cột của người chấm QC. Chỉ số của hãng ghi tên hãng và ngày lấy (mục 15).

Chi tiết từng nhánh: `../../../cam-nang/seo-audit-offpage-audit-backlink.md` mục A.2.

Chỗ lệch: tab 1.2 dùng AS < 20 cho referring domain kém chất lượng; Quy trình ghi DR/DA < 10. Gắn cờ theo Quy trình; số theo AS chỉ ghi kèm. DR/DA < 10 là số cứng (luật 11 của `KHUON-SKILL.md`); phần Google nói khác nằm ở dòng «Cảnh báo» của bước 4 và mục 14 tệp định mức, không gỡ cờ.

## Tiêu chuẩn đầu ra

- [ ] Đầu tệp có ngày kiểm và kết quả báo cáo Thao tác thủ công, và spam update trong kỳ.
- [ ] 100% dòng sổ theo dõi offpage có ngày kiểm trong kỳ và trạng thái hiện tại.
- [ ] Chấm riêng, không tính vào dòng trên: mỗi dòng có «Có trả tiền», «rel thực tế»; có tổng số link trả tiền không gắn rel theo loại hình.
- [ ] Mỗi link gắn cờ độc hại ghi rõ dấu hiệu vi phạm; DR/DA lấy từ công cụ, có ngày xuất. Link chỉ dính DR/DA < 10, khác ngành hoặc ngoài kế hoạch có dòng «Cảnh báo» theo Google.
- [ ] Mỗi link không index có đánh giá chất lượng trước, ghi «không thấy qua site:» kèm ngày kiểm và ngày kiểm lại trong 1–2 tuần; không có đề xuất ép index.
- [ ] Mỗi link chết có chẩn đoán lỗi từ website MSC hay website nguồn trước khi đề xuất.
- [ ] Disavow chỉ xuất hiện khi đủ ba điều kiện ở mục 13 tệp định mức; tệp đề xuất đúng quy cách.
- [ ] Có năm chỉ số tổng quan kèm tên hãng và ngày xuất; kỳ quý thêm phân bố anchor năm nhóm, phân bố DR/DA, bốn mẫu hình.
- [ ] Bảng referring domain đúng cột biểu mẫu; mỗi dòng «Kém chất lượng» có lý do.
- [ ] Mỗi đề xuất ghi người thực hiện: Team SEO hoặc Quản trị website MSC; việc sửa website có cách kiểm và cách hoàn tác.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Kết quả bước trên MSC Workflow, tệp «Audit Backlink» trên Google Sheets, đặt tên theo tháng hoặc quý. Bảng chính đúng cột biểu mẫu, đầu bảng ghi «Thời gian audit»: STT · Referring domain · DR · Traffic · Loại link · Hành động · Disavow · Lý do · Tình trạng (ô đánh dấu đã xử lý). Kèm ba bảng theo ba vấn đề ở cấp link (cột bổ sung, cần Leader SEO xác nhận): URL đặt link · URL đích · Dấu hiệu · Cảnh báo theo Google · Số liệu (ngày xuất) · Đề xuất · Người thực hiện · Ngày kiểm lại; và một bảng tổng hợp link trả tiền không gắn rel, chấm riêng. Đầu tệp ghi năm chỉ số tổng quan (tổng backlink · số referring domain · tỉ lệ referring domain kém chất lượng · tỉ lệ follow / nofollow · phân bố anchor text), số link đã rà, số link từng vấn đề. Link gắn ugc, sponsored và link chỉ có cờ kèm «Cảnh báo» ghi số riêng, không đổi cách tính.

Có thao tác thủ công thì kèm bản soạn yêu cầu xem xét lại (đã gỡ gì, còn gì, lý do) và tệp disavow đề xuất.

Nộp Leader SEO.

Bước kế tiếp: Leader SEO duyệt thì đề xuất chuyển Team SEO hoặc Quản trị website MSC thực hiện; nguồn cần loại báo skill build tương ứng; kỳ sau đo lại. Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả.

Mục «Cần Leader SEO quyết»: disavow, yêu cầu xem xét lại, 301, link mua bị gỡ, nguồn đề xuất dừng, ngưỡng anchor «quá đà», kèm phương án agent đã chọn.
