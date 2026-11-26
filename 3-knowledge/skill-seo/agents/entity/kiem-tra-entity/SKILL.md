---
name: kiem-tra-entity
description: Search tên brand và tên bác sĩ, chuyên gia đứng tên trên Google, đếm số trang có kết quả đã xác thực (ngưỡng ít nhất 4–5 trang), ghi dấu hiệu Google tự hiển thị và gom bằng chứng 4 điều kiện Entity để nộp Leader SEO. Dùng khi đã có đầu ra của schema, nap-trang-thuc-the, google-business-profile, brand-social, author-social.
---

# Kiểm tra Entity

**Agent MSC:** Entity · **Luồng:** 08 · Local SEO (sau khi xong phần Entity, chạy lại sau mỗi lần bù) · **Người duyệt:** Leader SEO · **Gốc:** SEODO 06-entity/kiem-tra-entity · **Nguồn:** Hướng dẫn Offpage, mục 2.2 Verify · EEAT Entity, mục B5 · Tiêu chuẩn Entity, mục B5
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Tham khảo:** [Thiết lập thông tin doanh nghiệp (Google Search Central)](https://developers.google.com/search/docs/appearance/establish-business-details) · [Tên site trên Google Search](https://developers.google.com/search/docs/appearance/site-names) · [Báo cáo Manual actions](https://support.google.com/webmasters/answer/9044175)

## Khi nào dùng

- Khi đã có đầu ra của `schema`, `nap-trang-thuc-the`, `google-business-profile`, `brand-social`, `author-social` và phần website đã lên trang.
- Chạy lại sau mỗi lần bù phần còn thiếu. Sau khi sửa trên website, chờ Google thu thập lại rồi mới chấm.
- Không dùng để chấm lại đủ 8 nhóm tiêu chuẩn: skill `audit-entity`.

## Đầu vào

- NAP ở Hồ sơ dự án và danh sách bác sĩ, chuyên gia đứng tên (Knowledge, có giấy đồng ý nêu tên).
- Đầu ra của `schema`, `nap-trang-thuc-the`, `google-business-profile`, `brand-social`, `author-social`.
- Công cụ tìm kiếm Google; số GSC ở Nexus, quyền xem Search Console cho báo cáo Nexus chưa có.

Thiếu đầu ra của skill nào ở trên thì vẫn search và chấm các điều kiện còn lại; điều kiện thiếu ghi «chưa có», nêu thiếu gì và skill nào làm. Không đoán, không tự điền. Chỉ dừng khi chưa có tên thương hiệu chuẩn ở Hồ sơ dự án để search.

## Cách làm

1. Search đúng tên thương hiệu (I.1). Ghi bốn dấu hiệu 5.6a → 5.6d của `../../../tieu-chuan/entity.md` (phần kiểm thêm, dòng 5.6g): có Business Profile hoặc knowledge panel không, panel có nút nhận quyền không, tên site, favicon, logo đúng không; chụp màn hình. Sau đó đi từng trang kết quả; ghi mỗi kết quả: trang số mấy, URL, loại (website, social, vệ tinh, báo chí, map).
2. Đánh «đã xác thực» khi kết quả nói về đúng MSC và đối chiếu được với website, GBP hoặc sổ Brand Social. Kết quả của đơn vị trùng tên hoặc hồ sơ lệch NAP thì không tính, ghi riêng, vì đó là dấu hiệu Google đang lẫn thực thể.
3. Đếm số trang Google có kết quả đã xác thực. Làm lại y như vậy với tên từng bác sĩ, chuyên gia đứng tên, đối chiếu bằng sổ Author Social và trang hồ sơ tác giả.
4. Ngưỡng nguồn ghi «ít nhất 4–5 trang» (dòng 5.6, số cứng). Từ 5 trang: tự chấm đạt. Đúng 4 trang: ghi rõ con số, đưa vào «Cần Leader SEO quyết». Dưới 4 trang: không đạt. Bốn dấu hiệu 5.6a → 5.6d ghi ở bảng riêng, không đổi kết luận này. Ghi kèm một dòng «Cảnh báo»: Google không có tài liệu coi số trang kết quả là dấu hiệu thực thể.
5. Điều kiện tìm kiếm (thiết bị, vị trí, trạng thái đăng nhập): nguồn chưa quy định. Agent chọn điều kiện hợp lý, ghi điều kiện, ngày giờ, chụp màn hình từng trang để người khác lặp lại được.
6. Tên bác sĩ trùng tên phổ biến: search thêm [tên + tên brand], ghi cả hai kết quả. Agent chọn truy vấn khớp thực thể hơn để chấm, ghi lý do, đưa vào «Cần Leader SEO quyết».
7. Gom bằng chứng 4 điều kiện Entity:
   - Schema không lỗi: 0 lỗi theo VIII.8, kiểm bằng lớp 1 → 3 của «VIII.8. Bốn lớp kiểm» trên URL thật; ghi tách lỗi nghiêm trọng và cảnh báo. Organization và LocalBusiness không có báo cáo riêng: ghi «không có báo cáo».
   - NAP nhất quán: bảng đối chiếu 4 vị trí sau khi đã sửa trên website; số dòng Lệch trong GBP và hai sổ social.
   - GBP đã xác minh: ảnh chụp trạng thái hồ sơ, không còn nút «Get verified», không có thông báo hạn chế đánh giá.
   - Bộ Brand và Author Social đồng bộ: số lượng thật so với mốc 200 và 100; liên kết chéo Author về Brand.
8. Ghi chỉ số B5.1 từ Nexus; chưa đủ 28 ngày dữ liệu hoặc chưa có thì ghi «chưa có trong Nexus».
9. Điều kiện chưa đạt: ghi skill nguồn, việc còn thiếu và kế hoạch bù đề xuất. Thông tin sai trong knowledge panel: soạn nội dung báo qua nút Feedback; Team SEO gửi sau khi Leader SEO duyệt, khi trang đã được thu thập lại ít nhất một tuần.
10. Bảng là tự chấm kèm bằng chứng; kết luận cuối thuộc Leader SEO.

Chỗ lệch nguồn: `eeat-entity.md` mục B5 thêm ngưỡng search brand > 50 lượt/tháng; Quy trình chỉ dùng ngưỡng 4–5 trang. Theo Quy trình; B5.1 chỉ ghi để theo dõi. Google không có tài liệu cho hai ngưỡng này: ghi ở dòng «Cảnh báo», không đổi kết luận (luật 11 của `KHUON-SKILL.md`).

## Tiêu chuẩn đầu ra

- [ ] Tên brand: kết quả đã xác thực xuất hiện ở ít nhất 4–5 trang Google, có ảnh chụp từng trang.
- [ ] Tên từng bác sĩ, chuyên gia đứng tên: kết quả đã xác thực xuất hiện ở ít nhất 4–5 trang Google, có ảnh chụp từng trang.
- [ ] Kiểm thêm, chấm riêng: bốn dấu hiệu 5.6a → 5.6d có trạng thái kèm ảnh chụp hoặc số từ Search Console; Manual actions không có «Structured data issue», «Unnatural links to your site».
- [ ] Mỗi kết quả tính «đã xác thực» có URL và nguồn đối chiếu.
- [ ] Đủ bằng chứng cho 4 điều kiện: Schema không lỗi · NAP nhất quán · GBP đã xác minh · bộ Brand và Author Social đồng bộ.
- [ ] Số liệu lấy từ công cụ hoặc Nexus; có ghi điều kiện tìm kiếm và ngày giờ.
- [ ] Mỗi điều kiện chưa đạt có skill nguồn và việc còn thiếu.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Kết quả bước trên MSC Workflow, biên bản «Kiểm tra Entity» gồm: bảng search (Truy vấn · Trang · URL · Loại · Đã xác thực) kèm số trang so với ngưỡng 4–5; bảng «Dấu hiệu Google tự hiển thị» (Dấu hiệu · Có/Không · Ảnh chụp); dòng «Cảnh báo» theo nguồn ngoài; bảng 4 điều kiện (Điều kiện · Tự chấm · Bằng chứng · Skill nguồn); chỉ số B5.1; ảnh chụp; kế hoạch bù đề xuất.

Nộp Leader SEO.

Bước kế tiếp: điều kiện còn thiếu thì bù ở đúng skill (`schema`, `nap-trang-thuc-the`, `google-business-profile`, `brand-social`, `author-social`), rồi chạy lại skill này; sau đó chuyển sang nhịp `audit-entity`. Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả.

Mục «Cần Leader SEO quyết»: kết quả đúng 4 trang, truy vấn chọn cho tên trùng, nội dung báo Feedback knowledge panel; mỗi điểm kèm phương án agent đã chọn.
