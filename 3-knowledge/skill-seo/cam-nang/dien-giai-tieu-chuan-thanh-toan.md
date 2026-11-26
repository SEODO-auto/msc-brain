# Diễn giải tiêu chuẩn: Thanh toán

Danh mục: Web bán hàng

Diễn giải chi tiết trang thanh toán: quy trình, upsell, đăng nhập, biểu mẫu.

## Mở đầu



### 1. TỔNG QUAN

1.  Mua hàng không cần tài khoản: Cho phép người dùng hoàn tất giao dịch với tư cách là khách (guest checkout).
2.  Thanh tiến trình (Progress Bar): Hiển thị rõ ràng các bước (ví dụ: Giỏ hàng > Vận chuyển > Thanh toán) để người dùng biết họ đang ở đâu.
3.  Hướng dẫn các bước rõ ràng: Sau mỗi lần nhấn CTA, trang phải thông báo bước tiếp theo là gì (ví dụ: "Tiếp theo: Xác nhận địa chỉ giao hàng").
4.  Thông báo lỗi cụ thể: Khi nhập sai, hệ thống chỉ ra lỗi cụ thể mà không bắt người dùng phải điền lại toàn bộ biểu mẫu.
5.  Tóm tắt đơn hàng chi tiết: Hiển thị đầy đủ thông tin trước khi thanh toán: sản phẩm, số lượng, giá, phí vận chuyển và tổng tiền.
6.  Biểu tượng tin cậy (Trust Badges): Đặt các logo bảo mật (Norton, McAfee) và thông điệp "Mua sắm an toàn" ngay dưới nút CTA chính.
7.  Giao diện tập trung: Loại bỏ hoặc vô hiệu hóa các yếu tố gây xao nhãng như menu điều hướng hay footer links.
8.  Liên kết Chính sách Bảo mật: Đặt liên kết này ở vị trí dễ thấy, gần cuối biểu mẫu hoặc nút CTA.
9.  Kênh hỗ trợ dễ tiếp cận: Cung cấp các lựa chọn liên hệ như live chat, email hoặc số điện thoại hỗ trợ.
10. Nút CTA chính nổi bật: Nút "Hoàn tất mua hàng" hoặc "Thanh toán" phải có kích thước lớn, màu sắc thu hút và được đặt ở vị trí dễ thấy (cuối trang hoặc cạnh tóm tắt đơn hàng).

### 2. TĂNG GIÁ TRỊ ĐƠN HÀNG

1.  Upsell trước trang cảm ơn: Ngay sau khi thanh toán thành công (trước khi đến trang cảm ơn), đề xuất các sản phẩm bổ sung với nút "Thêm vào đơn hàng" để mua ngay mà không làm gián đoạn.
2.  Order Bumps (Bán kèm): Cung cấp các dịch vụ bổ sung giá thấp (dưới $3) như "Giao hàng nhanh", "Đóng gói quà tặng" với hộp tick để dễ dàng thêm vào đơn hàng.
3.  Tạo cảm giác cấp bách (Urgency): Sử dụng thông báo thời gian giới hạn ("Sản phẩm được giữ trong 10 phút", "Giao trong ngày nếu đặt trong 12 phút tới") kèm đồng hồ đếm ngược để thúc đẩy hoàn tất mua hàng.

### 3. ĐĂNG NHẬP VÀ ĐĂNG KÝ

1.  Tùy chọn đăng nhập: Cho phép người dùng đăng nhập để tự động điền thông tin từ các lần mua trước.
2.  Yêu cầu mật khẩu đơn giản: Khi đăng ký, chỉ yêu cầu mật khẩu ở mức tối thiểu (ví dụ: 8 ký tự, có cả chữ và số), tránh các quy tắc phức tạp.
3.  Khôi phục mật khẩu dễ dàng: Cung cấp quy trình khôi phục mật khẩu nhanh chóng qua email hoặc số điện thoại đã đăng ký.

### 4. BIỂU MẪU (FORMS)

1.  Bố cục một cột: Sắp xếp các trường nhập liệu theo một cột duy nhất để dễ dàng di chuyển.
2.  Chỉ yêu cầu thông tin cần thiết: Chỉ hiển thị các trường bắt buộc cho việc thanh toán, loại bỏ các trường dư thừa.
3.  Nhãn nổi (Floating Labels): Nhãn của trường di chuyển lên trên hoặc sang bên khi người dùng bắt đầu nhập, giúp duy trì ngữ cảnh.
4.  Ưu tiên trường Email: Đặt trường email lên đầu để thu thập thông tin liên hệ sớm, phục vụ cho email nhắc nhở nếu người dùng bỏ dở giỏ hàng.
5.  Placeholder với ví dụ: Sử dụng văn bản gợi ý trong ô nhập (ví dụ: "john.doe@gmail.com") để hướng dẫn người dùng.
6.  "Địa chỉ thanh toán giống địa chỉ giao hàng": Cung cấp tùy chọn này để người dùng không phải nhập lại địa chỉ hai lần.
7.  Nút chọn (Radio Buttons) thân thiện với di động: Thiết kế các nút chọn phương thức thanh toán đủ lớn để dễ dàng thao tác trên thiết bị di động.
8.  Gợi ý trực quan cho CVV: Hiển thị hình ảnh nhỏ minh họa vị trí mã CVV trên thẻ khi người dùng nhập thông tin.
9.  Làm nổi bật khu vực thẻ tín dụng: Đặt các trường thẻ tín dụng trên nền màu xám nhẹ để tạo cảm giác an toàn và phân biệt.
10. Bàn phím được tối ưu hóa:

      - Tự động hiển thị bàn phím số cho các trường như mã bưu điện, số điện thoại.
      - Hiển thị bàn phím chuyên dụng có sẵn ký tự "@" và ".com" cho trường email.
11. Kích thước trường phù hợp: Điều chỉnh kích thước ô nhập cho phù hợp với dữ liệu (ví dụ: ô mã bưu điện nhỏ, ô địa chỉ dài).
12. Đánh dấu trường bắt buộc/rõ ràng: Dùng dấu hoa thị (*) hoặc màu nổi bật cho trường bắt buộc; ghi chú "tùy chọn" (optional) cho trường không bắt buộc.
13. Giải thích mục đích thu thập thông tin: Với trường số điện thoại, cần giải thích rõ "Chỉ dùng cho mục đích giao hàng".
14. Tự động điền địa chỉ: Sử dụng cơ sở dữ liệu địa để tự động điền thông tin như thành phố, quận/huyện khi người dùng nhập mã bưu điện.
15. Xác thực dữ liệu tức thì (Real-time Validation): Hệ thống kiểm tra và phản hồi ngay lập tức, đổi viền trường sang xanh (đúng) hoặc đỏ (sai).
16. Thông báo lỗi cụ thể: Khi có lỗi, hiển thị thông báo chi tiết ngay dưới trường, nêu rõ vấn đề và cách sửa (ví dụ: "Địa chỉ email không hợp lệ").
17. Tự động lưu và điền thông tin: Trang tự động lưu và điền lại thông tin người dùng đã nhập nếu họ quay lại hoặc làm mới trang.
18. Tính năng tự động điền (Auto-complete): Áp dụng tự động điền cho các trường như địa chỉ, thông tin thẻ thanh toán dựa trên cơ sở dữ liệu.
19. Tự động lưu tạm thời: Khi người dùng thoát giữa chừng, thông tin đã nhập được lưu tạm để họ có thể tiếp tục sau đó mà không mất dữ liệu.


**  
**
