---
name: bo-lsi
description: Lên bộ 40–80 LSI (từ, ý và thực thể con liên quan) cho từng bài, mỗi URL đích trong bảng phân nhóm từ khoá, có giao số lần xuất hiện tối thiểu cho từng LSI; bộ lệch khoảng 40–80 thì ghi Cảnh báo và Tư vấn. Dùng khi dựng chiến lược lần đầu, sau khi có bảng phân nhóm từ khoá, và trong luồng 05 khi bài sắp giao agent Content chưa có bộ LSI; bộ LSI này là đầu vào của brief.
---

# Lên bộ LSI

**Agent MSC:** Chiến lược SEO · **Luồng:** lần đầu dựng chiến lược; 05 · Bài SEO website khi bài chưa có bộ LSI · **Người duyệt:** Leader SEO · **Gốc:** SEODO Chiến lược SEO/bo-lsi
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Nguồn:** Quy trình v6.2; tài liệu nghiên cứu từ khoá chưa có trong Cẩm nang
**Tham khảo:** [Hệ thống xếp hạng (Google)](https://developers.google.com/search/docs/appearance/ranking-systems-guide) · [LSI Keywords (Ahrefs)](https://ahrefs.com/blog/lsi-keywords/) · [Keyword Research (Ahrefs)](https://ahrefs.com/blog/keyword-research/)

## Khi nào dùng

- Lần đầu dựng chiến lược SEO: ngày 7 → ngày 15 kể từ ngày bắt đầu đợt SEO, sau khi có bảng phân nhóm từ khoá (skill `phan-nhom-tu-khoa`).
- Luồng 05 · Bài SEO website: bài đã có dòng Keyword Map nhưng chưa có bộ LSI thì làm cho đúng bài đó trước khi giao agent Content.
- Không dùng để dựng heading hay viết brief: việc đó thuộc skill `viet-brief` (agent Content), skill đó lấy bộ LSI ở đây.

## Đầu vào

- Bảng phân nhóm từ khoá: nhóm, từ khoá, URL đích (skill `phan-nhom-tu-khoa`).
- Danh sách bài cần lên LSI trong đợt này. Quy trình không nói lần dựng chiến lược đầu phải làm cho bao nhiêu bài: agent làm cho mọi URL đích trong bảng phân nhóm, ghi phạm vi đã chọn vào mục «Cần Leader SEO quyết».
- Công cụ phân tích từ khoá liên quan của các bài TOP: Website Auditor, Ahrefs hoặc SEMrush (Team SEO cấp quyền hoặc tệp xuất).
- Biểu mẫu: [tệp mẫu trên Drive](https://drive.google.com/file/d/1wPYiO_B4U6dGsNURbnUlQRccd9TsQrTl/view?usp=sharing), chưa đọc được biểu mẫu, cột theo đề xuất. Bảng gốc cũng ghi bước này chưa có yêu cầu riêng, cần bổ sung biểu mẫu.
- Tiêu chuẩn `../../../tieu-chuan/tu-khoa-cau-truc-theo-google.md`, mục 7.
- Phụ lục ngành tại `../../../nganh/<ngành>/bo-lsi.md` nếu có (cách xếp: `../../../nganh/README.md`).

Thiếu đầu vào nào thì làm phần làm được, ghi «chưa có» ở phần thiếu, nêu thiếu gì và ai cấp; không đoán, không tự điền. Chỉ dừng khi không làm được phần nào. Riêng công cụ: không có thì vẫn lập danh sách LSI từ heading H2, H3 của 10 kết quả đầu, cột số lần ghi «chưa có số».

## Cách làm

1. Đọc phụ lục ngành nếu có; chưa có thì làm theo skill này. Mỗi cụm trong bảng phân nhóm là một URL đích, tức một bài. Với từng bài, ghi URL đích, các từ khoá của nhóm và 10 URL đang đứng đầu SERP tại ngày làm.
2. Chạy công cụ để lấy các từ khoá liên quan mà các bài TOP đang dùng (`../../../cam-nang/outline-content-quy-trinh-9-buoc.md`, bước 5). Ghi tên công cụ, ngày chạy. Có Ahrefs trả tiền thì lấy thêm phần giao từ khoá của ba trang top đầu, gom theo chủ đề con; mỗi chủ đề con là một phần bài nên có.
3. Lọc danh sách. Giữ từ đồng nghĩa, cụm liên quan, thực thể con của chủ đề, vì LSI là các sub entity làm nổi entity chính (`../../../cam-nang/ky-thuat-viet-bai-chuan-seo.md`, mục 6). «LSI» là cách gọi nội bộ theo Quy trình v6.2 cho từ, ý và thực thể con liên quan; tài liệu Google không dùng khái niệm này, nên không có «danh sách từ Google chấm». Mục tiêu là phủ đủ chủ đề con và thực thể, vì Google hiểu trang theo khái niệm và từ đồng nghĩa (tiêu chuẩn mục 7). Bỏ tên thương hiệu đối thủ, từ điều hướng, và mọi từ đã nằm trong nhóm từ khoá của chính bài.
4. LSI trùng từ khoá của một URL khác trong bảng phân nhóm: giữ lại nhưng ghi URL đó ở cột ghi chú, để brief đặt internal link sang URL đó thay vì tối ưu từ này tại bài, vì hai bài cùng tối ưu một từ khoá sẽ tranh URL.
5. Bổ sung thực thể và nhánh truy vấn con mà top 10 đều nhắc tới nhưng công cụ sót, lấy từ gợi ý tự hoàn thành, «tìm kiếm liên quan», Wikipedia, bảng tri thức, ghi nguồn từng từ; vì thiếu độ phủ ngữ nghĩa khiến bài đã index mà không có impression (Offpage mục 7.3, bậc 2). Ghi «Nội dung ngoài chữ» bài cần có (ảnh, video, bảng, danh sách) và «Điểm top 10 chưa có», vì bộ lấy từ bài TOP dễ dẫn tới bài tóm tắt lại người khác.
6. Chốt 40–80 LSI mỗi bài (số linh hoạt theo `../../../tieu-chuan/ky-thuat-viet-bai.md`, bảng «Số chuẩn linh hoạt»). Trên 80 thì giữ các từ được nhiều bài TOP dùng nhất theo số liệu công cụ. Dưới 40 thì ghi số thực có và lý do, không độn từ lạc chủ đề cho đủ số và không tự coi là đạt: ghi «Cảnh báo» (số thực có, chuẩn 40–80) và «Tư vấn» (chủ đề này ít từ liên quan thật hay do thiếu công cụ, nên bổ sung từ nguồn nào hay giữ), đưa vào «Cần Leader SEO quyết». Biến thể đuôi dài và từ đồng nghĩa của cùng một ý vẫn giữ và vẫn đếm; đánh dấu «cùng ý với …» ở cột Ghi chú, vì Google hiểu nghĩa chung của truy vấn nên các từ này không thêm độ phủ.
7. Giao số lần xuất hiện tối thiểu cho từng LSI, lấy từ số liệu công cụ về mức dùng của các bài TOP. Cách quy đổi ra số lần nguồn chưa quy định: agent chọn cách quy đổi bám số liệu công cụ, ghi lý do, đưa vào mục «Cần Leader SEO quyết». Câu «ít nhất 8 lần» trong Outline Content là ví dụ cách giao, không phải định mức. Không có số từ công cụ thì ghi «chưa có số»: không tự viết script đếm trên HTML đối thủ, không quy đổi theo cảm tính, vì mỗi agent sẽ ra một số khác nhau; brief khi đó giao danh sách ý phải phủ, KT-06c ghi Không áp dụng. Thêm cột «Đã phủ» để brief và QC ghi có hoặc chưa. Cảnh báo theo nguồn ngoài, ghi một dòng ở đầu bảng: Google coi lặp từ tới mức câu gượng là nhồi từ khoá; LSI nào có số lần giao cao hơn hẳn các LSI khác thì nêu tên để người viết và QC để ý (KT-06, PF-08).
8. Đánh dấu LSI ưu tiên đưa vào heading, vì brief cần H3 chứa 80–90% LSI. Ghi «Vị trí nổi bật» cho LSI ưu tiên: title, heading chính, alt ảnh hay anchor.

## Tiêu chuẩn đầu ra

- [ ] Mỗi bài trong phạm vi có 40–80 LSI (số linh hoạt); bài ngoài khoảng này có ghi số thực có, lý do, «Cảnh báo» và «Tư vấn», và nằm ở «Cần Leader SEO quyết».
- [ ] 100% LSI có số lần xuất hiện tối thiểu, hoặc ghi «chưa có số»; có cột «Đã phủ» để trống cho brief và QC.
- [ ] Mỗi số lần có căn cứ: tên công cụ, ngày chạy. Không có số gõ tay hay ước lượng.
- [ ] Bộ LSI phủ các chủ đề con mà top 10 cùng nhắc; không từ lạc chủ đề; từ cùng ý có đánh dấu ở cột Ghi chú.
- [ ] Không LSI nào trùng nguyên văn một từ khoá trong nhóm của chính bài đó.
- [ ] LSI trùng từ khoá của URL khác có ghi URL đó ở cột ghi chú.
- [ ] Không có tên thương hiệu đối thủ, từ điều hướng trong bộ LSI.
- [ ] Mỗi bài có danh sách 10 URL đứng đầu SERP đã dùng để phân tích, kèm ngày.
- [ ] Mỗi bài có LSI được đánh dấu ưu tiên heading, kèm «Vị trí nổi bật».
- [ ] Mỗi LSI lấy ngoài công cụ có ghi nguồn.
- [ ] Mỗi bài có «Nội dung ngoài chữ» và «Điểm top 10 chưa có», hoặc ghi «chưa có» kèm lý do.
- [ ] Lần đầu: nộp trong khoảng ngày 7 → ngày 15 kể từ ngày bắt đầu đợt SEO; luồng 05: nộp đúng hạn của việc.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Kết quả bước trên việc ở MSC Workflow, kèm Google Sheets `bo-lsi_<ten-mien>_v<n>`, mỗi bài (mỗi cụm) một bảng gồm các cột: URL đích · Nhóm từ khoá · LSI · Số lần tối thiểu · Đã phủ (có / chưa) · Căn cứ (công cụ, ngày) · Nguồn từ · Ưu tiên heading · Vị trí nổi bật · Ghi chú. Cột theo đề xuất, vì chưa đọc được biểu mẫu. Đầu mỗi bảng ghi 10 URL TOP đã phân tích, số LSI của bài, dòng Cảnh báo nếu có, «Nội dung ngoài chữ» và «Điểm top 10 chưa có».

Cuối tệp có mục «Cần Leader SEO quyết»: từng điểm agent đã tự chọn, phương án đã chọn và lý do; từng bài có Cảnh báo về số LSI kèm Tư vấn. Luôn có một dòng: đổi tên «LSI» thành «ý và thực thể con» ở tên skill, tên tệp hay giữ; agent giữ tên cũ vì Quy trình và các skill khác đang trỏ tới.

Nộp Leader SEO.

- **Bước kế tiếp:** skill `keyword-map`; agent Content (skill `viet-brief`) dùng lại bộ LSI trong luồng 05.
- Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả. Chỗ bị trả do nhóm từ khoá sai thì sửa ở skill `phan-nhom-tu-khoa` trước.
