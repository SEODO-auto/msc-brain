---
name: author-social
description: Soạn bộ hồ sơ và sổ theo dõi tối thiểu 100 Author Social cho bác sĩ, chuyên gia MSC có trong Knowledge và có giấy đồng ý nêu tên, dùng ảnh chân dung thật và liên kết chéo về Brand Social; Team SEO tạo tài khoản sau khi Leader SEO duyệt. Dùng khi Knowledge đã có thông tin tác giả và đã có danh sách Brand Social chính.
---

# Author Social

**Agent MSC:** Entity · **Luồng:** 08 · Local SEO (lần đầu, bù tới khi đủ mốc) · **Người duyệt:** Leader SEO (bộ hồ sơ) · Team SEO (bài đăng, sau khi Compliance soát) · **Gốc:** SEODO 06-entity/author-social · **Nguồn:** Hướng dẫn Offpage, mục 2.2 Verify · EEAT Entity, mục B2 · Tiêu chuẩn Entity nhóm IV
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Tham khảo:** [Dữ liệu có cấu trúc Profile page (Google Search Central)](https://developers.google.com/search/docs/appearance/structured-data/profile-page) · [Person (Schema.org)](https://schema.org/Person) · [Tạo nội dung hữu ích, đáng tin cậy (Google Search Central)](https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=vi)

## Khi nào dùng

- Lần đầu, khi Knowledge đã có thông tin bác sĩ, chuyên gia đứng tên và `brand-social` đã có danh sách Brand Social chính.
- Không phụ thuộc bảng tín hiệu đẩy link (`doc-tin-hieu-b0`).
- Không dùng cho social của thương hiệu: skill `brand-social`.

## Đầu vào

- Knowledge, phần bác sĩ: họ tên, chức danh, chuyên môn, chứng chỉ hành nghề, ảnh chân dung, ảnh banner, giấy đồng ý nêu tên và dùng ảnh của chính người đó.
- URL trang hồ sơ tác giả và mô tả tác giả từ `nap-trang-thuc-the`.
- Danh sách Brand Social chính; danh sách nền tảng theo mẫu đính kèm (nhóm «III. SOCIAL ENTITY» trong `../../../nguon-bang/tab-3-3-Tài-Nguyên-offpage.csv`).
- Quy trình xây dựng Social Profile theo mẫu đính kèm `../../../bieu-mau/1pIi1mhCn3-1555680908.csv` (cột Bước · Hành động · Cách thực hiện · Tiêu chuẩn), dùng chung với `brand-social`.
- Compass: Luật không làm, Bộ số chính thức, giọng thương hiệu.
- `../../../tieu-chuan/y-te.md` (YT-04): giấy đồng ý phải cho phép nêu tên, dùng ảnh, nêu chức danh.

Thiếu thông tin, ảnh chân dung thật hoặc giấy đồng ý của người nào thì bỏ qua người đó, làm tiếp người đủ hồ sơ; ghi thiếu gì để Leader SEO xin bổ sung vào Knowledge. Thiếu danh sách nền tảng thì agent lập danh sách đề xuất, ghi vào «Cần Leader SEO quyết». Không đoán, không tự điền. Chỉ dừng khi không người nào đủ hồ sơ.

## Cách làm

1. Đọc Compass › Luật không làm và Bộ số chính thức trước khi viết; nội dung y tế, giá, số liệu không có ở đó hoặc ở Knowledge thì ghi «[cần MSC xác nhận: …]», không tự viết.
2. Lập danh sách tác giả: chỉ bác sĩ, chuyên gia MSC có trong Knowledge và có giấy đồng ý nêu tên. Mỗi người một bộ hồ sơ và một sổ riêng.
3. Chưa có người đủ điều kiện: không dựng tác giả ảo, không dùng ảnh trên mạng hay ảnh AI, vì Google coi tên bịa, ảnh chân dung do AI tạo, bằng cấp giả là tác giả lừa dối. Ghi vào «Cần Leader SEO quyết» để xin chỉ định người.
4. Soạn bộ hồ sơ chuẩn: Tên chỉ là họ tên cá nhân; chức danh, danh xưng (BS., ThS.BS.), tên phòng khám để ở trường riêng, cùng cách ghi trên site, trong schema và trên hồ sơ ngoài; URL là trang hồ sơ tác giả; Mô tả = chuyên môn + chức danh + liên kết tới Brand, trùng ô tác giả trên website (VI.6). Năm kinh nghiệm, bằng cấp, chứng chỉ, thành tích chỉ ghi khi có trong Knowledge.
5. Không điền địa chỉ, SĐT, trừ số công khai của chuyên gia ghi trong Knowledge.
6. Ảnh đại diện là chân dung thật, rõ mặt, không dùng logo; banner là ảnh cá nhân liên quan tới chuyên môn hoặc phòng khám, lấy từ ảnh được phép dùng ở Knowledge. Định vị cả hai theo nhóm II.
7. Liên kết chéo: các social của tác giả nối nhau và đều có link về các Brand Social chính, vì đây là đường để Google nối con người với MSC.
8. Tạo tài khoản là việc Team SEO làm sau khi Leader SEO duyệt bộ hồ sơ. Tài khoản tạo xong, agent mở từng URL hồ sơ, đối chiếu tên, mô tả, ảnh, link về Brand Social, ghi Khớp / Lệch. Tên và chức danh khớp khối Person của `schema`; trang hồ sơ tác giả đánh dấu ProfilePage theo VIII.9. Ghi trạng thái index từng hồ sơ; mốc của biểu mẫu là 80% bộ social được index.
9. Soạn bài đăng đúng chủ đề website cho nhóm 10 social chính, tối thiểu 3 bài mỗi trang, viết từ kinh nghiệm thật của tác giả có trong Knowledge. Không nhân bản một bài cho nhiều nền tảng, vì tạo nhiều nội dung ít giá trị để tác động xếp hạng là lạm dụng nội dung quy mô lớn. Bài đi theo luồng 08: agent soạn, Compliance soát, Team SEO duyệt và đăng.
10. Ghi vào sổ các bài báo PR có nhắc tên hoặc trích dẫn tác giả (IV.10); chưa có thì ghi «chưa có báo PR». Knowledge panel cá nhân sinh tự động; chính chủ nhận panel bằng cách đăng nhập một kênh chính thức (YouTube, Search Console, X, Facebook). Tác giả tự làm, team SEO không làm thay; ghi trạng thái panel vào sổ.
11. Nguồn chưa quy định: 10 social chính là nền tảng nào; nhiều tác giả thì mốc 100 tính cho từng người hay cả website. Agent chọn phương án hợp lý (mặc định tính cho từng người), ghi lý do, đưa vào «Cần Leader SEO quyết».
12. Soát theo `../../../tieu-chuan/y-te.md` YT-04 trước khi nộp. Mỗi bác sĩ phải có giấy đồng ý ở Knowledge cho đủ ba việc: nêu tên, dùng ảnh, nêu chức danh. Thiếu một trong ba thì bỏ qua người đó như ở phần Đầu vào, ghi thiếu gì vào «Cần Leader SEO quyết». Mỗi hồ sơ bác sĩ ghi chuyên khoa lấy từ Knowledge, cùng cách ghi ở trang hồ sơ tác giả và khối Person của `schema`, vì người đọc và Google cần biết bác sĩ thuộc chuyên khoa nào. Knowledge chưa ghi chuyên khoa thì ghi «chưa có», không suy từ bài đã viết.

Chỗ lệch nguồn: mục 2.2 Hướng dẫn Offpage ghi Author Social 50; Quy trình ghi tối thiểu 100. Theo Quy trình.

## Tiêu chuẩn đầu ra

- [ ] Tối thiểu 100 Author Social có URL hồ sơ còn sống (IV.8 trong `../../../tieu-chuan/entity.md`).
- [ ] Đạt IV.1 → IV.7 và IV.9; IV.10 có trạng thái.
- [ ] Mọi tác giả có trong Knowledge và có giấy đồng ý nêu tên.
- [ ] Mọi bác sĩ có giấy đồng ý ở Knowledge cho nêu tên, dùng ảnh, nêu chức danh (YT-04); mỗi hồ sơ ghi chuyên khoa lấy từ Knowledge hoặc «chưa có».
- [ ] Ảnh đại diện ở mọi hồ sơ là chân dung thật của đúng tác giả, đã định vị theo nhóm II.
- [ ] Mỗi hồ sơ có link về Brand Social chính và trạng thái index kèm ngày kiểm.
- [ ] Mô tả tác giả trùng mô tả ở ô tác giả trên website.
- [ ] Trường tên mọi hồ sơ chỉ chứa họ tên, trùng `author.name` trong schema.
- [ ] Danh sách hồ sơ chuyển cho `sameAs` chỉ gồm hồ sơ tác giả thật sự dùng.
- [ ] Không dữ kiện tiểu sử, bằng cấp, thành tích, nội dung y tế nào nằm ngoài Knowledge và Compass; bài đăng đã qua Compliance trước khi Team SEO duyệt.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Kết quả bước trên MSC Workflow, sổ «Author Social: <tên tác giả>» trên Google Sheets gồm các cột: Nền tảng · URL hồ sơ · Nhóm 10 social chính · Khớp/Lệch · Link về Brand Social · Số bài đã đăng · Index · Trạng thái. Biểu mẫu là bảng quy trình, chưa có sổ theo dõi và mẫu hồ sơ tác giả: cột theo đề xuất, cần Leader SEO xác nhận. Kèm bộ hồ sơ chuẩn và bài đăng đã soạn.

Nộp Leader SEO bộ hồ sơ; nộp Compliance rồi Team SEO phần bài đăng.

Bước kế tiếp: Leader SEO duyệt thì Team SEO tạo tài khoản, agent đối chiếu. Vài hồ sơ tác giả thật sự dùng chuyển cho `schema` (`author.url` hoặc `sameAs` của Person; Google không nêu số lượng); sổ sang `kiem-tra-entity`. Còn thiếu số hoặc hồ sơ lệch thì bù tiếp ở skill này. Bị trả kèm lý do thì sửa đúng chỗ bị trả.

Mục «Cần Leader SEO quyết»: tác giả chưa có hoặc chưa có giấy đồng ý; 10 social chính; cách tính mốc 100; mỗi điểm kèm phương án agent đã chọn.
