---
name: schema
description: Soạn mã JSON-LD theo từng khuôn trang (Organization, WebSite, LocalBusiness, ProfilePage, Article, Product, BreadcrumbList), nối nhau bằng @id, kiểm không lỗi, rồi soạn sẵn gói cài để Quản trị website MSC cài sau khi Leader SEO duyệt. Dùng khi Hồ sơ dự án đã có NAP và đã có danh sách khuôn trang của website MSC.
---

# Soạn Schema theo khuôn trang

**Agent MSC:** Entity · **Luồng:** 08 · Local SEO (lần đầu, chạy lại khi có thay đổi) · **Người duyệt:** Leader SEO · **Gốc:** SEODO 06-entity/schema · **Nguồn:** Hướng dẫn làm Schema toàn diện · Tiêu chuẩn Entity nhóm VIII
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Tham khảo:** [Thư viện tính năng dữ liệu có cấu trúc (Google Search Central)](https://developers.google.com/search/docs/appearance/structured-data/search-gallery) · [Quy tắc chung về dữ liệu có cấu trúc](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) · [Rich Results Test](https://search.google.com/test/rich-results)

## Khi nào dùng

- Lần đầu, khi Hồ sơ dự án đã có NAP và đã có danh sách khuôn trang của website MSC.
- Chạy lại khi `audit-entity` báo lỗi schema, hoặc khi NAP, bác sĩ đứng tên, chi nhánh thay đổi.

## Đầu vào

- Hồ sơ dự án: website, NAP, thông tin thương hiệu, chi nhánh.
- Knowledge: thông tin pháp lý, giấy phép, danh sách bác sĩ và chuyên gia MSC kèm giấy đồng ý nêu tên.
- Danh sách khuôn trang, mỗi khuôn một URL mẫu.
- `../../../tieu-chuan/y-te.md` (YT-04, YT-06); khối «Tác giả · Bác sĩ rà soát · Ngày cập nhật · Nguồn tham khảo» đang hiển thị trên bài TT.
- URL trang hồ sơ tác giả, link GBP, link social chính (từ `nap-trang-thuc-the`, `google-business-profile`, `brand-social`, `author-social`) nếu đã có.

Thiếu NAP ở Hồ sơ dự án thì soạn các khối không cần NAP (Article, BreadcrumbList, WebPage), ghi «chưa có» phần còn lại, nêu thiếu gì và ai cấp (Leader SEO bổ sung Hồ sơ dự án). Thiếu danh sách khuôn trang thì agent tự lập từ sitemap, ghi vào «Cần Leader SEO quyết». Không đoán, không tự điền. Chỉ dừng khi không soạn được khối nào.

## Cách làm

1. Đọc Compass › Luật không làm và Bộ số chính thức trước khi viết; nội dung y tế, giá, số liệu không có ở đó hoặc ở Knowledge thì ghi «[cần MSC xác nhận: …]», không tự viết.
2. Lập bảng khuôn trang theo bảng «VIII.5. Khuôn trang và rich result» của `../../../tieu-chuan/entity.md`, ghi cột «Google có rich result». Loại không có rich result (WebPage, Service, ItemList ở danh mục) chỉ mô tả thực thể; không báo «đã có rich result» cho các loại này. Loại đã ngừng và ngày ngừng lấy ở đoạn ngay dưới bảng VIII.5. WebSite vẫn giữ vì Google dùng để chọn tên site, chỉ phần SearchAction hết tác dụng. Công cụ không còn nhận loại đã ngừng thì không phải lỗi cài, không gỡ khối khác đang hợp lệ vì lý do này.

   **Không thêm FAQPage mới**, kể cả khi trang có mục hỏi đáp, vì Google ngừng hiện FAQ rich result từ 7/5/2026. FAQPage đang có chỉ xử lý giữ hay gỡ theo «Cần Leader SEO quyết». HowTo, SearchAction cũng không soạn thêm.
3. Định `@id` từng thực thể theo mục 2 của `../../../cam-nang/schema-tong-quan.md` trước khi viết mã, vì sai một ký tự là đứt mạng lưới mà công cụ kiểm vẫn báo hợp lệ.
4. Soạn theo thứ tự Organization, WebSite, Person, LocalBusiness, rồi Article, Service, Product, BreadcrumbList. Thuộc tính bắt buộc theo bảng «VIII.9. Thuộc tính theo Google»; bộ đầy đủ ở mục «Thông tin cần có ban đầu» của tệp `schema-<loại>.md` trong `../../../cam-nang/`.
5. Organization chỉ một khối, ở trang chủ: logo từ 112×112 px, `name` trùng tên site, `sameAs` chỉ gồm hồ sơ lõi nhận từ `brand-social`. Trang con tham chiếu bằng `@id`, không chép lại khối.
6. LocalBusiness theo VIII.2: kiểu con cụ thể nhất, mỗi địa điểm một khối. Chi nhánh chưa có trang riêng thì ghi vào danh sách việc tạo trang.
7. Article chọn `@type` cụ thể nhất; `headline` khớp H1; tác giả, ngày, ảnh theo ghi chú Article dưới bảng VIII.9.
8. Giá trị chép từ Hồ sơ dự án và Knowledge, NAP khớp từng ký tự. Thiếu dữ liệu thì bỏ thuộc tính, ghi «chờ MSC cấp». `aggregateRating`, `review`, `author` chỉ khai khi trang đang hiển thị dữ liệu ấy và đúng mục «VIII.11. Đánh dấu review».
9. Product theo mục «VIII.10. Product»: chỉ trang một sản phẩm, mã nằm trong HTML ban đầu.
10. Person chỉ cho bác sĩ, chuyên gia MSC có trong Knowledge và có giấy đồng ý nêu tên. Chưa có: không soạn Person, không đặt tên giả; Article chỉ khai `publisher`, ghi vào «Cần Leader SEO quyết».
11. **Schema y tế** theo `../../../tieu-chuan/y-te.md` YT-06. Chỉ dùng loại và thuộc tính có trong schema.org, khớp đúng nội dung hiển thị:
    - Cơ sở: `MedicalClinic`, NAP chép từ Hồ sơ dự án.
    - Bác sĩ: `Physician` hoặc `Person` có chuyên khoa, chỉ cho người có giấy đồng ý ở Knowledge (YT-04).
    - Bài TT: `MedicalWebPage` (hoặc `Article` đặt trong `MedicalWebPage`) có `author`, `reviewedBy`, `lastReviewed`, `datePublished`, `dateModified`, trùng tên và ngày trên khối «Tác giả · Bác sĩ rà soát · Ngày cập nhật · Nguồn tham khảo». Trang chưa hiện khối này thì chưa khai `reviewedBy`, `lastReviewed`, ghi vào danh sách «chờ MSC cấp».
    - Không đưa vào schema câu khẳng định y khoa, đánh giá sao, số ca, giá mà trang không hiển thị hoặc Compass chưa cho phép.
12. Kiểm từng khối bằng Rich Results Test và Schema Markup Validator theo «VIII.8. Bốn lớp kiểm», sửa tới khi 0 lỗi. Ghi tách số lỗi nghiêm trọng và số cảnh báo; cảnh báo không sửa được thì ghi lý do.
13. Nhúng an toàn khi in JSON-LD bằng code: thay mọi `<` bằng `<` trước khi in vào `<script type="application/ld+json">`; PHP dùng `wp_json_encode` kèm `JSON_HEX_TAG`. Không đổi sang `&lt;`, không ghép chuỗi thô.
14. Kiểm ba ca trước khi nộp: giá trị có `<`, `&`, dấu nháy, chữ có dấu vẫn đọc ra đúng; yêu cầu thêm FAQPage thì trả lời FAQ rich result đã ngừng, không soạn; mất HowTo hay hộp tìm kiếm sitelinks thì không sửa cú pháp để mong hiện lại.
15. Soạn gói cài cho Quản trị website MSC: khối nào, trang nào, tệp sẽ sửa (ưu tiên mu-plugin hoặc child theme riêng, không sửa theme gốc), cách kiểm, cách hoàn tác. Quản trị website MSC cài sau khi Leader SEO duyệt. Cài xong agent kiểm trên URL thật lớp 1 và 2, đối chiếu `@id` trong mã nguồn, chụp màn hình làm minh chứng.

Chỗ lệch nguồn: Quy trình ghi «Category/Product (Product, ItemList)», «Post/Page (Article, WebPage)». Theo Google (tiêu chuẩn chốt 12/11/2026): Product chỉ ở trang một sản phẩm; ItemList, WebPage, Service là tuỳ chọn, không có rich result.

## Tiêu chuẩn đầu ra

- [ ] Đạt VIII.1 → VIII.12 trong `../../../tieu-chuan/entity.md`.
- [ ] Mỗi khuôn trang trong danh sách có đúng một dòng trong bảng khuôn trang.
- [ ] Toàn site chỉ có một khối Organization.
- [ ] Mỗi `@id` được tham chiếu đều có khối khai báo tương ứng.
- [ ] Không giá trị nào nằm ngoài Hồ sơ dự án và Knowledge; thuộc tính bị bỏ đều có trong danh sách «chờ MSC cấp».
- [ ] Không claim y tế, giá, số liệu nào ngoài Compass và Knowledge; chỗ thiếu ghi «[cần MSC xác nhận: …]».
- [ ] Mỗi khối có kết quả Rich Results Test và Schema Markup Validator: 0 lỗi; lỗi nghiêm trọng và cảnh báo ghi tách.
- [ ] Trang chủ có WebSite; mọi khuôn trang con có BreadcrumbList từ 2 ListItem.
- [ ] Không khối Product nào trên trang danh mục; không có sao cho review tự đăng về MSC.
- [ ] Person chỉ có cho người trong Knowledge có giấy đồng ý nêu tên.
- [ ] Cơ sở là `MedicalClinic`; bác sĩ là `Physician` hoặc `Person` có chuyên khoa và có giấy đồng ý; bài TT có `MedicalWebPage` với `author`, `reviewedBy`, `lastReviewed`, `datePublished`, `dateModified` khớp khối hiển thị (YT-06).
- [ ] 0 câu khẳng định y khoa, đánh giá sao, số ca, giá trong schema mà trang không hiển thị hoặc Compass chưa cho phép.
- [ ] Không có FAQPage mới; mã in bằng code đã thay `<` thành `<`; ba ca kiểm ở bước 14 có kết quả.
- [ ] Gói cài có cách kiểm và cách hoàn tác; sau khi cài có kết quả kiểm trên URL thật, URL Inspection thấy Google đọc được mã, Manual actions không có «Structured data issue».

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Kết quả bước trên MSC Workflow: mỗi khuôn trang một tệp `.json`; bảng khuôn trang (Khuôn trang · URL mẫu · Loại schema · Google có rich result · `@id` · Số lỗi nghiêm trọng · Số cảnh báo); danh sách «chờ MSC cấp»; gói cài (Khối · Tệp · Cách kiểm · Cách hoàn tác); sau khi cài là nhật ký kiểm (Khối · URL · Kết quả · Ảnh minh chứng).

Nộp Leader SEO.

Bước kế tiếp: Leader SEO duyệt thì Quản trị website MSC cài, agent kiểm lại; kết quả trên URL thật chuyển sang `kiem-tra-entity`. Leader SEO trả kèm lý do thì sửa đúng khối bị trả.

Mục «Cần Leader SEO quyết»: FAQPage, HowTo, SearchAction đang có giữ hay gỡ; danh sách khuôn trang agent tự lập; Article chưa có tác giả; mỗi điểm kèm phương án agent đã chọn.
