---
name: user-search
description: Lập kế hoạch User Search tháng và ghi nhật ký chạy hằng ngày theo tiêu chuẩn 10–15 user/ngày, cú pháp theo vị trí từ khoá; Team SEO chạy sau khi Leader SEO duyệt. Dùng mỗi tháng sau khi có bảng tín hiệu đẩy link, cho URL trong danh sách đề xuất đẩy.
---

# Kế hoạch và nhật ký User Search

**Agent MSC:** Offpage · **Luồng:** giao lẻ qua MSC Workflow (kế hoạch hằng tháng, nhật ký hằng ngày) · **Người duyệt:** Leader SEO · **Gốc:** SEODO 09-offpage/user-search · **Nguồn:** Hướng dẫn Offpage & Link Building, mục 4 «Traffic» · Quy trình v6.2
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.

## Khi nào dùng

- Lập kế hoạch mỗi tháng sau khi có bảng tín hiệu đẩy link của `doc-tin-hieu-b0`; ghi nhật ký hằng ngày.
- Cụm không đạt ngưỡng tín hiệu hoặc «chưa được kết luận» thì không đưa vào kế hoạch, vì user search thuộc phần đẩy mạnh. Leader SEO giao chạy cho cụm đó thì làm và ghi rõ.
- Không dùng để kết luận từ khoá có lệch URL hay không: việc đó thuộc `doc-tin-hieu-b0`.

## Đầu vào

- Bảng tín hiệu đẩy link kỳ hiện tại: danh sách URL được đẩy, kết quả test [từ khoá + brand] kèm vị trí của URL đích (`../../../tieu-chuan/nguong-b0.md`).
- Vị trí từng từ khoá kèm URL đang xếp hạng, lấy từ rank tracker; vị trí trung bình theo truy vấn và trang từ báo cáo Hiệu suất của Search Console (Nexus) làm cột đối chiếu.
- Số Google Ads theo từ khoá ở Nexus.
- Báo cáo thực chạy hằng ngày do Team SEO cấp.
- Chiến lược Offpage đã duyệt (`chien-luoc-offpage`).
- Định mức: `../../../tieu-chuan/dinh-muc-offpage.md` mục 2.1.
- `../../../tieu-chuan/y-te.md` (YT-05, YT-09).

Thiếu đầu vào nào thì làm phần làm được, ghi «chưa có» cho phần thiếu, nêu rõ thiếu gì và ai cấp: bảng tín hiệu từ agent Technical SEO, rank tracker và báo cáo thực chạy từ Team SEO, số Search Console và Ads chưa có thì ghi «chưa có trong Nexus». Không đoán vị trí, không tự điền số user.

## Cách làm

1. Lấy từ khoá của các URL có mức «Ưu tiên cao» và «Trung bình» trong danh sách được đẩy. URL ở mức khác: nguồn chưa quy định. Agent chọn đưa vào hay không, ghi lý do, đưa vào «Cần Leader SEO quyết».
2. Loại mọi từ khoá bảng tín hiệu ghi lệch URL hoặc trượt test brand, vì chạy user vào từ khoá đang nhận sai URL là củng cố URL sai.
3. Chọn cú pháp theo vị trí trên rank tracker. Trang 1–2 (vị trí 1–20): chạy thẳng từ khoá, khối lượng giảm dần khi thứ hạng lên. Trang 3 trở xuống (từ vị trí 21): chạy «từ khoá + brand», rất ít nhưng đều. Ghi kèm vị trí trung bình từ báo cáo Hiệu suất. Kiểm MSC có chạy Google Ads cho từ khoá không (Nexus); có thì ghi chú, và quy tắc cho người chạy: không bấm kết quả quảng cáo, vì đó là lưu lượng không hợp lệ trên tài khoản quảng cáo của MSC.
4. Với mỗi từ khoá chạy «từ khoá + brand», kiểm trong bảng tín hiệu rằng URL của từ khoá đó ở TOP 1 của truy vấn. Không ở TOP 1 thì loại khỏi kế hoạch, chuyển `xu-ly-cannibalization`.
5. Trong một nhóm từ khoá, chạy đa dạng nhưng dồn nhiều hơn vào từ khoá chính, vì từ khoá chính kích hoạt các từ khoá khác trong nhóm.
6. Chia tổng 10–15 user/ngày cho các từ khoá, đều mọi ngày, không ngày nào ngắt. Cách chia cho từng từ khoá nguồn chưa quy định: agent chọn một phương án, ghi lý do, đưa vào «Cần Leader SEO quyết». Ghi «Phương thức chạy» của từng dòng: người thật của Team SEO · dịch vụ mua · công cụ tự động. Dòng công cụ tự động gắn nhãn «thuộc Machine-generated traffic» và đưa vào «Cần Leader SEO quyết». Dịch vụ mua dùng ngân sách offpage Quản lý Marketing đã duyệt.
7. Mỗi ngày ghi nhật ký từ báo cáo thực chạy, kèm phương thức chạy. Ngày không có báo cáo thì ghi «chưa có số».
8. Mỗi tuần đối chiếu rank tracker. Từ khoá lên trang 1–2 thì đổi sang chạy thẳng. Từ khoá đổi sang xếp hạng bằng URL khác URL đích thì dừng ngay từ khoá đó, báo Leader SEO. Cùng lúc đối chiếu nhật ký với báo cáo Hiệu suất theo truy vấn và trang: lượt nhấp, lượt hiển thị, CTR, vị trí trung bình. Ghi riêng số lượt nhấp do đội tạo ở một dòng cạnh số organic. Dòng này chấm riêng: không tự trừ khỏi số organic; có tách khỏi kết quả organic khi so với mục tiêu quý ở Compass hay không thì đưa vào «Cần Leader SEO quyết».
9. Website đã tự có traffic thì đề xuất giảm dần. Ngưỡng giảm nguồn chưa quy định: agent chọn ngưỡng hợp lý, ghi lý do, đưa vào «Cần Leader SEO quyết».
10. Soát theo `../../../tieu-chuan/y-te.md` YT-09. Người chạy chỉ tìm và bấm; không để lại đánh giá, bình luận, câu hỏi trên GBP, forum hay mạng xã hội trong lúc chạy, vì đó là đóng vai khách hàng (YT-05). Ghi quy tắc này cho người chạy. YT-09 chỉ cho dùng tài khoản thật của MSC hoặc nhân sự MSC: dòng «dịch vụ mua», «công cụ tự động» ghi Cảnh báo YT-09, đưa vào «Cần Leader SEO quyết». Từ khoá chứa câu cấm YT-05 không đưa vào kế hoạch.

Chỗ lệch: Cẩm nang mục 6 ghi về sau có thể tăng mỗi tháng 15–20 user, mục 7.3 cho chạy «từ khoá + brand» cả khi cụm chưa đạt. Theo Quy trình: 10–15 user/ngày, chỉ chạy cho cụm đạt ngưỡng tín hiệu.

## Tiêu chuẩn đầu ra

- [ ] Mọi từ khoá trong kế hoạch thuộc URL có trong danh sách được đẩy của kỳ hiện tại; kế hoạch ghi rõ kỳ tín hiệu căn cứ.
- [ ] Không từ khoá nào đang lệch URL hoặc trượt test brand.
- [ ] Trang 1–2 chạy thẳng từ khoá; trang 3 trở xuống chạy «từ khoá + brand».
- [ ] Mọi từ khoá chạy «từ khoá + brand» có URL của từ khoá đó ở TOP 1, kèm ngày kiểm.
- [ ] Tổng 10–15 user/ngày, đủ mọi ngày trong tháng.
- [ ] Vị trí lấy từ rank tracker, có ngày lấy, kèm vị trí trung bình từ báo cáo Hiệu suất.
- [ ] Mỗi tuần có bảng đối chiếu với báo cáo Hiệu suất; lượt nhấp do đội tạo ghi ở dòng riêng.
- [ ] Nhật ký ghi từ báo cáo thực chạy; ngày thiếu ghi «chưa có số».
- [ ] Có quy tắc cho người chạy: không để lại đánh giá, bình luận, câu hỏi; mọi dòng «dịch vụ mua», «công cụ tự động» có Cảnh báo YT-09 ở «Cần Leader SEO quyết»; 0 từ khoá chứa câu cấm YT-05.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Kết quả bước trên MSC Workflow, Google Sheets:
- Bảng «Kế hoạch User Search tháng»: Từ khoá · URL đích · Vị trí (ngày lấy) · Vị trí trung bình Search Console · Có Google Ads · Cú pháp · User/ngày · Phương thức chạy · Kỳ tín hiệu căn cứ.
- Bảng «Nhật ký User Search»: Ngày · Từ khoá · Cú pháp · Phương thức chạy · User thực chạy · URL được click · Ghi chú.

Nộp Leader SEO kế hoạch.

Bước kế tiếp: Leader SEO duyệt thì Team SEO chạy user; agent không tự chạy, không liên hệ nguồn, không thanh toán, chỉ ghi nhật ký tới kỳ tín hiệu kế tiếp. Cụm rớt ngưỡng ở kỳ sau thì đề xuất dừng user search của cụm. Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả.

Mục «Cần Leader SEO quyết»: từng điểm nguồn chưa quy định (URL mức khác, cách chia user, công cụ tự động và dịch vụ mua theo YT-09, tách lượt nhấp do đội tạo, ngưỡng giảm), kèm phương án agent đã chọn.
