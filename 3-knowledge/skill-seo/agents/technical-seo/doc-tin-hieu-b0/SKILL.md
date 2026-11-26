---
name: doc-tin-hieu-b0
description: Đọc ba tín hiệu B.0 từ GSC, rank tracker và SERP, chấm từng cụm so với ngưỡng, phân từng từ khoá vào dải vị trí và đề xuất danh sách URL được đẩy link cho Leader SEO. Dùng mỗi tháng, trước khi lập kế hoạch offpage.
---

# Đọc tín hiệu B.0

**Agent MSC:** Technical SEO · **Luồng:** hằng tháng, trước kế hoạch offpage · **Người duyệt:** Leader SEO · **Gốc:** SEODO Technical SEO/doc-tin-hieu-b0
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Nguồn:** Hướng dẫn Offpage & Link Building — mục 7.1, 7.2, 7.5 · Quy trình v6.2
**Tham khảo:** [Impressions, position, clicks (Search Console)](https://support.google.com/webmasters/answer/7042828) · [Search Analytics API: query](https://developers.google.com/webmaster-tools/v1/searchanalytics/query) · [Ranking systems guide](https://developers.google.com/search/docs/appearance/ranking-systems-guide)

## Khi nào dùng

- Lần đầu khi có tối thiểu 4 tuần dữ liệu GSC tính từ lúc xong phần nền (Keyword Map, đo lường đã kiểm, lần sửa onsite đầu, entity); sau đó mỗi tháng, trước khi lập kế hoạch offpage.
- Kết quả là đề xuất cho Leader SEO (đẩy mạnh link hay sửa content trước), không chặn bước sau.
- Skill chỉ kết luận từ dữ liệu, không lập kế hoạch link, vì người kiểm không phải người làm.
- Không dùng để chẩn đoán cụm không đạt (`nghiem-thu-bo-content`) hay sửa lệch URL (`xu-ly-cannibalization`).

## Đầu vào

- Năm nguồn dữ liệu ở `../../../tieu-chuan/nguong-b0.md` mục 3: GSC báo cáo Truy vấn ↔ Trang (Nexus), GSC URL Inspection, rank tracker, Keyword Map bản mới nhất (`../../../tieu-chuan/keyword-map.md`), SERP [từ khoá chính + tên brand]. Tên brand lấy ở Hồ sơ dự án.
- Ngày index từng URL của mỗi bộ content, lấy theo `../../../tieu-chuan/tin-hieu-theo-google.md` (dưới đây gọi là tệp Google) mục 4, vì URL Inspection không có ngày index lần đầu; bảng tín hiệu B.0 các tháng trước.
- Cẩm nang, mục 7 «Nghiệm thu bộ content trước khi đẩy nguồn lực»: `../../../cam-nang/huong-dan-offpage-link-building.md`.

Thiếu đầu vào nào thì làm phần làm được, phần phụ thuộc nó ghi «chưa có», nêu rõ thiếu gì và ai cấp, không đoán. Số GSC chưa có thì ghi «chưa có trong Nexus». Chưa đủ 4 tuần dữ liệu GSC: không chấm, ghi ngày sẽ đủ. Chưa có rank tracker: tín hiệu ② và dải vị trí ghi «chưa được kết luận», không lấy vị trí trung bình của GSC thay thế. Keyword Map chưa khoá: chấm theo bản mới nhất đang có, ghi ngày của bản, đưa vào «Cần Leader SEO quyết». Không có Keyword Map nào thì dừng, vì không có mẫu chấm.

## Cách làm

1. Ghi khoảng ngày dữ liệu GSC của kỳ, chỉ lấy dữ liệu đã chốt (`../../../tieu-chuan/do-luong.md` mục 14), dùng chung cho mọi cụm; ghi ngày lấy rank tracker, ngày chạy SERP. Kéo qua API thì theo tệp Google mục 2, ghi tham số đã gọi.
2. Mẫu chấm của mỗi cụm là nhóm từ khoá chính của cụm trong Keyword Map. Cụm chưa tới 6 tuần kể từ ngày index thì gắn nhãn «chấm sớm».
3. Tín hiệu ①: đếm từ khoá chính có impression mà URL nhận nhiều impression nhất là URL đích; chia cho tổng số từ khoá chính của cụm. Từ khoá không hiện trong GSC tính là chưa có impression, gắn nhãn «không có dữ liệu GSC», vì GSC ẩn truy vấn ít người tìm (tệp Google mục 1). Ghi mỗi từ khoá một trạng thái «đúng URL», «sai URL» hoặc «không có dữ liệu GSC». Tỉ lệ trên số từ có dữ liệu ghi ở cột tham khảo; ngưỡng so trên tổng số từ khoá chính. Ghi impression tuyệt đối, click và vị trí của từng URL, lấy đúng bộ lọc ở tệp ngưỡng mục 3 «Cách đọc số GSC».
4. URL nhận impression khác URL đích: ghi «sai URL», rồi chạy URL Inspection để gắn nhãn «trùng nội dung» hoặc «hai trang khác nội dung» (tệp Google mục 1). Nhãn chỉ đổi cách sửa, không đổi tử số của ①.
5. Điều kiện chặn cứng: tính tỉ lệ impression của từng URL cho từng từ khoá chính, chia cho tổng impression của từ khoá đó. Từ 2 URL trở lên cùng trên 10% thì ghi vi phạm.
6. Mỗi ca vi phạm gắn nhãn «cùng hiện», «thay phiên» hoặc «thoáng qua» kèm số ngày mỗi URL có impression (tệp Google mục 3). Nhãn là thông tin, không đổi kết quả chặn cứng.
7. Tín hiệu ②: đếm từ khoá chính có vị trí 1–60 trên rank tracker; chia cho tổng số từ khoá chính. Vị trí GSC chỉ ghi ở cột tham khảo.
8. Tín hiệu ③: chạy từng truy vấn [từ khoá chính + tên brand] ở cửa sổ ẩn danh, không đăng nhập, cố định địa điểm và thiết bị; ghi bốn điều kiện cùng ngày chạy, URL của site đứng cao nhất và vị trí của URL đích trong toàn bộ kết quả. Từ trượt ③ thì kiểm thêm bằng GSC lọc truy vấn chứa brand và URL Inspection (tệp ngưỡng mục 4); từ khoá vẫn tính trượt, kết quả kiểm thêm ghi ở «Cảnh báo». Không chạy được SERP thì yêu cầu Team SEO chạy, nộp ảnh chụp kèm ngày. Test đủ mọi từ khoá, vì chỉ tín hiệu này cho biết các URL của mình có tranh nhau không. Ghi cột Tính năng SERP (tệp Google mục 8).
9. Chấm từng cụm so với ngưỡng: đạt khi ① ≥ 70%, ② ≥ 50%, ③ ≥ 90% và không vi phạm chặn cứng. Thiếu dữ liệu thì «chưa được kết luận», xử lý như không đạt. Cụm tụt so với kỳ trước: chạy bốn kiểm loại trừ (tệp Google mục 5), ghi kết quả ở «Cảnh báo».
10. Ghi «Cảnh báo» (số đo, số chuẩn, nguồn ngoài nói gì) và «Tư vấn» cho từng ca ở tệp ngưỡng mục 12: vi phạm có nhãn «cùng hiện» hoặc «thoáng qua» (nên theo dõi hay xử lý); ca Ahrefs coi chưa phải vấn đề; từ trượt ③ mà kiểm thêm không thấy lệch; tỉ lệ 10% tính trên tổng các URL ở bảng Pages cho kết quả khác; URL đích mạnh hơn về click hoặc vị trí; tỉ lệ ① tham khảo đạt mà tỉ lệ chấm không đạt. Cảnh báo không đổi kết luận, vì các ngưỡng là số cứng; Leader SEO quyết.
11. Gán từng từ khoá chính vào một dòng của bảng dải vị trí ở mục 6 tệp ngưỡng. Xét dòng «Bất kỳ» trước: lệch URL hoặc trượt test brand thì «Chỉ nền», kể cả khi vị trí đẹp. Vị trí 1–10: nguồn chưa quy định mức. Ghi «Chỉ nền» kèm lý do (đã vào top 10, ưu tiên giữ vị trí), đưa vào «Cần Leader SEO quyết».
12. Lập danh sách URL đề xuất đẩy link: chỉ lấy URL của cụm đạt, ghi mức từng URL. Ghi vào cùng bảng theo dõi các tháng trước.

Chỗ lệch: bảng «Các con Agent» gọi B.0 là cổng và chỉ nêu ba tín hiệu. Ở MSC, kết luận là đề xuất cho Leader SEO, không chặn bước sau; điều kiện chặn cứng 10% impression giữ theo Quy trình. Google không có ngưỡng 10% và không dùng khái niệm «keyword cannibalization»: ghi ở «Cảnh báo», không đổi kết luận (tệp ngưỡng mục 12).

## Tiêu chuẩn đầu ra

- [ ] Mỗi cụm có đủ ba tỉ lệ kèm tử số và mẫu số, và kết quả điều kiện chặn cứng.
- [ ] Ngưỡng dùng đúng `../../../tieu-chuan/nguong-b0.md` mục 4: ≥ 70%, ≥ 50% vào top 60, ≥ 90%, không từ khoá chính nào có ≥ 2 URL cùng nhận trên 10% impression.
- [ ] Mỗi con số có nguồn (GSC, rank tracker, SERP) và ngày lấy; không có số gõ tay hay ước lượng.
- [ ] Dữ liệu GSC của kỳ dài tối thiểu 4 tuần, tính từ lúc xong phần nền.
- [ ] Cụm thiếu dữ liệu ghi «chưa được kết luận» và nêu thiếu gì; không cụm nào thiếu dữ liệu mà ghi đạt.
- [ ] Tín hiệu ③ test đủ mọi từ khoá chính của cụm, mỗi kết quả có điều kiện chạy; từ trượt ③ vẫn tính trượt và có kết quả kiểm thêm ở «Cảnh báo».
- [ ] Mỗi từ khoá chính có trạng thái GSC; từ «không có dữ liệu GSC» tính là chưa có impression; mỗi cụm có tỉ lệ ① trên toàn mẫu (dùng để chấm) và trên số từ có dữ liệu (tham khảo).
- [ ] Mỗi từ khoá có ≥ 2 URL trên 10% ghi vi phạm, có nhãn kèm số liệu theo ngày.
- [ ] Mỗi URL nhận impression có số impression, click, vị trí; mỗi từ «sai URL» có kết quả URL Inspection và nhãn.
- [ ] Mỗi ca ở tệp ngưỡng mục 12 có «Cảnh báo» kèm số đo, số chuẩn và «Tư vấn»; 0 kết luận Đạt, Không đạt, vi phạm hay mức bị đổi vì cảnh báo.
- [ ] Mỗi từ khoá chính thuộc đúng một dòng của bảng dải vị trí.
- [ ] Danh sách URL được đẩy không chứa URL của cụm không đạt.
- [ ] Đầu ra không có đề xuất loại link, số link hay nguồn link.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

«Bảng tín hiệu B.0» theo tháng, nộp là kết quả bước trong việc trên MSC Workflow, kèm Google Sheets ba trang tính:

- **Theo cụm:** Cụm · ① · ① trên số từ có dữ liệu (tham khảo) · ② · ③ · Chặn cứng · Kết luận · Cảnh báo.
- **Theo từ khoá:** Từ khoá chính · URL đích · Trạng thái GSC · URL nhận impression kèm tỉ lệ · Tỉ lệ trên tổng các URL (tham khảo) · Click và vị trí từng URL · Nhãn canonical · Cùng hiện / Thay phiên / Thoáng qua · Vị trí · URL xếp hạng · URL trả về và vị trí URL đích ở test brand · Điều kiện chạy test brand · Kết quả kiểm thêm · Tính năng SERP · Dải · Mức · Cảnh báo.
- **URL được đẩy link:** theo các cột ở mục 6 tệp ngưỡng.

Cuối tệp có mục «Cần Leader SEO quyết»: từng điểm nguồn chưa quy định hoặc dữ liệu chưa đủ, kèm phương án agent đã chọn. Luôn ghi: mốc ngày index đã dùng; từng «Cảnh báo» kèm «Tư vấn»: số đo, số chuẩn, lệch như vậy ở ca này có phù hợp không, nên theo dõi hay xử lý. Kết luận trong bảng vẫn theo ngưỡng cho tới khi Leader SEO quyết khác.

Nộp Leader SEO. Bước kế tiếp: cụm đạt ngưỡng thì agent Offpage lập kế hoạch đợt theo danh sách URL đề xuất (ngân sách đợt do Quản lý Marketing duyệt); cụm không đạt hoặc «chưa được kết luận» thì đề xuất giữ offpage ở mức nền và chuyển cụm sang `nghiem-thu-bo-content`. Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả.
