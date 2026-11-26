---
name: keyword-map
description: Lập Keyword Map của website MSC, mỗi dòng một URL đích và một từ khoá chính, bám cấu trúc silo, không từ khoá nào bị hai URL cùng nhận, kèm sơ đồ mindmap PNG · SVG · .mm · PDF. Dùng khi dựng chiến lược lần đầu, sau khi có cấu trúc silo và bảng phân nhóm từ khoá; dùng ở đầu luồng 05 để chọn từ khoá và trang đích cho bài; dùng khi cần đề xuất đổi Keyword Map sau khi đọc tín hiệu.
---

# Keyword Map

**Agent MSC:** Chiến lược SEO · **Luồng:** lần đầu dựng chiến lược; 05 · Bài SEO website (chọn từ khoá, trang đích) · **Người duyệt:** Leader SEO · **Gốc:** SEODO Chiến lược SEO/keyword-map
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Nguồn:** Quy trình v6.2; tài liệu nghiên cứu từ khoá chưa có trong Cẩm nang
**Tham khảo:** [Impression, position, click (Google)](https://support.google.com/webmasters/answer/7042828) · [Cấu trúc URL (Google)](https://developers.google.com/search/docs/crawling-indexing/url-structure) · [Hợp nhất URL trùng lặp (Google)](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)

## Khi nào dùng

- Lần đầu dựng chiến lược SEO: ngày 7 → ngày 15 kể từ ngày bắt đầu đợt SEO, khi đã có cấu trúc silo (skill `cau-truc-silo`) và bảng phân nhóm từ khoá (skill `phan-nhom-tu-khoa`).
- Luồng 05 · Bài SEO website, bước đầu: mỗi việc bài mới, tra Keyword Map lấy từ khoá và trang đích của bài rồi giao agent Content (bước 11).
- Dùng lại khi `doc-tin-hieu-b0` hoặc `nghiem-thu-bo-content` báo từ khoá lệch URL: lúc đó chỉ làm bước 8 và vẽ lại sơ đồ.
- Không dùng để gom nhóm từ khoá: việc đó thuộc skill `phan-nhom-tu-khoa`.

## Đầu vào

- Tiêu chuẩn `../../../tieu-chuan/keyword-map.md`; cách đọc GSC và canonical: `../../../tieu-chuan/tu-khoa-cau-truc-theo-google.md`, mục 8.
- Tiêu chuẩn y tế `../../../tieu-chuan/y-te.md`, mục YT-01, YT-05, YT-07; danh sách câu cấm ở Compass › Luật không làm; Compass › Dịch vụ và bảng giá.
- Bảng cấu trúc silo (skill `cau-truc-silo`).
- Bảng phân nhóm từ khoá, có URL đích và lượng tìm kiếm (skill `phan-nhom-tu-khoa`).
- Bộ LSI (skill `bo-lsi`), để soát LSI đã ghi chú trùng từ khoá của URL khác.
- Từ khoá ưu tiên: danh sách gắn với mục tiêu quý của Team SEO ở Compass › Mục tiêu quý từng team, Leader SEO chốt. Chưa có thì ghi «chưa có mục tiêu ở Compass».
- Website đang chạy: báo cáo Truy vấn ↔ Trang của GSC (đọc ở Nexus, hoặc Team SEO cấp quyền đọc GSC).
- Biểu mẫu: [sheet «Từ khóa bổ trợ»](https://docs.google.com/spreadsheets/d/1-zc6tyvV0vLM6KOav0kPS2m3YjwPFFSXQA9I5MDl1Hw/edit?gid=1688938853#gid=1688938853), bản đã tải `../../../bieu-mau/1-zc6tyvV0-1688938853.csv`. Bản tải chỉ có ô «CẤU TRÚC CONTENT» và dòng «Link chi tiết:», không có bảng cột: chưa đọc được cột của biểu mẫu, cột theo tiêu chuẩn.
- Phụ lục ngành tại `../../../nganh/<ngành>/keyword-map.md` nếu có (cách xếp: `../../../nganh/README.md`).

Thiếu đầu vào nào thì làm phần làm được, ghi «chưa có» ở phần thiếu, nêu thiếu gì và ai cấp; không đoán, không tự điền. Chỉ dừng khi không làm được phần nào. Trang mới chưa có số thì ghi «chưa có dữ liệu GSC» và làm tiếp.

## Cách làm

1. Đọc phụ lục ngành nếu có; chưa có thì làm theo skill này.
2. Dựng bảng đúng cột ở mục 1 của tiêu chuẩn. Mỗi nhóm từ khoá thành một dòng; từ khoá và URL đích chép nguyên từ bảng phân nhóm, không gõ lại, không nghiên cứu lại.
3. Chọn từ khoá chính cho từng dòng theo thứ tự: từ khoá ưu tiên của nhóm; không có thì từ có lượng tìm kiếm cao nhất theo công cụ và khớp intent của URL. Cả nhóm «chưa có số» thì chọn từ bao quát nhất, ghi lý do và đưa vào mục «Cần Leader SEO quyết». Các từ còn lại là từ khoá phụ. Có Ahrefs Keywords Explorer thì ghi thêm Traffic Potential (traffic ước tính của trang đứng đầu) của các từ ứng viên vào cột Ghi chú, vì trang đứng đầu thường có hạng cho nhiều biến thể nên lượng tìm kiếm của một từ thấp hơn traffic thật. Số này chỉ để tham khảo, chưa đổi thứ tự chọn; dùng làm tiêu chí phụ sau từ khoá ưu tiên hay không đưa vào «Cần Leader SEO quyết».
4. Nhóm có hai từ khoá ưu tiên: một từ làm chính, từ kia làm phụ và giữ cờ ưu tiên, vì cùng intent thì phải cùng URL; tách hai URL là tự tạo cannibalization.
5. Điền Silo, Tầng, URL cha từ bảng silo. URL không có trong silo thì không sửa silo ở đây: trả về `cau-truc-silo`.
6. Quét trùng bốn lớp: một URL ở hai dòng; một từ khoá chính ở hai dòng; một từ khoá bất kỳ ở hai dòng; hai dòng cùng silo có title sẽ gần trùng. Gặp trùng thì gộp dòng hoặc chuyển từ khoá về URL khớp intent hơn; trùng title thì ghi điểm phân biệt title vào cột Ghi chú, vì hai title gần giống là mầm lệch URL. Skill `doc-tin-hieu-b0` đề xuất sửa trước khi làm offpage khi một từ khoá chính có ≥ 2 URL cùng nhận trên 10% impression.
7. Website đang chạy, làm theo tiêu chuẩn mục 8:
   - Lấy URL đang nhận impression của từng từ khoá chính: lọc Query đúng từ khoá, mở tab Pages, cố định loại tìm kiếm Web, quốc gia, khoảng ngày. Ghi URL, số impression, khoảng ngày vào cột Ghi chú.
   - Từ khoá không hiện trong GSC: ghi «không có dữ liệu GSC», không ghi «0», vì truy vấn ít người tìm bị ẩn danh.
   - URL đích không có số: so «User-declared canonical» với «Google-selected canonical» trong URL Inspection, để tách bệnh trùng nội dung (sửa bằng canonical, 301) với bệnh hai trang khác nội dung cùng lên (sửa bằng content, link).
   - Trang có sẵn khớp intent: Trạng thái trang ghi «Tối ưu trang có sẵn» trước khi xét «Tạo mới».
   - Dòng «Tạo mới»: dò `site:<tên miền MSC> <chủ đề>` và lọc truy vấn đó trong GSC; đã có trang cùng intent thì lấy trang đó làm URL đích.
   - Dòng «Gộp và 301»: ghi việc kéo theo là sửa link nội bộ trỏ thẳng URL giữ lại và đưa URL đó vào sitemap.
   - URL nhận impression khác URL đích thì chọn một trong hai và ghi lý do: đổi URL đích theo URL Google đang chọn nếu nó khớp intent hơn; hoặc giữ URL đích và ghi việc phải xử lý (title, H1, internal link, gộp 301) theo `../../../cam-nang/huong-dan-offpage-link-building.md` mục 7.4.
8. Khi đổi Keyword Map đã nộp: làm theo mục 5 của tiêu chuẩn. Ghi nhật ký, phân loại «Thay đổi chủ đích» hay «Sửa lỗi Keyword Map», nêu căn cứ GSC và test [từ khoá + brand] kèm điều kiện chạy; chạy kèm URL Inspection để gắn nhãn. Ca Google gộp canonical ghi loại «Trùng nội dung (canonical)». Tăng số phiên bản. Đưa thay đổi vào mục «Cần Leader SEO quyết».
9. Vẽ mindmap từ bảng vừa lập: gốc thương hiệu → silo → danh mục con → trang; mỗi nhánh một màu; mũi tên liên kết; URL dưới từng nút. Xuất PNG, SVG, .mm, PDF. Keyword Map đổi thì vẽ lại, vì sơ đồ cũ không còn khớp bảng.
10. Điền tab biểu mẫu: gắn ảnh sơ đồ vào ô «CẤU TRÚC CONTENT», ghi link tệp Keyword Map ở dòng «Link chi tiết:».
11. Luồng 05: lấy đúng dòng của bài (theo Content Calendar tháng này hoặc chủ đề Leader SEO giao): từ khoá chính, từ khoá phụ, URL đích, trạng thái trang, ghi chú trùng URL. Chép nguyên, không chọn lại. Trước khi giao: dò trang có sẵn bằng sitemap và `site:<tên miền MSC>` với từ khoá chính và 2–3 cách gọi khác. MSC đã có trang cùng ý định thì URL đích là trang đó, trạng thái «Tối ưu trang có sẵn», việc chuyển sang luồng 07 · Cập nhật bài cũ, không mở URL mới; URL cũ thiếu từ khoá chính thì giữ URL cũ (đổi URL mất tín hiệu), ghi Cảnh báo KT-12 và Tư vấn. Trang có sẵn có câu trái Compass › Luật không làm thì ghi từng câu kèm URL ở mục «Báo gỡ ngay». Kết quả bước nghiên cứu đặt phần bàn giao (từ khoá, URL đích, loại trang, khoảng trống đối thủ) ở đầu, bảng đối thủ ở cuối mỗi đối thủ một dòng, vì kết quả quá dài có thể bị cắt khi chuyển bước. Chủ đề chưa có dòng thì làm `phan-nhom-tu-khoa` rồi bước 2–6 cho nhóm đó trước, không gán tạm, vì bài không có URL đích thì `doc-tin-hieu-b0` không đối chiếu được.
12. **Y tế** theo `../../../tieu-chuan/y-te.md` YT-07. Làm cùng bước 2–6, soát lại trước khi nộp:
    - Điền cột «Loại trang (YT-01)» cho từng dòng: TT, QC, BS hoặc CT. Từ khoá thông tin (triệu chứng, nguyên nhân, cách chữa) về trang TT; từ khoá giao dịch (địa chỉ, giá, đặt lịch, tên dịch vụ) về trang QC. Không đưa từ khoá triệu chứng về trang dịch vụ; dòng đang trộn hai loại thì chuyển từ khoá về đúng URL, vì trang QC theo luật quảng cáo y tế còn trang TT không bán hàng trong thân bài.
    - Cụm chứa câu cấm ở YT-05 hoặc Compass › Luật không làm (vd «chữa khỏi … vĩnh viễn», «… tốt nhất») không làm từ khoá chính, không vào title, anchor, URL; chỉ giữ ở cột Ghi chú với nhãn «chỉ để hiểu ý định».
    - Từ khoá về dịch vụ không có trong Compass › Dịch vụ và bảng giá không nhận URL: ghi vào danh sách «Từ khoá không nhận trang (YT-07)» kèm lý do.
    - Luồng 05: dòng giao agent Content có kèm Loại trang.

## Tiêu chuẩn đầu ra

- [ ] Đạt toàn bộ checklist mục 1–4 của `../../../tieu-chuan/keyword-map.md`.
- [ ] Bám silo: 100% URL đích có trong bảng silo.
- [ ] 1 URL / 1 từ khoá chính; 0 từ khoá bị hai URL cùng nhận.
- [ ] Số dòng bằng số nhóm trong bảng phân nhóm; mỗi nhóm đúng một URL đích.
- [ ] Dòng chọn từ khoá chính khi «chưa có số» có lý do chọn và nằm trong mục «Cần Leader SEO quyết».
- [ ] Website đang chạy: mỗi dòng có URL đang nhận impression theo GSC kèm số impression và khoảng ngày, hoặc ghi «không có dữ liệu GSC»; 0 ô ghi «0» thay cho không có dữ liệu. Trang mới ghi «chưa có dữ liệu GSC».
- [ ] Dòng «Tạo mới» đã dò `site:` và GSC, không có trang cùng intent.
- [ ] Dòng «Gộp và 301» có việc kéo theo: link nội bộ, sitemap.
- [ ] URL tạo mới chứa từ khoá chính, phần tên trang dài 4–7 chữ (tiêu chuẩn mục 3). Lời Google về URL chỉ ghi ở dòng «Cảnh báo» (tiêu chuẩn mục 7), không đổi kết quả chấm.
- [ ] 0 cặp dòng cùng silo có title sẽ gần trùng mà chưa ghi điểm phân biệt.
- [ ] Lần đổi sau bản đầu: đạt toàn bộ checklist mục 5 của tiêu chuẩn.
- [ ] Mindmap đủ 4 tệp PNG, SVG, .mm, PDF; mỗi nút trang khớp một dòng Keyword Map và có URL; sơ đồ cùng số phiên bản với bảng.
- [ ] Luồng 05: dòng giao agent Content chép nguyên từ Keyword Map đã duyệt, đủ từ khoá chính, từ khoá phụ, URL đích.
- [ ] Mọi dòng có «Loại trang (YT-01)»; 0 từ khoá triệu chứng, nguyên nhân, cách chữa trỏ về trang QC; 0 từ khoá giá, địa chỉ, đặt lịch trỏ về trang TT (YT-07).
- [ ] 0 từ khoá chính, title, anchor, URL chứa câu cấm YT-05; 0 dòng nhận URL cho dịch vụ MSC không làm.
- [ ] Lần đầu: nộp trong khoảng ngày 7 → ngày 15 kể từ ngày bắt đầu đợt SEO; luồng 05: nộp đúng hạn của việc.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Kết quả bước trên việc ở MSC Workflow, kèm Google Sheets `keyword-map_<ten-mien>_v<n>` gồm hai trang tính: «Keyword Map» đúng cột của tiêu chuẩn, có hai cột «Trạng thái trang» và «Ngày cập nhật gần nhất», và «Nhật ký thay đổi» (để trống ở phiên bản đầu). Trang tính «Keyword Map» thêm cột «Loại trang (YT-01)» ghi TT, QC, BS hoặc CT; kèm danh sách «Từ khoá không nhận trang (YT-07)». Kèm mindmap bốn tệp `.png`, `.svg`, `.mm` (mở, sửa tiếp trong MindMeister hoặc XMind), `.pdf`, và tab biểu mẫu đã gắn ảnh sơ đồ cùng link chi tiết. Luồng 05: kết quả bước là dòng Keyword Map của bài.

Cuối tệp có mục «Cần Leader SEO quyết»: từng điểm agent đã tự chọn, phương án đã chọn và lý do. Luôn ghi: có dùng Traffic Potential làm tiêu chí phụ không (đang chỉ ghi tham khảo); Semrush gợi ý rà cả bảng ít nhất ba tháng một lần, Quy trình chưa có mốc này (đang rà khi `doc-tin-hieu-b0` hoặc `nghiem-thu-bo-content` báo lệch).

Nộp Leader SEO.

- **Bước kế tiếp:** Keyword Map thành bản đối chiếu của website MSC, sang skill `chien-luoc-hub-spoke`, `content-calendar`. Luồng 05: giao dòng của bài cho agent Content (skill `viet-brief`).
- Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả. Chỗ bị trả do nhóm từ khoá thì sửa ở `phan-nhom-tu-khoa` trước; do silo thì sửa ở `cau-truc-silo` trước.
