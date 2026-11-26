> Trích nguyên văn các mục skill này dùng, từ `tieu-chuan/nguong-b0.md` của kho msc-seo-skills. Không sửa chữ, không sửa số. Bản đầy đủ: `tieu-chuan/nguong-b0.md`.

# Tín hiệu B.0: đề xuất đẩy mạnh Offpage

## 6. Phân bổ nguồn lực theo dải vị trí

Dùng sau khi cụm đã đạt ở mục 5. Đọc theo dòng, không nhảy dòng. Vị trí lấy từ rank tracker. Keyword Map là 1 URL / 1 từ khoá chính, nên dải của một URL là dải của từ khoá chính của URL đó.

| Dải vị trí | Trạng thái URL | Offpage được đẩy | Content nên làm | Mức ghi trong danh sách |
| --- | --- | --- | --- | --- |
| **11–30** | Đúng page, pass test brand | Ưu tiên cao nhất: dồn textlink báo, guest post, user search. Đây là dải cho ROI tốt nhất | Cập nhật làm mới bài đang xếp hạng, bổ sung phần còn thiếu so với top 10 | Ưu tiên cao |
| **31–60** | Đúng page, pass test brand | Mức trung bình, đẩy đều để kéo vào dải 11–30 | Viết bài hỗ trợ trong cụm, siết internal link về URL đích | Trung bình |
| **61–100** | Đúng page | Link nhẹ dưới 5 URL. Chưa mở textlink báo | Ưu tiên content: đây vẫn là bệnh nội dung nhiều hơn bệnh link | Link nhẹ |
| **> 100 hoặc chưa index** | Chưa sẵn sàng | Chỉ link nền entity và brand | Chẩn đoán theo tình huống A trước khi viết thêm | Chỉ nền |
| **Bất kỳ** | Lệch URL hoặc trượt test brand | Chỉ link nền entity và brand | Xử lý cannibalization trước. Không viết thêm bài mới vào cụm đang tranh URL, vì viết thêm là thêm đối thủ nội bộ | Chỉ nền |

- Bảng này lấy từ Cẩm nang mục 7.5 (5 dòng). Bảng của Quy trình có 4 dòng: Quy trình gộp dải 61–100 và dải > 100 thành một dòng «> 60 · chưa index» với nội dung «Không đẩy link. Trả về Luồng A hoặc C». Tệp này dùng bảng chi tiết hơn của Cẩm nang.
- Dòng «Bất kỳ» thắng mọi dòng khác: từ khoá lệch URL hoặc trượt test brand thì chỉ nền, kể cả khi cụm đạt và vị trí đang ở 11–30. Từ trượt test brand mà kiểm thêm không thấy lệch vẫn «Chỉ nền»; «Cảnh báo test brand» và «Tư vấn» ghi ở cột bên cạnh để Leader SEO quyết.
- Vị trí 1–10: cả hai bảng nguồn đều không có dòng này. Agent chọn một mức trong bảng, ghi lý do, đưa vào mục «Cần Leader SEO quyết».
- «Link nhẹ dưới 5 URL» lấy từ nguyên tắc ở Cẩm nang mục 6: page chưa ổn thì có thể tăng link nhưng nhẹ, dưới 5 URL, để backlink không gây rối loạn.
- User search ở dải 31–60 và 61–100: bảng chỉ ghi tên user search ở dòng 11–30. Dải 31–60 đẩy đều ở mức trung bình; dải 61–100 thì nguồn chưa quy định: agent chọn chạy hay không, ghi lý do, đưa vào mục «Cần Leader SEO quyết».

**Danh sách URL đề xuất đẩy link** là đầu ra của skill `doc-tin-hieu-b0`, gồm các cột: Cụm · Từ khoá chính · URL đích · Vị trí (ngày lấy) · Dải · Kết quả test brand · Mức. Các skill build link chỉ lập kế hoạch cho URL có trong danh sách của kỳ hiện tại, đúng mức ghi ở cột Mức.

## 12. Cảnh báo theo nguồn ngoài

Mọi số ở mục 1, 4, 5, 6, 8, 9 là số cứng của Quy trình và Cẩm nang: không có số nào đánh dấu «linh hoạt». Bảng dưới ghi chỗ Google, Ahrefs nói khác. Agent ghi số đo theo cách của nguồn ngoài cạnh kết quả, ở dòng «Cảnh báo», kèm «Tư vấn» cho Leader SEO khi bảng yêu cầu. Kết luận Đạt, Không đạt, vi phạm chặn cứng, dải và mức vẫn theo số của tệp này.

| Số nội bộ | Nguồn ngoài nói gì | Ghi ở «Cảnh báo» | Có «Tư vấn» không |
| --- | --- | --- | --- |
| Chặn cứng: ≥ 2 URL cùng nhận trên 10% impression là vi phạm | Google không có ngưỡng 10% và không dùng khái niệm «keyword cannibalization». Hệ thống đa dạng site của Google thường không hiện quá hai kết quả của cùng một site ở nhóm đầu, nên hai URL cùng hiện là ca Google cho phép | Nhãn «cùng hiện», «thay phiên» hoặc «thoáng qua»; số ngày mỗi URL có impression trong kỳ | Có, với ca «cùng hiện» và «thoáng qua»: nên theo dõi hay xử lý |
| Như trên | Ahrefs coi chưa phải vấn đề khi hai URL phục vụ hai intent khác nhau trên một SERP hỗn hợp, hoặc cả hai URL có hạng tốt và mỗi URL mang traffic từ nhiều từ khoá riêng. Đây là quan điểm của Ahrefs, Google không có hướng dẫn riêng | Điều kiện nào gặp, kèm bằng chứng (SERP, hạng, click từng URL) | Có |
| Mẫu số của phép chia 10%: tổng impression của từ khoá đó (mục 4) | Search Console đếm bảng Queries theo tài sản (hai link của site trong một lần tìm là một impression) và bảng Pages theo trang. Tổng impression các URL ở bảng Pages vì vậy có thể lớn hơn impression của từ khoá | Tỉ lệ thứ hai của từng URL, tính trên tổng impression các URL ở bảng Pages đã lọc theo truy vấn. Hai cách ra kết quả chặn cứng khác nhau thì ghi rõ | Có, khi hai cách ra kết quả khác nhau |
| ① ≥ 70%; từ khoá không hiện trong GSC tính là chưa có impression | Search Console ẩn truy vấn ít người tìm và loại khi lọc theo truy vấn; kết quả ở trang 2 trở đi chỉ có impression khi có người lật tới. Từ khoá vắng mặt có thể vẫn đang hiện | Số từ có nhãn «không có dữ liệu GSC»; tỉ lệ ① tính trên số từ có dữ liệu, ghi ở cột tham khảo | Có, khi tỉ lệ tham khảo đạt mà tỉ lệ chấm không đạt |
| ① tính «khớp» theo URL nhận nhiều impression nhất | Impression theo trang chỉ cho biết trang nào hiện, không cho biết trang nào đứng cao hơn hay được bấm | Click và vị trí từng URL; ca URL đích mạnh hơn về click hoặc vị trí | Có |
| ③ ≥ 90% test [từ khoá + brand] | Google không có hướng dẫn riêng cho phép thử này. Kết quả tìm kiếm đổi theo địa điểm, lịch sử tìm kiếm và cài đặt; truy vấn có brand là một truy vấn khác với từ khoá gốc | Điều kiện chạy; kết quả kiểm thêm bằng GSC lọc brand và URL Inspection cho từng từ trượt | Có, với từ trượt mà kiểm thêm không thấy lệch |
| Mốc 4 tuần, 6–8 tuần, đo lại sau 2–4 tuần, tối đa 2 vòng, khoảng 8 tuần | Google ghi thay đổi có thể có tác dụng sau vài giờ tới vài tháng và nên chờ vài tuần rồi đánh giá; Google không nêu số tuần. Search Console không có ngày index lần đầu | Mốc ngày index đã dùng (`tin-hieu-theo-google.md` mục 4) | Không |
| Cụm tụt, bậc 4, hồ sơ leo thang | Google nêu các nguyên nhân bên ngoài: đợt cập nhật xếp hạng, lỗi dữ liệu Search Console, Manual actions, vấn đề bảo mật, mùa vụ | Kết quả từng kiểm loại trừ kèm ngày xem | Có, khi một kiểm có kết quả |

