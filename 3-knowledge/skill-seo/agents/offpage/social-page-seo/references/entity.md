# Tiêu chuẩn Entity

Tiêu chuẩn dùng chung cho các skill `schema` (bước 5.1), `nap-trang-thuc-the` (5.2), `google-business-profile` (5.3), `brand-social` (5.4), `author-social` (5.5), `kiem-tra-entity` (5.6), `audit-entity` (C.5) của agent Entity và `thu-ho-so-doanh-nghiep` (1.3) của agent Account. Các skill trỏ tới tệp này bằng mã nhóm (I → VIII) và mã dòng (ví dụ V.3), không chép lại.

Mọi con số trong bảng chép từ nguồn. Nguồn đổi ngưỡng thì sửa tệp này theo.

**Số cứng** (`../KHUON-SKILL.md` luật 11, Leader SEO chốt 12/11/2026). Mọi con số, ngưỡng, mốc trong tệp là số cứng: giữ nguyên giá trị và vai trò chấm của Quy trình v6.2 và Cẩm nang. Tệp này không có số linh hoạt. Tài liệu Google nói khác thì ghi ở mục «Cảnh báo theo nguồn ngoài», không sửa số và không đổi kết luận Đạt hay Không đạt.

**Nguồn:** `../cam-nang/eeat-entity.md` (nguồn chính) · `../cam-nang/huong-dan-offpage-link-building.md` mục «2. Entity» và «3.9. Các nền tảng Review» · `../cam-nang/schema-tong-quan.md` · cột «Tiêu chuẩn công việc» Khối V của Quy trình v6.2.

## Số nhóm và tên nhóm

Quy trình v6.2 đếm 8 nhóm, đánh số I → VIII. Cẩm nang `eeat-entity.md` chia 3 phần, 10 mục (A1–A2, B1–B5, C1–C3). Tệp này giữ số nhóm I → VIII của Quy trình vì các bước 5.1 → 5.5 gọi nhóm theo số đó; tên nhóm lấy đúng tên mục trong Cẩm nang. Hai mục Cẩm nang có mà Quy trình không đếm (B5, C2) đặt ở phần «Bổ sung» cuối tệp.

| Nhóm | Tên theo Cẩm nang | Mục Cẩm nang | Bước dùng |
| --- | --- | --- | --- |
| I | Chuẩn bị NAP | A1 | 1.3 · 5.2 |
| II | Ảnh định vị trước khi upload | A2 | 5.3 · 5.4 · 5.5 |
| III | Brand Social | B1 | 5.4 |
| IV | Author Social | B2 | 5.5 |
| V | Google Map (GMB) | B3 | 5.3 |
| VI | Nội dung & trang định danh | C1 | 5.2 |
| VII | Nền tảng Review | B4 | Quy trình chưa gán bước riêng; chấm ở C.5 |
| VIII | Schema kết nối thực thể | C3 | 5.1 |
| Bổ sung | Chỉ số xác nhận Entity đã hình thành | B5 | 5.6 · C.5 |
| Bổ sung | Tín hiệu E-E-A-T trên từng bài viết | C2 | Luồng A · C.5 |

Chỗ lệch thứ tự: Cẩm nang xếp Nền tảng Review (B4) trước Nội dung website (C1); Quy trình xếp nội dung website là nhóm VI, review là nhóm VII. Theo Quy trình.

## Quy ước chấm

- Mỗi dòng chấm một trong ba: **Đạt** · **Không đạt** · **Không áp dụng** (kèm lý do, ví dụ website không bán hàng thì VI.10 không áp dụng).
- Dòng có ngưỡng số thì ghi số đếm được từ công cụ hoặc từ sổ theo dõi. Chưa đếm được thì ghi «chưa có số».
- **N.A.P Consistency:** Tên, Địa chỉ, Số điện thoại đồng nhất từng ký tự trên mọi kênh. So bằng cách đặt chuỗi cạnh chuỗi, tính cả dấu phẩy, dấu chấm, khoảng trắng, chữ viết tắt.
- Thông tin doanh nghiệp và tác giả chỉ lấy từ hồ sơ khách cấp ở bước 1.3. Dòng nào thiếu dữ liệu từ khách thì chấm Không đạt và ghi «chờ khách», không tự điền.

## I. Chuẩn bị NAP

| Mã | Hạng mục | Điều kiện đạt |
| --- | --- | --- |
| I.1 | Name | Tên thương hiệu. |
| I.2 | Address | Địa chỉ vật lý chính thức. |
| I.3 | Phone | Số điện thoại công khai. |
| I.4 | Mô tả | Chứa từ khoá chính + entity làm rõ ngành nghề. Đồng nhất với Meta Description trang chủ. |
| I.5 | Website | Website chính thức làm SEO. |
| I.6 | Một bản duy nhất | Cả dự án dùng đúng một bản NAP; mọi kênh ở nhóm III → VIII chép từ bản này, khớp từng ký tự. |

## II. Ảnh định vị trước khi upload

Mọi ảnh (logo, banner, ảnh đại diện, ảnh đăng Map, ảnh trên nền tảng review) định vị xong mới upload. Mỗi chủ đề một folder ảnh riêng.

| Mã | Trường thông tin | Điều kiện đạt |
| --- | --- | --- |
| II.1 | Title | Chứa keyword. |
| II.2 | Subject | Chứa keyword. |
| II.3 | Tag | Đủ các keyword của nhóm từ khoá đó. |
| II.4 | Rating | 5 sao. |
| II.5 | Comment | Từ khoá + Brand. |
| II.6 | Author | Brand. |
| II.7 | Program Name | Loại camera. |
| II.8 | Copyright | Domain. |
| II.9 | Camera Maker | Brand điện thoại. |
| II.10 | GPS | Kinh độ, vĩ độ lấy từ Google Map của đúng địa chỉ trong NAP. |
| II.11 | Tên ảnh | Không dấu, đọc được, các từ cách nhau bằng dấu «-». |

## III. Brand Social

| Mã | Hạng mục | Điều kiện đạt |
| --- | --- | --- |
| III.1 | Name | Tên thương hiệu, khớp I.1. |
| III.2 | Mô tả (ngắn + dài) | Meta Description + Địa chỉ + SĐT. Phần mô tả chứa từ khoá chính và entity làm rõ ngành nghề. |
| III.3 | Address · Phone | Theo NAP. |
| III.4 | Link website | Có link về website chính thức (I.5). |
| III.5 | Ảnh đại diện | Logo Brand, đã định vị theo nhóm II; link logo lấy bằng link website. |
| III.6 | Banner | Đã định vị theo nhóm II trước khi upload. |
| III.7 | Liên kết chéo | Liên kết tối đa theo số ô liên kết từng social cho phép; ưu tiên hub social (social có nhiều ô liên kết). |
| III.8 | Số lượng | **Tối thiểu 200** Brand Social. |
| III.9 | Đăng nội dung | Social cho phép đăng bài: đăng không link 2–3 ngày, sau đó đăng có link 2–3 ngày. Link map và bài đăng map được chia sẻ lên hệ thống social. |

Dòng «Name (Page SEO) = từ khoá chính + Brand» và «Social cho Page SEO tối thiểu 100» trong mục B1 của Cẩm nang thuộc bước B.8, không chấm ở bước 5.4.

## IV. Author Social

| Mã | Hạng mục | Điều kiện đạt |
| --- | --- | --- |
| IV.1 | Name | Họ tên cá nhân (Giám đốc, tác giả chính, chuyên gia) theo hồ sơ khách. |
| IV.2 | URL | Gắn link đến URL nói về cá nhân (trang hồ sơ tác giả trên website). |
| IV.3 | Mô tả | Từ khoá/chuyên môn của tác giả + chức danh + liên kết tới Brand. |
| IV.4 | Address · Phone | Không bắt buộc, nên tránh; chỉ điền khi là số điện thoại công khai của chuyên gia. |
| IV.5 | Ảnh đại diện | Ảnh chân dung thật, rõ mặt, không dùng logo; đã định vị theo nhóm II. |
| IV.6 | Liên kết chéo | Các social của Author liên kết nhau và có link về các Brand Social chính. |
| IV.7 | Banner | Ảnh cá nhân liên quan tới ngành hoặc công ty; đã định vị. |
| IV.8 | Số lượng | **Tối thiểu 100** Author Social. |
| IV.9 | Nội dung đăng | Tối thiểu 3 bài đúng chủ đề website trên mỗi trang trong nhóm 10 social chính. |
| IV.10 | Trích dẫn trên báo PR | Tác giả được nhắc tên hoặc trích dẫn trong bài báo PR thương hiệu. Chấm khi dự án có báo PR; chưa có thì ghi «chưa có báo PR». |

Chỗ lệch: mục 2.2 của `huong-dan-offpage-link-building.md` ghi Author Social 50; Quy trình v6.2 và `eeat-entity.md` ghi tối thiểu 100. Theo Quy trình: 100.

## V. Google Map (GMB)

| Mã | Hạng mục | Điều kiện đạt |
| --- | --- | --- |
| V.1 | Thông tin doanh nghiệp | Đủ 9 mục: (1) tên doanh nghiệp đồng nhất tuyệt đối với NAP · (2) mô tả dùng đoạn mô tả của Social Entity · (3) danh mục chính và phụ đúng ngành nghề · (4) địa chỉ theo NAP · (5) số điện thoại theo NAP · (6) giờ làm việc · (7) ngày khai trương · (8) thuộc tính dịch vụ, thanh toán và thuộc tính khác điền đủ · (9) website chính thức. |
| V.2 | Xác minh | Hồ sơ đã xác minh (điều kiện của đầu ra ⑥ trong Quy trình). |
| V.3 | Hình ảnh | 15–20 ảnh thể hiện quy mô công ty, đã định vị theo nhóm II. |
| V.4 | Ảnh hàng ngày | Up 1–2 ảnh định vị mỗi ngày. |
| V.5 | Bài blog trên Map | 2 ngày 1 bài, tối thiểu 10 bài; ảnh trong bài đã định vị. |
| V.6 | Chia sẻ | Link map và bài đăng map được chia sẻ lên hệ thống Social Entity. |
| V.7 | Đánh giá | Tối thiểu 10 đánh giá 5 sao; đánh giá nêu ngành nghề, dịch vụ muốn SEO và entity làm rõ ngành nghề. |
| V.8 | Dịch vụ / sản phẩm | Upload đầy đủ; mô tả mỗi dịch vụ là Description của trang dịch vụ đó trên website. |
| V.9 | Email quản lý | Email quản lý GMB trùng email quản lý GA4 và GSC. |
| V.10 | Nối hai chiều | Map có link về website; website nhúng bản đồ của hồ sơ này. |

- V.1 (7): Cẩm nang ghi «nhập ngày khai trương > 1 năm». Ngày khai trương lấy đúng ngày thật trong hồ sơ khách; doanh nghiệp hoạt động chưa đủ 1 năm thì ghi ngày thật và ghi vào mục «Cần Leader SEO quyết».
- V.7: chỉ đếm đánh giá do khách hàng thật của doanh nghiệp tự viết. Cẩm nang dùng chữ «seeding»; agent không tạo đánh giá, không viết thay khách.

### V. Google Business Profile theo tài liệu Google

Bổ sung cho bảng V, không thay dòng nào ở trên. Kiểm trên trang trợ giúp Google Business Profile ngày 12/11/2026.

- **Điều kiện lập hồ sơ.** Doanh nghiệp có địa điểm khách tới được, hoặc tới tận nơi phục vụ khách. Văn phòng ảo không được. Co-working chỉ được khi có biển hiệu rõ, đón khách trong giờ làm và có nhân viên của doanh nghiệp. Hồ sơ hiện địa chỉ thì tại địa chỉ đó có biển hiệu cố định.
- **Địa chỉ và khu vực phục vụ.** Địa chỉ chính xác, không dùng hộp thư. Không đón khách tại địa chỉ thì ẩn địa chỉ, khai khu vực phục vụ theo thành phố hoặc mã bưu chính, tối đa 20 khu vực, trong khoảng 2 giờ lái xe từ nơi đặt doanh nghiệp, không khai theo bán kính.
- **Danh mục.** Một danh mục chính, tối đa 9 danh mục thêm. Chọn danh mục cụ thể, mô tả doanh nghiệp là gì; không dùng danh mục làm từ khoá.
- **Giới hạn trường.** Mô tả dưới 750 ký tự, không URL, không khuyến mãi hay giá; đoạn mô tả dùng chung quá giới hạn thì rút theo mục «Ca thường gặp». Ngày khai trương chỉ cần tháng và năm, đặt trước được tối đa một năm. Điện thoại: số địa phương do doanh nghiệp kiểm soát, thêm được 2 số phụ. Link mạng xã hội: mỗi nền tảng một link, gồm Facebook, Instagram, LinkedIn, Pinterest, TikTok, X, YouTube (tính năng chỉ có ở một số khu vực).
- **Xác minh.** Google tự chọn phương thức, không đổi được. Video xác minh quay tại địa điểm, cho thấy vị trí (biển hiệu ngoài, biển tên đường), cơ sở hoặc thiết bị, bằng chứng quản lý (ví dụ chìa khoá). Xét duyệt tới 5 ngày làm việc. Đang chờ bưu thiếp thì không sửa tên, địa chỉ, danh mục. Sửa thông tin lõi có thể bị yêu cầu xác minh lại.
- **Xếp hạng địa phương.** Ba yếu tố: mức liên quan (hồ sơ khớp truy vấn), khoảng cách, độ nổi bật (số website link tới, số đánh giá và điểm đánh giá). Việc Google khuyên: xác minh; thông tin đủ và đúng; giờ mở cửa cập nhật; phản hồi đánh giá; thêm ảnh và video. Không trả tiền để lên hạng được.
- **Mời đánh giá.** Gửi link hoặc mã QR của Google cho mọi khách đã dùng dịch vụ. Cấm: đổi đánh giá lấy ưu đãi; chỉ mời khách hài lòng; ngăn hay cản đánh giá xấu; ép khách viết khi đang ở địa điểm; đánh giá từ nhân viên, người có hợp đồng, người thân. Hậu quả: gỡ đánh giá, khoá nhận đánh giá mới một thời gian, ẩn đánh giá đang có một thời gian, hiện cảnh báo với người xem.
- **Ảnh và video.** Ảnh JPG hoặc PNG, 10 KB – 5 MB, nên 720×720 px, tối thiểu 250×250 px, rõ nét, đủ sáng, không chỉnh sửa nhiều, không bộ lọc nặng. Ảnh do doanh nghiệp tự chụp tại địa điểm, đúng thực tế; không ảnh chụp màn hình, ảnh kho, ảnh ghép. Video tối đa 30 giây, 75 MB, từ 720p. Mục này cộng thêm vào nhóm II, không thay nhóm II, và chấm riêng: mốc 15–20 ảnh của V.3 đếm như trước; ảnh không đạt phần này ghi số riêng làm cảnh báo.
- **Bài đăng.** Ba loại: cập nhật, ưu đãi, sự kiện. Bài quá 6 tháng bị lưu trữ, trừ bài có khoảng ngày. Số điện thoại, email trong nội dung bài có thể làm bài bị gỡ; dùng nút gọi của hồ sơ. Có hẹn giờ đăng và lặp lịch.
- **Bên thứ ba quản lý hồ sơ.** Chủ doanh nghiệp là chủ sở hữu, SEODO là người quản lý. Khách đã có hồ sơ thì xin lời mời quản lý, không xin quyền sở hữu. Báo khách mọi thay đổi trên hồ sơ. Không hứa vị trí trên Google. Không dùng chung mật khẩu với khách. Tài khoản merchant bị hạn chế thì mọi hồ sơ gắn với tài khoản đó bị đình chỉ.
- **Nhiều chi nhánh.** Mỗi địa điểm chỉ một hồ sơ, không tạo hồ sơ trùng. Chi nhánh cùng nước dùng cùng tên và cùng danh mục chính.
- **Phản hồi đánh giá.** Chỉ làm được khi hồ sơ đã xác minh. Phản hồi qua kiểm duyệt, thường tới 10 phút, có khi tới 30 ngày.

## VI. Nội dung & trang định danh

| Mã | Hạng mục | Điều kiện đạt |
| --- | --- | --- |
| VI.1 | Đồng nhất NAP | NAP hiện rõ ở Header, Footer, trang Giới thiệu, trang Liên hệ. Đoạn mô tả doanh nghiệp ưu tiên đặt ở Footer, tối thiểu có ở trang Giới thiệu hoặc Liên hệ. |
| VI.2 | Khối NAP ở Footer | Đủ 8 thành phần: tên doanh nghiệp · mô tả ngắn · số điện thoại · địa chỉ · email · Leader SEO hoặc tác giả · mã số thuế · số giấy phép kinh doanh. Kèm thông tin đăng ký Bộ Công Thương hiển thị rõ. |
| VI.3 | Trang Giới thiệu | Đủ 10 yêu cầu: (1) H1 có tên brand · (2) giới thiệu tổng quan công ty · (3) ảnh công ty, ảnh nhân sự và Leader SEO · (4) tầm nhìn sứ mệnh, lịch sử hình thành, đội ngũ nhân sự · (5) review từ khách hàng · (6) giấy chứng nhận, bằng khen · (7) SĐT, email, địa chỉ, gắn link cho cả 3 · (8) hệ thống chi nhánh · (9) link các bài báo nói về thương hiệu · (10) link các social. |
| VI.4 | Trang Liên hệ | Nhúng bản đồ Google Map đã xác minh GMB · email chính thức theo tên miền · đủ SĐT, email, địa chỉ và gắn link cho cả 3 · link các social tiêu biểu · hệ thống chi nhánh. |
| VI.5 | Trang hồ sơ tác giả | Mỗi Author một trang riêng, có: tiểu sử · ảnh chân dung · lĩnh vực chuyên môn chính · chứng chỉ, chứng nhận, bằng cấp liên quan · link các hồ sơ xã hội chính. Tác giả là người thật, có kinh nghiệm hoặc chuyên môn đúng chủ đề; không dựng tác giả ảo. |
| VI.6 | Ô tác giả trong bài viết | Bài chuyên môn/blog/page có ô tác giả hoặc cố vấn, gồm: link về trang hồ sơ Author · mô tả Author trùng mô tả trên Author Social · link tới các Author Social chính của chính tác giả, không gắn `rel` (Google: link bình thường không cần `rel`; nofollow dùng khi không muốn Google gắn site với trang được link). Link ra ngoài trong thân bài vẫn theo KT-09. |
| VI.7 | Đội ngũ nhân sự | Website có nội dung giới thiệu thành viên chủ chốt, có tên người thật; nằm trong trang Giới thiệu hoặc trang riêng. |
| VI.8 | Meta tag trang tĩnh | Mọi trang tĩnh có title và mô tả, đặt theo công thức Tên trang + Brand. |
| VI.9 | Trang chính sách website | Đủ: Chính sách bảo mật thông tin · Điều khoản & Điều kiện sử dụng · Chính sách Cookie. Trang FAQ không bắt buộc. |
| VI.10 | Trang chính sách bán hàng | Website eCommerce đủ: chính sách thanh toán · vận chuyển · bảo hành, đổi trả. |

## VII. Nền tảng Review

| Mã | Hạng mục | Điều kiện đạt |
| --- | --- | --- |
| VII.1 | Thông tin | Đồng nhất NAP, Mô tả, Website trên mỗi hồ sơ. |
| VII.2 | Review | Tối thiểu 10 review 5 sao mỗi hồ sơ; mỗi review nêu tên dịch vụ/ngành nghề/sản phẩm + brand. |
| VII.3 | Hình ảnh | Đã định vị theo nhóm II trước khi upload. |
| VII.4 | Phản hồi | Mọi đánh giá, tốt và xấu, đều có phản hồi. |

- VII.2: chỉ đếm review của khách hàng thật, như V.7.
- VII.1: `eeat-entity.md` yêu cầu mô tả đồng nhất; mục 3.9 của `huong-dan-offpage-link-building.md` khuyên viết mô tả riêng cho từng nền tảng review lớn. Quy trình chưa quy định bên nào. Agent chọn một cách, ghi lý do, đưa vào mục «Cần Leader SEO quyết», rồi làm tiếp.
- Chọn nền tảng review nào, mở bao nhiêu hồ sơ: nguồn chưa quy định. Agent chọn theo ngành của khách, ghi lý do, đưa vào mục «Cần Leader SEO quyết».

## VIII. Schema kết nối thực thể

| Mã | Hạng mục | Điều kiện đạt |
| --- | --- | --- |
| VIII.1 | Schema Organization | Đặt một lần duy nhất ở trang chủ; trang con chỉ tham chiếu về bằng `@id`. NAP trong schema khớp bản NAP chuẩn. |
| VIII.2 | Schema LocalBusiness | Dùng kiểu con cụ thể nhất của LocalBusiness, mỗi địa điểm một khối. Một địa điểm có cửa hàng hoặc văn phòng đón khách: một khối LocalBusiness ở trang chủ, gắn với Organization bằng `@id`. Nhiều chi nhánh: mỗi trang chi nhánh một khối riêng, chứa địa chỉ, SĐT, giờ mở cửa, mã số thuế của riêng chi nhánh; `parentOrganization` trỏ về `@id` của Organization ở trang chủ. Online 100%: không áp dụng, dùng Organization hoặc OnlineStore. |
| VIII.3 | Schema Person | Đặt Schema Person hoàn chỉnh trên chính trang hồ sơ của cá nhân đó. |
| VIII.4 | Schema ProfilePage | Trang hồ sơ tác giả đánh dấu ProfilePage, lồng Person bên trong. |
| VIII.5 | Đúng loại theo khuôn trang | Theo bảng «VIII.5. Khuôn trang và rich result» dưới đây; bảng khuôn trang có cột «Google có rich result». |
| VIII.6 | Không khai khống | Schema chỉ khai thứ đang hiển thị trên trang (đánh giá, tác giả, giá, ngày cập nhật). |
| VIII.7 | Mạng lưới `@id` | `@id` mà trang con trỏ về đúng bằng `@id` khai ở trang chủ, từng ký tự. |
| VIII.8 | Không lỗi khi kiểm | Rich Results Test và Schema Markup Validator không báo lỗi: **0 lỗi** trên mỗi khối; Google Search Console không báo lỗi dữ liệu có cấu trúc. Cách kiểm theo mục «VIII.8. Bốn lớp kiểm» dưới đây. Kết quả ghi tách hai số: lỗi nghiêm trọng · cảnh báo. |
| VIII.9 | Đủ thuộc tính theo Google | Mỗi khối có đủ thuộc tính bắt buộc ở bảng «VIII.9. Thuộc tính theo Google»; thiếu dữ liệu thuộc tính khuyến nghị thì bỏ, ghi «chờ khách». |
| VIII.10 | Product đúng nhánh | Theo mục «VIII.10. Product»: chỉ trên trang một sản phẩm; chọn một nhánh merchant listing hoặc product snippet. Website không bán hàng: không áp dụng. |
| VIII.11 | Review đúng quy tắc | Theo mục «VIII.11. Đánh dấu review»: không có sao cho review doanh nghiệp tự đăng về mình; không gom điểm từ website khác. |
| VIII.12 | Quy tắc chung | Theo mục «VIII.12. Quy tắc chung của Google». |

### VIII.5. Khuôn trang và rich result

Thư viện tính năng của Google (Search gallery) và trang cập nhật tài liệu, kiểm ngày 12/11/2026.

| Khuôn trang | Loại schema | Google có rich result |
| --- | --- | --- |
| Trang chủ | Organization (hoặc OnlineStore), WebSite (`name`, `alternateName`, `url`); thêm LocalBusiness khi có địa điểm đón khách (VIII.2) | Có: Organization, Local business. WebSite là tín hiệu chính để Google chọn tên site; mỗi tên miền hoặc tên miền con một tên, thư mục con không có tên riêng |
| Trang chi nhánh | LocalBusiness, kiểu con cụ thể nhất | Có |
| Trang hồ sơ tác giả | ProfilePage lồng Person | Có (Profile page). Person đứng riêng: không có |
| Post | Article, kiểu cụ thể nhất | Có |
| Trang chi tiết sản phẩm | Product (VIII.10) | Có |
| Trang con (mọi khuôn trừ trang chủ) | BreadcrumbList | Có; hiện trên kết quả máy tính (từ 22/1/2025) |
| Category | ItemList: tuỳ chọn. Không đặt Product kèm giá | Không. Carousel chỉ cho Course, Movie, Recipe, Restaurant |
| Page | WebPage: tuỳ chọn | Không |
| Trang dịch vụ | Service: tuỳ chọn | Không |

Đã gỡ khỏi tài liệu Google, không kỳ vọng rich result: FAQ (ngừng hiện từ 7/5/2026, gỡ tài liệu 15/6/2026), Sitelinks search box tức SearchAction (gỡ 29/11/2024), Course info và Special announcement (gỡ 9/9/2025), Practice problem (gỡ 6/1/2026). HowTo không còn trong thư viện. Dự án cũ còn các khối này thì giữ hoặc gỡ đều được, ghi rõ trong bảng khuôn trang.

Chỗ lệch nguồn: Quy trình v6.2 bước 5.1 ghi «Category/Product: Product, ItemList; Post/Page: Article, WebPage». Bảng trên theo Google, Leader SEO duyệt 12/11/2026.

### VIII.8. Bốn lớp kiểm

1. Rich Results Test trên mã, rồi trên URL thật. Công cụ chỉ chấm loại Google hỗ trợ, mặc định user agent điện thoại, không đọc được trang bị robots.txt chặn hay cần đăng nhập. Mọi khối chạy thêm Schema Markup Validator; loại không có trong thư viện (WebPage, Service, Person đứng riêng, ItemList ở danh mục) Rich Results Test không chấm thì ghi «công cụ không chấm loại này».
2. URL Inspection trên vài URL thật mỗi khuôn trang; yêu cầu thu thập lại sau khi cài.
3. Báo cáo rich result trong Search Console: mục Enhancements; Product nằm ở Shopping. Báo cáo chỉ hiện khi Google tìm thấy mục hợp lệ của loại được hỗ trợ. Organization và Local business không có báo cáo riêng.
4. Báo cáo Manual actions không có «Structured data issue».

Cách ghi và chấm VIII.8:

- Mỗi khối một dòng: Công cụ · Số lỗi nghiêm trọng · Số cảnh báo (vấn đề không nghiêm trọng) · Nội dung từng mục. Ghi tách hai số để Leader SEO thấy, không gộp.
- Tiêu chuẩn là 0 lỗi (số cứng). Còn lỗi ở Rich Results Test, Schema Markup Validator hoặc báo cáo của Search Console thì VIII.8 Không đạt; sửa tới khi 0 lỗi.
- Cảnh báo: sửa phần sửa được. Phần còn lại ghi số, nội dung và lý do (ví dụ «chờ khách» cấp dữ liệu), đưa vào «Cần Leader SEO quyết».
- Theo Google, chỉ lỗi nghiêm trọng làm mục không hợp lệ; mục chỉ có vấn đề không nghiêm trọng vẫn hợp lệ. Thông tin này ghi kèm làm cảnh báo, không dùng để chấm Đạt khi còn lỗi.
- Lớp 3 (Search Console không báo lỗi dữ liệu có cấu trúc) thuộc tiêu chuẩn gốc. Lớp 2 và lớp 4 là phần kiểm thêm theo tài liệu Google sau khi cài; kết quả ghi riêng.

### VIII.9. Thuộc tính theo Google

| Loại | Bắt buộc | Nên có |
| --- | --- | --- |
| Organization | Không có | `name` (trùng tên site), `url`, `logo` (từ 112×112 px, URL thu thập được), `description`, `sameAs`, `address`, `telephone`, `email`, `legalName` (chỉ khi khác `name`), `taxID` (khớp nước trong `address`), `foundingDate`. Web bán hàng dùng kiểu OnlineStore |
| LocalBusiness | `name`, `address` | `geo` (ít nhất 5 chữ số thập phân), `openingHoursSpecification`, `telephone` kèm mã nước, `url`, `priceRange` dưới 100 ký tự |
| Article | Không có | `headline`, `image`, `datePublished`, `dateModified`, `author` (`name`, `url`) |
| ProfilePage | `mainEntity`; `name` của thực thể | `description`, `image` là ảnh thật, `sameAs` nếu có |
| Product, merchant listing | `name`, `image`, `offers` kiểu Offer có `price` lớn hơn 0 và `priceCurrency` ISO 4217 (VND) | Theo trang Merchant listing |
| Product, product snippet | `name` và một trong `review`, `aggregateRating`, `offers` | Theo trang Product snippet |
| BreadcrumbList | Từ 2 ListItem; mỗi mục `position`, `name`, `item` (mục cuối không cần `item`) | |

- `sameAs`: trang trên website khác có thêm thông tin về tổ chức hoặc người. Google không nêu số lượng; chỉ đưa hồ sơ còn sống, đủ thông tin, đang được dùng.
- Article: khai mọi tác giả đang hiện trên trang, mỗi người một mục `author`; `author.name` chỉ chứa tên (chức danh ở `jobTitle`, danh xưng ở `honorificPrefix`); có `author.url` hoặc `sameAs` trỏ trang định danh tác giả; Person cho người, Organization cho tổ chức; ngày theo ISO 8601 kèm múi giờ; ảnh tối thiểu 50.000 điểm ảnh (rộng × cao), đủ tỉ lệ 16:9, 4:3, 1:1.
- ProfilePage chỉ dùng khi trang nói về một người hoặc tổ chức gắn với chính website.
- Bộ thuộc tính đầy đủ hơn vẫn theo các tệp cẩm nang ở cuối nhóm VIII; thuộc tính bắt buộc theo bảng này.

### VIII.10. Product

- Chỉ đặt trên trang một sản phẩm (kể cả các biến thể của nó), không đặt trên trang danh mục hay trang liệt kê.
- Trang bán được hàng: nhánh merchant listing. Trang không bán trực tiếp: nhánh product snippet.
- Mã Product nằm trong HTML ban đầu, không sinh bằng JavaScript, vì mã sinh động làm Google thu thập giá và tình trạng hàng thưa và kém tin cậy hơn.

### VIII.11. Đánh dấu review

- Trang doanh nghiệp tự kiểm soát review về chính mình, dùng LocalBusiness hoặc Organization: không đủ điều kiện hiện sao, kể cả review nhúng từ widget bên thứ ba.
- Không gom review hay điểm đánh giá từ website khác vào mã.
- Không đưa review giả hoặc review có ưu đãi mà không công bố rõ (quy tắc Google thêm ngày 24/7/2026).
- Service không nằm trong danh sách loại được hiện sao.
- Có nhiều review lẻ thì phải có điểm tổng (`aggregateRating`).

### VIII.12. Quy tắc chung của Google

- Không chặn trang có schema bằng robots.txt, noindex hay cách chặn khác.
- Đánh dấu đủ mọi mục đang hiện, ví dụ mọi review trên trang.
- Ảnh trong schema liên quan tới trang, thu thập và lập chỉ mục được.
- Trang trùng lặp: đặt cùng mã trên mọi bản, không riêng bản canonical.
- Đủ thuộc tính bắt buộc; ít thuộc tính nhưng đúng tốt hơn nhiều thuộc tính sai.
- Giá, tình trạng hàng, điểm đánh giá, tác giả, ngày trong mã trùng với thứ người xem thấy; nội dung hết hạn thì gỡ khỏi mã.
- Mã hợp lệ không bảo đảm được hiển thị.

Chi tiết thuộc tính từng loại: `../cam-nang/schema-tong-quan.md` và các tệp `schema-organization.md`, `schema-local-business.md`, `schema-person.md`, `schema-article.md`, `schema-service.md`, `schema-product.md`.

## Bổ sung ngoài 8 nhóm

### B5. Chỉ số xác nhận Entity đã hình thành

| Mã | Chỉ số | Ngưỡng đạt | Cách kiểm | Nguồn |
| --- | --- | --- | --- | --- |
| B5.1 | Lượng search brand tự nhiên | **> 50 lượt/tháng** | Google Search Console → Performance → lọc Query chứa tên thương hiệu, tổng impressions/clicks 28 ngày gần nhất. | `eeat-entity.md` mục B5 |
| 5.6 | Kết quả xác thực trên Google | Search tên brand và tên author ra kết quả đã xác thực (social, vệ tinh, báo chí) ở **ít nhất 4–5 trang Google** | Skill `kiem-tra-entity`. | Quy trình v6.2 bước 5.6 · Hướng dẫn Offpage mục 2.2 |
| 5.6g | Dấu hiệu Google tự hiển thị (kiểm thêm) | Ghi trạng thái bốn dòng 5.6a → 5.6d dưới đây. Chấm riêng, không đổi kết luận của dòng 5.6 | Skill `kiem-tra-entity`. | Tài liệu Google |

Dấu hiệu Google tự hiển thị (dòng 5.6g, kiểm thêm bên cạnh ngưỡng 4–5 trang):

| Mã | Dấu hiệu | Cách kiểm |
| --- | --- | --- |
| 5.6a | Search tên brand có Business Profile hoặc knowledge panel; ghi panel có nút nhận quyền không | Search Google, chụp màn hình. Knowledge panel sinh tự động từ nhiều nguồn web; không có panel thì ghi «chưa có», không tính lỗi của bước nào |
| 5.6b | Tên site trên kết quả đúng tên thương hiệu; tên trong WebSite, `og:site_name`, thẻ title, tiêu đề trang chủ dùng cùng một tên, ngắn, không là cụm mô tả chung | Search tên brand, xem mã trang chủ |
| 5.6c | Favicon vuông, tối thiểu 8×8 px, nên lớn hơn 48×48 px, URL ổn định, Googlebot-Image thu thập được; logo Organization từ 112×112 px | Search tên brand, mở tệp favicon và logo |
| 5.6d | Báo cáo rich result không có mục không hợp lệ; Manual actions không có «Structured data issue», «Unnatural links to your site» | Search Console |

Sau khi sửa trên website, chờ Google thu thập lại rồi mới chấm 5.6a → 5.6c. Thông tin sai trong knowledge panel báo qua nút Feedback khi trang đã đánh dấu được thu thập lại ít nhất một tuần.

Đầu ra ⑥ chấm theo dòng 5.6: ngưỡng ít nhất 4–5 trang là điều kiện, như Quy trình v6.2. Bốn dấu hiệu 5.6a → 5.6d ghi ở bảng riêng trong biên bản; dấu hiệu nào chưa có thì ghi «chưa có» kèm việc cần làm, không làm dòng 5.6 đổi kết luận. Google không có tài liệu coi số trang kết quả là dấu hiệu thực thể: thông tin này nằm ở mục «Cảnh báo theo nguồn ngoài». B5.1 không nằm trong điều kiện đầu ra ⑥ của Quy trình; ghi để theo dõi. Chưa đạt B5.1 thì phần Offpage và Traffic User Search cần đẩy tiếp trước khi kỳ vọng vào kết quả của Entity.

### C2. Tín hiệu E-E-A-T trên từng bài viết

| Mã | Hạng mục | Điều kiện đạt |
| --- | --- | --- |
| C2.1 | Tác giả hiển thị | Tên tác giả hiện ngay dưới tiêu đề bài, có link về trang hồ sơ tác giả. |
| C2.2 | Ngày tháng | Hiện ngày xuất bản và/hoặc ngày cập nhật cuối. Ngày cập nhật chỉ đổi khi nội dung đổi thật, không đổi ngày chỉ để trông mới. |
| C2.3 | Độ chính xác | Số liệu, quy định, mốc thời gian trong nội dung chính đúng. |
| C2.4 | Dẫn nguồn | Nội dung chính có link tới nguồn chứng minh hoặc trang uy tín trong ngành. |

## Cảnh báo theo nguồn ngoài

Chỗ tài liệu Google nói khác tiêu chuẩn nội bộ. Tiêu chuẩn giữ nguyên giá trị và vai trò chấm. Agent ghi phần Google bên cạnh kết quả chấm, nêu Google nói gì, không dùng nó để đổi kết luận Đạt hay Không đạt.

| Dòng | Tiêu chuẩn SEODO (giữ) | Tài liệu Google | Cách ghi |
| --- | --- | --- | --- |
| 5.6 | Kết quả đã xác thực ở ít nhất 4–5 trang Google, điều kiện của đầu ra ⑥ | Không có tài liệu coi số trang kết quả là dấu hiệu thực thể. Dấu hiệu Google tự hiển thị: Business Profile hoặc knowledge panel, tên site, favicon và logo, rich result và Manual actions | Chấm 5.6 theo 4–5 trang. Bốn dấu hiệu 5.6a → 5.6d ghi bảng riêng (dòng 5.6g) |
| B5.1 | Search brand trên 50 lượt/tháng | Không có hướng dẫn cho ngưỡng này | Giữ ngưỡng và vai trò như `eeat-entity.md` mục B5 |
| VIII.8 | 0 lỗi ở Rich Results Test và Schema Markup Validator | Chỉ lỗi nghiêm trọng làm mục không hợp lệ; vấn đề không nghiêm trọng vẫn hợp lệ | Chấm theo 0 lỗi. Ghi tách số lỗi nghiêm trọng và số cảnh báo |
| V.3 | 15–20 ảnh thể hiện quy mô công ty | Ảnh do doanh nghiệp tự chụp tại địa điểm; không ảnh kho, ảnh ghép, ảnh chụp màn hình | Đếm như trước. Ghi riêng số ảnh không phải tự chụp |
| V.7 · VII.2 | Tối thiểu 10 đánh giá 5 sao | Cấm đổi đánh giá lấy ưu đãi, chỉ mời khách hài lòng, đánh giá từ nhân viên hay người thân | Giữ ngưỡng. Cách xin đánh giá phạm điều cấm thì ghi cảnh báo, đưa vào «Cần Leader SEO quyết» |
| III.8 · IV.8 | Tối thiểu 200 Brand Social, tối thiểu 100 Author Social | Không nêu số lượng hồ sơ; `sameAs` chỉ nên gồm hồ sơ còn sống, đang được dùng | Giữ ngưỡng. `sameAs` chỉ lấy hồ sơ lõi; số hồ sơ lõi ghi riêng |
| Mốc 80% bộ social được index (biểu mẫu) | 80% | Không gửi được yêu cầu index cho URL của site khác; toán tử site: có thể không trả đủ | Giữ mốc. Chưa đạt thì ghi số đo, số chuẩn, «chưa đạt» |
| V.4 · V.5 | 1–2 ảnh mỗi ngày; 2 ngày 1 bài, tối thiểu 10 bài | Bài quá 6 tháng bị lưu trữ; bài nên có tin thật làm lý do đăng | Giữ nhịp. Ghi số bài đã bị lưu trữ nếu có |

## Dữ liệu cần thu từ khách (bước 1.3)

Quy trình v6.2 ghi bước 1.3 thu «NAP, hồ sơ năng lực, thông tin Author và kho ảnh» nhưng không kèm mẫu form. Danh mục dưới đây gom từ các dòng tiêu chuẩn ở trên và từ các tệp schema cần dữ liệu khách. Skill `thu-ho-so-doanh-nghiep` chấm Đủ / Thiếu / Chưa rõ theo từng trường.

| Nhóm hồ sơ | Trường | Dùng cho |
| --- | --- | --- |
| NAP | Tên thương hiệu · địa chỉ vật lý chính thức · số điện thoại công khai · mô tả · website | I.1 → I.5 và mọi nhóm sau |
| Hồ sơ năng lực | Tên pháp lý · mã số thuế · số giấy phép kinh doanh · thông tin đăng ký Bộ Công Thương · email theo tên miền · Leader SEO | VI.2 · VIII.1 |
| Hồ sơ năng lực | Ngày thành lập · giờ làm việc · danh mục ngành nghề · dịch vụ/sản phẩm · thuộc tính dịch vụ và thanh toán | V.1 · V.8 |
| Hồ sơ năng lực | Tầm nhìn, sứ mệnh, lịch sử hình thành · đội ngũ chủ chốt · review từ khách hàng · giấy chứng nhận, bằng khen · bài báo nói về thương hiệu · social đang có | VI.3 · VI.7 · VIII.1 |
| Hồ sơ năng lực | Danh sách chi nhánh: tên, địa chỉ, SĐT, giờ mở cửa, mã số thuế chi nhánh nếu có, link map | VI.3 · VI.4 · VIII.2 |
| Thông tin Author | Họ tên · chức danh · tiểu sử · lĩnh vực chuyên môn · bằng cấp, chứng chỉ · social cá nhân đang có | IV.1 → IV.3 · VI.5 · VI.6 · VIII.3 |
| Thông tin Author | Ảnh chân dung thật, ảnh banner · xác nhận của chính tác giả cho dùng tên và ảnh | IV.5 · IV.7 |
| Kho ảnh | Logo · banner · ảnh công ty, ảnh nhân sự và Leader SEO; đủ để chọn 15–20 ảnh cho Google Map. Mỗi ảnh ghi nguồn: doanh nghiệp tự chụp tại địa điểm, hay ảnh kho, ảnh dựng. Mốc 15–20 đếm như trước, trên số ảnh dùng được; số ảnh tự chụp ghi riêng làm cảnh báo, không đổi cách đếm | II · III.5 · III.6 · V.3 · VI.3 |
| Điều kiện GBP | Khách tới địa điểm hay doanh nghiệp tới nơi khách · địa chỉ có phải văn phòng ảo, co-working · có biển hiệu cố định không · khu vực phục vụ (tối đa 20) · số điện thoại địa phương do doanh nghiệp kiểm soát · tháng, năm khai trương thật · giờ làm việc và giờ ngày lễ | V.1 · V.2 · mục «V. Google Business Profile theo tài liệu Google» |
| Tình trạng GBP | Hồ sơ đang có không; ai là chủ sở hữu, email nào; có hồ sơ trùng không; người có mặt tại địa điểm để quay video xác minh. SEODO xin quyền quản lý, khách giữ quyền sở hữu | V.2 · V.9 |
| Cách xin đánh giá | Doanh nghiệp đang xin đánh giá thế nào; có ưu đãi đổi đánh giá không; có chỉ mời khách hài lòng không | V.7 · VII.2 |
| Dữ liệu schema | Tên pháp lý chỉ khi khác tên thương hiệu · mã số thuế · ngày thành lập · tệp logo từ 112×112 px · hồ sơ mạng xã hội doanh nghiệp đang thật sự dùng và người quản trị. Web bán hàng: giá, đơn vị tiền, tình trạng hàng, mã sản phẩm, chính sách giao hàng và đổi trả | VIII.1 · VIII.9 · VIII.10 |
| Thông tin Author thêm | Tên hiển thị đúng như ký bài · chức danh tách riêng · URL hồ sơ tác giả đang có · hồ sơ mạng xã hội tác giả tự quản | IV.1 · VI.5 · VIII.9 |

Bằng cấp, giải thưởng, chứng nhận chỉ tính Đủ khi khách gửi tệp hoặc link chứng minh.

## Ca thường gặp, áp cho mọi bước Entity

- **Khách đổi tên, địa chỉ hoặc số điện thoại giữa chừng.** Dừng tạo mới ở mọi kênh. Quay về bước 1.3 chốt bản NAP chuẩn mới có khách xác nhận, rồi sửa toàn bộ website, schema, GBP, social đã làm. Không sửa lẻ từng kênh, không để hai bản NAP cùng tồn tại.
- **Chưa có tác giả thật.** Không dựng tác giả ảo, không đặt tên giả, không dùng ảnh lấy trên mạng hay ảnh AI, không soạn tiểu sử thay. Các dòng cần Author chấm Không đạt, ghi «chờ khách»; Account xin khách chỉ định người có kinh nghiệm hoặc chuyên môn đúng chủ đề.
- **Doanh nghiệp nhiều chi nhánh.** NAP thương hiệu dùng địa chỉ chính thức do khách chọn. Mỗi chi nhánh một dòng dữ liệu riêng, một trang chi nhánh và một Schema LocalBusiness riêng (VIII.2). Có lập GBP và social riêng cho từng chi nhánh hay không: nguồn chưa quy định. Agent chọn, ghi lý do, đưa vào mục «Cần Leader SEO quyết».
- **Nền tảng giới hạn ký tự mô tả hoặc thiếu trường.** Rút phần Meta Description, giữ nguyên Địa chỉ và SĐT; ghi giới hạn vào sổ. Nền tảng không có trường địa chỉ, số điện thoại thì chấm theo các trường nền tảng có. Cách xử lý này chưa có trong nguồn; ghi vào mục «Cần Leader SEO quyết» khi nộp bộ hồ sơ.
- **Tài khoản social bị khoá hoặc bị xoá.** Ghi trạng thái vào sổ, không tính vào mốc 200 và 100.
- **Chưa có quyền GBP, GSC.** Dòng cần số từ công cụ ghi «chưa có số»; Account xin quyền và ghi `so-lich-su-khach`.
