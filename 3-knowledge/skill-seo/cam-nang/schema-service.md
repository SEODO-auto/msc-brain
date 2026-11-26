# Schema Service

Danh mục: Schema

Định danh dịch vụ phi vật thể, nhà cung cấp, thông tin thương mại và tín hiệu uy tín.

## Mở đầu

**Mục đích:** Dùng để định danh một **dịch vụ phi vật thể** (intangible) mà doanh nghiệp của bạn cung cấp và bán.



Schema Service trả lời câu hỏi: "Công ty của bạn (Organization) và chuyên gia của bạn (Person) có *thực sự* cung cấp dịch vụ liên quan đến chuyên môn của họ không?". Nó liên kết trực tiếp chuyên môn (Expertise) với một sản phẩm thương mại cụ thể.

Schema Service nên được đặt trên **trang chi tiết của dịch vụ đó** (Service Page), không phải trang chủ.

**Vị trí đặt:** Đặt trên trang /dich-vu/thiet-ke-noi-that-chung-cu.

**Cách dùng:** Khai báo một Schema Service đầy đủ thông tin cho *chỉ dịch vụ đó*.

**Kết nối "Vàng" (E-E-A-T):**

1.  Dùng thuộc tính **provider** **(Nhà cung cấp)** để trỏ @id về Schema Organization (hoặc LocalBusiness) của bạn.
2.  Dùng thuộc tính **aggregateRating** và **review** *bên trong* Schema Service để hiển thị các đánh giá của khách hàng *cho chính dịch vụ này*.

## 1. Thông tin cần có ban đầu (Chi tiết nhất)

Để xây dựng một Schema Service hoàn chỉnh, bạn cần chuẩn bị các thông tin sau:

### Nhóm 1: Định danh Cốt lõi (Dịch vụ này là gì?)

1.  **@type**: Service

      - (Hoặc các loại cụ thể hơn nếu có, như FinancialService, MovingService... Nhưng Service là đủ phổ biến và an toàn).
2.  **@id**: (Rất quan trọng) URL duy nhất của trang dịch vụ, thêm /#service vào cuối.

      - *Ví dụ:* https://tenmienban.vn/dich-vu/ten-dich-vu/#service
3.  **name**: Tên của dịch vụ.

      - *Ví dụ:* "Dịch vụ Thiết kế Nội thất Chung cư Cao cấp", "Dịch vụ SEO Tổng thể".
4.  **description**: Mô tả ngắn gọn (1-2 câu) về dịch vụ, lợi ích chính.
5.  **serviceType**: Tên gọi chung của loại hình dịch vụ (giúp phân loại).

      - *Ví dụ:* "Thiết kế Nội thất", "Search Engine Optimization".
6.  **image**: URL của hình ảnh đại diện/minh họa cho dịch vụ.

### Nhóm 2: Nhà cung cấp (Ai cung cấp? - Liên kết E-E-A-T)

1.  **provider**: (Quan trọng nhất) Liên kết đến thực thể cung cấp dịch vụ.

      - Phải dùng @id của Organization (trang chủ) hoặc LocalBusiness (chi nhánh).
      - *Ví dụ:* "provider": {"@id": "https://tenmienban.vn/#organization"}

### Nhóm 3: Thông tin Thương mại & Phạm vi

1.  **offers**: (Quan trọng cho chuyển đổi) Khai báo giá. Dùng Schema Offer lồng vào.

      - price: Giá (nếu có giá cố định).
      - priceCurrency: "VND".
      - priceSpecification: Dùng nếu giá phức tạp (ví dụ: "Tính theo m2", "Giá từ...").
      - *Ví dụ:* "offers": {"@type": "Offer", "priceCurrency": "VND"} (Bạn có thể không cần khai báo giá cụ thể nếu đó là giá tùy chỉnh, nhưng vẫn nên có Offer để xác nhận đây là dịch vụ có bán).
2.  **areaServed**: (Rất quan trọng cho Local SEO) Dịch vụ này được cung cấp ở đâu?

      - Khai báo các tỉnh/thành phố hoặc quốc gia bạn phục vụ.
      - *Ví dụ:* "areaServed": [{"@type": "City", "name": "Hà Nội"}, {"@type": "City", "name": "Thành phố Hồ Chí Minh"}]
      - *Hoặc:* "areaServed": {"@type": "Country", "name": "Việt Nam"}

### Nhóm 4: Bằng chứng Uy tín (Trust Signals)

1.  **aggregateRating**: (Uy tín mạnh) Tổng hợp đánh giá *cho dịch vụ này*.

      - Lưu ý: Phải là **dữ liệu thật**, lấy từ hệ thống review trên trang hoặc từ nguồn thứ ba (Clutch, G2...) và **phải được hiển thị công khai** trên trang.
      - *Ví dụ:* "aggregateRating": {"@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "87"}
2.  **review**: Lồng các Schema Review cụ thể từ khách hàng đã sử dụng *dịch vụ này* (nếu bạn có hệ thống review tại chỗ).

      - *Ví dụ: review từ chị Hoa, CMO của Bosch: “......”*
3.  **award**: Nếu *dịch vụ này* (hoặc các dự án sử dụng dịch vụ này) đã thắng giải thưởng.

      - *Ví dụ:* "award": "Dịch vụ SEO tốt nhất 2024 - Top Agency Award"
4.  **serviceOutput**: (Làm rõ kết quả) Kết quả/sản phẩm đầu ra của dịch vụ là gì?

      - *Ví dụ:* "serviceOutput": {"@type": "Thing", "name": "Bản vẽ 3D Phối cảnh"} hoặc "serviceOutput": {"@type": "Report", "name": "Báo cáo Kiểm toán SEO (Audit Report)"}.
