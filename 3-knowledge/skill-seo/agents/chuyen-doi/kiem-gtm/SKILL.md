---
name: kiem-gtm
description: Kiểm việc cài Google Tag Manager trên website MSC - container đã chạy trên mọi trang, tag chạy thật khi xem bằng Preview, không trùng mã đo; soạn sẵn thay đổi cần sửa để người làm sau khi Leader SEO duyệt. Dùng khi dựng đo lường lần đầu và mỗi khi nghi số đo bị sai sau khi website thay đổi.
---

# Kiểm Google Tag Manager

**Agent MSC:** Chuyển đổi · **Luồng:** lần đầu dựng đo lường; khi website đổi giao diện, nền tảng, phần đầu trang; giao lẻ qua MSC Workflow · **Người duyệt:** Leader SEO · **Gốc:** SEODO Chuyển đổi/kiem-gtm
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Nguồn:** Quy trình v6.2; Tiêu chuẩn Đo lường
**Tham khảo:** [Install a web container](https://support.google.com/tagmanager/answer/14847097?hl=en) · [Preview and debug containers](https://support.google.com/tagmanager/answer/6107056?hl=en) · [Publishing, versions, and approvals](https://support.google.com/tagmanager/answer/6107163?hl=en)

## Khi nào dùng

- Lần đầu dựng đo lường: ngày 3 → ngày 6 kể từ ngày bắt đầu đợt SEO, sau khi container được cài hoặc tiếp nhận.
- Sau khi website MSC đổi giao diện, đổi nền tảng hoặc phần đầu trang bị sửa.
- Sau khi người làm xong một thay đổi GTM do skill này soạn: kiểm lại đúng các URL đã lỗi.

## Đầu vào

- Địa chỉ website (Hồ sơ dự án) và danh sách khuôn trang chính: trang chủ, chuyên mục, trang dịch vụ, bài viết, liên hệ, trang đặt lịch, trang cảm ơn nếu có.
- Quyền GTM do Leader SEO cấp hoặc, nếu chưa có quyền, mã nguồn trang tải được từ bên ngoài.
- Mã container và mã đo GA4 website MSC dùng (Hồ sơ dự án).
- Tiêu chuẩn Đo lường `../../../tieu-chuan/do-luong.md`; «mục» ở dưới là mục của tệp này.

Thiếu đầu vào nào thì làm phần làm được, ghi «chưa có» ở phần thiếu, nêu thiếu gì và ai cấp; không đoán, không tự điền. Chỉ dừng khi không làm được phần nào.

## Cách làm

1. Tải mỗi khuôn trang một URL đại diện, tìm mã container trong mã nguồn theo hai dạng mã cài ở mục 1; ghi mã container và vị trí mã trên từng trang. Thiếu `<noscript>` không tính lỗi. Kiểm theo khuôn trang vì giao diện thường dùng mẫu riêng cho từng loại trang, sót một mẫu là mất số của cả loại đó.
2. So mã container tìm thấy với mã của website MSC. Trang thiếu, có container lạ, hoặc mã nằm ngoài `<head>` thì ghi vào danh sách lỗi. Có quyền thì mở Tag coverage (mục 1) để bắt trang lẻ mà danh sách khuôn trang sót.
3. Kiểm **trùng mã đo** theo bốn ca ở mục 1: trên cùng một trang, mã đo GA4 chỉ được nạp một đường và khớp Measurement ID của luồng dữ liệu. Trùng mã làm số phiên và chuyển đổi tăng gấp đôi, nên phải báo trước khi dùng số.
4. Nếu có quyền GTM: ghi phiên bản đang chạy ở Versions (số, tên, ngày Published); chạy Preview trên từng khuôn trang và từng hành động chuyển đổi (đặt lịch, để lại số điện thoại, bấm gọi hotline, nhắn Zalo), ghi tag nào chạy, tag nào không, trigger nào (mục 2), vì mã nguồn chỉ cho biết container có mặt; liệt kê tag lỗi và tag không có trigger. Preview chỉ xem, không đổi gì trên container.
5. Site có banner cookie: ghi chế độ Consent Mode (mục 4).
6. Nếu chưa có quyền GTM: chỉ kết luận được phần nhìn thấy từ mã nguồn trang. Ghi rõ «chưa kiểm được bên trong container» và mục nào còn bỏ ngỏ. Đọc thêm bản container đã xuất bản, không cần quyền:
   - Mở `https://www.googletagmanager.com/gtm.js?id=GTM-XXXXXXX` (mã container của website MSC). Tệp này chứa cấu hình của phiên bản đang chạy: tag, trigger, điều kiện. Tìm `__gaawe` (tag sự kiện GA4, kèm tên sự kiện), `__googtag` hoặc `__gaawc` (Google tag, kèm Measurement ID), `__awct` (tag chuyển đổi Google Ads), `__html` (tag HTML tự viết), `__cvt_` (tag theo mẫu cộng đồng). Trigger: `__lcl`, `__cl` (bấm link, bấm phần tử), `__fsl` (gửi form), `__evl` (phần tử hiện ra), `__hl` (đổi lịch sử, web một trang).
   - Điều kiện của trigger ghi đúng tên sự kiện dataLayer mà tag chờ (dạng `"arg1":"tên_sự_kiện"`). Đối chiếu với tên sự kiện trang thật sự đẩy ra (xem `window.dataLayer` sau khi gửi form thử). Lệch một chữ là tag không bao giờ chạy mà không báo lỗi gì.
   - GTM bỏ hẳn khỏi bản xuất bản những tag bị tạm dừng, tag thiếu trường bắt buộc, tag có giá trị sai, tag không có trigger. Vì vậy không thấy tag thì chỉ ghi «không thấy tag nào đang chạy», không ghi «không có tag». Chuỗi `__paused` có trong mọi container (danh sách loại tag của GTM), không phải bằng chứng có tag tạm dừng.
   - Tag có thể bị trigger chặn (exception) dù tag, trigger chạy và đích gửi đều đúng. Không đọc ra được danh sách chặn thì ghi «chưa rõ».
   - Bản đọc sạch không chứng minh đo đúng: phần chưa xuất bản trong workspace, nội dung mẫu tag tự viết, bảng tra, biến dựng sẵn đang bật đều không thấy được. Ghi các phần này vào «chưa kiểm được», chờ có quyền GTM.
   (lấy từ skill conversion-tracking, bộ marketingskills, 25/11/2026)
7. Soạn sẵn việc sửa, agent không tự sửa container hay mã nguồn website. Mỗi việc ghi: thay đổi cụ thể (tag, trigger, biến, hoặc đoạn mã sửa web), người làm (Team SEO với GTM; Quản trị website MSC với mã nguồn), cách lấy mốc hoàn tác GTM theo mục 3 và backup tệp website, cách hoàn tác, cách kiểm sau khi làm. Ghi kèm các điều người làm phải giữ: không bấm Publish để lấy mốc, vì Publish đẩy mọi thay đổi chưa kiểm của workspace lên website; trước khi gỡ hay thay container, kiểm Search Console có xác minh bằng container đó không; sửa code ưu tiên mu-plugin hoặc child theme riêng của MSC, không sửa thẳng theme gốc nếu có cách khác; xuất bản thì đặt tên, mô tả phiên bản và ghi sổ mốc (mục 17). Nộp Leader SEO duyệt; người làm sau khi Leader SEO duyệt.
8. Người làm xong thì agent chạy lại skill này trên đúng các URL đã lỗi; kiểm live mã trạng thái, giao diện, form đặt lịch, form để lại số điện thoại, nút gọi, nút Zalo còn chạy. Kết luận «đã nhận dữ liệu» ghi theo hai mốc thời gian ở mục 2.

## Tiêu chuẩn đầu ra

- [ ] Container của website MSC có trên mọi khuôn trang đã kiểm, trong `<head>`.
- [ ] Container đã xuất bản (live); có số và ngày Published của phiên bản đang chạy.
- [ ] Không có tag lỗi; có quyền GTM thì đã chạy Preview trên từng khuôn trang.
- [ ] Không trùng mã đo: mỗi mã đo GA4 chỉ nạp một đường trên mỗi trang.
- [ ] Site có banner cookie: đã ghi chế độ Consent Mode.
- [ ] Mỗi việc cần sửa có thay đổi soạn sẵn, người làm, mốc hoàn tác theo mục 3, cách hoàn tác và cách kiểm.
- [ ] Việc người đã làm có kết quả agent kiểm lại trên đúng các URL đã lỗi.
- [ ] Mỗi kết luận có URL đã kiểm và ngày kiểm.
- [ ] Mục nào chưa kiểm được vì thiếu quyền được ghi rõ.
- [ ] Mỗi kết luận có nhãn bằng chứng: Quan sát · Được báo · Suy ra.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Kết quả bước trên việc ở MSC Workflow: biên bản «Kiểm GTM» gồm bảng URL đã kiểm (Khuôn trang · URL · Mã container tìm thấy · Vị trí mã · Mã đo tìm thấy · Kết quả Preview · Kết quả · Nhãn bằng chứng) · phiên bản đang chạy · chế độ Consent Mode · việc cần sửa đã soạn sẵn (thay đổi · người làm · mốc hoàn tác · cách hoàn tác · cách kiểm) · kết quả kiểm lại việc đã làm · Cần Leader SEO quyết (từng điểm agent đã tự chọn, phương án đã chọn và lý do).

Nhãn bằng chứng cho từng kết luận: **Quan sát** là agent tự thấy (mã nguồn đã tải, `gtm.js`, Preview, yêu cầu mạng, màn hình GTM hoặc GA4); **Được báo** là Team SEO hay Quản trị website MSC kể lại; **Suy ra** là agent lập luận từ dữ kiện khác. Ghi «Suy ra» là bình thường; ghi «Quan sát» cho điều chỉ suy ra là lỗi nặng, vì người đọc biên bản không phát hiện được. Kết luận nhớ từ hiểu biết chung mà không mở nguồn trong lần kiểm này thì ghi «chưa kiểm chứng». (lấy từ skill conversion-tracking, bộ marketingskills, 25/11/2026)

Nộp Leader SEO.

- **Bước kế tiếp:** `kiem-gsc-bing` và `kiem-ga4-chuyen-doi`; ba biên bản gộp thành bộ biên bản đo lường của website MSC. Còn lỗi thì người làm sửa sau khi Leader SEO duyệt, rồi chạy lại skill này trên đúng các URL đã lỗi.
- Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả.
