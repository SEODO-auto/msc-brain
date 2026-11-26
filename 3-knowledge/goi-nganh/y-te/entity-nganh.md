# Entity ngành

> Trích từ [goi-nganh.md](goi-nganh.md) (bản nền 26/11/2026, căn cứ [nghien-cuu-2026-11.md](nghien-cuu-2026-11.md)). Lệch luật riêng MSC ở La bàn thì theo La bàn.

### 7. Entity và hiển thị địa phương (google-business-profile, brand-social)

Google Business Profile:

- Mỗi cơ sở, chi nhánh, điểm lấy mẫu có địa chỉ tiếp khách là một hồ sơ. Tên hồ sơ đúng tên trên biển hiệu và giấy phép, không thêm dịch vụ, địa danh, giờ mở cửa.
- Khoa, trung tâm trong bệnh viện có lối tiếp khách và giờ riêng có thể có hồ sơ riêng, với tên và danh mục khác hồ sơ chính.
- Bác sĩ, nha sĩ là người hành nghề cá nhân có thể có hồ sơ riêng nếu tiếp người bệnh trực tiếp tại địa điểm đó. Mỗi người một hồ sơ. Tên hồ sơ chỉ gồm tên người hành nghề.
- Danh mục: chọn ít, cụ thể nhất theo loại cơ sở (bệnh viện, phòng khám đa khoa, phòng khám chuyên khoa theo đúng chuyên khoa, nha khoa, phòng xét nghiệm, nhà thuốc, cửa hàng thiết bị y tế). Tên danh mục chính xác lấy trên giao diện Google Business Profile lúc làm, gói ngành chưa quan sát được (mục 11).
- Thông tin đáng điền đầy đủ cho ngành: giờ khám theo ngày, giờ nghỉ lễ, giờ cấp cứu nếu có; số điện thoại đặt lịch; liên kết đặt lịch; danh sách dịch vụ khớp phạm vi chuyên môn; ảnh thật mặt tiền, quầy tiếp đón, phòng khám; lối vào cho xe lăn, chỗ đỗ xe; ngôn ngữ phục vụ.
- Mô tả và bài đăng trên hồ sơ cũng chịu các giới hạn ở mục 6.
- Trả lời đánh giá không nhắc tới bệnh, kết quả khám của người viết đánh giá.

Nền tảng đánh giá và hồ sơ của ngành:

- Nền tảng đặt khám và cổng sức khoẻ có trang hồ sơ cơ sở, hồ sơ bác sĩ. Các trang này đang xuất hiện ở từ khoá địa phương và từ khoá thương hiệu. Lập và giữ thông tin (tên, địa chỉ, điện thoại, giờ khám, chuyên khoa) khớp với website.
- Trang xếp hạng top và bài top của nền tảng đặt khám chiếm từ khoá «uy tín + tỉnh».
- Diễn đàn và nhóm cộng đồng là nơi người mua hỏi review. Chỉ theo dõi và trả lời bằng danh nghĩa thật của cơ sở.
- Kênh mạng xã hội theo `tieu-chuan/entity.md`. Kênh video của bác sĩ đứng tên giúp gắn người hành nghề với cơ sở.

Schema hợp ngành (chọn loại, thuộc tính, cách kiểm theo `tieu-chuan/entity.md`):

- Cơ sở: loại con cụ thể của LocalBusiness hoặc Organization cho y tế (Hospital, MedicalClinic, MedicalBusiness, MedicalOrganization và loại con theo chuyên khoa), có địa chỉ, toạ độ, giờ mở cửa, điện thoại. Khoa, bộ phận con dùng `department`.
- Trang nội dung y khoa: MedicalWebPage hoặc Article có tác giả là Person, có người rà soát và ngày rà soát.
- Trang bệnh: MedicalCondition. Trang dịch vụ, gói: Service kèm Offer.
- Trang bác sĩ: Person gắn với cơ sở.
- Sản phẩm thiết bị và hàng không phải thuốc: Product, Offer.
- FAQ rich result đã ngừng hiển thị trên Google từ tháng 5/2026. Khối hỏi đáp vẫn có ích cho người đọc, không kỳ vọng rich result.
- Không đánh dấu review do cơ sở tự viết về chính mình để lấy sao.

Căn cứ: nghien-cuu-2026-11.md mục 3, 6.9, 7.2, 7.3. Hướng dẫn trình bày doanh nghiệp trên Google: https://support.google.com/business/answer/3038177?hl=vi . LocalBusiness structured data: https://developers.google.com/search/docs/appearance/structured-data/local-business

## Riêng MSC

- Schema: MedicalClinic cho phòng khám, Physician cho từng bác sĩ (agent Entity).
- NAP và trang thực thể: chờ MSC chốt hotline, giờ làm việc, giấy phép (xem C-CT-11 Sổ quyết định).
- Hồ sơ bác sĩ: [3-knowledge/tai-lieu/bac-si.md](../../tai-lieu/bac-si.md).

<!-- Nạp 26/11/2026 từ goi-nganh.md -->
