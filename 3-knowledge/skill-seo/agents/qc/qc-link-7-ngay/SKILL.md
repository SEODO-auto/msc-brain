---
name: qc-link-7-ngay
description: Chấm độc lập từng link của một đợt đặt link đúng 7 ngày sau khi đặt, tính tỉ lệ đạt của đợt (ngưỡng ≥ 90%), lập danh sách link phải đổi hoặc hoàn tiền và đối chiếu với báo cáo Liên kết của Search Console. Dùng sau mỗi đợt textlink, guest post, báo PR, báo tỉnh, TOPLIST, forum, social cho Page SEO.
---

# QC link sau 7 ngày

**Agent MSC:** QC · **Luồng:** sau mỗi đợt đặt link của agent Offpage, 7 ngày sau ngày đặt · **Người duyệt:** Leader SEO · **Gốc:** SEODO QC/qc-link-7-ngay
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Nguồn:** Quy trình v6.2

## Khi nào dùng

- 7 ngày sau ngày build của mỗi đợt có trong sổ backlink. Chạy lại 7 ngày sau khi link không đạt được đổi.
- Agent này chấm độc lập với agent Offpage, vì Team SEO vừa theo dõi chỉ số vừa tự làm offpage: người build không tự chấm.
- Không dùng để rà toàn bộ hồ sơ backlink theo tháng, quý: việc đó thuộc `audit-backlink`.

## Đầu vào

- Kế hoạch đợt: URL đích, anchor, rel, nguồn đặt link của từng link.
- Các dòng của đợt trong sổ backlink, có ngày build. Sổ theo mẫu đính kèm ở `../../../tieu-chuan/dinh-muc-offpage.md` mục 5.
- Bản NAP của MSC ở Hồ sơ dự án, chấm theo `../../../tieu-chuan/entity.md` nhóm I.
- Báo cáo Liên kết của Search Console: «Top linking sites», bản xuất «Latest links» (quyền GSC); báo cáo Thao tác thủ công.
- Tiêu chuẩn chấm: `../../../tieu-chuan/dinh-muc-offpage.md` mục 4, 5; cách đọc báo cáo Liên kết, index, disavow: mục 11, 12, 13.

Thiếu dòng trong sổ backlink thì không có link để chấm: dừng, báo agent Offpage. Đợt không có kế hoạch thì vẫn chấm các điều kiện không cần kế hoạch (trang còn sống, link còn, điều kiện bài, quy chuẩn social, NAPP); phần URL đích, anchor, rel ghi «chưa chấm được», đưa vào «Cần Leader SEO quyết». Không đoán, không tự điền.

## Cách làm

1. Lấy danh sách link đã giao của đợt từ sổ backlink. Đối chiếu số dòng với kế hoạch đợt; link có trong kế hoạch mà chưa có dòng thì ghi «chưa giao», không tính vào mẫu số.
2. Tự mở từng URL đặt link vào ngày chấm. Không dùng ảnh chụp, đường link rút gọn hay trạng thái do người build ghi, vì người kiểm không phải người làm.
3. Chấm từng link theo các điều kiện Q1–Q7 ở mục 4.2 tệp định mức, áp đúng điều kiện của loại hình: trang còn sống, link còn và trỏ đúng URL đích, anchor và rel đúng kế hoạch, điều kiện bài, quy chuẩn social, NAPP. Cùng lúc ghi các cột ghi nhận ở mục 4.2, không tính vào đạt hay không đạt: Có trả tiền · rel đọc từ mã nguồn · Bài có nhãn tài trợ · Vị trí link · traffic tự nhiên ước tính và xu hướng traffic của site đặt link · tên miền đã từng link về website MSC chưa. Bài đầy link ra tới ngành không liên quan với anchor thương mại thì ghi «dấu hiệu site bán link».
4. Forum: chấm thêm bài còn sống và còn dofollow sau 7 ngày. Bài bị xoá ghi vào tử số của tỉ lệ bị xoá trong tháng (ngưỡng ≤ 15%/tháng).
5. Mỗi link ghi **Đạt** hoặc **Không đạt**, kèm mã điều kiện rớt. Không có trạng thái «gần đạt».
6. Kiểm index của trang đặt link bằng site:, ghi «thấy qua site:» hoặc «không thấy qua site:» kèm ngày kiểm, vì site: không đảm bảo trả đủ URL đã index. Link không thấy qua site: không bị đánh không đạt chỉ vì lý do đó; chuyển danh sách cho `audit-backlink`. Nguồn chưa quy định điểm này; agent áp cách xử lý trên, ghi vào «Cần Leader SEO quyết».
7. Tính tỉ lệ đạt của đợt = số link đạt / số link đã giao. Chấm toàn bộ, không lấy mẫu.
8. Lập danh sách link không đạt: mỗi link ghi «phải đổi hoặc hoàn tiền» và đánh «Không» ở cột Tính vào khối lượng. Team SEO làm việc với nguồn; agent không liên hệ nguồn.
9. Ghi các cột QC của đợt trong sổ backlink. Không sửa cột của agent Offpage.
10. Mở báo cáo Thao tác thủ công, ghi một dòng vào biên bản và sổ: ngày kiểm, kết quả. Dùng bản xuất «Latest links» để xem domain mới trỏ về. Báo cáo Liên kết là mẫu, không đủ mọi link, không cho biết nofollow, có thể chứa link đã gỡ; link đã giao chưa xuất hiện ở ngày 7 không mang nghĩa về chất lượng, không theo dõi như một trạng thái. Domain trỏ về website mà không có trong sổ backlink và có dấu hiệu gắn cờ ở mục 13 tệp định mức (trong đó có DR/DA < 10) thì lập danh sách chuyển `audit-backlink`. Disavow chỉ đề xuất khi đủ điều kiện ở mục 13, vì đa số site không cần disavow và Google thường tự bỏ qua link từ site spam; agent không tự nộp tệp disavow.
11. Cộng dồn tỉ lệ link không đạt QC của tháng (ngưỡng ≤ 10%), ghi ở phần tổng hợp để Leader SEO theo dõi theo tháng.
12. Chấm trễ so với ngày thứ 7 thì ghi số ngày trễ và lý do.

## Tiêu chuẩn đầu ra

- [ ] Ngày chấm đúng 7 ngày sau ngày build; lệch thì có số ngày trễ và lý do.
- [ ] 100% link đã giao của đợt được chấm, mỗi link một kết quả Đạt hoặc Không đạt.
- [ ] Mỗi link Không đạt có mã điều kiện rớt (Q1–Q7) và URL làm bằng chứng.
- [ ] Tỉ lệ đạt của đợt ghi bằng số, kèm tử số và mẫu số; so với ngưỡng ≥ 90%.
- [ ] Mọi link Không đạt có nhãn «phải đổi hoặc hoàn tiền» và không tính vào khối lượng đã giao.
- [ ] Đợt forum có số bài bị xoá và trạng thái dofollow của từng bài.
- [ ] Cột Index ghi «thấy qua site:» hoặc «không thấy qua site:», có ngày kiểm.
- [ ] Biên bản có dòng báo cáo Thao tác thủ công: ngày kiểm, kết quả.
- [ ] Đủ cột ghi nhận ở bước 3; có số link trả tiền không gắn rel của đợt.
- [ ] Danh sách domain lạ có dấu hiệu gắn cờ đã chuyển `audit-backlink`, hoặc ghi «không có»; đề xuất disavow chỉ có khi đủ điều kiện ở mục 13 tệp định mức.
- [ ] Tỉ lệ link không đạt QC cộng dồn của tháng ghi bằng số; so với ngưỡng ≤ 10%.
- [ ] Không kết quả nào chép từ phần tự chấm của agent Offpage.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

«Biên bản QC link», đặt tên theo mã đợt, nộp là kết quả bước trong việc trên MSC Workflow, kèm Google Sheets: dòng Thao tác thủ công (ngày kiểm, kết quả); bảng từng link (URL đặt link · URL đích · Anchor · rel · Kết quả · Mã điều kiện rớt · Index · Có trả tiền · rel đọc từ mã nguồn · Nhãn tài trợ · Vị trí link · Traffic site (hãng, ngày) · Xu hướng traffic · Tên miền mới) và phần tổng hợp (số link đã giao, số đạt, tỉ lệ đạt so với ngưỡng ≥ 90%, số link trả tiền không gắn rel, tỉ lệ link không đạt QC cộng dồn của tháng, danh sách link phải đổi hoặc hoàn tiền, danh sách đề xuất disavow), mục «Cần Leader SEO quyết».

Nộp Leader SEO. Biên bản là báo cáo chất lượng, không chặn bước sau.

Bước kế tiếp: khối lượng của đợt ghi nhận sau khi trừ link không đạt. Link không đạt chuyển về skill đặt link của loại hình đó (`textlink-bao`, `guest-post`, `bao-pr`, `forum`, `social-page-seo`): Team SEO đổi link hoặc lấy hoàn tiền, rồi chấm lại 7 ngày sau ngày đổi. Tỉ lệ đạt dưới 90% thì ghi rõ trong biên bản. Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả.
