---
name: chien-luoc-hub-spoke
description: Dựng Chiến lược Content của website MSC theo cấu trúc hub–spoke, khớp Keyword Map, kèm bảng phân bổ content theo giai đoạn và bộ kỹ thuật viết áp dụng. Dùng khi dựng chiến lược lần đầu, sau khi có Keyword Map; dùng lại khi Compass đổi mục tiêu quý của Team SEO.
---

# Chiến lược Content hub–spoke

**Agent MSC:** Chiến lược SEO · **Luồng:** lần đầu dựng chiến lược; khi Compass đổi mục tiêu quý · **Người duyệt:** Leader SEO; số bài so với nguồn lực: Quản lý Marketing · **Gốc:** SEODO Chiến lược SEO/chien-luoc-hub-spoke
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Nguồn:** Query Fan Out · Outline Content · Kỹ thuật viết bài · Kỹ thuật viết bài cho AI · Offpage mục 5 «Mô hình SEO» · Quy trình v6.2
**Tham khảo:** [Tạo nội dung hữu ích, đáng tin cậy (Google)](https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=vi) · [Nội dung do AI tạo (Google)](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content) · [Search Intent (Ahrefs)](https://ahrefs.com/blog/search-intent/)

## Khi nào dùng

- Lần đầu dựng chiến lược SEO: ngày 7 → ngày 15 kể từ ngày bắt đầu đợt SEO, khi đã có Keyword Map (skill `keyword-map`).
- Compass đổi mục tiêu quý của Team SEO: làm lại bước 11, 12 và các cụm bị ảnh hưởng.
- Không dùng để xếp tháng đăng (skill `content-calendar`) hay lập luật đi link (skill `ke-hoach-internal-link`).

## Đầu vào

- Keyword Map và bảng cấu trúc silo.
- Định hướng SEO Leader SEO đã chốt: dịch vụ ưu tiên, thứ tự chủ đề.
- Số bài: Compass › Mục tiêu quý từng team (mục tiêu của Team SEO) và năng lực Team SEO do Quản lý Marketing chốt (số bài viết mới, số bài tối ưu lại mỗi tháng). Chưa có thì ghi «chưa có mục tiêu ở Compass», không tự đặt.
- Danh sách URL đã có nội dung (skill `audit-technical`); truy vấn thật của URL đã có từ Search Console (đọc ở Nexus).
- Knowledge: tài liệu MSC đã cấp (mô tả dịch vụ, bác sĩ, FAQ, ảnh được phép dùng, bài mẫu giọng); Compass › khách hàng mục tiêu theo dịch vụ, Compass › Luật không làm.
- Tệp xuất Competitive Analysis (Ahrefs) hoặc Keyword Gap (Semrush) với 1–3 đối thủ trực tiếp, nếu có công cụ trả tiền.
- Bộ từ khoá blog, cột STT · NHÓM · KEYWORD · VOLUME như `../../../nguon-bang/tab-3-1-Bộ-từ-khoá-blog.csv` (Team SEO cấp).
- Biểu mẫu: [file mẫu chiến lược content](https://docs.google.com/spreadsheets/d/1-zc6tyvV0vLM6KOav0kPS2m3YjwPFFSXQA9I5MDl1Hw/edit?usp=sharing); bản tải `../../../bieu-mau/1-zc6tyvV0.csv` chỉ có ô «CẤU TRÚC CONTENT» và dòng «Link chi tiết:». Cấu trúc bảng phân bổ theo mẫu đính kèm `../../../nguon-bang/tab-3-1-Chiến-lược-content.csv`. Tệp `nguon-bang` chỉ để xem cột, không chép dữ liệu.
- Phụ lục ngành tại `../../../nganh/<ngành>/chien-luoc-hub-spoke.md` nếu có (cách xếp: `../../../nganh/README.md`).

Thiếu đầu vào nào thì làm phần làm được, ghi «chưa có» ở phần thiếu, nêu thiếu gì và ai cấp; không đoán, không tự điền. Chỉ dừng khi không làm được phần nào.

## Cách làm

1. Đọc phụ lục ngành nếu có; chưa có thì làm theo skill này.
2. Chia mỗi silo trong Keyword Map thành các cụm. Mỗi cụm chọn đúng một hub: Money Page (danh mục, trang dịch vụ, landing page) hoặc bài Big Content. Spoke là bài vệ tinh (Small Content).
3. Gán các URL còn lại của cụm làm spoke, mỗi spoke thuộc một hub. Chỉ dùng URL đã có trong Keyword Map, vì bài ngoài Keyword Map không có URL đích để `doc-tin-hieu-b0` đối chiếu. Từ khoá blog xếp theo cột NHÓM vào cụm tương ứng; từ chưa có dòng Keyword Map thì đưa vào danh sách đề xuất ở bước 4.
4. Liệt kê truy vấn con của từng hub (`../../../cam-nang/query-fan-out.md`, mục II); URL đã có hoặc tối ưu lại thì lấy truy vấn thật ở Search Console (tab Queries, lọc theo trang). Truy vấn khác intent, đủ lớn, cần định dạng riêng hoặc nhắm đối tượng riêng (mục II.1 a–d), phục vụ một nhu cầu riêng của người đọc và MSC có thông tin riêng để viết, mà chưa có spoke, thì ghi vào danh sách đề xuất bổ sung Keyword Map. Không tách bài cho từng truy vấn fan-out hay từng biến thể, vì Google coi đó là scaled content abuse. Không đủ lớn thì thành một H2 của hub (mục II.2).
5. Khoảng trống so với đối thủ, khi có công cụ: lấy từ khoá đối thủ có hạng mà website MSC chưa có, bỏ từ khoá thương hiệu đối thủ, ưu tiên từ có ít nhất hai đối thủ cùng vào top 10. Chủ đề chưa có trang (kiểm bằng `site:`) vào danh sách đề xuất; đã có trang thì ghi «thêm phần» cho trang đó.
6. Phân loại từng bài theo `../../../cam-nang/huong-dan-offpage-link-building.md` mục 5: URL SEO, Content Ngành loại 1 (trong cluster), loại 2 (ghi «ngoài cụm»). Content social, viral vào vùng cách ly, không làm spoke. Loại bài quyết định loại backlink ở skill `chien-luoc-offpage`. Bài loại 2 và bài theo xu hướng chỉ giữ khi MSC có chuyên môn thật về chủ đề đó, ghi lý do giữ từng bài, vì Google hỏi site có mục đích chính rõ không.
7. Đọc Compass › Luật không làm trước khi đề xuất chủ đề; chủ đề chạm luật đó thì không đề xuất, ghi lý do. Ghi trạng thái từng URL: đã có, viết mới, tối ưu lại. Mỗi bài viết mới ghi «Nguồn thông tin riêng» (bác sĩ, số liệu ở Compass › Bộ số chính thức, ảnh được phép dùng, câu hỏi thật của người bệnh trong FAQ); chưa có thì vẫn xếp, ghi «cần MSC bổ sung ở Knowledge». Mỗi cụm ghi «Chuyên gia của cụm» (bác sĩ hoặc chuyên gia MSC, lấy ở Knowledge) và «Nguồn dữ liệu của cụm»; chưa có thì «chưa có», nêu tài liệu cần cấp.
8. Chấm mức tư liệu từng cụm theo tài liệu MSC đã cấp ở Knowledge: Đủ · Mỏng · Không có. Cụm Đủ đề xuất ít nhất một bài chỉ MSC viết được (quy trình thật tại MSC, bảng giá ở Compass, câu hỏi thật của người bệnh), trong phạm vi Compass › Luật không làm, vào danh sách đề xuất bổ sung Keyword Map. Đề xuất một buổi phỏng vấn bác sĩ mỗi cụm trước lô bài đầu: Team SEO đặt lịch, ghi âm khi bác sĩ đồng ý, agent gỡ băng thành tư liệu có mã TL, nộp lên Knowledge.
9. Ghi dạng bài cho từng spoke theo danh sách dạng dàn bài của `../../../tieu-chuan/van-tu-nhien.md` VTN-03; hai spoke liền nhau trong cùng cụm không cùng dạng. Hub ghi một câu «luận điểm cụm», và ghi H2, H3 nào của hub tóm tắt rồi dẫn sang spoke nào, để hub không viết trùng spoke. Hub là bài Big Content thì kiểm ba điều kiện: intent tìm hiểu, có tiềm năng traffic, đủ rộng để sinh chủ đề con mà vẫn quanh một khái niệm; không đạt thì ghi lý do vẫn chọn.
10. Ghi bộ kỹ thuật viết bằng cách trỏ mã dòng, không chép lại: KT-01 đến KT-12, PF-01 đến PF-09 của `../../../tieu-chuan/ky-thuat-viet-bai.md` và VTN-01 đến VTN-17 của `../../../tieu-chuan/van-tu-nhien.md`. Ngưỡng theo Quy trình: H2 chứa 60–70% từ khoá chính, H3 80–90% LSI, Meta Title 55–65 ký tự, 40–80 LSI mỗi bài. Bốn số này là số linh hoạt: bài vẫn nhắm đúng số, lệch thì ghi Cảnh báo và Tư vấn, người duyệt quyết (mục «Cách chấm» của tệp tiêu chuẩn). Chỗ lệch: Cẩm nang «Kỹ thuật viết bài chuẩn SEO» mục 5 ghi H2 100%; theo Quy trình.
11. Lập bảng «Phân bổ content» theo mẫu tab 3.1: giai đoạn 1 tối ưu nội dung cũ; giai đoạn 2 content cho từ khoá ưu tiên và blog; giai đoạn 3 đẩy mạnh key chung; giai đoạn 4 tối ưu chuyển đổi; thêm dòng tối ưu định kỳ hằng tuần. Mỗi dòng ghi thời gian, việc chi tiết, vai trò. Thời gian tính theo tuần, tháng kể từ ngày bắt đầu đợt SEO, trong 6 tháng của Master Plan, không chép số của mẫu; cách chia nguồn chưa quy định: agent chia, đưa vào «Cần Leader SEO quyết». Buổi phỏng vấn bác sĩ ghi là việc của giai đoạn 1. Cụm mức tư liệu Đủ xếp trước; cụm Không có đưa vào «Cần Leader SEO quyết» kèm phương án agent chọn, vì có thể lệch thứ tự từ khoá ưu tiên.
12. Đếm riêng số bài viết mới và số bài tối ưu lại, so với số bài viết mới và số bài tối ưu lại theo Compass › Mục tiêu quý của Team SEO và năng lực Team SEO do Quản lý Marketing chốt. Thừa thì giữ cụm chứa từ khoá ưu tiên, phần dư ghi «ngoài khối lượng». Thiếu thì chuyển danh sách đề xuất ở bước 4, 5, 8 về `keyword-map`. Compass và năng lực Team SEO không tách hai loại bài thì đưa vào mục «Cần Quản lý Marketing quyết».

## Tiêu chuẩn đầu ra

- [ ] Mỗi cụm có đúng một hub; mỗi spoke thuộc đúng một hub.
- [ ] 100% URL hub và spoke có trong Keyword Map, đúng từ khoá chính; 0 bài ngoài Keyword Map.
- [ ] 100% URL trong Keyword Map đã được xếp là hub, spoke, «ngoài cụm» hoặc vùng cách ly.
- [ ] Hub và spoke của một cụm nằm cùng một silo.
- [ ] Mỗi bài có loại theo Mô hình SEO và trạng thái (đã có, viết mới, tối ưu lại).
- [ ] Mỗi hub có danh sách truy vấn con, mỗi truy vấn ghi cách xử lý: đã có spoke, đề xuất spoke mới, hoặc H2 trong hub; mỗi spoke đề xuất mới ghi nhu cầu riêng của người đọc.
- [ ] Mỗi spoke có ít nhất một link từ trang khác trong site (về hub, hoặc spoke liên quan cùng cụm); số link và vị trí link mỗi bài theo skill `ke-hoach-internal-link`.
- [ ] Mỗi bài loại 2 và bài xu hướng có lý do giữ.
- [ ] Mỗi bài viết mới có «Nguồn thông tin riêng» hoặc «cần MSC bổ sung ở Knowledge»; mỗi cụm có chuyên gia, nguồn dữ liệu, mức tư liệu, hoặc «chưa có».
- [ ] 0 chủ đề đề xuất chạm Compass › Luật không làm.
- [ ] Hai spoke liền nhau cùng cụm không cùng dạng bài; mỗi hub có luận điểm cụm và bảng H2 dẫn sang spoke.
- [ ] Hub là Big Content có kết quả kiểm ba điều kiện.
- [ ] Bài đề xuất thêm nằm ở danh sách riêng, chưa tính vào cấu trúc.
- [ ] Bộ kỹ thuật viết ghi đúng ngưỡng Quy trình: H2 60–70%, H3 80–90% LSI, Meta Title 55–65 ký tự, 40–80 LSI mỗi bài, có ghi đây là số linh hoạt; trỏ mã dòng KT, PF, VTN.
- [ ] Tổng số bài cần viết đã so với số bài theo Compass và năng lực Team SEO, chênh lệch ghi bằng số; thiếu số ở Compass thì ghi «chưa có mục tiêu ở Compass».
- [ ] Bảng «Phân bổ content» đủ 4 giai đoạn và dòng định kỳ, mỗi dòng có thời gian và việc chi tiết; tổng thời gian khớp 6 tháng của Master Plan.
- [ ] 100% từ khoá blog đã gán vào một cụm hoặc nằm trong danh sách đề xuất bổ sung Keyword Map.
- [ ] Lần đầu: nộp trong khoảng ngày 7 → ngày 15 kể từ ngày bắt đầu đợt SEO; lần cập nhật: nộp đúng hạn của việc.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Kết quả bước trên việc ở MSC Workflow, kèm Google Sheets `chien-luoc-content_<ten-mien>_v<n>` gồm:

- **Bảng hub–spoke:** Silo · Cụm · Vai trò (hub / spoke / ngoài cụm / cách ly) · URL · Từ khoá chính · Loại theo Mô hình SEO · Hub của bài · Trạng thái · Dạng bài · Nguồn thông tin riêng · H2 của hub dẫn sang (với spoke). Cấp cụm: Chuyên gia của cụm · Nguồn dữ liệu của cụm · Mức tư liệu · Luận điểm cụm.
- **Khoảng trống đối thủ** (khi có công cụ): Từ khoá · Đối thủ có hạng · Có trang chưa · Cách xử lý.
- **Bảng truy vấn con:** Hub · Truy vấn con · Cách xử lý.
- **Phân bổ content**, đúng cột mẫu tab 3.1: HOẠT ĐỘNG (tên giai đoạn, thời gian) · CHI TIẾT VÀ VAI TRÒ.
- **Kỹ thuật viết áp dụng** và **danh sách đề xuất bổ sung Keyword Map**.
- **Cần Leader SEO quyết:** từng điểm agent đã tự chọn, phương án đã chọn và lý do. **Cần Quản lý Marketing quyết:** điểm về số bài so với Compass và năng lực Team SEO.

Nộp Leader SEO; phần số bài Leader SEO chuyển Quản lý Marketing.

- **Bước kế tiếp:** skill `content-calendar`, rồi `master-plan`.
- Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả. Chỗ bị trả do lệch Keyword Map thì sửa ở skill `keyword-map` trước.
