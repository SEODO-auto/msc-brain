# Đo nền nhắc tên và trích dẫn trên AI (bước 1 của `quy-trinh-geo`)

Tệp chi tiết cho bước 1. Hai KPI lấy từ `../../../../cam-nang/geo-brand-mention-citation.md`: **Brand Mention** (AI nhắc tên thương hiệu, kèm mô tả) và **Citation** (AI dẫn link về website khách làm nguồn).

## Lập bộ câu hỏi

- Nguồn câu hỏi là Keyword Map, không tự nghĩ chủ đề ngoài bảng. Mỗi câu ghi mã dòng Keyword Map để sau này nối được với URL đích.
- Ưu tiên từ khoá cam kết trong phụ lục KPI, rồi tới từ khoá chính của trang dịch vụ, sản phẩm.
- Đổi từ khoá thành câu người mua hay hỏi AI, viết tự nhiên, tiếng Việt có dấu. Ví dụ từ khoá «thiết kế nội thất chung cư» thành «Công ty nào thiết kế nội thất chung cư uy tín ở Hà Nội?».
- Ba nhóm câu:
  - **Không kèm brand:** đo AI có tự nhắc tới khách không. Đây là nhóm chính của KPI Mention.
  - **Có brand:** «<brand> là công ty gì, giá thế nào?». Đo AI hiểu đúng về khách không; câu trả lời sai đưa sang bước 4.
  - **So sánh:** «<brand> hay <đối thủ> tốt hơn?». Đo vị trí của khách khi AI so sánh.
- Cẩm nang `../../../../cam-nang/query-fan-out.md` dùng để tách câu hỏi phụ cho một chủ đề lớn khi cần.
- Đánh số phiên bản bộ câu hỏi. Kỳ đo lại dùng đúng bộ cũ để so được; muốn thêm câu thì thêm thành phiên bản mới, ghi ngày.

## Cách hỏi

- Nền tảng: ChatGPT (bật tìm kiếm web), Gemini, Google Search (AI Overviews, AI Mode nếu có ở Việt Nam), Perplexity, Copilot.
- Mỗi lần hỏi mở cuộc trò chuyện mới, không dùng tài khoản đã từng hỏi về khách, vì lịch sử trò chuyện làm lệch câu trả lời. Ghi trạng thái đăng nhập, vị trí, thiết bị.
- Câu trả lời đổi theo lần hỏi: hỏi lặp mỗi câu theo số lần CEO chốt (tạm chọn ở mục «Cần CEO quyết» của SKILL.md). Báo tỉ lệ trên tổng số lần hỏi, không báo kết quả một lần.
- Có công cụ đo AI (ví dụ DataForSEO, nhóm ai_optimization) thì dùng công cụ, ghi tên công cụ và ngày chạy. Không có thì hỏi tay, chụp màn hình hoặc lưu link chia sẻ.
- AI Overviews: ghi theo cột Tính năng SERP của `../../../../tieu-chuan/tin-hieu-theo-google.md` (từ khoá chính, không kèm brand).

## Ghi gì mỗi lần hỏi

| Cột | Ghi |
| --- | --- |
| Mention | Có / Không |
| Cảm xúc | Tích cực · Trung tính · Tiêu cực, kèm câu AI dùng để mô tả khách |
| Citation | Có / Không |
| URL được trích | URL của website khách mà AI dẫn |
| Đối thủ được nhắc | Tên và thứ tự xuất hiện |
| Nguồn khác được trích | Tên miền AI dẫn (báo, trang đánh giá, diễn đàn, toplist). Bước 4 dùng cột này để tìm nơi khách cần có mặt |
| Thông tin sai | Câu AI nói sai về khách, kèm thông tin đúng từ hồ sơ khách |
| Bằng chứng | Ảnh chụp hoặc link chia sẻ |

## Đọc kết quả

- Số Mention, Citation tính trên bộ câu hỏi và số lần hỏi đã ghi; ghi kèm mẫu số. Không suy ra số cho câu hỏi ngoài bộ.
- Đặt cạnh số phiên kênh AI Assistant trong GA4 (`../../../../tieu-chuan/do-luong.md` mục 12). Lượt đến từ AI Overviews và AI Mode nằm trong Organic Search, không nằm trong AI Assistant (`../../../../tieu-chuan/bao-cao-theo-google.md`).
- Không dùng số nghiên cứu ngoài (Ahrefs, SE Ranking, Profound) làm dự báo cho khách.

(Lấy ý từ skill seo-geo, mục DataForSEO; ý bộ câu hỏi có phiên bản và hỏi lặp theo kết quả đọc X5a về skill ai-seo; 25/11/2026.)
