# Quyền truy cập các nền tảng Google: vai trò, cách cấp, cách kiểm

Tiêu chuẩn dùng chung cho ba skill: `kiem-quyen-truy-cap` (bước 0.2), `soan-onboarding` (0.5), `bien-ban-kickoff` (0.6). Các skill trỏ tới tệp này theo số mục, không chép lại.

Nguồn: trang trợ giúp chính thức của Google, danh sách ở cuối tệp, đã mở từng trang để kiểm ngày 11/11/2026. Tên vai trò giữ nguyên tiếng Anh như trên giao diện. Chỗ nào là quy ước của SEODO thì ghi «SEODO chọn».

Phạm vi: tên vai trò, vai trò tối thiểu đủ cho việc của từng bước, cách cấp và cách chứng minh quyền. Tệp này không đổi hợp đồng, Phiếu bàn giao, biểu mẫu Onboarding hay mốc D+ của Quy trình. Bảng quyền chi tiết và việc xác minh Search Console nằm ở `do-luong.md`, mục 5; gỡ quyền khi kết thúc hợp đồng nằm ở `bao-cao-theo-google.md`, mục 9.

Nguyên tắc xin quyền (SEODO chọn): xin vai trò thấp nhất đủ làm việc của bước; việc cần vai trò cao hơn thì ghi rõ việc đó khi xin.

## 1. Search Console

**Loại tài sản và quyền kéo theo:**

| Loại tài sản | Cách xác minh | Phụ thuộc |
| --- | --- | --- |
| Domain | Chỉ bằng bản ghi DNS | Quyền tên miền, hoặc người phía khách đặt bản ghi |
| URL-prefix | Tệp HTML, thẻ meta | Quyền admin website hoặc hosting |
| URL-prefix | Mã Google Analytics | Quyền «edit» ở tài khoản Google Analytics, cùng một tài khoản Google |
| URL-prefix | Container GTM | Quyền Publish hoặc Admin trên container |

Hai loại tài sản gộp số khác nhau: `do-luong.md`, mục 5.

**Vai trò** (bảng quyền: `do-luong.md`, mục 5). Bổ sung từ bảng của Google:

- Full user còn xác nhận đã sửa lỗi (Verify fixes) và gửi disavow link.
- Chỉ Owner thêm, gỡ người dùng và liên kết Google Analytics. Verified owner có token xác minh trên site hoặc DNS; delegated owner do một owner khác cấp, không có token.

**Vai trò xin:**

| Ai | Vai trò | Dùng cho |
| --- | --- | --- |
| Chuyên viên SEO, tài khoản agent | Full user | Nộp sitemap, URL Inspection, Request indexing, xác nhận đã sửa lỗi |
| Chuyên viên Content | Restricted user | Xem số để audit content |
| Tài khoản SEODO, khi có việc cần | Owner | Xác minh tài sản mới ở bước 3.2, thêm người dùng, liên kết GA4 |

## 2. Google Analytics (GA4)

Vai trò cộng dồn từ thấp lên cao:

| Vai trò | Làm được |
| --- | --- |
| Viewer | Xem cài đặt và dữ liệu |
| Analyst | Thêm: chia sẻ exploration; tạo annotation (`bao-cao-theo-google.md`, mục 7) |
| Marketer | Thêm: tạo, sửa, xoá audience, event, key event |
| Editor | Toàn quyền cài đặt cấp tài sản, gồm liên kết Search Console; không quản lý người dùng |
| Administrator | Quản lý người dùng, gán vai trò |

**Vai trò xin:** bước 3.3 cần tối thiểu Marketer; phải sửa cài đặt tài sản hoặc liên kết Search Console thì cần Editor; Chuyên viên Content cần Viewer. GA4 gọi sự kiện chuyển đổi là key event (`do-luong.md`, mục 10).

## 3. Google Tag Manager

| Cấp | Quyền | Làm được |
| --- | --- | --- |
| Container | Read | Chỉ xem |
| Container | Edit | Tạo workspace, sửa; không tạo version, không xuất bản |
| Container | Approve | Thêm: tạo version; không xuất bản |
| Container | Publish | Toàn quyền, gồm xuất bản |
| Tài khoản | User | Xem thông tin cơ bản của tài khoản |
| Tài khoản | Admin | Tạo container, đổi quyền người dùng |

**Vai trò xin:** Publish trên container, vì bước 3.1 cần xuất bản. Admin cấp tài khoản chỉ xin khi phải tạo container hoặc quản lý người dùng.

## 4. Google Business Profile

- **Owner** có toàn quyền. **Manager** làm được hầu hết việc của Owner: sửa thông tin, đăng bài, ảnh, trả lời đánh giá. Manager không thêm, gỡ người dùng và không xoá hồ sơ.
- **Vai trò xin:** Manager; khách giữ Owner. Chính sách bên thứ ba của Google ghi khách phải luôn giữ quyền sở hữu hoặc đồng sở hữu hồ sơ, và khách quyết định bên dịch vụ được mức quyền nào.
- Người vừa thành Owner hoặc Manager phải chờ 7 ngày mới làm được ba việc: xoá hoặc khôi phục hồ sơ, gỡ Owner hay Manager khác, chuyển quyền sở hữu chính. Sửa hồ sơ không nằm trong ba việc này.
- Trả lời đánh giá thay khách: Google yêu cầu bên thứ ba có chấp thuận rõ ràng (explicit approval) của khách. SEODO lưu chấp thuận này bằng văn bản (SEODO chọn), vì khi có tranh chấp Google đòi bằng chứng chấp thuận dạng văn bản hoặc số.
- Google ghi mỗi người dùng một tài khoản Google riêng để quản lý hồ sơ mà không phải chia sẻ mật khẩu.

## 5. Cách cấp quyền

Mọi nền tảng ở mục 1–4 cấp quyền bằng cách thêm email tài khoản Google của người nhận và chọn vai trò. Cách này không cần mật khẩu của khách. Danh sách quyền gửi khách ưu tiên cách này; biểu mẫu Onboarding giữ nguyên.

| Nền tảng | Khách vào đâu | Ai phía khách làm được |
| --- | --- | --- |
| Search Console | Settings → Users and permissions → thêm người dùng | Owner |
| GA4 | Admin → Property access management | Administrator của tài sản |
| GTM | Admin → User Management ở cột Container | Admin của tài khoản GTM |
| Google Business Profile | Business Profile settings → People and access → Add → nhập email → chọn Manager → Invite | Owner |

- Email nhận quyền phải là một tài khoản Google. Search Console không nhận nhóm email; GTM chỉ cấp cho tài khoản Google. Hộp thư SEODO nhận quyền là hộp thư nhóm thì khách không thêm được: ghi vào «Cần Leader SEO quyết» kèm tài khoản Google đề xuất dùng thay.
- Mỗi dòng yêu cầu gửi khách ghi: nền tảng · vai trò cần cấp · email nhận · đường dẫn ở bảng trên.

## 6. Bằng chứng mức quyền

Chụp đúng màn hình hiện vai trò; ảnh thấy tên tài sản hoặc tên miền, email tài khoản, tên vai trò, ngày chụp. Chép nguyên tên vai trò vào cột «Mức quyền thực có».

| Nền tảng | Màn hình |
| --- | --- |
| Search Console | Settings, dòng «Ownership verification»: mức quyền của tài khoản đang đăng nhập. Owner xem mức của người khác ở Users and permissions |
| GA4 | Admin → Property access management |
| GTM | Admin → User Management ở cột Container |
| Google Business Profile | Business Profile settings → People and access |

Tài khoản SEODO không mở được màn hình quản lý người dùng thì nhờ người quản trị phía khách chụp. Không bấm xuất bản, không nộp, không sửa gì trên tài khoản khách để thử quyền.

## 7. Cảnh báo ghi khi kiểm

Ghi vào cột Ghi chú của bảng «Quyền truy cập» và báo Leader SEO; agent không tự gỡ người dùng hay token.

- **Search Console có owner không ai nhận ra:** Google ghi site có thể đã bị xâm nhập. Báo Leader SEO và khách ngay.
- **Search Console còn token ở mục «Unused ownership tokens»:** owner đã gỡ vẫn xác minh lại được khi token còn. Ghi danh sách token; Google nhắc cẩn trọng khi gỡ, vì token có thể đang dùng cho dịch vụ khác.
- **GTM chỉ có một administrator:** Google ghi nên có ít nhất 2 tài khoản administrator đang hoạt động để không mất quyền truy cập. Đề nghị khách thêm.
- **Search Console chỉ có một phương thức xác minh:** `do-luong.md`, mục 5.
- Danh sách owner chỉ Owner xem được. Chưa có quyền Owner thì ghi «chưa kiểm được danh sách owner» và nhờ khách chụp.

## Nguồn

- [Managing owners, users, and permissions (Search Console)](https://support.google.com/webmasters/answer/7687615)
- [Verify your site ownership (Search Console)](https://support.google.com/webmasters/answer/9008080)
- [Add a website property to Search Console](https://support.google.com/webmasters/answer/34592)
- [Access and data-restriction management (Analytics)](https://support.google.com/analytics/answer/9305587)
- [Managing users and permissions (Tag Manager)](https://support.google.com/tagmanager/answer/6107011)
- [Manage your Business Profile owners & managers](https://support.google.com/business/answer/3403100)
- [Business Profile third-party policies](https://support.google.com/business/answer/7353941)
