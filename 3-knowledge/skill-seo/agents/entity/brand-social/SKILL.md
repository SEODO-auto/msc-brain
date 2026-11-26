---
name: brand-social
description: Soạn bộ hồ sơ và sổ theo dõi tối thiểu 200 Brand Social của MSC đồng nhất NAP, mô tả = Meta Description + Địa chỉ + SĐT; Team SEO tạo tài khoản sau khi Leader SEO duyệt. Dùng khi Hồ sơ dự án đã có NAP, đã có Meta Description trang chủ, logo và banner.
---

# Brand Social

**Agent MSC:** Entity · **Luồng:** 08 · Local SEO (lần đầu, bù tới khi đủ mốc) · **Người duyệt:** Leader SEO (bộ hồ sơ, danh sách nền tảng) · Team SEO (bài đăng, sau khi Compliance soát) · **Gốc:** SEODO 06-entity/brand-social · **Nguồn:** Hướng dẫn Offpage, mục 2.2 Verify và 2.5 Đăng Social · EEAT Entity, mục B1 · Tiêu chuẩn Entity nhóm III
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Tham khảo:** [Dữ liệu có cấu trúc Organization (Google Search Central)](https://developers.google.com/search/docs/appearance/structured-data/organization) · [Organization (Schema.org)](https://schema.org/Organization)

## Khi nào dùng

- Lần đầu, khi Hồ sơ dự án đã có NAP và `nap-trang-thuc-the` đã có đoạn mô tả.
- Không phụ thuộc bảng tín hiệu đẩy link (`doc-tin-hieu-b0`), vì bảng đó chỉ dùng cho phần đẩy link vào URL cụ thể.
- Knowledge panel do Google sinh tự động từ nhiều nguồn web; bộ hồ sơ không bảo đảm có panel.
- Không dùng cho Social của Page SEO (tên = từ khoá chính + brand, 100 social/URL): skill `social-page-seo`. Social của bác sĩ, chuyên gia: skill `author-social`.

## Đầu vào

- NAP ở Hồ sơ dự án và Meta Description trang chủ.
- Logo, banner trong ảnh được phép dùng ở Knowledge; nhận diện và giọng thương hiệu ở Compass.
- Danh sách nền tảng theo mẫu đính kèm: nhóm «III. SOCIAL ENTITY» trong `../../../nguon-bang/tab-3-3-Tài-Nguyên-offpage.csv` (106 nền tảng tham khảo), cộng danh sách riêng của MSC nếu có.
- Quy trình xây dựng Social Profile theo mẫu đính kèm `../../../bieu-mau/1pIi1mhCn3-1555680908.csv` (cột Bước · Hành động · Cách thực hiện · Tiêu chuẩn).
- Phụ lục ngành tại `../../../nganh/<ngành>/brand-social.md` nếu có (cách xếp: `../../../nganh/README.md`).
- Link map và link bài đăng map từ `google-business-profile` nếu đã có.

Thiếu NAP hoặc Meta Description thì không soạn được bộ hồ sơ: dừng, nêu rõ thiếu gì, Leader SEO bổ sung Hồ sơ dự án. Danh sách nền tảng chưa đủ 200: agent đề xuất phần còn thiếu, làm tiếp, ghi vào «Cần Leader SEO quyết». Thiếu logo, banner thì soạn phần chữ, ghi «chưa có» phần ảnh. Không đoán, không tự điền.

## Cách làm

1. Đọc Compass › Luật không làm và Bộ số chính thức trước khi viết; nội dung y tế, giá, số liệu không có ở đó hoặc ở Knowledge thì ghi «[cần MSC xác nhận: …]», không tự viết.
2. Đọc phụ lục ngành nếu có; chưa có thì làm theo skill này.
3. Soạn bộ hồ sơ chuẩn một lần: Tên là tên thương hiệu; Mô tả ngắn và dài = Meta Description + Địa chỉ + SĐT; Địa chỉ, SĐT theo NAP; link website. Soạn một lần rồi chép, vì gõ lại ở từng nền tảng là nguồn sinh lệch ký tự.
4. Định vị logo và banner theo nhóm II trước khi đưa vào bộ hồ sơ. Link logo lấy bằng link website.
5. Lập sổ theo dõi, mỗi nền tảng một dòng. Đánh dấu nhóm Google trực tiếp dùng, làm kỹ trước: 7 nền tảng có ô link trên Business Profile (Facebook, Instagram, LinkedIn, Pinterest, TikTok, X, YouTube) và các kênh dùng để nhận knowledge panel (YouTube, X, Facebook). Đánh dấu hub social để điền liên kết chéo trước; mỗi social điền tối đa số ô liên kết nền tảng cho phép.
6. Tạo tài khoản là việc Team SEO làm theo sổ, sau khi Leader SEO duyệt bộ hồ sơ và danh sách nền tảng. Agent không tự tạo.
7. Tài khoản tạo xong, agent mở từng URL hồ sơ, đối chiếu Tên, Địa chỉ, SĐT với NAP từng ký tự, ghi Khớp / Lệch và link hồ sơ vào sổ.
8. Lập danh sách URL hồ sơ để submit Google (bước 3 của biểu mẫu); Team SEO submit sau khi Leader SEO duyệt. Ghi trạng thái index từng hồ sơ; mốc của biểu mẫu là 80% bộ social được index. Không dùng URL Inspection hay Indexing API cho URL hồ sơ social, vì Google chỉ nhận yêu cầu lập chỉ mục cho URL site mình quản lý.
9. Social cho đăng bài: lập template nội dung và lịch đăng hai giai đoạn. Đăng không link 2–3 ngày để nuôi tài khoản, sau đó đăng có link 2–3 ngày. Chia sẻ link map và bài đăng map. Bài đăng đi theo luồng 08: agent soạn, Compliance soát, Team SEO duyệt và đăng.
10. Nền tảng giới hạn ký tự hoặc thiếu trường, tài khoản bị khoá, NAP đổi giữa chừng: xử lý theo mục «Ca thường gặp» của `../../../tieu-chuan/entity.md`. Tài khoản chết không tính vào số 200.
11. Nhiều chi nhánh: Brand Social dùng NAP thương hiệu. Social riêng cho chi nhánh: nguồn chưa quy định; agent chưa làm, ghi phương án vào «Cần Leader SEO quyết».

Chỗ lệch nguồn: `eeat-entity.md` ghi mô tả = «Description + NAP», mục 2.2 Hướng dẫn Offpage ghi 200–300 social. Biểu mẫu ghi Tên là Brand hoặc Từ khoá + Brand, mô tả là đoạn 90–110 chữ chép từ trang. Theo Quy trình và Tiêu chuẩn Entity nhóm III: Tên là tên thương hiệu, mô tả = Meta Description + Địa chỉ + SĐT, tối thiểu 200.

## Tiêu chuẩn đầu ra

- [ ] Tối thiểu 200 Brand Social có URL hồ sơ còn sống (III.8 trong `../../../tieu-chuan/entity.md`).
- [ ] Đạt III.1 → III.7 và III.9.
- [ ] Mọi hồ sơ trong sổ có kết quả đối chiếu NAP; không còn dòng Lệch chưa sửa.
- [ ] Logo, banner lấy từ Knowledge và đạt II.1 → II.11.
- [ ] Số lượng đếm từ URL thật trong sổ, không ước lượng.
- [ ] Mỗi hồ sơ có trạng thái index kèm ngày kiểm; tỉ lệ index ghi so với mốc 80% của biểu mẫu.
- [ ] Template và bài đăng không có nội dung y tế, giá, số liệu ngoài Compass và Knowledge; đã qua Compliance trước khi Team SEO duyệt.
- [ ] Danh sách hồ sơ lõi chuyển cho `sameAs` chỉ gồm hồ sơ còn sống, đủ thông tin, đang được MSC dùng.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Kết quả bước trên MSC Workflow, sổ «Brand Social» trên Google Sheets gồm các cột: Nền tảng · URL hồ sơ · Google dùng · Hub · Hồ sơ lõi · NAP Khớp/Lệch · Liên kết chéo · Cho đăng bài · Index · Trạng thái. Biểu mẫu là bảng quy trình, không có sổ theo dõi: cột sổ theo đề xuất, cần Leader SEO xác nhận. Kèm bộ hồ sơ chuẩn và template bài đăng.

Nộp Leader SEO bộ hồ sơ và danh sách nền tảng; nộp Compliance rồi Team SEO phần bài đăng.

Bước kế tiếp: Leader SEO duyệt thì Team SEO tạo tài khoản, agent đối chiếu. Danh sách hồ sơ lõi chuyển cho `schema` (thuộc tính `sameAs`; Google không nêu số lượng) và `author-social` (liên kết chéo); sổ chuyển sang `kiem-tra-entity`. Còn thiếu số hoặc hồ sơ lệch thì bù tiếp ở skill này. Bị trả kèm lý do thì sửa đúng chỗ bị trả.

Mục «Cần Leader SEO quyết»: nền tảng agent đề xuất thêm cho đủ 200; social chi nhánh; Search profile (trang hồ sơ trên Google gom nội dung từ website và mạng xã hội, tài liệu Google thêm ngày 16/9/2026, điều kiện nhận hồ sơ chưa kiểm được), agent chưa làm, đề xuất Leader SEO quyết có nhận hay không. Mỗi điểm kèm phương án agent đã chọn.
