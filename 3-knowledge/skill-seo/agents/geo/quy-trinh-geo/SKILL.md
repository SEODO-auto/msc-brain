---
name: quy-trinh-geo
description: Chạy quy trình GEO cho website MSC theo 5 bước: đo nền MSC Clinic / Mescells được nhắc tên và trích dẫn trên ChatGPT, Gemini và AI Overviews, Perplexity, Copilot bằng câu hỏi viết như người bệnh thật hỏi AI; kiểm quyền bot AI và quyền «Search generative AI»; chấm nội dung theo phần B tiêu chuẩn viết bài; nối sang các skill entity; kiểm trang giá dịch vụ cho agent. Dùng khi Leader SEO giao việc GEO, khi cần số đo Brand Mention và Citation, hoặc khi cần biết vì sao AI không nhắc tới MSC.
---

# Quy trình GEO

**Agent MSC:** GEO · **Luồng:** giao lẻ qua MSC Workflow; đo nền lần đầu, đo lại theo kỳ · **Người duyệt:** Leader SEO · **Gốc:** SEODO 10-geo/quy-trinh-geo · **Nguồn:** Cẩm nang «GEO: Brand Mention & Citation» · Tiêu chuẩn viết bài phần B · Tiêu chuẩn Technical · Tiêu chuẩn Entity
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Tham khảo:** [AI optimization guide (Google)](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [AI features and your website (Google)](https://developers.google.com/search/docs/appearance/ai-features) · [Overview of OpenAI crawlers](https://platform.openai.com/docs/bots)

## Khi nào dùng

- Leader SEO giao việc GEO: chạy đủ 5 bước một lần để lấy số nền, rồi đo lại bước 1 theo kỳ. Nguồn chưa quy định kỳ đo lại; tạm chọn mỗi tháng, đưa vào «Cần Leader SEO quyết».
- Leader SEO hoặc Quản lý Marketing hỏi vì sao AI không nhắc MSC: chạy bước 1 và 2 làm chẩn đoán.
- Website cần có Keyword Map (skill `keyword-map`) và đã qua `audit-technical`, vì bộ câu hỏi lấy từ Keyword Map và bước 2 dùng lại bằng chứng audit.
- Không dùng để viết hay sửa bài (`viet-bai`, `ke-hoach-toi-uu-lai`), làm schema (`schema`) hay chạy quảng cáo trên ChatGPT (việc riêng, không gộp vào GEO).

## Đầu vào

- Keyword Map bản mới nhất: `../../../tieu-chuan/keyword-map.md`; từ khoá ưu tiên ở Compass › Mục tiêu quý của team SEO (chưa có thì ghi «chưa có mục tiêu ở Compass»).
- Tên thương hiệu chuẩn (MSC Clinic / Mescells, đúng cách viết ở Hồ sơ dự án), tên tác giả và bác sĩ ở Knowledge, danh sách đối thủ chính (Leader SEO cấp nếu Compass, Knowledge chưa có).
- Compass › khách hàng mục tiêu theo dịch vụ và chân dung khách hàng ở Knowledge, để viết câu hỏi đo nền như người bệnh thật hỏi.
- `../../../tieu-chuan/y-te.md` (YT-02, YT-09); trang bác sĩ, hồ sơ chuyên môn bác sĩ ở Knowledge.
- Số Search Console, GA4, Bing Webmaster ở Nexus; quyền Search Console vai trò Owner để xem phần cài đặt; báo cáo `audit-technical` gần nhất.
- Tài khoản hỏi AI: ChatGPT, Gemini, Perplexity, Copilot; công cụ đo AI (DataForSEO hoặc tương đương) nếu MSC có kết nối.
- Trang giá dịch vụ, trang dịch vụ đại diện, trang đặt lịch nếu có, và cách xem luồng đặt lịch không tạo lịch hẹn thật.
- Tài liệu nền, đọc trước khi chạy lần đầu và khi giải thích cho Leader SEO, Quản lý Marketing: `../../../cam-nang/chuong-1-su-bien-mat-cua-10-lien-ket-xanh.md` (zero click, AIO ra đời), `../../../cam-nang/chuong-2-hanh-vi-nguoi-dung-trong-ky-nguyen-ai.md` (người dùng hỏi AI bằng lời nhắc), `../../../cam-nang/chuong-3-chien-luoc-aio.md` (khác nhau giữa Google Search và AI Search), `../../../cam-nang/chien-luoc-ai-entity.md` (chiến lược AI Entity).

Thiếu đầu vào nào thì làm phần làm được, đánh dấu «chưa có» cho phần thiếu, ghi thiếu gì và ai cấp (tên, bác sĩ, đối thủ: Hồ sơ dự án, Knowledge; công cụ, quyền: Leader SEO). Chỉ dừng khi chưa có Keyword Map lẫn tên thương hiệu chuẩn. Không đoán, không tự điền.

## Cách làm

Đọc Compass › Luật không làm và Bộ số chính thức trước khi viết; nội dung y tế, giá, số liệu không có ở đó hoặc ở Knowledge thì ghi «[cần MSC xác nhận: …]», không tự viết.

1. **Đo nền.** Lập bộ câu hỏi từ Keyword Map theo ba nhóm (không kèm brand, có brand, so sánh với đối thủ), hỏi trên từng nền tảng, ghi bằng chứng theo `../../../agents/geo/quy-trinh-geo/references/do-nen.md`. Ghi hai KPI của cẩm nang `../../../cam-nang/geo-brand-mention-citation.md`: Brand Mention (có nhắc tên MSC Clinic / Mescells, kèm mô tả tích cực, trung tính hay tiêu cực) và Citation (có link về website MSC). AI Overviews ghi theo cột Tính năng SERP của `../../../tieu-chuan/tin-hieu-theo-google.md`; phiên từ kênh AI Assistant theo `../../../tieu-chuan/do-luong.md` mục 12. Câu trả lời AI đổi theo lần hỏi, nên không kết luận từ một lần hỏi. Câu hỏi viết theo cách người bệnh thật hỏi AI: câu đầy đủ, có bối cảnh (tình trạng đang gặp, điều đang lo, khu vực, điều kiện chọn nơi khám), lấy từ khách hàng mục tiêu ở Compass và chân dung khách hàng ở Knowledge, theo mục «Lời nhắc là truy vấn mới» của `../../../cam-nang/chuong-2-hanh-vi-nguoi-dung-trong-ky-nguyen-ai.md`.
2. **Quyền bot AI và quyền Google.** Đọc robots.txt bản live, chấm theo bảng bot trong `../../../tieu-chuan/technical.md`; tệp chưa có bảng này thì dùng `../../../agents/geo/quy-trinh-geo/references/bot-ai.md`. Bot huấn luyện, bot tìm kiếm và bot do người dùng gọi ghi ba dòng riêng, vì chặn GPTBot không làm mất trích dẫn trên ChatGPT Search, chặn Google-Extended không làm mất AI Overviews. Trong Search Console, ghi trạng thái «Search generative AI» (bao gồm, loại trừ, kế thừa) và URL đại diện có được index, có snippet. Mở hay chặn bot huấn luyện là quyết định của Leader SEO: agent ghi hiện trạng và hệ quả, không tự đề xuất bên nào.
3. **Nội dung.** Với URL đích của các câu hỏi mà website MSC vắng mặt còn đối thủ được trích, chấm theo phần B của `../../../tieu-chuan/ky-thuat-viet-bai.md` (PF-01 → PF-09, AI-01 → AI-07, khối Văn tự nhiên). Chia trang theo H2, H3, chỉ ra các phần yếu nhất kèm gợi ý sửa theo đúng mã dòng. Không đặt số mới; độ dài và số chữ theo brief.
4. **Entity.** Không làm lại việc của agent Entity. Lấy danh sách nguồn mà AI trích ở bước 1, đối chiếu nơi MSC đã có mặt, rồi giao phần thiếu cho skill đúng: `kiem-tra-entity`, `audit-entity`, `schema`, `nap-trang-thuc-the`, `google-business-profile`, `brand-social`, `author-social`; nhắc tên ngoài site qua `bao-pr`, `forum` (agent Offpage). Ghi riêng hai việc chưa skill nào làm: mục Wikipedia, Wikidata của brand (tra cả bản tiếng Việt và tiếng Anh) và câu trả lời AI nói sai về MSC (giá, địa chỉ, dịch vụ), đối chiếu Compass › dịch vụ và bảng giá và Hồ sơ dự án, kèm nguồn sai cần sửa trước. Cách dựng Entity Hub và theo dõi hiệu suất entity: phần II của `../../../cam-nang/chien-luoc-ai-entity.md`.
5. **Trang giá dịch vụ cho agent.** Website MSC có bảng giá dịch vụ: kiểm phần áp dụng của `../../../agents/geo/quy-trinh-geo/references/web-ban-hang-cho-agent.md`. Trọng tâm: giá dịch vụ, điều kiện áp dụng, cách đặt lịch có ở dạng chữ trong HTML, không chỉ nằm trong JSON-LD, ảnh hay popup. Tiêu chí trùng dòng LG thì ghi mã tham chiếu. Không đặt lịch thật.
6. Skill chỉ đo và chấm, không sửa website, robots.txt hay cài đặt Search Console. Việc sửa: agent soạn sẵn qua `ticket-dev` kèm cách kiểm và cách hoàn tác; Quản trị website MSC làm sau khi Leader SEO duyệt; agent kiểm lại sau khi làm xong.
7. **Y tế** theo `../../../tieu-chuan/y-te.md` YT-09:
   - Câu đo nền nhóm không kèm brand viết như người bệnh hỏi AI, không chèn tên MSC Clinic / Mescells, vì câu đã có tên thì AI nhắc tên không chứng minh được gì. Nhóm có brand và nhóm so sánh có tên MSC: số đo ghi tách theo nhóm, chỗ lệch với YT-09 đưa vào «Cần Leader SEO quyết».
   - Thực thể bác sĩ và nguồn y khoa rõ là nền để AI trích dẫn. Ở bước 3, URL đích là bài TT thì ghi thêm có khối «Tác giả · Bác sĩ rà soát · Ngày cập nhật · Nguồn tham khảo» và nguồn y khoa theo thứ tự ưu tiên YT-02 không. Ở bước 4, đối chiếu trang BS, hồ sơ chuyên môn có chuyên khoa và AI có trích các trang đó không; thiếu thì giao `nap-trang-thuc-the`, `author-social`, `schema`.

**Hàng rào đề xuất.** Không đề xuất: tạo llms.txt; chia nhỏ nội dung cho AI; viết lại theo câu chữ riêng cho AI; tạo nhắc tên giả; schema riêng cho AI. Không dùng số của skill ngoài: khối 134 → 167 chữ, số liệu mỗi 500 chữ, trang 2.000+ chữ, FAQ 5+ câu, từ khoá khớp chính xác, trọng số YouTube, Reddit. Không hứa MSC được AI nhắc tên hay trích dẫn; kết quả chỉ ghi số đo. (Lấy khung từ skill seo-geo; phần bot từ seo-agentic; Cloudflare, Content-Signal, noai từ geo-crawlers; Wikipedia, Wikidata và cảm xúc từ geo-brand-mentions; cách chia khối từ geo-citability, bỏ thang điểm; 25/11/2026.)

## Tiêu chuẩn đầu ra

- [ ] Bộ câu hỏi lấy từ Keyword Map, mỗi câu ghi mã dòng Keyword Map và nhóm (không brand, có brand, so sánh); câu viết như người bệnh thật hỏi, có bối cảnh.
- [ ] Mỗi lần hỏi có: nền tảng, chế độ, ngày giờ, câu hỏi nguyên văn, ảnh chụp hoặc link chia sẻ; ghi Mention, cảm xúc, Citation, URL được trích, đối thủ được nhắc.
- [ ] Số Brand Mention và Citation tính trên bộ câu hỏi đã ghi, có số câu, số lần hỏi; không có dữ liệu thì «chưa có số».
- [ ] Bảng bot ghi tách ba nhóm, mỗi dòng có tên bot, trạng thái, dòng robots.txt làm bằng chứng; có kết quả kiểm robots.txt do Cloudflare chèn.
- [ ] Có trạng thái «Search generative AI» trong Search Console kèm ảnh chụp, hoặc ghi thiếu quyền gì, ai cấp.
- [ ] Mỗi URL chấm nội dung có đủ dòng phần B, mỗi dòng Không đạt có heading, đoạn trích và gợi ý sửa.
- [ ] Danh sách việc entity giao cho đúng skill có sẵn; không chép lại tiêu chuẩn Entity.
- [ ] Trang giá dịch vụ: mỗi thông tin quan trọng ghi có ở dạng chữ hay không, kèm URL; giá JSON-LD so với giá hiển thị. Web không có bảng giá ghi Không áp dụng kèm lý do.
- [ ] Không có đề xuất nào nằm trong hàng rào; không có câu hứa được AI nhắc tên hay trích dẫn.
- [ ] Agent không thay đổi gì trên website và trong Search Console.
- [ ] Câu đo nền nhóm không kèm brand không chứa tên MSC; số đo ghi tách theo nhóm (YT-09).
- [ ] URL đích là bài TT ở bước 3 có kết quả khối YT-02 và nguồn y khoa; bước 4 có kết quả đối chiếu trang BS, hồ sơ chuyên môn bác sĩ.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Kết quả «Quy trình GEO: <tên miền>», tên `quy-trinh-geo_<ten-mien>_<ngay-do>`, nộp làm kết quả bước trên MSC Workflow, bảng tính gồm 5 trang tính:

1. Đo nền: Mã câu · Mã dòng Keyword Map · Nhóm · Nền tảng · Chế độ · Ngày giờ · Câu hỏi · Mention · Cảm xúc · Citation · URL được trích · Đối thủ được nhắc · Nguồn khác được trích · Bằng chứng. Dưới bảng: số tổng Mention và Citation theo nền tảng, số phiên AI Assistant.
2. Bot AI: Bot · Nhóm · Quyết định gì · Trạng thái · Bằng chứng; dòng «Search generative AI».
3. Nội dung: URL · Mã dòng phần B · Kết quả · Heading · Gợi ý sửa.
4. Entity: Nguồn AI trích · MSC đã có mặt chưa · Skill nhận việc; Wikipedia, Wikidata; câu trả lời sai và nguồn sai.
5. Trang giá dịch vụ cho agent: theo cột của tệp tham chiếu.

Nộp Leader SEO. Bước kế tiếp: việc sửa sang `ticket-dev` (agent Technical SEO), việc entity sang agent Entity, việc nhắc tên ngoài site sang agent Offpage; số đo bước 1 ghi vào việc GEO trên MSC Workflow để so kỳ sau. Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả.

**Cần Leader SEO quyết** (mỗi điểm kèm phương án agent đang dùng):

- Luồng của GEO trên MSC Workflow và kỳ đo lại. Tạm: đo nền lần đầu, đo lại mỗi tháng.
- Số câu hỏi và số lần hỏi mỗi câu. Nguồn chưa quy định. Tạm: mỗi từ khoá ưu tiên ở Compass một câu không kèm brand, cộng câu có brand và câu so sánh; hỏi mỗi câu 3 lần (cảnh báo: số lấy từ skill ngoài ai-seo, khuyên 3 đến 5 lần; chưa phải chuẩn nội bộ).
- Công cụ đo: hỏi tay có ảnh chụp hay mua công cụ đo AI (việc mua: Quản lý Marketing quyết).
- Danh sách nền tảng nhắc tên ở Việt Nam thay Reddit, Quora.
- Có lập mục Wikidata cho brand không (cẩm nang có việc này, Quy trình chưa có bước).
- MSC có công bố giá dịch vụ trên web không (Compass › dịch vụ và bảng giá), nếu bước 5 cho thấy AI không đọc được giá.
- Mở hay chặn bot huấn luyện.
- Nhóm câu có brand và nhóm so sánh có tên MSC, lệch câu chữ YT-09 «không chèn tên MSC vào câu hỏi». Tạm: giữ hai nhóm để xem AI nói gì về MSC, số đo ghi tách theo nhóm.
