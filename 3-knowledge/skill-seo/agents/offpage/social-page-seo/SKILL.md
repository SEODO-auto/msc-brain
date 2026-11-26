---
name: social-page-seo
description: Lập kế hoạch và bộ hồ sơ Social cho từng URL SEO (tên, mô tả, link, ảnh), 100 social/URL khi page đã ổn, dưới 10 khi chưa ổn; Team SEO tạo tài khoản sau khi Leader SEO duyệt. Dùng mỗi tháng từ tháng 2 của chiến lược offpage, sau khi Brand Social, GBP và Schema đã xong.
---

# Kế hoạch Social cho Page SEO

**Agent MSC:** Offpage · **Luồng:** giao lẻ qua MSC Workflow (hằng tháng, từ tháng 2 của chiến lược offpage) · **Người duyệt:** Leader SEO · **Gốc:** SEODO 09-offpage/social-page-seo · **Nguồn:** Hướng dẫn Offpage & Link Building, mục 3.8 «Social cho Page SEO», mục 6 «GĐ2» · Quy trình v6.2
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.

## Khi nào dùng

- Mỗi tháng, từ tháng 2 của chiến lược offpage, sau khi `kiem-tra-entity` có kết quả cho Brand Social, GBP, Schema. Phải có trust tổng thể cho domain trước rồi mới dồn về page con.
- Không dùng cho Brand Social hay Author Social: dùng `brand-social`, `author-social`.
- Không dùng để chia sẻ bài vừa đăng lên social, Reddit: dùng `social-share`.

## Đầu vào

- Bảng tín hiệu đẩy link kỳ hiện tại: từng URL đã nhận đúng URL chưa, vị trí, mức (`../../../tieu-chuan/nguong-b0.md`).
- Keyword Map: từ khoá chính của từng URL SEO.
- Meta Description đang live của từng URL SEO.
- NAP ở Hồ sơ dự án và ảnh đã định vị (`../../../tieu-chuan/entity.md` nhóm I, II).
- Compass: Luật không làm, Bộ số chính thức.
- Danh sách nền tảng social, ghi rõ dofollow hay nofollow và nền tảng nào là hub social; lấy từ sổ của `brand-social`.
- Sổ theo dõi offpage theo mẫu đính kèm (cột ở mục 5 tệp định mức).
- Định mức: `../../../tieu-chuan/dinh-muc-offpage.md` mục 2.7.

Thiếu đầu vào nào thì làm phần làm được, ghi «chưa có» cho phần thiếu, nêu rõ thiếu gì và ai cấp: ảnh và NAP từ agent Entity, bảng tín hiệu từ agent Technical SEO. Không tự viết mô tả thay Meta Description, không tự điền địa chỉ hay SĐT.

## Cách làm

1. Đọc Compass › Luật không làm và Bộ số chính thức trước khi viết; nội dung y tế, giá, số liệu không có ở đó hoặc ở Knowledge thì ghi «[cần MSC xác nhận: …]», không tự viết. Meta Description đang live có claim trái Compass thì ghi lại, đề xuất sửa trang trước khi chép.
2. Xếp trạng thái từng URL SEO theo bảng tín hiệu. «Ổn» là từ khoá đã nhận đúng URL và đã vào top 60. «Chưa ổn» là đúng URL nhưng chưa vào top 60, hoặc cụm «chưa được kết luận». «Lệch» là lệch URL hoặc trượt test brand.
3. URL «ổn»: lập kế hoạch 100 social/URL. Ưu tiên các landing page lớn trước.
4. URL «chưa ổn»: chỉ dưới 10 URL social để thăm dò, tránh gây rối loạn tín hiệu.
5. URL «lệch»: không làm social cho URL đó, chuyển `xu-ly-cannibalization`, vì không đẩy link tới khi Google trả đúng URL.
6. Soạn hồ sơ cho từng URL. Tên: từ khoá chính + brand. Mô tả: Meta Description của URL + Địa chỉ + SĐT, chép đúng NAP. Link: URL SEO. Logo, banner: ảnh đã định vị.
7. Chọn nền tảng sao cho 70–90% link là nofollow, vì nhóm link này tạo cân bằng cho các link mạnh đổ về sau. Tỉ lệ tính trên cột rel của kế hoạch: số link nofollow trên tổng số link. Ghi thêm cột rel thực tế của từng nền tảng (nofollow · ugc · không gắn), đọc từ mã nguồn một hồ sơ có sẵn; cột này chấm riêng, không tính vào tỉ lệ, lệch với cột rel thì ghi «Cảnh báo». Loại nền tảng thuộc Google khỏi danh sách lập tài khoản theo từ khoá, vì có thể mất tài khoản Google của MSC; danh sách hiện có đang chứa thì ghi vào «Cần Leader SEO quyết». Xếp các hub social lên đầu và ghi liên kết chéo giữa các social.
8. Chia việc tạo hồ sơ theo tuần trong tháng. Số social tạo mỗi ngày nguồn chưa quy định: agent chọn mức hợp lý, ghi lý do, đưa vào «Cần Leader SEO quyết».
9. Nộp kế hoạch. Tạo tài khoản và hồ sơ là việc Team SEO làm sau khi Leader SEO duyệt; agent không tự tạo.
10. Khi hồ sơ đã tạo, ghi từng link vào sổ theo dõi offpage theo mục 5 tệp định mức.
11. Sau mỗi tháng đếm: bao nhiêu hồ sơ đã tạo có domain xuất hiện trong «Top linking sites» của báo cáo Liên kết, bao nhiêu hồ sơ còn sống. Ghi kèm: báo cáo là mẫu và không cho biết nofollow (mục 11 tệp định mức).
12. Kỳ tín hiệu sau, URL «chưa ổn» đã thành «ổn» thì bổ sung cho đủ 100.

Chỗ lệch: Cẩm nang mục 3.8 cho page chưa nhận đúng URL vẫn được dưới 10 social; Quy trình không cho đẩy link vào URL Google chưa trả đúng. Theo Quy trình.

## Tiêu chuẩn đầu ra

- [ ] Mỗi URL trong kế hoạch có trạng thái ổn / chưa ổn / lệch, kèm kỳ tín hiệu căn cứ.
- [ ] URL ổn: 100 social/URL. URL chưa ổn: dưới 10. URL lệch: 0.
- [ ] Tên mỗi hồ sơ = từ khoá chính + brand.
- [ ] Mô tả = Meta Description + Địa chỉ + SĐT, khớp trang live và NAP ở Hồ sơ dự án; không có claim trái Compass.
- [ ] Link của mỗi hồ sơ là đúng URL SEO trong Keyword Map.
- [ ] Logo, banner là ảnh đã định vị.
- [ ] 70–90% link trong kế hoạch là nofollow.
- [ ] Cột rel thực tế có đủ, chấm riêng, không tính vào tỉ lệ trên; chỗ lệch với cột rel có dòng «Cảnh báo».
- [ ] Không nền tảng nào thuộc Google trong danh sách lập tài khoản theo từ khoá, hoặc đã ghi vào «Cần Leader SEO quyết».
- [ ] Báo cáo tháng có số hồ sơ xuất hiện trong «Top linking sites» và số hồ sơ còn sống.
- [ ] Không bắt đầu trước tháng 2 của chiến lược offpage và trước khi có kết quả `kiem-tra-entity`.
- [ ] Sau khi tạo, mỗi hồ sơ có một dòng đủ cột trong sổ theo dõi offpage.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Kết quả bước trên MSC Workflow, bảng «Kế hoạch Social cho Page SEO» trên Google Sheets, đặt tên theo tháng: URL SEO · Trạng thái · Số social kế hoạch · Tên hồ sơ · Mô tả · Nền tảng · rel · rel thực tế · Tuần thực hiện. Dòng cố định dưới bảng: «Tỉ lệ nofollow 70–90% và con số 100 là định mức nội bộ (gốc SEODO); Google không có hướng dẫn riêng».

Nộp Leader SEO.

Bước kế tiếp: Leader SEO duyệt thì Team SEO tạo hồ sơ; hồ sơ lên thì vào sổ theo dõi offpage và sang `qc-link-7-ngay` ở ngày thứ 7. Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả.

Mục «Cần Leader SEO quyết»: từng điểm nguồn chưa quy định hoặc đầu vào còn thiếu, kèm phương án agent đã chọn.
