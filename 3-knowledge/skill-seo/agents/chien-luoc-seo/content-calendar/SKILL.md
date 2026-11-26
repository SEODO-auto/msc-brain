---
name: content-calendar
description: Lập Content Calendar 6 tháng cho website MSC, mỗi bài có từ khoá chính, URL, giai đoạn, tháng và tuần đăng; số bài mỗi tháng lấy theo Compass › Mục tiêu quý của Team SEO và năng lực Team SEO do Quản lý Marketing chốt. Dùng khi dựng chiến lược lần đầu, sau khi có cấu trúc hub–spoke, và khi Compass đổi mục tiêu quý.
---

# Content Calendar 6 tháng

**Agent MSC:** Chiến lược SEO · **Luồng:** lần đầu dựng chiến lược; đầu quý khi Compass đổi mục tiêu; nguồn bài cho 05 · Bài SEO website · **Người duyệt:** Quản lý Marketing (Leader SEO lập) · **Gốc:** SEODO Chiến lược SEO/content-calendar
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Nguồn:** Quy trình v6.2; Cẩm nang chưa có tài liệu lập Content Calendar
**Tham khảo:** [Tạo nội dung hữu ích, đáng tin cậy (Google)](https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=vi) · [Hướng dẫn SEO cho người mới bắt đầu (Google)](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) · [Search Intent (Ahrefs)](https://ahrefs.com/blog/search-intent/)

## Khi nào dùng

- Lần đầu dựng chiến lược SEO: ngày 7 → ngày 15 kể từ ngày bắt đầu đợt SEO, sau khi có bảng hub–spoke (skill `chien-luoc-hub-spoke`).
- Đầu quý, khi Compass đổi mục tiêu quý của Team SEO hoặc Quản lý Marketing đổi năng lực Team SEO: lập phiên bản mới cho các tháng còn lại.
- Không dùng để viết brief: việc đó thuộc skill `viet-brief` (agent Content).

## Đầu vào

- Bảng hub–spoke, bảng «Phân bổ content» theo giai đoạn (skill `chien-luoc-hub-spoke`) và Keyword Map.
- Số bài mỗi tháng: Compass › Mục tiêu quý từng team (mục tiêu của Team SEO) và năng lực Team SEO do Quản lý Marketing chốt (số bài viết mới, số bài tối ưu lại mỗi tháng). Chưa có thì ghi «chưa có mục tiêu ở Compass», không tự đặt.
- Ngày bắt đầu đợt SEO và tuần bắt đầu sản xuất bài (Leader SEO ghi trên MSC Workflow).
- Định hướng SEO Leader SEO đã chốt: thứ tự ưu tiên dịch vụ, chủ đề.
- Cột «Nguồn thông tin riêng» và mức tư liệu từng cụm trong bảng hub–spoke; Google Trends cho từ khoá chính của từng cụm.
- Bộ từ khoá blog, cột STT · NHÓM · KEYWORD · VOLUME như `../../../nguon-bang/tab-3-1-Bộ-từ-khoá-blog.csv` (Team SEO cấp); cấu trúc giai đoạn như `../../../nguon-bang/tab-3-1-Chiến-lược-content.csv`. Hai tệp này chỉ dùng để xem cột, không chép dữ liệu.
- Biểu mẫu: [file mẫu chiến lược content](https://docs.google.com/spreadsheets/d/1-zc6tyvV0vLM6KOav0kPS2m3YjwPFFSXQA9I5MDl1Hw/edit?usp=sharing), bản đã tải `../../../bieu-mau/1-zc6tyvV0.csv` không có bảng Calendar: chưa đọc được biểu mẫu, cột theo đề xuất.
- Phụ lục ngành tại `../../../nganh/<ngành>/content-calendar.md` nếu có (cách xếp: `../../../nganh/README.md`).

Thiếu đầu vào nào thì làm phần làm được, ghi «chưa có» ở phần thiếu, nêu thiếu gì và ai cấp; không đoán, không tự điền. Chỉ dừng khi không làm được phần nào. Số bài theo Compass lệch năng lực Team SEO thì lập theo số ở Compass, ghi cả hai số và chỗ lệch vào mục «Cần Quản lý Marketing quyết».

## Cách làm

1. Đọc phụ lục ngành nếu có; chưa có thì làm theo skill này. Ghi số bài từng tháng và tổng 6 tháng, kèm nguồn của từng con số (Compass › Mục tiêu quý, năng lực Team SEO). Không tự đặt số bài. Compass chỉ có mục tiêu của quý hiện tại: các tháng của quý sau lấy theo năng lực Team SEO đã chốt, ghi «chưa có mục tiêu ở Compass» ở các tháng đó; chưa có cả hai thì để ô trống và đưa vào «Cần Quản lý Marketing quyết».
2. Lấy danh sách bài có trạng thái viết mới và tối ưu lại từ bảng hub–spoke. Từ khoá chính và URL chép nguyên từ Keyword Map, không gõ lại.
3. So số bài trong danh sách với tổng 6 tháng ở bước 1. Thừa thì phần dư để ở danh sách «ngoài khối lượng». Thiếu thì trả về `chien-luoc-hub-spoke`; không tự nghĩ thêm bài cho đủ số.
4. Xếp theo cụm, không rải đều các cụm: đăng trọn một cụm rồi mới sang cụm khác. Lý do: internal link giai đoạn 1 hoàn thiện từng silo một, và skill `nghiem-thu-bo-content` chấm theo cụm, tính 6–8 tuần từ khi bộ content được index. Cụm đăng dở thì chưa chấm được và `doc-tin-hieu-b0` chưa đủ căn cứ đề xuất offpage.
5. Trong một cụm, hub đăng trước hoặc cùng tháng với spoke đầu tiên, vì mỗi spoke bắt buộc có link về hub. Hub đã có sẵn thì bỏ qua.
6. Cụm chứa từ khoá ưu tiên xếp vào các tháng đầu, vì `doc-tin-hieu-b0` cần tối thiểu 4 tuần dữ liệu GSC, guest post bắt đầu từ tháng 2 và textlink báo từ tháng 3 kể từ ngày bắt đầu. Thứ tự giữa các cụm ưu tiên theo định hướng Leader SEO; định hướng không nêu thì agent xếp theo ba số ghi sẵn cho từng cụm: tổng volume cả cụm, độ khó (KD hoặc PKD, chỉ số ước tính của từng hãng công cụ), mức gắn với sản phẩm; cụm volume thấp hơn mà có khả năng lên hạng xếp trước cụm volume cao chưa đủ sức. Ghi lý do, đưa vào mục «Cần Leader SEO quyết». Trong các cụm cùng mức ưu tiên, cụm nhắm từ khoá khó đăng sớm hơn để có thời gian tích luỹ link (quan điểm Ahrefs). Cụm có đỉnh mùa trên Google Trends thì đăng trước đỉnh, ghi căn cứ ở cột Ghi chú; đăng trước bao lâu nguồn chưa quy định, đưa vào «Cần Leader SEO quyết».
7. Chia tháng: mỗi tháng đúng số bài ở bước 1, không dồn, không để tháng trống. Cụm lớn hơn số bài một tháng thì kéo sang tháng kế tiếp, ghi rõ. Trong tháng chia tiếp ra tuần để giao theo lô tuần; cách chia nguồn chưa quy định, agent chia đều, đưa vào «Cần Leader SEO quyết».
8. Ghi giai đoạn của từng bài theo bảng «Phân bổ content»: bài tối ưu lại thuộc giai đoạn 1, bài cho từ khoá ưu tiên và blog thuộc giai đoạn 2, bài bổ trợ key chung thuộc giai đoạn 3. Bài blog chép NHÓM, KEYWORD, VOLUME nguyên từ bộ từ khoá blog. Thêm vào lịch các mốc xem lại bài đã đăng (cập nhật hoặc gỡ nội dung lỗi thời), nối với luồng 07 · Cập nhật bài cũ (skill `sang-loc-content`); khoảng cách giữa các mốc nguồn chưa quy định, đưa vào «Cần Leader SEO quyết».
   Mốc xem lại đặt theo tín hiệu thay đổi thật, không đặt chỉ vì bài đã cũ. Ngày đăng, ngày cập nhật chỉ là thông tin lưu bài, không chứng minh bài lỗi thời hay còn mới. Bảng tín hiệu ghi vào cột Ghi chú của dòng mốc xem lại:

   | Tín hiệu | Câu hỏi khi xem lại | Cách xếp ưu tiên |
   | --- | --- | --- |
   | Dữ kiện đổi | Giá, luật, quy định, dịch vụ, bác sĩ, sự kiện, hướng dẫn chính thức trong bài đã đổi chưa? | Đẩy lên khi dữ kiện đổi làm sai nội dung chính |
   | Hiệu suất giảm kéo dài | Số nhấp, số hiển thị giảm kéo dài sau khi đã trừ mùa vụ và tách từng bề mặt tìm kiếm? | Tìm nguyên nhân trước, chưa viết lại ngay |
   | Nguồn hết hiệu lực | Nguồn quan trọng đã cũ, bị bác bỏ hay không còn truy cập được? | Đẩy lên khi khẳng định trong bài mất căn cứ |
   | Intent đổi | Bài còn giải đúng việc người đọc cần làm hiện nay không (so SERP lúc xem lại)? | Đẩy lên khi intent đổi rõ |

   Mức ưu tiên: Gấp (bài có thông tin sai hoặc gây hại, sửa ngay) · Cao (đã xác nhận dữ kiện, nguồn, dịch vụ hay intent đổi) · Vừa (hiệu suất giảm kéo dài, cần tìm hiểu) · Thấp (chưa thấy thay đổi, chỉ theo dõi, không sửa ngày). Bài theo mùa thì đặt mốc xem lại trước mùa; bài về dịch vụ, giá thì xem lại sau khi Compass đổi dịch vụ, bảng giá; bài thường xanh thì xem lại khi có bằng chứng, intent hoặc hiệu suất cho thấy cần. Chỉ đổi ngày cập nhật của bài khi nội dung đổi thật (B-03). Lượt truy cập chỉ là bối cảnh, không tự nó là lý do phải sửa bài.
   (lấy từ skill blog-calendar, bộ claude-blog, 25/11/2026)
9. Ghi cột «Tư liệu MSC» (có ở Knowledge, chưa có) theo bảng hub–spoke. Trong cùng một cụm, bài đã có tư liệu riêng xếp trước; bài chưa có thì Team SEO xin tài liệu trước tuần viết, ghi tài liệu cần cấp và người cấp vào cột Ghi chú, vì tới tuần viết mới thiếu thì bài thành đại trà.
10. Cuối bảng đặt số bài viết mới mỗi tháng cạnh số bài đã đủ tư liệu ở Knowledge để rà. Chênh lớn thì đưa vào «Cần Quản lý Marketing quyết»: giữ nhịp theo Compass hay giãn, vì nhiều trang không thêm giá trị là rủi ro scaled content abuse.

## Tiêu chuẩn đầu ra

- [ ] Calendar phủ đủ 6 tháng; không tháng nào trống.
- [ ] Mỗi bài có đủ: từ khoá chính, URL, giai đoạn, tháng đăng, tuần đăng.
- [ ] 100% từ khoá chính và URL khớp nguyên văn Keyword Map; 0 bài ngoài Keyword Map.
- [ ] Không URL nào và không từ khoá chính nào xuất hiện hai lần.
- [ ] Tổng số bài và số bài từng tháng bằng số theo Compass › Mục tiêu quý và năng lực Team SEO Quản lý Marketing chốt; tháng chưa có số ghi «chưa có mục tiêu ở Compass».
- [ ] Mỗi con số khối lượng có ghi nguồn; không con số nào do skill tự đặt.
- [ ] Trong mỗi cụm có hub cần viết, tháng đăng của hub không muộn hơn tháng đăng của bất kỳ spoke nào.
- [ ] Cụm đăng qua nhiều tháng thì các tháng liền nhau; cụm bị ngắt quãng có ghi lý do.
- [ ] Mỗi cụm chứa từ khoá ưu tiên có ghi căn cứ xếp tháng (định hướng Leader SEO, hoặc lý do agent chọn).
- [ ] Bài «ngoài khối lượng» nằm ở danh sách riêng, không tính vào tổng.
- [ ] Mỗi bài có cột «Tư liệu MSC»; trong mỗi cụm, bài có tư liệu đứng trước bài chưa có, hoặc có lý do.
- [ ] Có dòng so số bài viết mới mỗi tháng với số bài đủ tư liệu.
- [ ] Cụm xếp theo mùa vụ có căn cứ Trends ở cột Ghi chú.
- [ ] Lần đầu: nộp trong khoảng ngày 7 → ngày 15 kể từ ngày bắt đầu đợt SEO; lần cập nhật: nộp đúng hạn của việc.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Kết quả bước trên việc ở MSC Workflow, kèm Google Sheets `content-calendar_<ten-mien>_v<n>`, bảng gồm các cột: Giai đoạn · Tháng đăng · Tuần · Cụm (NHÓM) · Vai trò (hub / spoke) · Từ khoá chính · Volume · URL · Loại bài (viết mới / tối ưu lại) · Tư liệu MSC (có / chưa có) · Ghi chú. Các mốc xem lại bài ghi thành dòng riêng. Cuối bảng có dòng tổng từng tuần, từng tháng và tổng 6 tháng đặt cạnh số ở Compass và năng lực Team SEO, và dòng số bài đủ tư liệu từng tháng.

Sau bảng có mục «Cần Leader SEO quyết» (thứ tự cụm, chia tuần, mốc xem lại) và mục «Cần Quản lý Marketing quyết» (số bài, nhịp đăng): từng điểm agent đã tự chọn, phương án đã chọn và lý do.

Leader SEO lập và rà, nộp Quản lý Marketing duyệt.

- **Bước kế tiếp:** skill `master-plan` lấy số bài theo tháng. Luồng 05 · Bài SEO website: mỗi tuần Chiến lược SEO lấy bài của tuần trong Calendar, tra dòng Keyword Map (skill `keyword-map`, bước 11), giao agent Content (skill `viet-brief`).
- Quản lý Marketing trả kèm lý do thì sửa đúng chỗ bị trả. Chỗ bị trả do lệch số bài thì đối chiếu lại Compass › Mục tiêu quý và năng lực Team SEO.
