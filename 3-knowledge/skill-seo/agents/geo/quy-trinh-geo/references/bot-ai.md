# Bảng bot AI và cách kiểm (bước 2 của `quy-trinh-geo`)

Bảng tạm cho đến khi `../../../../tieu-chuan/technical.md` có bảng bot AI (việc D6). Khi tệp tiêu chuẩn đã có bảng, theo tệp tiêu chuẩn; bảng dưới chỉ để đối chiếu. Thông tin bot lấy từ tài liệu của từng hãng, theo bản kiểm ngày 23/09/2026 của skill seo-geo và seo-agentic. Hãng đổi bot thường xuyên: trước khi kết luận cho khách, mở lại tài liệu hãng ở cột Nguồn.

## Ba nhóm bot

| Bot | Hãng | Nhóm | Quyết định gì | Theo robots.txt | Nguồn |
| --- | --- | --- | --- | --- | --- |
| Googlebot | Google | Tìm kiếm | Google Search, gồm AI Overviews và AI Mode | Có | developers.google.com/crawling |
| Google-Extended | Google | Huấn luyện (token, không phải bot riêng) | Dùng nội dung cho Gemini, Vertex AI (huấn luyện, grounding). Không ảnh hưởng Google Search, AI Overviews, AI Mode | Có | developers.google.com/crawling |
| Google-Agent | Google | Người dùng gọi | Agent lấy trang thay người dùng | Thường bỏ qua | developers.google.com/crawling |
| Bingbot | Microsoft | Tìm kiếm | Chỉ mục Bing, nguồn của Copilot | Có | Bing Webmaster |
| OAI-SearchBot | OpenAI | Tìm kiếm | Được trích trong ChatGPT Search | Có | platform.openai.com/docs/bots |
| GPTBot | OpenAI | Huấn luyện | Huấn luyện mô hình OpenAI. Không quyết định ChatGPT Search | Có | platform.openai.com/docs/bots |
| ChatGPT-User | OpenAI | Người dùng gọi | ChatGPT mở trang khi người dùng yêu cầu | OpenAI ghi «có thể không áp dụng» | platform.openai.com/docs/bots |
| Claude-SearchBot | Anthropic | Tìm kiếm | Được trích trong tìm kiếm của Claude | Có | trang hỗ trợ crawler của Anthropic |
| ClaudeBot | Anthropic | Huấn luyện | Huấn luyện mô hình Anthropic | Có | trang hỗ trợ crawler của Anthropic |
| Claude-User | Anthropic | Người dùng gọi | Claude mở trang khi người dùng yêu cầu | Có | trang hỗ trợ crawler của Anthropic |
| PerplexityBot | Perplexity | Tìm kiếm | Chỉ mục tìm kiếm của Perplexity | Có | tài liệu bot của Perplexity |
| Perplexity-User | Perplexity | Người dùng gọi | Lấy trang cho câu hỏi của người dùng | Thường bỏ qua | tài liệu bot của Perplexity |
| Applebot | Apple | Tìm kiếm | Siri, Spotlight, Safari | Có | support.apple.com/en-us/119829 |
| Applebot-Extended | Apple | Huấn luyện (token) | Dùng nội dung cho Apple Intelligence. Không ảnh hưởng Siri, Spotlight | Có | support.apple.com/en-us/119829 |
| CCBot | Common Crawl | Huấn luyện | Bộ dữ liệu Common Crawl | Có | commoncrawl.org |

Không dùng `anthropic-ai`: Anthropic không còn ghi tên này trong tài liệu crawler.

## Khẳng định nào kiểm bot nào

| Muốn kết luận | Kiểm bot | Bot không chứng minh được |
| --- | --- | --- |
| Trang được trích trong ChatGPT Search | OAI-SearchBot | GPTBot |
| Trang vào được Google Search, AI Overviews, AI Mode | Googlebot (và trang được index, có snippet) | Google-Extended |
| Trang được trích trong tìm kiếm của Claude | Claude-SearchBot | ClaudeBot |
| Nội dung không bị dùng huấn luyện OpenAI, Anthropic, Gemini | GPTBot, ClaudeBot, Google-Extended | Bot tìm kiếm cùng hãng |

Báo cáo ghi đúng tên bot đã kiểm, mỗi bot một dòng. Không gộp bot huấn luyện và bot tìm kiếm thành một dòng «bot AI».

## Các bước kiểm

1. Lấy robots.txt bản live bằng trình duyệt hoặc công cụ, không chỉ đọc tệp trên hosting. Lý do: Cloudflare có thể chèn khối `# BEGIN Cloudflare Managed content` vào bản live để chặn GPTBot, ClaudeBot, Google-Extended và các bot huấn luyện khác; khối này không có trong tệp trên máy chủ nên chủ site thường không biết. Gặp khối này thì ghi rõ, kèm cách tắt trong Cloudflare, để khách quyết.
2. Đọc từng nhóm `User-agent`. Một bot đã có nhóm ghi đích danh tên mình thì chỉ theo nhóm đó, bỏ qua toàn bộ nhóm `*` (RFC 9309). Nhiều site tưởng đã mở cho bot vì nhóm `*` cho phép, nhưng nhóm riêng của bot lại chặn.
3. robots.txt trả mã 5xx: bot tuân thủ coi như cả site bị chặn. Đối chiếu mục «Robots.txt và noindex» của `../../../../tieu-chuan/technical.md`.
4. Trên URL đại diện mỗi khuôn trang, ghi thẻ meta robots và header `X-Robots-Tag`: `noindex`, `nosnippet`, `max-snippet`, thuộc tính `data-nosnippet`. Các chỉ thị snippet này quyết định phần nào của trang được dùng trong tính năng AI của Google. Gặp `noai`, `noimageai` thì ghi nhận: đây là thẻ chưa chuẩn, Google không công bố hỗ trợ.
5. Dòng `Content-Signal` trong robots.txt (ví dụ `search=yes, ai-train=no`): ghi nhận có hay không và giá trị. Đây là chính sách của Cloudflare, bản nháp IETF đã hết hạn, Google không dùng. Không đề xuất thêm như một việc SEO.
6. Nội dung chính có nằm trong HTML gốc không (xem mã nguồn, chưa chạy JavaScript). Nhiều bot AI chỉ đọc HTML gốc, không chạy JavaScript. Website dựng bằng JavaScript thì dùng kết quả mục 29 của báo cáo `audit-technical`.
7. Site trả 403, 429 hay CAPTCHA cho công cụ của SEODO: không đổi user-agent để lách. Ghi hiện trạng, đề nghị khách xem log tường lửa với bot đã xác minh.

## Search Console: quyền «Search generative AI»

- Từ 31/08/2026 mọi tài sản Search Console có cài đặt «Search generative AI» với ba lựa chọn: bao gồm (mặc định), loại trừ, kế thừa. Cài đặt quyết định trang có được xuất hiện trong AI Overviews, AI Mode và tính năng AI của Discover. Không phải tín hiệu xếp hạng, không liên quan Google-Extended, không phải cài đặt huấn luyện.
- Điều kiện để vào tính năng AI của Google: trang được index, đủ điều kiện hiện snippet, và cài đặt trên đang ở «bao gồm». Google không có chỉ mục AI riêng.
- Ghi trạng thái kèm ảnh chụp. Đang «loại trừ» thì ghi lên đầu báo cáo, hỏi khách lý do; không tự đổi.
- Nguồn: support.google.com/webmasters/answer/16908024 · developers.google.com/search/docs/appearance/ai-features.

## Sửa

Skill chỉ kiểm. Sửa robots.txt hay cài đặt Search Console làm qua `ticket-dev` khi CEO giao, theo `../../../../tieu-chuan/thuc-thi-onsite.md`. Mở hay chặn bot huấn luyện là quyết định kinh doanh của khách, không phải việc SEO; không trình bày chặn bot huấn luyện là làm giảm hiển thị trên Google.

(Bảng bot và bảng «khẳng định nào kiểm bot nào» lấy từ skill seo-geo; RFC 9309, Content-Signal từ seo-agentic, references/access-policy.md; khối Cloudflare, noai, X-Robots-Tag từ geo-crawlers. Bỏ bảng bot của geo-crawlers vì ghi sai GPTBot, ClaudeBot là bot tìm kiếm; bỏ phần chấm llms.txt. 25/11/2026.)
