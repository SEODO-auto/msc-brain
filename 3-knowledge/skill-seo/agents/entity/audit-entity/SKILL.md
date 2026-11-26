---
name: audit-entity
description: Chấm lại Entity và Schema của website MSC theo tieu-chuan/entity.md, sàng lọc hằng tháng và audit đầy đủ hằng quý, ra danh sách lỗi kèm skill phải làm lại. Dùng sau khi đã có kết quả kiem-tra-entity lần đầu.
---

# Audit Entity & Schema

**Agent MSC:** Entity · **Luồng:** 08 · Local SEO (hằng tháng sàng lọc, hằng quý audit đầy đủ) · **Người duyệt:** Leader SEO · **Gốc:** SEODO 06-entity/audit-entity · **Nguồn:** Hướng dẫn làm Schema toàn diện · Tiêu chuẩn Entity
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Tham khảo:** [Cập nhật tài liệu Google Search](https://developers.google.com/search/updates) · [Báo cáo rich result](https://support.google.com/webmasters/answer/7552505) · [Quy tắc chung về dữ liệu có cấu trúc](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)

## Khi nào dùng

- Mỗi tháng sàng lọc, mỗi quý audit đầy đủ, sau khi đã có kết quả `kiem-tra-entity` lần đầu.
- Chạy ngoài lịch khi Hồ sơ dự án đổi tên, địa chỉ, SĐT, chi nhánh, khi danh sách bác sĩ đứng tên ở Knowledge thay đổi, hoặc khi luồng 06 Technical SEO hằng tuần phát hiện website bị sửa ngoài kế hoạch.
- Không dùng để sửa lỗi: lỗi trả về skill tương ứng.

## Đầu vào

- NAP hiện hành ở Hồ sơ dự án; danh sách bác sĩ, chuyên gia đứng tên ở Knowledge.
- Kết quả chấm kỳ trước; kỳ đầu thì dùng biên bản của `kiem-tra-entity`.
- Sổ Brand Social, sổ Author Social, tệp GBP, bảng khuôn trang của `schema`.
- Số GSC ở Nexus; quyền xem Search Console, GBP, website cho phần Nexus chưa có.

Thiếu đầu vào nào thì làm phần làm được, ghi «chưa có» ở phần thiếu, nêu thiếu gì và ai cấp. Thiếu kết quả kỳ trước thì cột kỳ trước ghi «không có dữ liệu so sánh». Thiếu NAP thì các dòng NAP ghi «chưa chấm được». Không đoán, không tự điền. Chỉ dừng khi không chấm được dòng nào.

## Cách làm

1. Xác định kỳ: tháng (sàng lọc) hay quý (đầy đủ). Quy trình chỉ ghi nhịp, không liệt kê phạm vi sàng lọc; dùng phạm vi ở bước 2 và đưa vào «Cần Leader SEO quyết».
2. Sàng lọc tháng, tìm thứ đã đổi so với kỳ trước ở 5 hạng mục:
   - NAP ở Header, Footer, trang Giới thiệu, trang Liên hệ so với bản chuẩn (VI.1).
   - Schema: báo cáo rich result (Enhancements và Shopping), số mục hợp lệ và không hợp lệ so với kỳ trước; Manual actions; Rich Results Test một URL mỗi khuôn trang (VIII.8: 0 lỗi, ghi tách lỗi nghiêm trọng và cảnh báo); đối chiếu `@id` trong mã nguồn (VIII.7); giá, tình trạng, điểm đánh giá, tác giả, ngày trong mã trùng với thứ người xem thấy (VIII.12).
   - GBP: thông tin V.1 còn khớp NAP; thay đổi do Google hoặc người dùng đề xuất vào hồ sơ; thông báo hạn chế đánh giá; bài quá 6 tháng đã bị lưu trữ; cách MSC đang xin đánh giá (ưu đãi đổi đánh giá, chỉ mời khách hàng hài lòng, đánh giá từ nhân viên); số review, review chưa phản hồi, tiến độ ảnh và bài theo sổ.
   - Hai sổ social: URL chết, hồ sơ bị sửa lệch NAP; link trong `sameAs` còn sống, hồ sơ đã thành trang rác thì đề xuất gỡ khỏi `sameAs`.
   - Chỉ số B5.1 từ Nexus, 28 ngày gần nhất.
3. Audit quý: chấm lại từng dòng của 8 nhóm I → VIII và phần Bổ sung (B5, C2) trong `../../../tieu-chuan/entity.md`; search lại tên brand, tên bác sĩ đứng tên như `kiem-tra-entity`. C2 chấm trên bài đăng trong quý. Đối chiếu loại schema đang dùng với thư viện tính năng và trang cập nhật tài liệu của Google, ghi loại vừa bị gỡ, loại thêm quy tắc, rồi đề xuất sửa `../../../tieu-chuan/entity.md` vào «Cần Leader SEO quyết».
4. Cỡ mẫu khi kiểm sổ social và bài viết: nguồn chưa quy định. Kiểm toàn bộ, ghi vào «Cần Leader SEO quyết».
5. Mỗi dòng ghi trạng thái kỳ trước, kỳ này, bằng chứng (URL, ảnh chụp, số từ công cụ hoặc Nexus). Dòng đổi từ Đạt sang Không đạt xếp lên đầu, vì mục đích của audit là bắt chỗ trượt.
6. Mỗi dòng Không đạt ghi nguyên nhân: người ngoài team SEO sửa website hay hồ sơ, nền tảng xoá hoặc đổi, hay phía team SEO.
7. MSC đổi NAP thật: không sửa lẻ từng kênh. Chờ Hồ sơ dự án có NAP mới rồi mở việc cho cả `schema`, `nap-trang-thuc-the`, `google-business-profile`, `brand-social`, `author-social`, vì sửa lẻ sẽ sót kênh và để hai bản NAP cùng tồn tại.
8. Chưa có số trong Nexus và chưa có quyền xem GBP hoặc Search Console: dòng liên quan ghi «chưa có trong Nexus», nêu quyền còn thiếu để Leader SEO xin. Không chấm bằng suy đoán.
9. Lập danh sách việc sửa. Hạn sửa: nguồn chưa quy định; agent đề xuất hạn, ghi vào «Cần Leader SEO quyết». Agent không sửa trên website, GBP hay social; việc sửa do Quản trị website MSC hoặc Team SEO làm sau khi Leader SEO duyệt.

## Tiêu chuẩn đầu ra

- [ ] Kỳ tháng: đủ 5 hạng mục sàng lọc, mỗi hạng mục có kết quả và bằng chứng.
- [ ] Kỳ quý: mọi dòng từ I.1 đến VIII.12, B5 và C2 có trạng thái Đạt / Không đạt / Không áp dụng.
- [ ] Kỳ quý: có kết quả search tên brand và tên bác sĩ đứng tên theo ngưỡng ít nhất 4–5 trang Google.
- [ ] Kỳ quý, kiểm thêm, chấm riêng: có bốn dấu hiệu 5.6a → 5.6d.
- [ ] Kỳ quý: có bảng đối chiếu loại schema đang dùng với trang cập nhật tài liệu Google.
- [ ] Mọi con số lấy từ Nexus, GSC, GBP, công cụ kiểm schema hoặc sổ theo dõi; chỗ thiếu ghi «chưa có trong Nexus» hoặc «chưa có số».
- [ ] Mỗi dòng có trạng thái kỳ trước để so.
- [ ] Mỗi dòng Không đạt có nguyên nhân, skill nhận sửa, người làm.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Kết quả bước trên MSC Workflow, «Audit Entity: <tháng hoặc quý>» gồm: bảng chấm (Mã dòng · Kỳ trước · Kỳ này · Bằng chứng · Nguyên nhân) và danh sách việc sửa (Mã dòng · Việc cần làm · Skill nhận · Người làm · Hạn đề xuất).

Nộp Leader SEO.

Bước kế tiếp: việc sửa chuyển đúng skill (`schema`, `nap-trang-thuc-the`, `google-business-profile`, `brand-social`, `author-social`); sửa xong chấm lại đúng các dòng đó. Kỳ sau chạy lại skill này. Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả.

Mục «Cần Leader SEO quyết»: phạm vi sàng lọc, cỡ mẫu, đề xuất sửa tiêu chuẩn, hạn sửa; mỗi điểm kèm phương án agent đã chọn.
