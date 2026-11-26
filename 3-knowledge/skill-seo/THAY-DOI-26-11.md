# Thay đổi bộ skill MSC — 26/11/2026

Căn cứ: 3 bài viết thử, bản chấm của agent Fable (thu-nghiem/2026-11-26/cham-fable.md), lượt chạy thật luồng 05 trên msc.momd.vn. CEO duyệt sửa ngày 26/11/2026.

| Tệp | Sửa |
|---|---|
| agents/content/viet-brief | Bước 4 dò trang có sẵn (có thì viết lại trang cũ, luồng 07; câu trái luật vào «Báo gỡ ngay»). Bước 7 bảng 10 đối thủ mở thật. **Bước 8 mới «Khoảng trống đối thủ chưa có»**: 3 loại, 3 câu kiểm, tối đa 6, mỗi khoảng trống gắn heading lấp. Sapo theo nỗi lo, trả lời trong 150 chữ đầu. LSI ghi nguyên cụm; không có công cụ thì «Không áp dụng số lần». Số chữ chốt sau heading, trần 3.000 chữ bài TT, brief khoá khi nộp. Bước 21 cổng dừng và phiếu hỏi MSC. Bước 23 bàn giao tự đủ, phần bàn giao ở đầu |
| agents/content/viet-bai | Dừng khi brief chờ phiếu hỏi; viết đủ heading lấp khoảng trống + bảng đối chiếu; nguồn bằng số chú thích; trang QC không dùng số nghiên cứu ngoài; không đặt `<img>` khi chưa có ảnh; HTML sạch, cùng heading với bản chữ; định nghĩa «không bán dịch vụ trong thân bài»; cách gọi người đọc; bản sửa mang số phiên bản; máy soi chạy với quy tắc và hồ sơ MSC |
| agents/chien-luoc-seo/keyword-map | Luồng 05: dò trang có sẵn trước khi giao; giữ URL cũ; phần bàn giao lên đầu |
| agents/chien-luoc-seo/bo-lsi | Không có công cụ thì không tự viết script đếm, không quy đổi |
| agents/qc/qc-content-chuyen-mon | Bước 10 «đọc như người bệnh» (4 dòng); bước 11 kiểm khoảng trống đối thủ, mở lại 2 trang; chấm lại sau trả về phải có bản mới, bản cũ thì chuyển Content |
| agents/qc/qc-content-tieu-chuan | Soát HTML: ghi chú nội bộ, chỗ giữ chỗ, thẻ trống, ảnh chưa có, bản HTML khớp bản chữ |
| tieu-chuan/y-te.md | YT-01 định nghĩa «không bán dịch vụ trong thân bài»; YT-02 bậc nguồn (hội chuyên ngành, cơ quan nước ngoài), năm nguồn, quá 5 năm, nguồn tóm lược, cách ghi chú thích, bằng chứng ngược dịch vụ MSC → bác sĩ chốt; YT-04 tên bác sĩ dùng được ở đâu, không chép «đầu ngành, hàng đầu, tiên phong»; YT-05 cấm số hiệu quả nghiên cứu ngoài trên trang QC |
| tieu-chuan/ky-thuat-viet-bai.md | KT-05b không tính H2 FAQ, Nguồn, khối tác giả; KT-06c không áp dụng khi chưa có công cụ; KT-07 chờ ảnh MSC không tính lỗi người viết; AI-03 chú thích số, «[cần MSC xác nhận]» |
| tieu-chuan/*.md (14 tệp) | «CEO» → «Leader SEO», «[CẦN KHÁCH BỔ SUNG]» → «[cần MSC xác nhận]» |
| bao-cao-google/ | Chép 2-content.md, 8-van-tu-nhien.md từ bộ SEODO (tham chiếu bị hỏng) |
| cong-cu/soi-van-bai-dai.cjs | Bỏ mục lục, mục nguồn, chỗ chờ xác nhận, số chú thích khỏi phép soi; H2 FAQ/Nguồn/Mục lục không tính tỉ lệ; «đầu tiên», «duy nhất» chỉ bắt khi gần MSC, dịch vụ; «kết luận,» chỉ bắt ở đầu câu; bỏ chữ «chủ quán» trong lời nhắc. 5/5 bài tự kiểm đạt |
| nganh/y-te/quy-tac-viet.md, ho-so-cong-ty.md | Mới: quy tắc giọng, từ cấm, hồ sơ số và giá cho máy soi, dựng từ Compass |

Trên msc.momd.vn: cập nhật 6 skill trong Kho (viet-brief, viet-bai, keyword-map-rieng, bo-lsi-rieng, qc-content-chuyen-mon, qc-content-tieu-chuan); thay tài liệu y-te.md ở 7 agent, ky-thuat-viet-bai.md ở 4 agent; thêm «Quy tắc viết MSC» và «Hồ sơ công ty MSC (máy soi)» cho Content và QC. Các tài liệu tiêu chuẩn khác chỉ đổi chữ CEO → Leader SEO nên chưa tải lại.
