---
name: textlink-bao
description: Lập kế hoạch từng đợt textlink báo (URL, số link, anchor, bài báo đặt link), ghi sổ theo dõi offpage và theo dõi sau build; Team SEO đặt mua, thanh toán sau khi Leader SEO duyệt. Dùng từ tháng 3 của chiến lược offpage, cho cụm đạt ngưỡng tín hiệu đẩy link và URL thuộc dải được phép.
---

# Kế hoạch đợt textlink báo

**Agent MSC:** Offpage · **Luồng:** giao lẻ qua MSC Workflow (từ tháng 3 của chiến lược offpage, 2–4 đợt) · **Người duyệt:** Leader SEO · **Gốc:** SEODO 09-offpage/textlink-bao · **Nguồn:** Hướng dẫn Offpage & Link Building, mục 3.5, mục 6 «GĐ3» · Quy trình v6.2
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Tham khảo:** [Chính sách spam của Google Search](https://developers.google.com/search/docs/essentials/spam-policies) · [Gắn thuộc tính cho liên kết ra ngoài (Google Search Central)](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links) · [Link Building (Ahrefs)](https://ahrefs.com/blog/link-building/)

## Khi nào dùng

- Từ tháng 3 của chiến lược offpage, chia 2–4 đợt.
- Chạy cho cụm `doc-tin-hieu-b0` chấm đạt ngưỡng, khi Brand Social và cấu trúc silo đã xong. Thiếu Brand Social hoặc silo thì chưa lập đợt, ghi thiếu gì. Leader SEO giao làm cho cụm không đạt thì làm và ghi rõ.
- Không dùng cho guest post, TOPLIST (`guest-post`) hay bài báo PR, báo tỉnh (`bao-pr`).

## Đầu vào

- Danh sách URL được đẩy của kỳ tín hiệu hiện tại (`../../../tieu-chuan/nguong-b0.md` mục 6).
- Chiến lược Offpage đã duyệt (`chien-luoc-offpage`) kèm «Danh sách công việc offpage» của giai đoạn: khối lượng tháng, phần ngân sách offpage còn lại.
- Organic traffic/ngày từ Nexus (GA4 hoặc GSC).
- Keyword Map, bảng silo, bộ LSI của từng URL.
- Danh sách báo theo mẫu đính kèm: nhóm «Báo PR (Dofollow)» trong `../../../nguon-bang/tab-3-3-Tài-Nguyên-offpage.csv` (cột STT · Tên báo · Danh mục · DR). Danh sách bài báo có thể đặt link kèm TF/CF, UR và bảng giá do Team SEO cấp.
- Biểu mẫu textlink theo mẫu đính kèm `../../../bieu-mau/1Mb0g32TzY.csv`.
- Compass: Luật không làm, Bộ số chính thức.
- Phụ lục ngành tại `../../../nganh/<ngành>/textlink-bao.md` nếu có (cách xếp: `../../../nganh/README.md`).
- Sổ theo dõi offpage theo mẫu đính kèm (cột ở mục 5 tệp định mức) và kết quả `qc-link-7-ngay` của đợt trước.
- Định mức: `../../../tieu-chuan/dinh-muc-offpage.md` mục 2.2.

Thiếu đầu vào nào thì làm phần làm được, ghi «chưa có» cho phần thiếu, nêu rõ thiếu gì và ai cấp. Không tự chọn nguồn ngoài danh sách, không tự điền đơn giá, không đoán organic traffic; chưa có thì ghi «chưa có trong Nexus».

## Cách làm

1. Đọc Compass › Luật không làm và Bộ số chính thức trước khi viết; nội dung y tế, giá, số liệu không có ở đó hoặc ở Knowledge thì ghi «[cần MSC xác nhận: …]», không tự viết.
2. Đọc phụ lục ngành nếu có; chưa có thì làm theo skill này.
3. Kiểm đợt trước trong sổ theo dõi offpage: đã cách 10–15 ngày và đã có kết quả QC ngày 7. Chưa đủ thì chưa lập đợt mới, vì chia đợt là để đo hiệu quả từng lần. Mở báo cáo Thao tác thủ công, ghi ngày kiểm và kết quả ở đầu kế hoạch và vào sổ ở mục 10 tệp định mức. Có thao tác thủ công về liên kết thì đề xuất chưa lập đợt, ghi vào «Cần Leader SEO quyết», chuyển `audit-backlink`.
4. Chọn một topic cho đợt. Mọi URL trong đợt thuộc topic đó, vì link tác động mạnh nhất khi dồn theo topic.
5. Chọn tối thiểu 15 URL, có trang chủ + silo page + details page. Chỉ lấy URL mức «Ưu tiên cao» hoặc «Trung bình»; mức «Link nhẹ», «Chỉ nền» không nhận textlink báo. Bài post hỗ trợ không có trong mẫu chấm tín hiệu thì chỉ lấy từ cụm đã đạt.
6. Chọn tổng số link: 500–600; organic traffic dưới 60/ngày thì 300. Ghi số organic, nguồn, khoảng ngày lấy số.
7. Chia 10–25 link cho mỗi URL; «Ưu tiên cao» nhận nhiều hơn «Trung bình». Không đủ URL để đạt tổng thì giữ trần 25 link/URL, để tổng thấp hơn và ghi lý do.
8. Soạn anchor: từ khoá là chính, đa dạng nhất có thể cho mỗi URL, lấy từ từ khoá chính, từ khoá phụ, LSI của URL đó. Tỉ trọng anchor từ khoá thương mại làm hồ sơ link trông bất thường (đo ở bước 11) thì ghi «Cảnh báo» và «Tư vấn» theo mục 3 «Cảnh báo anchor» tệp định mức; không tự đổi quy tắc. Ghi theo biểu mẫu: «Mô tả trước» + «Từ khoá» + «Mô tả sau» ghép thành «Link & Anchor». Mô tả trước, sau không có claim điều trị, cam kết kết quả hay giá ngoài Compass.
9. Chọn báo từ danh sách tab 3.3, cân danh mục và DR; ghi các domain được đặt vào cột «Chỉ đặt ở những domain sau». Ghép mỗi link với một bài báo cụ thể, lọc độ liên quan bằng `site:<domain báo> + từ khoá`, ưu tiên TF/CF và UR cao, trải nhiều domain. Loại nguồn chỉ bán sidebar xuyên web hay xuyên chuyên mục, vì không kiểm soát được số link và dính bài không liên quan. Loại nguồn đang bán link cho cờ bạc, thuốc không rõ nguồn gốc.
10. Tính chi phí từ bảng giá, so với phần ngân sách offpage còn lại Quản lý Marketing đã duyệt. Vượt thì giảm số link.
11. Đặt mua, liên hệ nguồn, thanh toán là việc Team SEO làm sau khi Leader SEO duyệt đợt. Khi Team SEO báo link đã lên, ghi từng link vào sổ theo dõi offpage theo mục 5 tệp định mức, có cột «Có trả tiền» và «rel thực tế» đọc từ mã nguồn trang đặt link. Link không thấy qua site: thì chuyển `audit-backlink` theo dõi. Sau mỗi đợt đọc «Top linking sites» và «Top linking text» trong báo cáo Liên kết (mục 11 tệp định mức), ghi tỉ trọng anchor từ khoá thương mại trong toàn hồ sơ.
12. Website tụt hạng trong lúc build: dừng lập đợt kế, báo Leader SEO; kiểm Thao tác thủ công; đối chiếu ngày tụt với spam update trên Search Status Dashboard; rồi tìm nguyên nhân, đề xuất gỡ link chất lượng thấp và đo tiếp. Ghi rõ: lợi ích mất do link bị vô hiệu thì gỡ link không lấy lại được, cải thiện nếu có cần nhiều tháng (mục 3 tệp định mức).

QC link sau 7 ngày do người kiểm khác người build chấm (`qc-link-7-ngay`), kết quả báo Leader SEO.

## Tiêu chuẩn đầu ra

- [ ] Cụm đạt ngưỡng tín hiệu ở kỳ hiện tại; mọi URL trong đợt ở mức «Ưu tiên cao» hoặc «Trung bình», trừ trang chủ và silo page đi kèm theo định mức.
- [ ] Không trước tháng 3 của chiến lược offpage; cách đợt trước 10–15 ngày; đợt trước đã có kết quả QC.
- [ ] Tổng 500–600 link, hoặc 300 nếu organic dưới 60/ngày, kèm số đo và ngày lấy.
- [ ] Mỗi URL 10–25 link; đợt có tối thiểu 15 URL.
- [ ] Có link về trang chủ + silo page + details page; mọi URL cùng một topic.
- [ ] Anchor từ khoá là chính; mỗi URL có nhiều biến thể anchor. Hồ sơ link bất thường thì có dòng «Cảnh báo» và «Tư vấn».
- [ ] Đầu kế hoạch có ngày kiểm và kết quả báo cáo Thao tác thủ công.
- [ ] Mỗi link gắn một bài báo cụ thể, liên quan chủ đề; không có nguồn xuyên web, xuyên chuyên mục, hay nguồn đang bán link cờ bạc, thuốc không rõ nguồn gốc.
- [ ] Mô tả trước, sau không có nội dung y tế, giá, số liệu ngoài Compass và Knowledge.
- [ ] Chi phí đợt không vượt phần ngân sách offpage còn lại.
- [ ] Sau build, mỗi link có một dòng đủ cột trong sổ theo dõi offpage.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Kết quả bước trên MSC Workflow, bảng «Kế hoạch đợt textlink báo» trên Google Sheets, đặt tên theo mã đợt, đúng cột biểu mẫu: Mô tả trước · Từ khoá · Mô tả sau · Dofollow · Url đích · Số link · Link & Anchor · Check · Chỉ đặt ở những domain sau. Cột «Check» để trống cho `qc-link-7-ngay`. Cột bổ sung, cần Leader SEO xác nhận: Loại trang · Mức tín hiệu · Bài báo đặt link · TF/CF · UR · Đơn giá · Có trả tiền · rel thực tế. Đầu bảng ghi topic, kỳ tín hiệu căn cứ, organic traffic/ngày, tổng chi phí so với ngân sách còn lại.

Nộp Leader SEO.

Bước kế tiếp: Leader SEO duyệt thì Team SEO đặt mua, liên hệ nguồn, thanh toán; link lên thì vào sổ theo dõi offpage và sang `qc-link-7-ngay` ở ngày thứ 7. Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả.

Mục «Cần Leader SEO quyết», luôn có dòng: «Đợt này là link mua không gắn rel, Google xếp vào link spam: <số link> link, <chi phí>». Sau đó: chi phí đợt, từng điểm nguồn chưa quy định hoặc đầu vào còn thiếu, kèm phương án agent đã chọn.
