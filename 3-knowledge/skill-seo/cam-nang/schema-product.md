# Schema Product

Danh mục: Schema

Mô tả sản phẩm, mã định danh, thông tin thương mại bắt buộc cho rich snippet.

## Mở đầu

Dùng để mô tả một **sản phẩm/hàng hóa cụ thể** được bán. Đây là một *vật thể hữu hình* (cái bàn, cái áo) hoặc *phi vật thể có thể bán* (phần mềm, e-book).



**Khác với** **Service** **(Dịch vụ):** Đây là điểm khác biệt lớn nhất. Product là một *món hàng* bạn nhận được (cái bàn). Service là một *hoạt động/công việc* ai đó làm cho bạn (dịch vụ thiết kế, dịch vụ dọn dẹp).

## 1. Cách sử dụng

Chiến lược sử dụng Schema Product rất rõ ràng:

  - **Vị trí đặt:** **Chỉ đặt trên trang chi tiết của sản phẩm đó**.
  - **Tránh đặt:**

      - Không đặt trên trang chủ.
      - Không đặt trên trang danh mục (Category Page) - trừ khi bạn dùng Schema ItemList để liệt kê nhiều sản phẩm, nhưng Schema Product đầy đủ phải ở trang chi tiết.

**Cách kết nối Entity (Cực kỳ quan trọng):**

1.  **Kết nối với** **Organization** **(Công ty):**

      - Dùng thuộc tính **brand** hoặc **manufacturer** (nhà sản xuất) trong Schema Product.
      - Trỏ @id của chúng về @id của Organization (công ty mẹ) của bạn.
      - *Ý nghĩa:* "Sản phẩm này là của thương hiệu/nhà sản xuất uy tín này."
2.  **Kết nối với Bằng chứng Uy tín (Review):**

      - Lồng (nest) các Schema **aggregateRating** và **review** *vào bên trong* Schema Product.
      - *Ý nghĩa:* "Các đánh giá này là *cho chính sản phẩm này*, không phải cho công ty hay bài viết."

## 2. Thông tin cần có ban đầu (Chi tiết nhất)

Để xây dựng một Schema Product hoàn chỉnh để vừa có Rich Snippet, vừa tối ưu E-A-T, bạn cần:

### Nhóm 1: Định danh Cốt lõi (Sản phẩm này là gì?)

1.  **@type**: Product
2.  **@id**: (Rất quan trọng) URL duy nhất của trang sản phẩm, thêm /#product vào cuối.
3.  **name**: Tên đầy đủ, rõ ràng của sản phẩm.
4.  **image**: URL của (các) hình ảnh sản phẩm. (Nên cung cấp nhiều ảnh chất lượng cao).
5.  **description**: Đoạn mô tả chi tiết về sản phẩm.

### Nhóm 2: Mã định danh Sản phẩm (E-A-T & Trust)

Đây là các thông tin **cực kỳ mạnh** để AI của Google xác định *chính xác* sản phẩm của bạn là gì và so sánh nó với các người bán khác.

1.  **sku**: (Stock Keeping Unit) Mã quản lý nội bộ của bạn cho sản phẩm này.
2.  **gtin** **(hoặc** **gtin13****,** **gtin8****)**: (Mạnh nhất) Mã Vạch (Barcode) toàn cầu của sản phẩm (như EAN, UPC).
3.  **mpn**: (Manufacturer Part Number) Mã sản phẩm của nhà sản xuất.

      - *Nếu bạn có* *gtin* *hoặc* *mpn**, độ tin cậy của sản phẩm tăng lên rất cao.*

### Nhóm 3: Thông tin Thương mại (Bắt buộc cho Rich Snippet)

Phần này phải được lồng trong thuộc tính offers.

1.  **offers**: (Bắt buộc) Dùng Schema Offer lồng vào.

      - **price**: Giá bán.
      - **priceCurrency**: Đơn vị tiền tệ (ví dụ: "VND").
      - **availability**: (Rất quan trọng) Tình trạng hàng.

          - https://schema.org/InStock (Còn hàng)
          - https://schema.org/OutOfStock (Hết hàng)
          - https://schema.org/PreOrder (Đặt trước)
      - **priceValidUntil**: (Nên có) Ngày hết hạn của giá (nếu là khuyến mãi).
      - **url**: URL của trang sản phẩm (có thể lặp lại).

### Nhóm 4: Bằng chứng Uy tín & E-A-T

1.  **brand** **/** **manufacturer**: (Liên kết E-A-T)

      - Liên kết đến @id của Organization (công ty bạn hoặc hãng sản xuất).
      - *Ví dụ:* "brand": {"@id": "https://tenmienban.vn/#organization"}
2.  **aggregateRating**: (Bằng chứng Trust)

      - Lồng AggregateRating vào *bên trong* Product.
      - Phải là **dữ liệu thật** từ đánh giá của người dùng và **hiển thị công khai** trên trang.
      - ratingValue: Điểm trung bình (ví dụ: "4.8").
      - reviewCount: Tổng số lượt đánh giá (ví dụ: "120").
3.  **review**: (Bằng chứng Trust)

      - Lồng một danh sách các Schema Review cụ thể *vào bên trong* Product.
      - Mỗi Review cần có: author (tên người đánh giá), datePublished (ngày họ viết), reviewBody (nội dung review), reviewRating (điểm họ cho).
