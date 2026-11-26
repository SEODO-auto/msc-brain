# Schema Local Business

Danh mục: Schema

Khi nào dùng LocalBusiness, thông tin cần có và cách nối về Organization.

## Mở đầu

- Nếu doanh nghiệp chỉ có 1 địa điểm hoặc làm online 100%, chỉ sử dụng Schema Organization Cho trên trang chủ
  - Dành cho doanh nghiệp có NHIỀU chi nhánh:



**Trên Trang chủ:** Đặt Schema Organization (công ty mẹ) để định danh toàn bộ thương hiệu (Tập đoàn, Tổng công ty...).

**Schema Local Business sẽ được đặt trên từng Trang Chi nhánh:** (ví dụ: .../chi-nhanh-ha-noi, .../chi-nhanh-da-nang)

  - Đặt một Schema LocalBusiness **riêng biệt** cho từng trang local
  - Schema này phải chứa thông tin (địa chỉ, SĐT, giờ mở cửa, mã số thuế) **của riêng chi nhánh đó**.
  - **Kết nối Uy tín (Quan trọng):** Dùng thuộc tính parentOrganization trong Schema LocalBusiness của chi nhánh để trỏ về @id của Schema Organization trên trang chủ. (Như đã nói ở phần trước, điều này chứng minh chi nhánh là "chính chủ").

## Thông tin cần có ban đầu

Để xây dựng một Schema LocalBusiness hoàn chỉnh và uy tín, bạn cần chuẩn bị các thông tin sau (đặc biệt là phải **khớp 100%** với hồ sơ Google Business Profile - GBP - của bạn):

1.  **Loại hình kinh doanh cụ thể (****@type****):**

      - Bạn là InteriorDesigner (Thiết kế nội thất), Restaurant (Nhà hàng), HomeGoodsStore (Cửa hàng nội thất), RealEstateAgent (Môi giới BĐS), hay ProfessionalService (Dịch vụ chuyên nghiệp)? Hãy chọn loại cụ thể nhất.
2.  **Tên chi nhánh (****name****):**

      - Ví dụ: "Nội thất An Cư - Chi nhánh Hà Nội". (Phải khớp với tên trên GBP).
3.  **Địa chỉ vật lý chi tiết (****address****):**

      - Bao gồm: streetAddress (Số nhà, đường), addressLocality (Quận/Huyện), addressRegion (Tỉnh/Thành phố), postalCode, addressCountry.
4.  **Số điện thoại chi nhánh (****telephone****):**

      - Số điện thoại được đăng ký cho chi nhánh đó (phải khớp GBP).
5.  **Giờ mở cửa (****openingHours****):**

      - Lịch chi tiết cho 7 ngày trong tuần, bao gồm cả ngày nghỉ. (Ví dụ: Mo-Fr 08:30-18:00, Sa 09:00-17:00, Su Closed).
6.  **Tọa độ GPS (****geo****):**

      - Kinh độ (longitude) và Vĩ độ (latitude) chính xác của địa điểm. (Có thể lấy từ Google Maps).
7.  **Link Google Maps (****hasMap****):**

      - URL Google Maps *của chính chi nhánh đó*.
8.  **Thông tin đánh giá của chi nhánh (****aggregateRating****):**

      - Điểm trung bình (ví dụ: 4.9) và Tổng số lượt đánh giá (ví dụ: 185) lấy từ GBP của chi nhánh.
9.  **(Nếu là chi nhánh) Định danh Công ty mẹ (****parentOrganization****):**

      - @id của Schema Organization trên trang chủ (ví dụ: https://tenmienban.com/#organization).
10. **(Nâng cao) Mã số thuế chi nhánh (****vatID****):**

      - Nếu chi nhánh của bạn có mã số thuế hoặc mã định danh chi nhánh riêng.
