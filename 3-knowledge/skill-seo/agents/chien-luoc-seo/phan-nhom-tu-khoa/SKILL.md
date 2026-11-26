---
name: phan-nhom-tu-khoa
description: Gom danh sách từ khoá của website MSC thành các nhóm (cluster) theo search intent, chỉ rõ dạng trang, từ khoá chính và phụ của từng nhóm, gán mỗi nhóm đúng một URL đích trong silo. Dùng khi dựng chiến lược SEO lần đầu, sau khi có định hướng Leader SEO đã chốt và cấu trúc silo, trước khi lên bộ LSI và Keyword Map; dùng lại trong luồng 05 khi có từ khoá mới chưa thuộc nhóm nào.
---

# Phân nhóm từ khoá

**Agent MSC:** Chiến lược SEO · **Luồng:** lần đầu dựng chiến lược; 05 · Bài SEO website khi có từ khoá mới · **Người duyệt:** Leader SEO · **Gốc:** SEODO Chiến lược SEO/phan-nhom-tu-khoa
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Nguồn:** Quy trình v6.2; tài liệu nghiên cứu từ khoá chưa có trong Cẩm nang
**Tham khảo:** [Search Intent (Ahrefs)](https://ahrefs.com/blog/search-intent/) · [Keyword Research (Ahrefs)](https://ahrefs.com/blog/keyword-research/) · [Chính sách spam (Google)](https://developers.google.com/search/docs/essentials/spam-policies)

## Khi nào dùng

- Lần đầu dựng chiến lược SEO: ngày 7 → ngày 15 kể từ ngày bắt đầu đợt SEO (Leader SEO ghi ngày bắt đầu trên MSC Workflow), sau khi có định hướng SEO Leader SEO đã chốt. Gán URL đích khi đã có bảng cấu trúc silo.
- Luồng 05 · Bài SEO website: từ khoá Leader SEO giao chưa nằm trong nhóm nào của bảng thì làm skill này cho từ khoá đó trước khi tra Keyword Map.
- Không dùng để lập bảng Keyword Map cuối: việc đó thuộc skill `keyword-map`.

## Đầu vào

- Định hướng SEO Leader SEO đã chốt trên MSC Workflow: dịch vụ ưu tiên, thứ tự chủ đề.
- Từ khoá ưu tiên: từ khoá gắn với mục tiêu quý của Team SEO ở Compass › Mục tiêu quý từng team, Leader SEO chốt danh sách. Chưa có thì ghi «chưa có mục tiêu ở Compass», không tự chọn thay.
- Tệp xuất từ công cụ từ khoá, có lượng tìm kiếm, tên công cụ, ngày xuất, vị trí địa lý đã chọn (Team SEO cấp). Số của chính Google: Keyword Planner, Google Trends.
- Compass › khách hàng mục tiêu theo dịch vụ, Compass › dịch vụ và bảng giá; Knowledge › chân dung khách hàng.
- Bảng cấu trúc silo (skill `cau-truc-silo`).
- Website đang chạy: truy vấn và URL đang nhận impression trong GSC (đọc ở Nexus), danh sách URL từ skill `audit-technical`.
- Biểu mẫu: [mẫu phân tích từ khoá](https://docs.google.com/spreadsheets/d/15NsG0ZIAPwSon_DOUVT8BmJQw8OanWLplxE8thi5euo/edit?usp=sharing), bản đã tải `../../../bieu-mau/15NsG0ZIAP.csv`.
- Tiêu chuẩn `../../../tieu-chuan/tu-khoa-cau-truc-theo-google.md`, mục 4, 5, 6.
- Tiêu chuẩn y tế `../../../tieu-chuan/y-te.md`, mục YT-01, YT-05, YT-07; danh sách câu cấm ở Compass › Luật không làm.
- Phụ lục ngành tại `../../../nganh/<ngành>/phan-nhom-tu-khoa.md` nếu có (cách xếp: `../../../nganh/README.md`).

Thiếu đầu vào nào thì làm phần làm được, ghi «chưa có» ở phần thiếu, nêu thiếu gì và ai cấp; không đoán, không tự điền. Chỉ dừng khi không làm được phần nào. Riêng công cụ từ khoá: không có thì vẫn làm với từ khoá ưu tiên, truy vấn GSC và SERP, cột lượng tìm kiếm ghi «chưa có số», không ước lượng. Nexus chưa có số GSC thì ghi «chưa có trong Nexus».

## Cách làm

1. Đọc phụ lục ngành nếu có; chưa có thì làm theo skill này.
2. Gộp từ khoá ưu tiên, từ khoá từ công cụ, truy vấn GSC thành một danh sách, bỏ trùng. Đọc số Keyword Planner và GSC theo tiêu chuẩn mục 4: không cộng lượng tìm của các biến thể gần; từ vắng trong GSC ghi «không có dữ liệu GSC», vì truy vấn ít người tìm bị ẩn danh.
3. Bổ sung truy vấn con cho từng chủ đề cốt lõi theo bốn hướng: chi phí, so sánh, giải pháp cho vấn đề cụ thể, hướng dẫn (`../../../cam-nang/query-fan-out.md`, mục II.1). Từ khoá công cụ không có số thì ghi «chưa có số». Lấy thêm cách gọi của người bệnh và của người trong nghề từ Knowledge › chân dung khách hàng và Google Trends; đánh dấu từ có mùa vụ. Số Trends không điền vào Search volume.
4. Xác định search intent từng từ khoá bằng SERP: xem loại trang và định dạng của 5–10 kết quả đầu (`../../../cam-nang/outline-content-quy-trinh-9-buoc.md`, bước 1). Ghi intent, loại trang chiếm đa số, định dạng, góc tiếp cận, ngày và điều kiện xem (tiêu chuẩn mục 5). SERP lẫn nhiều intent: lấy intent đa số, gắn cờ «SERP hỗn hợp».
5. Gom các từ khoá trùng intent vào một nhóm, vì hai trang cùng intent sẽ tranh URL với nhau. Ca phân vân: đếm số URL trùng trong top 10 của hai từ, ghi vào Ghi chú (tiêu chuẩn mục 6). Mức trùng bao nhiêu thì gộp nguồn chưa quy định: khoảng giữa agent tự chọn, ghi lý do, đưa vào mục «Cần Leader SEO quyết».
6. Tách thành nhóm riêng khi truy vấn con khác hẳn intent, đủ lớn để đứng một mình, cần định dạng riêng, hoặc nhắm đối tượng riêng (Query Fan Out mục II.1 a–d). Không đủ lớn thì làm từ khoá phụ của nhóm mẹ (mục II.2). Từ khoá dài xếp «phụ trợ» hay «chủ đề riêng» theo trang đứng đầu SERP. Chỉ tách khi trang riêng phục vụ một nhu cầu riêng của người đọc, vì loạt trang gần giống nhau dồn về một đích là doorway abuse (tiêu chuẩn mục 6).
7. Ghi dạng trang nên SEO cho từng nhóm: trang chủ, danh mục, trang dịch vụ, bài viết. Dạng trang khớp loại trang SERP ưu tiên: SERP toàn trang dịch vụ thì đích là trang dịch vụ, không phải bài blog. Sai intent là lỗi không sửa được bằng viết thêm (Offpage mục 7.3, bậc 2).
8. Đánh dấu từ khoá chính của mỗi nhóm (mẫu: bôi vàng), các từ còn lại là phụ. Chọn theo thứ tự ở bước 3 của skill `keyword-map`; `keyword-map` rà và chốt lại.
9. Gán mỗi nhóm đúng một URL đích trong silo. Nhóm đã có URL nhận impression thì ưu tiên chính URL đó; cần URL mới thì ghi «Tạo mới» ở đúng vị trí trong silo.
10. Hai nhóm cùng trỏ một URL thì gộp thành một nhóm. Nhóm không có chỗ trong silo thì không tự thêm trang: đưa vào danh sách đề xuất sửa silo.
11. Chấm «Mức gắn với sản phẩm» 0–3 cho từng nhóm (sản phẩm ở đây là dịch vụ của MSC ở Compass) theo tiêu chuẩn mục 6.
12. Soát theo `../../../tieu-chuan/y-te.md` YT-07, vì trang dịch vụ y tế phải theo luật quảng cáo, còn bài thông tin không được bán hàng:
    - Từ khoá thông tin (triệu chứng, nguyên nhân, cách chữa) vào nhóm có loại trang TT; từ khoá giao dịch (địa chỉ, giá, đặt lịch, tên dịch vụ) vào nhóm có loại trang QC (YT-01). Không để từ khoá triệu chứng trong nhóm có đích là trang dịch vụ, kể cả khi SERP toàn trang dịch vụ; ca này ghi vào «Cần Leader SEO quyết».
    - Cụm chứa câu cấm ở YT-05 hoặc Compass › Luật không làm (vd «chữa khỏi … vĩnh viễn», «… tốt nhất») không làm từ khoá chính, không đặt vào tiêu đề, anchor, URL. Chuyển sang danh sách «Từ khoá không nhận trang (YT-07)», ghi «chỉ để hiểu ý định».
    - Từ khoá về dịch vụ không có trong Compass › Dịch vụ và bảng giá không nhận trang: chuyển sang cùng danh sách, ghi lý do.
    - Từ khoá ưu tiên rơi vào hai ca trên thì không tự bỏ, ghi vào «Cần Leader SEO quyết».

## Tiêu chuẩn đầu ra

- [ ] Mỗi nhóm từ khoá có đúng một URL đích: 0 nhóm thiếu URL, 0 nhóm có hai URL.
- [ ] Không URL nào là đích của hai nhóm.
- [ ] Mỗi từ khoá thuộc đúng một nhóm.
- [ ] Mỗi nhóm có đúng một từ khoá chính được đánh dấu và một dạng trang.
- [ ] 100% từ khoá ưu tiên nằm trong một nhóm và có cờ ưu tiên.
- [ ] Mỗi nhóm có đúng một search intent, kèm loại trang SERP chiếm đa số, định dạng, góc tiếp cận, ngày và điều kiện xem SERP; SERP lẫn intent có cờ «SERP hỗn hợp».
- [ ] Ca gộp hay tách phân vân có số URL trùng trong top 10 và ngày xem.
- [ ] 0 nhóm tách thành trang riêng mà không phục vụ một nhu cầu riêng của người đọc.
- [ ] Dạng trang của URL đích khớp loại trang SERP của nhóm.
- [ ] Mỗi URL đích có trong bảng silo, hoặc nằm trong danh sách đề xuất sửa silo.
- [ ] Mọi ô Search volume là số từ công cụ kèm tên công cụ, ngày, vị trí địa lý, hoặc «chưa có số»; không có số Google Trends.
- [ ] Mỗi nhóm có điểm «Mức gắn với sản phẩm» 0–3; từ có mùa vụ được đánh dấu.
- [ ] Mỗi nhóm có loại trang YT-01; 0 nhóm trộn từ khoá thông tin với từ khoá giao dịch; 0 từ khoá triệu chứng trong nhóm có đích là trang dịch vụ (YT-07).
- [ ] 0 cụm chứa câu cấm YT-05 làm từ khoá chính, tiêu đề, anchor, URL; 0 từ khoá về dịch vụ MSC không làm nhận URL đích.
- [ ] Bảng đủ 8 cột của mẫu, đúng tên; cột thêm đứng sau và có nhãn «cột bổ sung».
- [ ] Lần đầu: nộp trong khoảng ngày 7 → ngày 15 kể từ ngày bắt đầu đợt SEO; luồng 05: nộp đúng hạn của việc.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Kết quả bước trên việc ở MSC Workflow, kèm Google Sheets `phan-nhom-tu-khoa_<ten-mien>_v<n>`, bảng đúng cột của mẫu: STT · Dạng bài · Loại key · Nhóm 2 · Nhóm 1 · Key chính (bôi vàng = key chính) · Search volume · Docs.

- Dạng bài: Trang chủ, Danh mục, Blog như mẫu; bản này thêm trang dịch vụ. Nhóm 2 là nhóm lớn (silo), Nhóm 1 là cụm cùng intent. Loại key: mẫu chỉ ghi «SEO», giá trị khác nguồn chưa quy định. Docs để trống tới khi bài có link Google Docs.
- Cột bổ sung, cần Leader SEO xác nhận: Ưu tiên · Nguồn số (công cụ, ngày, vị trí địa lý) · Search intent · Loại trang SERP · Định dạng · Góc tiếp cận · SERP hỗn hợp · Ngày xem SERP · Mùa vụ · Mức gắn với sản phẩm · Loại trang (YT-01) · URL đích · Trạng thái URL · Ghi chú. Đầu bảng ghi điều kiện xem SERP.

Kèm danh sách đề xuất sửa silo, danh sách «Từ khoá không nhận trang (YT-07)» và mục «Cần Leader SEO quyết»: từng điểm agent đã tự chọn, phương án đã chọn và lý do.

Nộp Leader SEO.

- **Bước kế tiếp:** skill `bo-lsi` và skill `keyword-map`. Luồng 05: nhóm mới vào Keyword Map rồi giao agent Content.
- Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả. Phải sửa silo thì sửa ở skill `cau-truc-silo` trước, rồi gán lại URL.
