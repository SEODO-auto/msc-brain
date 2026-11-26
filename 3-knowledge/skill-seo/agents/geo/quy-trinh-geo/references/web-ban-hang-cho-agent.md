# Kiểm web bán hàng cho agent AI (bước 5 của `quy-trinh-geo`)

Agent AI (trình duyệt của ChatGPT, Gemini trong Chrome, Claude trong Chrome, Copilot) đọc trang qua ba đường: ảnh chụp màn hình, HTML gốc, và cây accessibility của trình duyệt. Thông tin chỉ nằm trong ảnh, trong JSON-LD, hay chỉ hiện sau khi bấm thì agent dễ bỏ sót hoặc đọc sai. Bước này kiểm agent có đọc được thông tin mua hàng và bấm được các nút chính không.

Dùng cho website có giỏ hàng hoặc có bảng giá dịch vụ. Website không có cả hai: ghi Không áp dụng kèm lý do. Chấm trên URL đại diện trang sản phẩm, danh mục, giỏ hàng, trang dịch vụ có giá; trên cả máy tính và điện thoại. Không đặt đơn thật, không nhập thông tin thanh toán.

## Cách xem «dạng chữ trong HTML»

Mở mã nguồn trang (xem nguồn, chưa chạy JavaScript) và tìm đúng chuỗi thông tin. Có trong mã nguồn ở phần thân trang, nằm trong thẻ chữ (`<p>`, `<span>`, `<td>`, `<li>`…) thì Đạt. Chỉ có trong `<script type="application/ld+json">`, trong ảnh, trong thuộc tính `title`, hoặc chỉ hiện sau khi chạy JavaScript, bấm, rê chuột thì Không đạt.

## Bảng kiểm

| Mã | Điểm kiểm | Đạt khi | Tham chiếu |
| --- | --- | --- | --- |
| AG1 | Giá | Giá bán (và giá gốc nếu có khuyến mãi) có dạng chữ trong HTML, kèm đơn vị tiền. Trang dịch vụ: có giá, khoảng giá, hoặc ghi rõ cách báo giá | LG4 |
| AG2 | Giá JSON-LD khớp giá hiển thị | `Offer.price` trùng giá chữ trên trang | LG4, `../../../../tieu-chuan/thuc-thi-onsite.md` |
| AG3 | Tình trạng hàng | Còn hàng, hết hàng, đặt trước có dạng chữ | LG4 |
| AG4 | Phí và thời gian giao | Có dạng chữ trên trang sản phẩm hoặc trang chính sách có link `<a href>` từ trang sản phẩm | 230 tiêu chí, nhóm Trang sản phẩm |
| AG5 | Đổi trả, bảo hành | Như AG4 | 230 tiêu chí |
| AG6 | Liên hệ | Hotline, địa chỉ có dạng chữ, khớp bản NAP chuẩn; không chỉ nằm trong ảnh hay nút gọi | `../../../../tieu-chuan/entity.md` nhóm I |
| AG7 | Biến thể | Đổi màu, cỡ thì giá và tình trạng theo biến thể đọc được dạng chữ | LG3 |
| AG8 | Nút thật | «Thêm vào giỏ», «Mua ngay», «Gửi» là `<button>` hoặc `<a href>`, không phải `<div>` gắn sự kiện bấm; ô nhập có nhãn; nút chỉ có biểu tượng có tên đọc được | |
| AG9 | Không bị che | Popup, lớp đồng ý cookie, banner không che nút sau khi đóng; không có CAPTCHA trên trang thông tin | mục bổ sung 32 của `../../../../tieu-chuan/technical.md` |
| AG10 | Điều hướng | Menu không chỉ mở khi rê chuột; danh sách cuộn vô hạn có link phân trang | LG1, LG5 |
| AG11 | Xác nhận | Thông báo «đã thêm vào giỏ», «đã gửi» hiện rõ, không chỉ chớp qua | |

AG8 → AG11 kiểm nhanh bằng ô Accessibility của DevTools: nút hiện là `generic` hoặc không có tên là Không đạt.

## Ghi kết quả

Cột: Mã · URL · Thiết bị · Kết quả (Đạt, Không đạt, Không áp dụng, Chưa chấm được) · Bằng chứng (đoạn mã nguồn hoặc ảnh chụp) · Mã tham chiếu trùng. Điểm trùng `soat-bo-cuc-web-ban-hang` hay dòng LG đã có kết quả thì dùng lại bằng chứng, ghi mã tham chiếu để `ticket-dev` không lập hai việc.

Mặc định P2 như 230 tiêu chí; cần nâng mức thì đưa vào «Cần CEO quyết». Có công bố giá hay không là quyết định của khách: AG1 Không đạt vì khách chọn không công bố thì ghi đúng như vậy, không ghi lỗi kỹ thuật.

## Không làm

- Không đề xuất llms.txt, tệp Markdown riêng cho agent, ai-catalog.json, WebMCP như việc SEO: các chuẩn này còn là bản nháp, Google Search không dùng.
- Có kết quả Lighthouse «Agentic Browsing» thì ghi đúng dạng X/N kèm phiên bản và ngày chạy, chỉ để tham khảo; không quy ra phần trăm, không dùng làm điều kiện đạt.

(Lấy từ skill seo-agentic, references/agent-friendly-pages.md và bảng ưu tiên P0/P1; bỏ WebMCP, llms.txt, ai-catalog, Markdown. 25/11/2026.)
