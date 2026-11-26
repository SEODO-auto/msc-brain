---
name: kiem-ga4-chuyen-doi
description: Kiểm GA4 và sự kiện chính (key event) đo chuyển đổi của website MSC - đặt lịch, để lại số điện thoại, bấm gọi hotline, nhắn Zalo - mỗi hành động có sự kiện chính riêng, đã bắn thử và nhận được dữ liệu; soạn sẵn cấu hình còn thiếu để người làm sau khi Leader SEO duyệt. Dùng khi dựng đo lường lần đầu và khi số chuyển đổi bất thường.
---

# Kiểm GA4 và sự kiện chính (chuyển đổi)

**Agent MSC:** Chuyển đổi · **Luồng:** lần đầu dựng đo lường; khi số chuyển đổi bất thường; giao lẻ qua MSC Workflow · **Người duyệt:** Leader SEO · **Gốc:** SEODO Chuyển đổi/kiem-ga4-chuyen-doi
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Nguồn:** Quy trình v6.2; Tiêu chuẩn Đo lường
**Tham khảo:** [Mark events as key events](https://support.google.com/analytics/answer/13128484?hl=en) · [Conversions vs. key events](https://support.google.com/analytics/answer/13965727?hl=en) · [Monitor events in DebugView](https://support.google.com/analytics/answer/7201382?hl=en)

## Khi nào dùng

- Lần đầu dựng đo lường: ngày 3 → ngày 6 kể từ ngày bắt đầu đợt SEO, sau `kiem-gtm`.
- Khi số chuyển đổi về 0 hoặc tăng vọt không rõ lý do. Không kết luận «về 0» từ số của hôm nay và hôm qua, vì theo Google, GA4 xử lý dữ liệu trong 24–48 giờ.
- Sau khi người làm xong một cấu hình sự kiện do skill này soạn: bắn thử lại từ bước 4.

## Đầu vào

- Quyền GA4 của tài sản, mức xem (Leader SEO cấp).
- Biên bản `kiem-gtm` (đã loại trùng mã đo).
- Hành động chuyển đổi chính của MSC: đặt lịch, để lại số điện thoại, bấm gọi hotline, nhắn Zalo. Đối chiếu Compass › Mục tiêu quý từng team (KPI lead, lịch hẹn và cách đo) và Hồ sơ dự án (website, form, hotline, Zalo OA đang dùng).
- Tiêu chuẩn Đo lường `../../../tieu-chuan/do-luong.md`; «mục» ở dưới là mục của tệp này.
- `../../../tieu-chuan/y-te.md` (YT-04, phần đo lường).

Thiếu đầu vào nào thì làm phần làm được, ghi «chưa có» ở phần thiếu, nêu thiếu gì và ai cấp; không đoán, không tự điền. Chỉ dừng khi không làm được phần nào.

## Cách làm

1. Lập bảng **bốn hành động chuyển đổi** của MSC. Với từng hành động, ghi trên website đang làm bằng gì: form nào, trang đặt lịch nào (công cụ nhúng hay form riêng), link gọi, nút Zalo. Hành động web chưa có thì ghi «web chưa có», không đo thay bằng hành động khác. Compass ghi thêm hành động khác thì thêm dòng, ghi nguồn.
2. Mở Admin → Data display → Events, liệt kê các sự kiện đang là **sự kiện chính (key event)**. Với từng sự kiện, ghi nó đo hành động gì, phương pháp đếm, ngày đánh dấu nếu biết (mục 10). «Conversion» ở mục Advertising là số của Google Ads, không lấy làm KPI SEO.
3. Đối chiếu: mỗi hành động ở bước 1 phải có một sự kiện chính khớp. Sự kiện đo lường nâng cao (danh sách ở mục 10) như `page_view` hay `scroll` đang bị đánh dấu thì ghi lại; chúng không tính là đúng nghiệp vụ, vì không phản ánh việc MSC có thêm người bệnh liên hệ.
4. **Bắn thử** từng sự kiện chính, rồi xác nhận sự kiện xuất hiện trong DebugView hoặc Realtime theo mục 2. Bấm đồng ý ở banner cookie trước, vì DebugView không hiện sự kiện khi chưa đồng ý. Ghi giờ bắn thử và ảnh chụp. Bấm gọi, bấm Zalo agent bắn thử bằng Preview. Gửi form, đặt lịch thử tạo lead thật trong hệ thống MSC: Team SEO làm, hoặc agent làm khi việc trên MSC Workflow ghi rõ cho phép; báo trước bộ phận nhận lead, lịch hẹn. Sự kiện chưa bắn thử được thì ghi rõ.
   **Form chỉ đếm khi gửi thành công.** Sự kiện form phải bắn khi form báo gửi thành công, không bắn khi bấm nút Gửi: bấm nút thì đếm cả lần nhập thiếu, lần bị chặn spam, lần máy chủ từ chối. Khi bắn thử, gửi thêm một lần cố ý để trống trường bắt buộc: lần này không được sinh sự kiện. Trang cảm ơn dùng làm điều kiện thì kiểm thêm hai ca: tải lại trang cảm ơn và mở thẳng URL trang cảm ơn; cả hai không được đếm thêm. Form hiện chữ báo thành công ngay trên trang (AJAX) thì URL không đổi, trigger theo trang cảm ơn sẽ đếm 0 mà không báo lỗi.
   Bảng tín hiệu thành công của form WordPress hay gặp (nhận diện plugin trong mã nguồn ở cột 2):

   | Plugin | Dấu hiệu trong mã nguồn | Tín hiệu gửi thành công | Lưu ý |
   | --- | --- | --- | --- |
   | Contact Form 7 | `wp-content/plugins/contact-form-7/`, `wpcf7` | Sự kiện DOM `wpcf7mailsent` | Không dùng `wpcf7submit` (bắn cả khi lỗi); `wpcf7invalid`, `wpcf7spam`, `wpcf7mailfailed` là thất bại |
   | Elementor Pro Forms | `elementor-form` | jQuery `submit_success` trên `document` | Bắt bằng `jQuery(document).on(...)`; `addEventListener` thường không bắt được, lỗi hay gặp khi kiểm |
   | WPForms | `wpforms-` | AJAX: jQuery `wpformsAjaxSubmitSuccess`; không AJAX: khối `.wpforms-confirmation-container-full` hoặc `#wpforms-confirmation-<id>` hiện sau khi tải lại | Mặc định không AJAX, trang tải lại cùng URL |
   | Gravity Forms | `gform_wrapper` | AJAX: jQuery `gform_confirmation_loaded`; không AJAX, xác nhận dạng chữ: phần tử `.gform_confirmation_message` hoặc `#gform_confirmation_wrapper_<id>` | Sự kiện jQuery, `addEventListener` không bắt được; form nhiều trang có `gform_page_loaded` không phải gửi xong |
   | Fluent Forms | `wp-content/plugins/fluentform/` | jQuery `fluentform_submission_success` | Một lần gửi phát nhiều sự kiện, chỉ đếm một lần |
   | Forminator | `wp-content/plugins/forminator/`, `forminator-custom-form` | AJAX: jQuery `forminator:form:submit:success`; không AJAX: `.forminator-response-message.forminator-success` hiện ra | |
   | Ninja Forms | `wp-content/plugins/ninja-forms/` | Kênh `forms` của Radio, `submit:response` không có `errors` | Cần bật hành động lưu bài gửi (Record Submission) |
   | Formidable Forms | `wp-content/plugins/formidable/`, `frm_form_` | jQuery `frmFormComplete` hoặc `frmBeforeFormRedirect`; không AJAX: `.frm_message` hiện ra | |
   | Divi | `et_pb_contact_form` | Khối `.et_pb_success_message` hiện ra sau khi form bị gỡ, không có `.et_contact_error` | Suy từ giao diện, gãy khi Divi đổi mã |
   | WS Form | `wp-content/plugins/ws-form/`, `wsf-form` | jQuery `wsf-submit-success` | |

   Form tự viết hoặc plugin không có trong bảng: đợi chữ báo thành công hiện ra sau khi bấm gửi, và không có lỗi hiện ra. Web Việt thường báo bằng tiếng Việt, nên phải nhận cả chữ Việt, ví dụ «Cảm ơn bạn đã gửi», «Gửi thành công», «Đã gửi», «Đăng ký thành công», «Đã nhận được thông tin», «Chúng tôi sẽ liên hệ», bên cạnh chữ tiếng Anh («thank you», «success», «submitted»). Chữ báo lỗi để loại: «bắt buộc», «không hợp lệ», «vui lòng nhập», «vui lòng điền», «lỗi», «thất bại», «thử lại», «đang gửi». Chỉ xét chữ hiện ra trong vùng form sau khi bấm gửi, vì chữ «Cảm ơn» có thể có sẵn ở chỗ khác trên trang. Mở form thật, gửi thử và chép đúng câu báo thành công của web đó vào biên bản; không đoán câu chữ. Cách dò này yếu hơn tín hiệu riêng của plugin, có plugin thì dùng tín hiệu ở bảng.
   (lấy từ skill conversion-tracking, bộ marketingskills, 25/11/2026; phần chữ tiếng Việt do SEODO thêm)
5. Kiểm sự kiện bắn đúng một lần cho mỗi hành động. Bắn hai lần thì kiểm nguyên nhân trùng mã đo (quay lại `kiem-gtm`). Website MSC không có thanh toán trực tuyến thì ghi `purchase` «không áp dụng»; có thì `purchase` phải có `transaction_id` (mục 10).
6. Kiểm GA4 đã nhận dữ liệu từ kênh tìm kiếm tự nhiên theo định nghĩa ở mục 12, vì số SEO lọc theo kênh này.
7. Kiểm Team SEO đã có quyền xem GA4, và số GA4 đã về Nexus cho `keo-so-kpi` (đọc thử một sự kiện chính ở Nexus, so với GA4 cùng khoảng ngày). Thiếu thì ghi vào việc cần làm, nêu ai cấp quyền, ai nối dữ liệu.
8. Lead thử, lịch hẹn thử do bắn thử tạo ra: ghi giờ, báo bộ phận nhận lead, lịch hẹn để bỏ qua và để loại khỏi số lead, lịch hẹn ở Nexus.
9. Ghi ba cấu hình ở mục 11: bộ lọc traffic nội bộ (để số thử không lẫn vào KPI), List unwanted referrals (web có cổng thanh toán hoặc công cụ đặt lịch bên thứ ba thì khai tên miền đó, thiếu thì lượt đặt lịch bị gán cho tên miền trung gian), Data retention. Đổi cấu hình: agent soạn, Team SEO làm sau khi Leader SEO duyệt.
10. Thiếu sự kiện: agent soạn sẵn cấu hình trong GTM và GA4 (tag, trigger, tên sự kiện, đánh dấu sự kiện chính), mốc hoàn tác GTM theo mục 3 (không bấm Publish để lấy mốc), cách hoàn tác, cách kiểm. Team SEO làm sau khi Leader SEO duyệt; agent bắn thử lại từ bước 4 và ghi ngày đánh dấu vào sổ mốc (mục 17), vì chuỗi số chỉ có từ ngày đó.
    Tên sự kiện: để lại số điện thoại qua form giữ `generate_lead` (mục 10). Đặt lịch không có sự kiện khuyến nghị riêng của Google: tách tên riêng để số đặt lịch không lẫn số để lại số điện thoại; tên cụ thể nguồn chưa quy định, agent tạm đặt `book_appointment`, đưa vào «Cần Leader SEO quyết». Bấm gọi và bấm Zalo theo mẫu đính kèm: `click_phone`, `click_zalo`; tên tag dạng «GA4 - click_phone», tên trigger dạng «CTA - Click số điện thoại», «CTA - Click Zalo». Mỗi kênh một tên riêng, không gộp vào `generate_lead`, vì gộp thì số form, số đặt lịch, số cuộc gọi lẫn vào nhau. Container đã có tên khác cho cùng hành động thì giữ tên đang chạy để không đứt chuỗi số, ghi vào biên bản. Không gửi tên, số điện thoại, nội dung form của người bệnh vào tham số sự kiện, vì Google Analytics không cho gửi thông tin nhận diện cá nhân.
    **Đo bấm gọi.** Trigger bấm link có URL bắt đầu bằng `tel:`. Đây là ý định gọi, không phải cuộc gọi đã nghe máy; ghi rõ như vậy trong biên bản. Số cuộc gọi thật đọc ở Nexus, đặt cạnh, không cộng; Nexus chưa có thì dùng số theo dõi cuộc gọi hay không là việc Leader SEO quyết. Kiểm trước khi soạn: hotline trên web phải là link `tel:`; số nằm trong ảnh hoặc chữ thường không có link thì không đo được, ghi vào việc cần sửa cho Quản trị website MSC. Bấm hai lần liền trên điện thoại dễ đếm đôi; bắn thử bằng cách bấm hai lần và xem số sự kiện. Chỉ gửi hotline công khai của MSC kèm sự kiện.
    **Đo bấm Zalo.** Trigger bấm link có URL chứa `zalo.me`, gồm `zalo.me/<số hoặc mã OA>`, `chat.zalo.me`, `oa.zalo.me`. Nút chat Zalo nhúng dạng iframe thì GTM không thấy cú bấm bên trong khung; chỉ đo được nút, link nằm trên trang. Công cụ đặt lịch nhúng iframe cũng vậy: ghi «chưa đo được bên trong khung», đề xuất cách đo vào «Cần Leader SEO quyết». Bắn thử bằng Preview trên cả máy tính và điện thoại, vì nút Zalo nổi thường chỉ hiện trên điện thoại. Số tin nhắn thật đọc ở Nexus, đặt cạnh, không cộng.
    (lấy từ skill conversion-tracking, bộ marketingskills, 25/11/2026; phần Zalo và tên sự kiện do SEODO thêm)
11. **Quyền riêng tư trong đo lường** theo `../../../tieu-chuan/y-te.md` YT-04, vì dữ liệu sức khoẻ là dữ liệu cá nhân nhạy cảm:
    - Rà tên sự kiện, tag, biến GTM, tham số GA4 và Pixel (nếu container có), và URL do form, trang cảm ơn, công cụ đặt lịch sinh ra (phần sau dấu `?`, `#`). Không chỗ nào được chứa tên bệnh, triệu chứng, dịch vụ nhạy cảm, tên, số điện thoại, email hay mã định danh người bệnh. Gặp thì ghi trích nguyên văn, vị trí, và soạn cách gỡ ở việc cần làm.
    - Tên sự kiện đặt theo hành động (đặt lịch, gửi form, bấm gọi, bấm Zalo), không theo bệnh hay dịch vụ nhạy cảm; không đặt kiểu `dat_lich_<tên bệnh>`. Cần tách số theo dịch vụ thì đưa vào «Cần Leader SEO quyết», không tự thêm tham số.
    - Lead thử, lịch hẹn thử chỉ ghi giờ và kênh vào biên bản, không chép nội dung form ra khỏi hệ thống của MSC.

## Tiêu chuẩn đầu ra

- [ ] Có bảng bốn hành động chuyển đổi (đặt lịch, để lại số điện thoại, bấm gọi hotline, nhắn Zalo), mỗi hành động ghi cách web đang làm hoặc «web chưa có», kèm nguồn.
- [ ] Mỗi hành động web đang có khớp một sự kiện chính trong GA4, hoặc có cấu hình soạn sẵn trong việc cần làm.
- [ ] Sự kiện đã bắn thử và GA4 nhận được dữ liệu; có giờ thử và ảnh chụp.
- [ ] Mỗi hành động chỉ sinh một sự kiện; `purchase` ghi «không áp dụng» hoặc có `transaction_id` không rỗng.
- [ ] Sự kiện form bắn khi gửi thành công, không bắn khi bấm nút; lần gửi lỗi thử đã không sinh sự kiện; trang cảm ơn (nếu dùng) không đếm khi tải lại hay mở thẳng.
- [ ] Đặt lịch, để lại số điện thoại, bấm gọi, bấm Zalo mỗi kênh một tên sự kiện riêng; không tham số nào chứa thông tin nhận diện người bệnh.
- [ ] 0 URL, tên sự kiện, tham số GA4, GTM, Pixel chứa tên bệnh, triệu chứng, dịch vụ nhạy cảm hay thông tin định danh; tên sự kiện theo hành động (YT-04).
- [ ] Mỗi kết luận có nhãn bằng chứng: Quan sát · Được báo · Suy ra.
- [ ] Mỗi sự kiện chính có phương pháp đếm và ngày đánh dấu; đã ghi ba cấu hình ở mục 11.
- [ ] Team SEO có quyền xem GA4; số GA4 ở Nexus đã đọc thử khớp GA4, hoặc có trong việc cần làm.
- [ ] Mỗi thay đổi GTM, GA4 là cấu hình soạn sẵn kèm mốc hoàn tác, cách kiểm; agent không tự sửa.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Kết quả bước trên việc ở MSC Workflow: biên bản «Kiểm GA4» gồm bảng bốn hành động chuyển đổi · bảng sự kiện (Sự kiện · Đo hành động gì · Đúng nghiệp vụ? · Phương pháp đếm · Ngày đánh dấu · Đã bắn thử? · Bằng chứng · Nhãn bằng chứng) · cấu hình GA4 (Data retention · bộ lọc traffic nội bộ · List unwanted referrals) · cấu hình soạn sẵn (thay đổi · người làm · mốc hoàn tác · cách kiểm) · kết quả kiểm lại việc đã làm · rà quyền riêng tư YT-04 (Vị trí · Trích nguyên văn · Cách gỡ) · việc cần làm · Cần Leader SEO quyết (từng điểm agent đã tự chọn, phương án đã chọn và lý do, gồm tên sự kiện đặt lịch; Data retention đang 2 tháng thì gồm đề xuất 14 tháng).

Nhãn bằng chứng cho từng kết luận: **Quan sát** là agent tự thấy (DebugView, Realtime, Preview, yêu cầu mạng, màn hình GA4); **Được báo** là Team SEO hay bộ phận nhận lead kể lại (ví dụ xác nhận đã nhận form thử); **Suy ra** là agent lập luận từ dữ kiện khác. Ghi «Suy ra» là bình thường; ghi «Quan sát» cho điều chỉ suy ra là lỗi nặng. Tag chạy trong Preview chỉ chứng minh tag đã chạy; GA4 nhận được dữ liệu phải thấy ở DebugView hoặc Realtime. (lấy từ skill conversion-tracking, bộ marketingskills, 25/11/2026)

Nộp Leader SEO.

- **Bước kế tiếp:** cùng `kiem-gtm` và `kiem-gsc-bing` thành bộ biên bản đo lường của website MSC; `keo-so-kpi` dùng sự kiện chính đã kiểm. Sự kiện còn thiếu thì người làm tạo sau khi Leader SEO duyệt, agent chạy lại từ bước 4.
- Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả.
