# Schema tổng quan

Danh mục: Schema

Bản chất schema, nguyên lý @id và mạng lưới thực thể, bản đồ chọn schema cho từng loại trang, thứ tự triển khai và cách kiểm tra.

## Mở đầu

Trang này là cửa vào của nhóm Schema: hiểu bản chất, chọn đúng loại schema cho từng trang, nối chúng thành một mạng lưới thực thể, rồi mới mở từng trang chi tiết để lấy danh sách thuộc tính.

## 1. Schema để làm gì

Schema (dữ liệu có cấu trúc) là phần mã đặt trong trang để **nói thẳng cho máy biết trang này là cái gì**, thay vì bắt máy đoán qua chữ nghĩa. Nó phục vụ ba việc:

- **Google hiểu đúng loại trang.** Một trang là bài viết, một dịch vụ đang bán, hay hồ sơ một con người — schema phân biệt rõ, tránh việc bot tự suy diễn sai.
- **Rich Snippet.** Sao đánh giá, giá, ngày xuất bản, breadcrumb hiển thị ngay trên kết quả tìm kiếm, kéo CTR lên.
- **Xác lập thực thể (Entity) và E-E-A-T.** Đây mới là giá trị lớn nhất. Schema là nơi ta khai báo bằng mã: doanh nghiệp này là ai, chuyên gia nào viết bài, ai đứng ra bảo chứng. AI đọc phần này để quyết định có tin và có trích dẫn ta hay không.

**Điều kiện tiên quyết:** schema chỉ khai báo lại thứ đã có thật trên trang. Khai báo `aggregateRating` mà trang không hiển thị đánh giá, hay khai `author` mà bài không đề tên tác giả, là khai khống — Google bỏ qua, nặng hơn thì mất quyền hiển thị rich result.

## 2. Nguyên lý cốt lõi: `@id` và mạng lưới thực thể

Đây là điểm quyết định giữa "có cài schema" và "schema có tác dụng".

Mỗi thực thể được cấp một **`@id` duy nhất** — thường là URL của trang đó cộng thêm hậu tố:

| Thực thể | Quy ước `@id` |
| --- | --- |
| Doanh nghiệp | `https://domain.com/#organization` |
| Chi nhánh | `https://domain.com/chi-nhanh-ha-noi/#localbusiness` |
| Cá nhân | `https://domain.com/tac-gia/nguyen-van-a/#person` |
| Bài viết | `https://domain.com/bai-viet/#article` |
| Dịch vụ | `https://domain.com/dich-vu/ten-dich-vu/#service` |
| Sản phẩm | `https://domain.com/san-pham/ten-sp/#product` |

Sau đó **các schema trỏ về nhau bằng `@id`** thay vì chép lại thông tin:

- Article → `author` trỏ về `@id` của Person, `publisher` trỏ về `@id` của Organization.
- Person → `worksFor` trỏ về `@id` của Organization.
- Service → `provider` trỏ về `@id` của Organization hoặc LocalBusiness.
- Product → `brand` / `manufacturer` trỏ về `@id` của Organization.
- LocalBusiness → `parentOrganization` trỏ về `@id` của Organization ở trang chủ.

Kết quả là một mạng lưới khép kín. Mỗi trang con không tự đứng một mình mà **thừa hưởng uy tín** từ Organization ở trang chủ, và Organization được củng cố ngược lại bởi các bài viết, dịch vụ, sản phẩm bên dưới. Đây chính là cái Google gọi là Knowledge Graph của thương hiệu.

**Lỗi phổ biến nhất:** copy nguyên khối Schema Organization dán vào mọi trang. Làm vậy tạo ra hàng trăm "doanh nghiệp" trùng nhau, mạng lưới không hình thành. Organization chỉ đặt **một lần duy nhất** ở trang chủ; các trang khác tham chiếu về nó.

## 3. Chọn schema nào cho trang nào

| Loại trang | Schema dùng | Ghi chú |
| --- | --- | --- |
| Trang chủ | **Organization** | Đặt một lần duy nhất. Là mỏ neo `@id` cho toàn site. |
| Trang chi nhánh | **LocalBusiness** | Chỉ khi có nhiều chi nhánh. Một schema riêng cho từng trang chi nhánh, nối về Organization bằng `parentOrganization`. |
| Trang hồ sơ cá nhân | **Person** | Cho CEO, founder, tác giả, chuyên gia. Mỗi người một trang riêng. |
| Bài blog, tin tức, hướng dẫn | **Article** (BlogPosting / NewsArticle / TechArticle / ScholarlyArticle) | Chọn loại cụ thể nhất, đừng dừng ở `Article` chung chung. |
| Trang dịch vụ | **Service** | Đặt trên trang chi tiết dịch vụ, không đặt ở trang chủ. |
| Trang sản phẩm | **Product** | Chỉ đặt trên trang chi tiết sản phẩm. Không đặt ở trang chủ hay trang danh mục. |

**Doanh nghiệp một địa điểm hoặc online 100%:** chỉ dùng Organization ở trang chủ, không cần LocalBusiness.

**Phân biệt Service và Product:** Product là *món hàng* khách nhận được (cái bàn, phần mềm, e-book). Service là *công việc* ai đó làm cho khách (thiết kế, thi công, SEO).

## 4. Thứ tự triển khai

Làm theo đúng thứ tự này, vì mỗi bước sau cần `@id` của bước trước:

1. **Organization ở trang chủ.** Chốt `@id`, NAP, logo, sameAs, thông tin pháp lý. Không có bước này thì mọi tham chiếu phía sau đều trỏ vào chỗ trống.
2. **Person cho các cá nhân chủ chốt.** Mỗi người một trang hồ sơ thật, có tiểu sử, ảnh chân dung, lĩnh vực chuyên môn, link social. Nối `worksFor` về Organization.
3. **LocalBusiness cho từng chi nhánh** (nếu có). Nối `parentOrganization` về Organization.
4. **Article / Service / Product** trên các trang nội dung và trang bán. Mỗi cái nối `author` / `provider` / `brand` về Person và Organization đã dựng ở trên.
5. **Bổ sung tín hiệu uy tín**: `aggregateRating`, `review`, `award`, `citation`, `reviewedBy` — chỉ khai khi trang thật sự hiển thị dữ liệu đó.

## 5. Quy tắc bắt buộc khi khai báo

- **NAP khớp tuyệt đối.** Tên, địa chỉ, số điện thoại trong schema phải khớp *từng dấu phẩy* với Google Business Profile và các trang social. Lệch một ký tự là Google không nối được thực thể.
- **Không khai thứ không có trên trang.** Đây là lỗi bị phạt rich result nhiều nhất.
- **Dùng `@type` cụ thể nhất có thể.** `TechArticle` mạnh hơn `Article`; `InteriorDesigner` mạnh hơn `LocalBusiness`.
- **Tham chiếu thay vì lặp lại.** Cần nhắc tới doanh nghiệp trong một bài viết thì trỏ `@id`, đừng chép cả khối Organization vào.
- **`dateModified` phải thật.** Cập nhật khi nội dung thực sự đổi; đây là tín hiệu Trust, không phải chỗ để làm giả độ tươi mới.

## 6. Kiểm tra sau khi cài

1. **Rich Results Test** (search.google.com/test/rich-results) — xem Google có đọc được và có đủ điều kiện rich snippet không.
2. **Schema Markup Validator** (validator.schema.org) — bắt lỗi cú pháp và thuộc tính sai.
3. **Google Search Console → mục Cải tiến / Shopping** — theo dõi lỗi trên toàn site sau khi triển khai diện rộng.
4. **Kiểm tra thủ công mạng lưới:** mở mã nguồn vài trang con, xác nhận `@id` mà chúng trỏ về **đúng bằng** `@id` khai ở trang chủ. Sai một ký tự là đứt mạng lưới mà công cụ kiểm tra vẫn báo hợp lệ.

## 7. Đọc tiếp

Chi tiết từng bộ thuộc tính nằm ở các trang riêng trong nhóm Schema: Organization, Local Business, Person, Article, Service, Product. Phần Schema trong tài liệu **EEAT Entity** giải thích vai trò của schema trong việc xác thực thực thể cùng với GMB và hệ thống social.
