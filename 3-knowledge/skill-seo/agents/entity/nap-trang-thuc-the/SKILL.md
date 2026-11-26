---
name: nap-trang-thuc-the
description: Đối chiếu NAP ở Header, Footer, trang Giới thiệu, trang Liên hệ với NAP ở Hồ sơ dự án, soạn nội dung các trang thực thể (Footer, Giới thiệu, Liên hệ, hồ sơ bác sĩ tác giả, chính sách) và soạn sẵn danh sách sửa để Quản trị website MSC làm sau khi Leader SEO duyệt. Dùng khi Hồ sơ dự án đã có NAP.
---

# NAP và trang thực thể

**Agent MSC:** Entity · **Luồng:** 08 · Local SEO (lần đầu, chạy lại khi NAP đổi) · **Người duyệt:** Leader SEO · **Gốc:** SEODO 06-entity/nap-trang-thuc-the · **Nguồn:** Hướng dẫn Offpage, mục 2.4 Nội dung website · EEAT Entity, mục C1 · Tiêu chuẩn Entity nhóm I và VI
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.

## Khi nào dùng

- Lần đầu, khi Hồ sơ dự án đã có NAP.
- Chạy lại khi MSC đổi tên, địa chỉ, số điện thoại, hoặc khi `audit-entity` báo NAP lệch.
- Không dùng để soạn mã schema (skill `schema`) hay hồ sơ social (skill `brand-social`, `author-social`).

## Đầu vào

- Hồ sơ dự án: website, NAP, thông tin thương hiệu.
- Knowledge: mô tả dịch vụ, giấy phép, danh sách bác sĩ và chuyên gia MSC kèm giấy đồng ý nêu tên, ảnh được phép dùng.
- Compass: nhận diện và giọng thương hiệu, Luật không làm, Bộ số chính thức.
- Quyền xem các trang của website; Meta Description trang chủ đang dùng.
- Link GBP và danh sách social chính (từ `google-business-profile`, `brand-social`) nếu đã có.

Thiếu NAP ở Hồ sơ dự án thì vẫn lấy NAP đang hiển thị và soạn các trang không cần NAP; cột chuẩn ghi «chưa có», nêu thiếu trường nào và ai cấp (Leader SEO bổ sung Hồ sơ dự án). Không đoán, không tự điền, không lấy NAP đang có trên website làm bản chuẩn. Chỉ dừng khi không xem được trang nào của website.

## Cách làm

1. Đọc Compass › Luật không làm và Bộ số chính thức trước khi viết; nội dung y tế, giá, số liệu không có ở đó hoặc ở Knowledge thì ghi «[cần MSC xác nhận: …]», không tự viết.
2. Mở NAP ở Hồ sơ dự án. Đây là chuỗi gốc duy nhất: không sửa chính tả, không rút gọn, vì mọi kênh chép từ đây và Google gom thông tin doanh nghiệp từ nhiều nguồn; nhiều nguồn cùng một thông tin thì hồ sơ trên Google ít bị đổi sai.
3. Lấy NAP đang hiển thị ở Header, Footer, trang Giới thiệu, trang Liên hệ. Đặt cạnh bản chuẩn, đánh Khớp / Lệch từng trường, chép nguyên chuỗi lệch.
4. Soạn khối Footer đủ 8 thành phần (VI.2). Có đoạn mô tả ngắn ở Footer trước, vì `brand-social` dùng chính đoạn này làm Bio.
5. Soạn trang Giới thiệu đủ 10 yêu cầu của VI.3, theo Phần 1 của `../../../cam-nang/trang-gioi-thieu-mo-hinh-7p.md`. Chỉ dùng dữ kiện trong Knowledge và Compass; mục chưa có (giấy phép, giải thưởng, bài báo, review) để ô «chờ MSC cấp», không viết thay. Review chỉ đăng review thật; không gắn `aggregateRating` cho review tự đăng (VIII.11).
6. Soạn yêu cầu trang Liên hệ theo VI.4. GBP chưa xác minh thì phần nhúng bản đồ ghi «chờ `google-business-profile`». Email không theo tên miền thì ghi Lệch, đề xuất email chính thức vào «Cần Leader SEO quyết».
7. Mỗi bác sĩ, chuyên gia MSC có trong Knowledge và có giấy đồng ý nêu tên: soạn trang hồ sơ tác giả (VI.5) và ô tác giả trong bài (VI.6) theo ba câu hỏi Ai, Bằng cách nào, Vì sao của Google. Bằng cấp, chứng chỉ hành nghề, năm kinh nghiệm chỉ ghi khi có trong Knowledge. Link tới Author Social của chính tác giả không gắn nofollow (VI.6). Mô tả ở đây dùng lại nguyên văn cho `author-social`.
8. Chưa có tác giả thật hoặc chưa có giấy đồng ý: không dựng tác giả ảo. VI.5, VI.6 chấm Không đạt; ghi vào «Cần Leader SEO quyết» để xin chỉ định người.
9. Rà VI.7 → VI.10: đội ngũ, meta trang tĩnh theo công thức Tên trang + Brand, trang chính sách. Website không bán hàng thì VI.10 là Không áp dụng.
10. Kiểm tên site, favicon, logo ở trang chủ theo dòng 5.6b, 5.6c của `../../../tieu-chuan/entity.md`: tên trong WebSite, `og:site_name`, thẻ title, tiêu đề trang chủ cùng một tên thương hiệu.
11. Nhiều chi nhánh: Header và Footer dùng NAP thương hiệu; danh sách chi nhánh ở trang Giới thiệu và Liên hệ theo đúng Hồ sơ dự án.
12. Gom thay đổi thành danh sách sửa cho Quản trị website MSC: vị trí, nội dung đang có, nội dung đề xuất, tệp hoặc trang sẽ sửa (ưu tiên mu-plugin hoặc child theme riêng, không sửa thẳng theme gốc), cách kiểm, cách hoàn tác. Quản trị website MSC sửa sau khi Leader SEO duyệt. Sửa xong agent kiểm live (mã trạng thái, giao diện, biểu mẫu còn chạy), chụp lại 4 vị trí NAP, cập nhật bảng đối chiếu.

## Tiêu chuẩn đầu ra

- [ ] Đạt I.1 → I.6 trong `../../../tieu-chuan/entity.md`.
- [ ] Mỗi dòng VI.1 → VI.10 có trạng thái Đạt / Không đạt / Không áp dụng.
- [ ] Bảng đối chiếu NAP đủ 4 vị trí × 3 trường (Tên, Địa chỉ, SĐT), không ô trống.
- [ ] Đoạn mô tả đồng nhất với Meta Description trang chủ (I.4).
- [ ] Không dữ kiện nào nằm ngoài Hồ sơ dự án, Knowledge, Compass; nội dung y tế, giá, số liệu chưa có nguồn ghi «[cần MSC xác nhận: …]».
- [ ] Mỗi trang hồ sơ tác giả là người có trong Knowledge và có giấy đồng ý nêu tên.
- [ ] Mỗi ô «chờ MSC cấp» ghi rõ cần gì và ai cấp.
- [ ] Tên site, favicon, logo đạt 5.6b, 5.6c.
- [ ] Ngày trên bài và trang đạt C2.2: ngày cập nhật chỉ đổi khi nội dung đổi thật.
- [ ] Mỗi việc sửa trên website có cách kiểm, cách hoàn tác, và sau khi sửa có kết quả kiểm live.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Kết quả bước trên MSC Workflow, Google Docs nếu nội dung dài: bảng đối chiếu NAP (Vị trí · Trường · Chuỗi đang hiển thị · Chuỗi chuẩn · Khớp/Lệch); nội dung đề xuất từng trang; bảng chấm nhóm I và VI; bảng tên site, favicon, logo; danh sách sửa cho Quản trị website MSC (Việc · Tệp/trang · Cách kiểm · Cách hoàn tác · Kiểm live).

Nộp Leader SEO.

Bước kế tiếp: Leader SEO duyệt thì Quản trị website MSC sửa, agent kiểm lại; bảng đối chiếu sau khi lên trang chuyển sang `kiem-tra-entity`. Phần thiếu do chưa có tài liệu thì ghi để bổ sung Hồ sơ dự án hoặc Knowledge. Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả.

Mục «Cần Leader SEO quyết»: email chính thức, tác giả chưa có, ô «chờ MSC cấp» quá lâu; mỗi điểm kèm phương án agent đã chọn.
