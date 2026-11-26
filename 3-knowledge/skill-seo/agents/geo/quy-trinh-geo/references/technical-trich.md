> Trích nguyên văn các mục skill này dùng, từ `tieu-chuan/technical.md` của kho msc-seo-skills. Không sửa chữ, không sửa số. Bản đầy đủ: `tieu-chuan/technical.md`.

# Tiêu chuẩn Technical (Onsite)

## Cảnh báo riêng: bot AI, HTML 2 MB, chặn nút quay lại, lỗ hổng phần mềm

Thêm ngày 25/11/2026. Bốn mục dưới đây chỉ để ghi cảnh báo. Không thêm vào 26 hạng mục, không thêm vào 5 hạng mục bổ sung, không đổi trạng thái, cấp, mẫu số hay tỉ lệ ở bước 4.4. Mỗi cảnh báo ghi ba phần như luật 2 của mục «Cảnh báo theo nguồn ngoài» (hiện trạng, nguồn nói gì, «Tư vấn»), có tư vấn thì đưa vào «Cần Leader SEO quyết». Việc sửa làm khi Leader SEO giao (`../LUAT-DUYET.md`, mục 5).

### Bot AI: tách bot huấn luyện và bot tìm kiếm

Đi kèm mục 2 khi đọc robots.txt. Mục 2 vẫn chấm theo (a) đến (e).

- Đọc robots.txt, ghi từng bot dưới đây đang được phép, bị chặn toàn site, bị chặn một phần, hay không được nhắc tới.

| Bot (tên trong robots.txt) | Hãng | Dùng để | Chặn thì |
| --- | --- | --- | --- |
| `GPTBot` | OpenAI | Huấn luyện mô hình | Không ảnh hưởng ChatGPT Search |
| `OAI-SearchBot` | OpenAI | Tìm kiếm trong ChatGPT | Trang không được trích trong ChatGPT Search |
| `ChatGPT-User` | OpenAI | Tải trang khi người dùng ChatGPT yêu cầu | OpenAI ghi robots.txt có thể không áp với bot này |
| `ClaudeBot` | Anthropic | Huấn luyện mô hình | Không ảnh hưởng tìm kiếm của Claude |
| `Claude-SearchBot` | Anthropic | Tìm kiếm trong Claude | Trang không được trích trong kết quả tìm kiếm của Claude |
| `Claude-User` | Anthropic | Tải trang khi người dùng Claude yêu cầu | Có theo robots.txt |
| `PerplexityBot` | Perplexity | Chỉ mục tìm kiếm của Perplexity, không dùng để huấn luyện | Trang không hiện trong Perplexity |
| `Google-Extended` | Google | Huấn luyện và grounding Gemini, huấn luyện mô hình của tính năng AI trong Search | Không ảnh hưởng Google Search, AI Overviews; hai phần này do `Googlebot` |
| `Applebot-Extended` | Apple | Từ chối cho Apple Intelligence dùng dữ liệu huấn luyện; bot này không tự crawl | Không ảnh hưởng Siri, Spotlight, Safari; ba phần này theo `Applebot` |
| `Bytespider` | ByteDance | Huấn luyện mô hình | Không ghi thêm |
| `CCBot` | Common Crawl | Bộ dữ liệu mở, hay được dùng để huấn luyện | Không ghi thêm |

- Bot tải trang theo yêu cầu người dùng của Google (`Google-Agent`, `Google-GeminiNotebook`, `Google Messages`) không theo robots.txt. Muốn chặn thì chặn ở máy chủ.
- Ghi Cảnh báo khi: bot tìm kiếm AI (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`) bị chặn mà khách muốn hiện trên AI; hoặc luật chặn bot AI viết nhầm làm chặn luôn `Googlebot` (ví dụ chặn ở `User-agent: *`). Bot huấn luyện mở hay chặn là lựa chọn bản quyền của khách: ghi hiện trạng, không tính là lỗi.
- Tư vấn: chặn bot tìm kiếm AI là mất mặt trên công cụ đó; mở bot không bảo đảm có traffic hay được trích, không hứa với khách.
- Tên bot và mục đích lấy từ skill `seo-technical` và bảng bot của skill `seo-geo` (bộ claude-seo). Hai skill trỏ tới các trang chính thức: https://platform.openai.com/docs/bots · https://support.anthropic.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler · https://support.apple.com/en-us/119829 · https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers. SEODO chưa mở lại các trang này; hãng đổi tên bot khá thường, nên đối chiếu lại tên bot trước khi đưa bảng vào báo cáo cho khách.

### HTML vượt 2 MB

Đi kèm mục bổ sung 28(c) và dòng ghi nhận 2 MB ở mục «Yêu cầu kỹ thuật tối thiểu». Mục 28 vẫn chấm theo ba điều kiện.

- Đo dung lượng HTML chưa nén của URL đại diện mỗi khuôn trang (cột kích thước của bản crawl, hoặc tải trang về đo).
- Trang vượt 2 MB: kiểm nội dung chính, link nội bộ và khối JSON-LD có nằm trong 2 MB đầu không, vì phần sau ngưỡng Googlebot bỏ qua.
- Nguyên nhân hay gặp: ảnh base64 nhúng thẳng vào HTML, CSS hoặc JavaScript viết trong trang quá lớn, menu phình.
- Đây là giới hạn đã có từ lâu, không phải thay đổi mới.

### Chặn nút quay lại (back button hijacking)

Đi kèm mục bổ sung 32. Mục 32 vẫn chấm theo (a), (b).

- Theo skill `seo-technical`: Google đưa chiêu này vào chính sách spam (nhóm hành vi độc hại) ngày 13/4/2026, xử lý từ 15/6/2026 bằng tác vụ thủ công và hạ hạng tự động. Ngày này chưa đối chiếu trực tiếp với trang chính sách spam của Google; đối chiếu trước khi đưa cho khách.
- Dấu hiệu: bấm quay lại mà vẫn ở trang, hoặc bị đưa sang trang khác thay vì về trang trước. Thường do mã dùng `history.pushState` hoặc `history.replaceState` để chèn lịch sử giả, kể cả script của nền tảng quảng cáo hay thư viện bên thứ ba.
- Cách kiểm: vào trang từ kết quả Google hoặc từ trang khác trên điện thoại, bấm quay lại; tìm `pushState`, `replaceState` trong mã nguồn và các script bên thứ ba. Website một trang dùng hai lệnh này để đổi URL là bình thường; chỉ ghi khi nút quay lại bị vô hiệu.
- Thấy có: ghi Cảnh báo lên đầu báo cáo cạnh Manual actions và báo Leader SEO ngay, vì rủi ro bị tác vụ thủ công. Nâng thành điều kiện của mục 32 hay không: Leader SEO quyết.

### Lỗ hổng phần mềm máy chủ và plugin (chỉ đọc)

Đi kèm phụ lục «Bảo mật & vận hành website» (P2) và báo cáo Security issues. Không tính vào tỉ lệ.

- Chỉ đọc phản hồi bình thường của URL được giao audit: header `X-Powered-By` (phiên bản PHP), `Server`, cookie `PHPSESSID`, dấu hiệu WordPress (`wp-json`, thẻ `generator`), dấu hiệu website tĩnh hay Node (`_next/static`). Có quyền quản trị do khách cấp thì đọc phiên bản PHP, CMS, theme, plugin ngay trong trang quản trị.
- Không dò lỗi, không gửi dữ liệu tấn công, không thử mật khẩu. Chưa xác nhận khách là chủ site và đã cấp quyền (ví dụ audit đối thủ) thì không gọi thêm đường dẫn nào như `/wp-login.php`, `/xmlrpc.php`; chỉ đọc tín hiệu có sẵn.
- Đối chiếu phiên bản với thông báo bảo mật chính thức của nhà phát triển tại ngày kiểm. Cách ghi:
  - Phiên bản thấp hơn bản vá: «có thể bị lộ, cần xác nhận với hosting», vì bản phân phối có thể đã vá mà không đổi số phiên bản.
  - Chủ site xác nhận chưa vá: Cảnh báo nghiêm trọng, ghi lên đầu báo cáo, báo Leader SEO.
  - Không rõ phiên bản: ghi cách xem phiên bản chính xác.
  - Không thấy dấu hiệu: ghi «không thấy qua đọc từ ngoài», không kết luận là an toàn.
- Hosting dùng chung: việc vá PHP là của nhà cung cấp hosting; soạn sẵn tin để khách gửi hỗ trợ. Việc vá do chủ site hoặc hosting làm, agent không tự nâng cấp.
- Ví dụ trong skill nguồn (ảnh chụp ngày 21/10/2026, kiểm lại tại https://www.php.net/archive/2026.php#2026-10-21-5 trước khi dùng): CVE-2026-109618 và CVE-2026-109619 của PHP, mức nghiêm trọng, bản vá 8.5.12, 8.4.27, 8.3.36, 8.2.35.
- Thêm việc này thành một dòng của phụ lục `../cam-nang/bao-mat-van-hanh-website.md` hay không: Leader SEO quyết.

(Lấy từ skill seo-technical, bộ claude-seo, và bảng bot của skill seo-geo, 25/11/2026.)

