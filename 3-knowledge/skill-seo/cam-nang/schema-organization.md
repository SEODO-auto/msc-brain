# Schema Organization

Danh mục: Schema

Mục đích, vị trí đặt và bộ thuộc tính đầy đủ của Schema Organization.

## 1. Mục đích & Vị trí sử dụng

- **Mục đích:** 

<!-- end list -->

  - Khai báo với Google (và các AI khác) rằng: "Website này thuộc sở hữu của một tổ chức/công ty. Đây là tất cả thông tin chính thức và bằng chứng xác thực về chúng tôi."
  - Dành cho website bán sản phẩm/dịch vụ cho khách hàng trên nhiều tỉnh thành, không cố định bất kì 1 hay 2 tỉnh thành nào (Nếu cố định local, hãy sử dụng Schema Local Business)

<!-- end list -->

  - **Vị trí đặt:** Đặt **MỘT LẦN DUY NHẤT** trên **Trang chủ (Homepage)** của website.
  - **Tránh đặt:** Không đặt schema này trên các trang con (như bài viết, sản phẩm, dịch vụ). Các trang con đó sẽ *tham chiếu* về schema Organization này.
  - **Làm Mỏ neo (Anchor):** Nó tạo ra một @id (định danh duy nhất) cho tổ chức của bạn. Tất cả các schema khác trên website (như Article, Product, Service, Person) sẽ *liên kết* về "mỏ neo" này để chứng minh chúng thuộc về bạn.

## 2. Tiêu chuẩn

- Thông tin name, address, telephone (NAP) phải khớp *từng dấu phẩy* với Google Business Profile và các trang mạng xã hội.

## 3. Tóm tắt (Phiên bản Đầy đủ nhất)

Đây là danh sách thông tin **đầy đủ nhất** bạn cần chuẩn bị để có một Schema Organization mạnh mẽ & chuyên sâu:

1.  **Định danh Cốt lõi:**

      - Tên thương hiệu (name).
      - Tên pháp lý (legalName).
      - URL trang chủ (url).
      - Định danh duy nhất (@id - thường là URL trang chủ + /#organization).
      - URL file logo (logo).
2.  **Ngành nghề & Bối cảnh (Bot Hiểu):**

      - Loại hình kinh doanh sản phẩm gì (@type, ví dụ: ProfessionalService).
      - Mã ngành nghề, lấy ở mã số thuế (isicV4).
      - Mô tả ngắn (description - phải chứa từ khóa ngành nghề chính).
      - Chủ đề chuyên môn (knowsAbout).
3.  **Tín hiệu Uy tín (E-E-A-T):**

      - Danh sách URL mạng xã hội (sameAs).
      - Danh sách URL bài báo uy tín + title (subjectOf).
      - Điểm đánh giá trung bình từ google map (aggregateRating).
      - Giải thưởng đã đạt được và nguồn giải thường (award).
4.  **Con người (E-E-A-T):**

      - Người sáng lập: tên + title + địa chỉ + chuyên môn + địa chỉ social + địa chỉ website (founder - liên kết đến Schema Person).
      - CEO (ceo - liên kết đến Schema Person).
      - Nhân sự chủ chốt (employee - liên kết đến Schema Person).
5.  **Thông tin Liên hệ & Pháp lý:**

      - Địa chỉ đầy đủ (address - dùng lồng PostalAddress) của văn phòng chính và các chi nhánh
      - Số điện thoại chính (telephone).
      - Email liên hệ chính (email).
      - Ngày thành lập (foundingDate).

***Ví dụ:***

**1. Thông tin cơ bản:**

  - **Tên thương hiệu:** "Alpha Agency"
  - **Tên pháp lý đầy đủ:** "Công ty TNHH Giải pháp Tiếp thị Alpha"
  - **Link trang chủ:** "[https://alpha-agency.vn](https://www.google.com/search?q=https://alpha-agency.vn&authuser=4)"
  - **Link logo:** "[https://alpha-agency.vn/logo-alpha.png](https://www.google.com/search?q=https://alpha-agency.vn/logo-alpha.png&authuser=4)"
  - **Dùng link trang chủ làm ID chính:** (Gợi ý cho @id là https://alpha-agency.vn/#organization)

**2. Ngành nghề & Mô tả:**

  - **Loại hình kinh doanh:** "Dịch vụ SEO, Bán tour, Bán quần áo,..." (ProfessionalService)
  - **Mã ngành (ISIC V4):** "7310" (Hoạt động quảng cáo)
  - **Mô tả ngắn về công ty:** "Alpha Agency là agency chuyên cung cấp dịch vụ SEO tổng thể, quảng cáo Google Ads và chiến lược nội dung cho doanh nghiệp B2B tại Việt Nam."
  - **Các chủ đề chúng tôi am hiểu:** "SEO", "Google Ads", "Content Marketing", "Digital Marketing", "B2B Marketing"

**3. Thông tin về Uy tín (E-E-A-T):**

  - **Các trang mạng xã hội chính thức:**

      - "[https://www.facebook.com/alphaagency.vn](https://www.google.com/search?q=https://www.facebook.com/alphaagency.vn&authuser=4)"
      - "<https://www.linkedin.com/company/alpha-agency>"
      - "[https://www.youtube.com/@alphaagency](https://www.google.com/search?q=https://www.youtube.com/%40alphaagency&authuser=4)"
  - **Các bài báo/nguồn uy tín nói về chúng tôi:**

      - **Bài 1:** Tiêu đề là "Alpha Agency: Giải pháp SEO B2B đột phá", link bài viết là "[https://cafebiz.vn/alpha-agency-giai-phap-seo-b2b.html](https://www.google.com/search?q=https://cafebiz.vn/alpha-agency-giai-phap-seo-b2b.html&authuser=4)"
      - **Bài 2:** Tiêu đề là "Case study: Tăng 300% lead cho ngành công nghiệp nặng từ Alpha Agency", link bài viết là "[https://brandsvietnam.com/case-study-alpha-agency.htm](https://www.google.com/search?q=https://brandsvietnam.com/case-study-alpha-agency.htm&authuser=4)"
  - **Đánh giá trung bình (Lấy từ Google Maps):**

      - **Điểm:** 4.8
      - **Tổng số lượt đánh giá:** 152
      - **Thang điểm cao nhất là:** 5
  - **Giải thưởng đã đạt được:** "Best B2B Marketing Agency 2023"

**4. Thông tin về Con người (E-E-A-T):**

  - **Người sáng lập:**

      - **Tên:** "Nguyễn Văn Hùng"
      - **Link profile cá nhân (nếu có):** "[https://alpha-agency.vn/founder-nguyen-van-hung](https://www.google.com/search?q=https://alpha-agency.vn/founder-nguyen-van-hung&authuser=4)"
  - **CEO (Giám đốc điều hành):**

      - **Tên:** "Trần Thị Lan"
      - **Link profile cá nhân (nếu có):** "[https://alpha-agency.vn/ceo-tran-thi-lan](https://www.google.com/search?q=https://alpha-agency.vn/ceo-tran-thi-lan&authuser=4)"
  - **Nhân sự chủ chốt (ví dụ: Trưởng bộ phận):**

      - **Tên:** "Lê Minh Tuấn"
      - **Chức vụ:** "Head of SEO"
      - **Link profile cá nhân (nếu có):** "[https://alpha-agency.vn/head-of-seo-le-minh-tuan](https://www.google.com/search?q=https://alpha-agency.vn/head-of-seo-le-minh-tuan&authuser=4)"

**5. Thông tin Liên hệ & Pháp lý:**

  - **Địa chỉ văn phòng:**

      - **Số nhà, Đường:** "Tầng 5, Tòa nhà ABC, 123 Lê Văn Lương"
      - **Quận/Huyện:** "Quận Thanh Xuân"
      - **Tỉnh/Thành phố:** "Hà Nội"
      - **Mã bưu chính:** "100000"
      - **Quốc gia:** "Việt Nam" (hoặc mã "VN")
  - **Số điện thoại:** "+842498765432"
  - **Email:** "contact@alpha-agency.vn"
  - **Ngày thành lập:** "2019-11-20"
