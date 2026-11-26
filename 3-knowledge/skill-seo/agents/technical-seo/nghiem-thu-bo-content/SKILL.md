---
name: nghiem-thu-bo-content
description: Đánh giá một bộ content theo cụm sau 6–8 tuần index, rẽ nhánh tình huống A (không lên TOP 100, chẩn đoán 4 bậc) hoặc tình huống B (lên sai URL); chỉ đề xuất mở ngân sách offpage khi đạt cả ba tín hiệu. Dùng mỗi tháng cho cụm bài đã đăng ở luồng 05, trước khi lập kế hoạch offpage.
---

# Nghiệm thu bộ content trước khi đẩy nguồn lực

**Agent MSC:** Technical SEO · **Luồng:** hằng tháng, cho cụm bài đã đăng ở luồng 05 · Bài SEO website, trước kế hoạch offpage · **Người duyệt:** Leader SEO; đề xuất mở ngân sách offpage: Quản lý Marketing · **Gốc:** SEODO Technical SEO/nghiem-thu-bo-content
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Nguồn:** Hướng dẫn Offpage & Link Building — mục 7.1, 7.2, 7.3, 7.6 · Quy trình v6.2
**Tham khảo:** [Page indexing report (Search Console)](https://support.google.com/webmasters/answer/7440203) · [URL Inspection tool](https://support.google.com/webmasters/answer/9012289) · [How Google Search works](https://developers.google.com/search/docs/fundamentals/how-search-works)

«Nghiệm thu» ở skill này là đánh giá nội bộ một cụm bài trước khi đổ thêm nguồn lực, không phải bàn giao hay chấp nhận kết quả với bên ngoài.

## Khi nào dùng

- Mỗi tháng, trước khi lập kế hoạch offpage: cho cụm đã đủ 6–8 tuần kể từ ngày index của URL cuối cùng trong bộ, và cho cụm `doc-tin-hieu-b0` kết luận không đạt.
- Không dùng để tính ba tín hiệu (`doc-tin-hieu-b0`) hay sửa lệch URL (`xu-ly-cannibalization`).

## Đầu vào

- Bảng tín hiệu B.0 kỳ hiện tại và kỳ trước (`../../../tieu-chuan/nguong-b0.md`).
- GSC (Nexus): trạng thái index từng URL của cụm kèm lý do ở Page indexing; ngày index lấy theo `../../../tieu-chuan/tin-hieu-theo-google.md` (dưới đây gọi là tệp Google) mục 4; impression từng từ khoá chính.
- Rank tracker: vị trí kèm URL đang xếp hạng.
- Keyword Map bản mới nhất; SERP top 10 của từng từ khoá chính.

Thiếu đầu vào nào thì làm phần làm được, phần thiếu ghi «chưa được kết luận», nêu rõ thiếu gì và ai cấp, không đoán nguyên nhân. Số GSC chưa có thì ghi «chưa có trong Nexus». Chưa có bảng B.0 của kỳ thì chạy `doc-tin-hieu-b0` trước.

## Cách làm

1. Kiểm mốc: tính số tuần từ ngày index của URL cuối cùng trong cụm. Ngày index là ngày đầu URL Inspection ghi «URL is on Google», không có thì ngày đầu URL có impression (tệp Google mục 4), vì Search Console không có ngày index lần đầu. Dưới 6 tuần thì ghi «chưa đến mốc nghiệm thu», dừng với cụm đó. Mốc 6–8 tuần là mốc nội bộ; Google chỉ ghi nên chờ vài tuần rồi đánh giá. Cẩm nang mục 7.1 cho chấm sớm nhất ở 4 tuần; Quy trình ghi 6–8 tuần, theo Quy trình.
2. Đọc ba tín hiệu và điều kiện chặn cứng của cụm từ bảng B.0, không tính lại.
3. Đạt cả ba, không vi phạm chặn cứng: kết luận «nghiệm thu đạt», đề xuất mở ngân sách offpage cho cụm. Ngân sách do Quản lý Marketing duyệt theo kế hoạch đã chốt; agent không tự đặt số tiền.
4. Trượt tín hiệu ① hoặc ③, hoặc vi phạm chặn cứng: tình huống B. Chuyển danh sách từ khoá lệch URL cho `xu-ly-cannibalization`, kèm nhãn, «Cảnh báo» và «Tư vấn» của bảng B.0 (tệp ngưỡng mục 12). Cảnh báo không đổi kết luận, vì các ngưỡng là số cứng.
5. Trượt tín hiệu ②, hoặc có từ khoá không lên TOP 100: tình huống A. Chẩn đoán từng từ khoá theo bậc, dừng ở bậc đầu tiên gặp lỗi:
   - Bậc 1: URL chưa index. Kiểm bằng URL Inspection, ghi đúng tên lý do ở Page indexing và các trường ở `../../../tieu-chuan/do-luong.md` mục 7; việc theo từng lý do ở tệp Google mục 6. Lý do «Duplicate…» hoặc Google chọn canonical là URL khác: chuyển `xu-ly-cannibalization`, không đề xuất index lại. Request indexing chỉ đề xuất sau khi đã sửa nguyên nhân.
   - Bậc 2: đã index nhưng 0 impression cho từ khoá chính. Đối chiếu rank tracker: có vị trí cho URL đích thì vẫn xếp bậc 2, ghi «Cảnh báo: rank tracker có vị trí, có thể đứng sâu hoặc truy vấn bị ẩn» kèm vị trí và ngày. Xét sai search intent, title và H1 thiếu từ khoá chính, thiếu độ phủ ngữ nghĩa; cách so với top 10 và điểm kiểm thêm ở tệp Google mục 7.
   - Bậc 3: có impression nhưng vị trí ngoài 100. Xét content thiếu ý mà top 10 có, cụm chưa đủ dày, internal link chưa dồn về URL đích. So độ phủ ý, không so số chữ, vì Google ghi độ dài tự nó không ảnh hưởng xếp hạng; không đề xuất «viết dài thêm». «Domain quá mới» chỉ ghi là giả thuyết kèm bằng chứng cụ thể, không dùng làm lý do chung, vì trang Google không nêu tuổi tên miền là yếu tố xếp hạng. Có công cụ backlink thì so tên miền trỏ về với top 10 (tệp Google mục 7).
   - Bậc 4: cả cụm ngoài 100 sau 8 tuần. Lỗi chiến lược từ khoá, leo thang theo mục 8 tệp ngưỡng. Chạy bốn kiểm loại trừ ở tệp Google mục 5; có kiểm ra kết quả thì ghi «Cảnh báo» kèm «Tư vấn» trong hồ sơ, không hoãn leo thang.

   Điểm kiểm từng bậc: `../../../cam-nang/huong-dan-offpage-link-building.md` mục 7.3. Từ khoá ở vị trí 61–100: ghi «ưu tiên content».
6. Mỗi từ khoá không đạt ghi bậc hoặc tình huống, bằng chứng kèm ngày lấy, việc đề xuất. Chỉ đề xuất viết thêm bài khi nguyên nhân ở bậc 2–3 và bài mới nhắm đúng lỗ hổng đó; trang đứng đầu truy vấn còn thiếu có hạng nhờ chủ đề rộng hơn thì đề xuất thêm một phần vào bài hiện có. Cụm còn từ khoá lệch URL thì không đề xuất viết thêm bài, vì viết thêm là thêm đối thủ nội bộ.
7. Phần offpage của cụm không đạt: chỉ chạy nền, theo mục 7 tệp ngưỡng.
8. Sau 2 vòng xử lý mà cụm không tăng tỉ lệ đúng URL, không thêm từ khoá vào top 60 so với kỳ trước thì đề xuất dừng đổ nguồn lực, lập hồ sơ leo thang bốn thứ, kèm kết quả bốn kiểm loại trừ ở dòng «Cảnh báo».

Chỗ lệch: bảng «Các con Agent» ghi đầu ra «Đạt / Không đạt» theo kiểu cổng B.0. Ở MSC, phiếu là đề xuất cho Leader SEO, không chặn bước sau.

## Tiêu chuẩn đầu ra

- [ ] Mỗi cụm có ngày index của URL cuối cùng kèm mốc đã dùng (URL Inspection hoặc ngày đầu có impression) và số tuần đã qua; không cụm nào dưới 6 tuần mà có kết luận nghiệm thu.
- [ ] Ba tín hiệu và điều kiện chặn cứng lấy từ bảng B.0 cùng kỳ, ghi rõ kỳ.
- [ ] Mỗi cụm có đúng một kết luận: nghiệm thu đạt · tình huống A · tình huống B · cả A và B · chưa được kết luận.
- [ ] Mỗi từ khoá tình huống A có đúng một bậc (1–4) và bằng chứng từ GSC hoặc rank tracker kèm ngày.
- [ ] Không từ khoá nào bị xếp bậc 2–3 khi URL của nó chưa index.
- [ ] Mỗi URL bậc 1 ghi đúng tên lý do Page indexing kèm ngày xem; URL trùng lặp đã chuyển `xu-ly-cannibalization`. Không ghi mọi URL chưa index là lỗi thực thi (tệp Google mục 6).
- [ ] Từ khoá bậc 2 mà rank tracker đang ghi vị trí cho URL đích có dòng «Cảnh báo» kèm vị trí và ngày; bậc không đổi.
- [ ] Không đề xuất nào là «viết dài thêm» theo số chữ; «domain quá mới» nếu có ghi là giả thuyết kèm bằng chứng.
- [ ] Kết luận bậc 4 và hồ sơ leo thang có kết quả bốn kiểm loại trừ ở dòng «Cảnh báo»; 0 kết luận bị đổi hay hoãn vì cảnh báo.
- [ ] Cụm không đạt không có đề xuất textlink, guest post, TOPLIST, PR, user search.
- [ ] Đề xuất mở ngân sách offpage chỉ có ở cụm đạt cả ba tín hiệu và không vi phạm chặn cứng; không ghi số tiền tự đặt.
- [ ] Cụm đã qua 2 vòng mà không cải thiện có hồ sơ leo thang đủ bốn thứ.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

«Phiếu nghiệm thu bộ content», nộp là kết quả bước trong việc trên MSC Workflow, kèm Google Sheets nếu cần; mỗi cụm một phiếu: ngày index URL cuối kèm mốc đã dùng, ba tín hiệu, ba số cấp cụm (tệp Google mục 8), kết luận, «Cảnh báo» và «Tư vấn» chép từ bảng B.0, và bảng từ khoá không đạt: Từ khoá · URL đích · Bậc hoặc dạng lỗi · Bằng chứng · Việc đề xuất · Trả về đâu.

Cuối phiếu có mục «Cần Leader SEO quyết»: đề xuất dừng đổ nguồn lực, từng «Cảnh báo» kèm «Tư vấn», nguyên nhân «thiếu link so với top 10» ở bậc 3, và mọi điểm nguồn chưa quy định, kèm phương án agent đã chọn. Đề xuất mở ngân sách offpage ghi riêng để Leader SEO chuyển Quản lý Marketing duyệt.

Nộp Leader SEO. Bước kế tiếp: cụm nghiệm thu đạt thì agent Offpage lập kế hoạch đợt theo danh sách URL được đẩy, sau khi Quản lý Marketing duyệt ngân sách. Cụm không đạt thì đề xuất chưa đẩy link: tình huống A trả về luồng bài (lỗi index, internal link về skill `dang-bai-website`, `thuc-thi-internal-link` của agent Content; lỗi kỹ thuật chặn index về `ke-hoach-onsite` trong luồng 06; sai intent, title và H1, độ phủ, độ dày về luồng 07 · Cập nhật bài cũ, hoặc brief mới ở luồng 05 qua `viet-brief`); tình huống B chuyển `xu-ly-cannibalization`. Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả.
