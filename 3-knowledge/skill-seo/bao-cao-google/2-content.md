# Nhóm Content — đối chiếu tài liệu Google

Đối chiếu ngày 11/11/2026 cho 9 skill và 2 tệp tiêu chuẩn của nhóm Content, dựa trên 34 trang và tài liệu chính thức của Google đã mở thật (danh sách cuối tệp). Báo cáo chỉ đề xuất, không sửa skill.

Bộ skill hiện chấm rất kỹ phần đếm được (số ký tự, tỉ lệ heading, số lần lặp, số LSI) nhưng chưa có dòng nào chấm những thứ Google đặt lên đầu: thông tin gốc và kinh nghiệm thật, đúng sự thật, ai viết, người đọc xong việc. Nhiều ngưỡng số của Quy trình không có trong tài liệu Google; hai chỗ đi ngược hẳn (gắn nofollow cho mọi link ngoài; ép số lần lặp và viết thêm chữ cho đủ). Hướng dẫn tháng 5/2026 của Google về tính năng AI cũng bác vài điểm trong «7 phương pháp viết cho AI».

Theo `KHUON-SKILL.md`, mọi con số lấy từ Quy trình v6.2 và nguồn ngoài lệch thì theo nguồn nội bộ. Vì vậy các chỗ lệch dưới đây cần CEO quyết ở nguồn (Quy trình và `tieu-chuan/`), skill chỉ trỏ theo. Mọi đề xuất đều hợp `LUAT-DUYET.md`: không thêm cổng, agent vẫn làm tiếp, điểm chưa rõ đưa vào mục «Cần CEO quyết».

Mã L-01 … L-15 trong các bảng «Chỗ đang lệch» được giải thích đầy đủ ở mục «Tiêu chuẩn dùng chung cần sửa». Mã PF-01 … PF-09 là khối tiêu chí mới đề xuất thêm vào `tieu-chuan/ky-thuat-viet-bai.md`, để skill trỏ tới thay vì chép lại (giữ skill trong giới hạn 250–600 chữ).

---

## viet-brief · agent Outline · bước A.2

**Hiện tại:** Dựng brief từng bài theo 9 bước từ Keyword Map và bộ LSI: kết luận intent từ 5–10 kết quả đầu, gom H2/H3 của 10 đối thủ rồi lấy concept xuất hiện nhiều nhất làm chính. Ngưỡng: 60–70% H2 chứa từ khoá, 80–90% H3 chứa LSI, Meta Title 55–65 ký tự, Meta Description 150–160 ký tự, 40–80 LSI kèm số lần tối thiểu, 3–4 nguồn, URL 4–7 từ, số từ đặt theo bài top SERP.

**Bổ sung đề xuất:**

| # | Bổ sung gì | Đặt vào mục nào của skill | Nguồn Google (tên trang + URL) | Giúp agent / giúp SEO thế nào |
|---|---|---|---|---|
| 1 | Thêm mục «Giá trị riêng của bài»: ghi rõ bài này có gì mà 10 kết quả đầu không có (kinh nghiệm làm thật của khách, số liệu nội bộ, ảnh và quy trình thật, case, nhận định của chuyên gia phía khách), lấy từ hồ sơ doanh nghiệp. Chưa có thì ghi «cần khách bổ sung» và đưa vào «Cần CEO quyết». | Cách làm, bước 9 «Thông điệp»; thêm 1 dòng Tiêu chuẩn đầu ra; thêm 1 nhãn trong khối bổ sung của Đầu ra | [Optimizing your website for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) | Google nêu nội dung không đại trà (có góc nhìn riêng, kinh nghiệm trực tiếp) là điều ảnh hưởng nhiều nhất tới việc xuất hiện ở AI Overviews và AI Mode. Brief hiện dựng từ heading đối thủ nên bài dễ thành bản viết lại của top 10. |
| 2 | Ở bước đối thủ: đánh dấu heading nào là «ý mới so với đối thủ». Dàn bài không được chỉ là phép gộp heading của 10 kết quả đầu. | Cách làm, bước 4–5; cột Ghi chú | [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) (câu hỏi về việc không chép, không viết lại nguồn và giá trị so với các trang khác) · [Search Quality Rater Guidelines, mục 4.6.6](https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf) | Người chấm chất lượng của Google xếp mức thấp nhất cho nội dung gần như toàn bộ là tóm tắt, diễn đạt lại nguồn khác mà không thêm giá trị, kể cả khi có ghi nguồn. |
| 3 | Cạnh kết luận intent, ghi «Người đọc cần làm được gì sau khi đọc». Dùng câu này để định phạm vi và độ dài bài, thay cho việc lấy số từ của bài top. | Cách làm, bước 3 và bước 12 | [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) | Google hỏi người đọc xong có đủ thông tin để đạt mục tiêu không, có phải tìm lại không; đồng thời nói không có số chữ ưu tiên. Agent có thước chấm «đủ» thay cho thước «dài». |
| 4 | Quy tắc viết Title theo Google: mô tả đúng nội dung trang, ngắn gọn, riêng cho từng trang, không lặp cùng từ hay cụm từ, tên thương hiệu đặt cuối sau dấu phân cách, khớp với H1. Năm chỉ đưa vào khi có kế hoạch cập nhật. | Cách làm, bước 7 «Meta» | [Influencing your title links](https://developers.google.com/search/docs/appearance/title-link) | Google liệt kê các lý do tự viết lại title: lặp từ khoá, năm cũ, title giống nhau giữa các trang, title lệch với tiêu đề chính trên trang. Viết đúng từ đầu thì title hiển thị đúng ý. |
| 5 | Quy tắc Meta Description theo Google: riêng từng trang, tóm tắt đúng cả trang, có thông tin cụ thể (phạm vi, giá, thời gian, đối tượng), không là chuỗi từ khoá. Ghi chú thêm: snippet chủ yếu lấy từ nội dung trang, nên sapo và câu đầu mỗi H2 phải tự tóm tắt được ý. | Cách làm, bước 7; cột Ghi chú của dòng Sapo | [Control your snippets in search results](https://developers.google.com/search/docs/appearance/snippet) | Agent bớt dồn công vào số ký tự, chuyển sang viết đoạn mở mỗi phần cho tốt, vì đó là chỗ Google thường lấy làm snippet. |
| 6 | Brief ghi tác giả thật và người rà chuyên môn phía khách (lấy từ hồ sơ doanh nghiệp). Không dựng hồ sơ tác giả ảo. Chưa có tên thì ghi «chưa có», Account lấy từ khách. | Đầu vào (hồ sơ doanh nghiệp); Đầu ra, khối bổ sung | [Creating helpful content, phần «Who, How, Why»](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [Search Quality Rater Guidelines, mục 2.5.2](https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf) | Google khuyến khích byline chính xác, có link tới thông tin tác giả, và coi hồ sơ tác giả bịa (tên giả, ảnh AI, bằng cấp giả) là lừa dối. Brief chốt sớm thì bước viết và đăng không phải đoán. |
| 7 | Cờ YMYL: bài thuộc chủ đề sức khoẻ, tài chính, an toàn, pháp lý thì ghi cờ ở đầu brief; bài có cờ bắt buộc có người rà chuyên môn và nguồn chính thống. | Cách làm, bước 10 «Nguồn»; Tiêu chuẩn đầu ra | [Creating helpful content, phần E-E-A-T](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [Search Quality Rater Guidelines, mục 3.4 và 3.4.1](https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf) | Google đòi độ chính xác và độ tin cậy cao hơn cho nhóm chủ đề này. Gắn cờ từ brief giúp QC và Account biết bài nào phải có người thật rà. |
| 8 | Với URL đã có dữ liệu (bài tối ưu lại, site cũ): lấy truy vấn thật từ Search Console (tab Queries, lọc theo trang) để chọn cách gọi mà người tìm dùng; đặt các từ đó ở title, H1, alt, anchor. | Đầu vào (quyền GSC nếu có); Cách làm, bước 2 và bước 8 | [Google Search Essentials](https://developers.google.com/search/docs/essentials) · [Performance report: Common tasks and use cases](https://support.google.com/webmasters/answer/17010961?hl=en) | Search Essentials khuyên dùng từ mà người tìm dùng và đặt ở vị trí nổi bật. Dữ liệu GSC là nguồn chính chủ, tốt hơn danh sách từ sinh từ công cụ. |
| 9 | Điều kiện cho «Đề xuất bài vệ tinh»: chỉ đề xuất khi bài mới có mục đích riêng cho người đọc; không tách bài cho từng biến thể truy vấn hay từng truy vấn con. | Cách làm, bước 5 | [Optimizing your website for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies) | Google nêu thẳng: tạo trang cho từng biến thể truy vấn hoặc từng truy vấn fan-out để thao túng kết quả là vi phạm chính sách scaled content abuse. |

**Chỗ đang lệch với Google:**

| Skill / tiêu chuẩn đang ghi | Google hướng dẫn | Nguồn | Rủi ro nếu giữ |
|---|---|---|---|
| 60–70% H2 chứa từ khoá, 80–90% H3 chứa LSI, có ghi phép đếm (L-03) | Google không có hướng dẫn riêng về tỉ lệ heading chứa từ khoá. Google nói không có số heading lý tưởng; heading phải tóm tắt đúng nội dung; lặp từ là dấu hiệu spam. | [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) · [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies) | Agent ép từ vào heading cho đủ tỉ lệ, heading gượng; QC trả bài tốt vì lệch 1 heading. |
| Meta Title 55–65 ký tự (L-04) | Không giới hạn độ dài thẻ title; title hiển thị bị cắt theo bề rộng thiết bị. | [Influencing your title links](https://developers.google.com/search/docs/appearance/title-link) | Title 52 hay 68 ký tự vẫn bị tính lỗi dù đúng ý Google; agent độn chữ cho đủ 55. |
| Meta Description 150–160 ký tự (L-05) | Không giới hạn độ dài; snippet chủ yếu lấy từ nội dung trang. | [Control your snippets](https://developers.google.com/search/docs/appearance/snippet) | Chấm ký tự thay cho chấm chất lượng mô tả. |
| 40–80 LSI mỗi bài, mỗi LSI có số lần tối thiểu; bộ dưới 40 từ thì trả về (L-02) | Tài liệu Search Central không có khái niệm «LSI keyword» (tìm trong developers.google.com không ra trang nào). Google nói hệ thống hiểu từ đồng nghĩa, không cần phủ mọi biến thể. | [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) · [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | Tốn công dựng và đếm 40–80 cụm; bài lặp cụm từ cho đủ số lần, đọc không tự nhiên. |
| Số từ đặt theo bài top SERP; số chữ tối thiểu mỗi H2 (L-11) | Không có số chữ ưu tiên; viết theo số chữ là dấu hiệu nội dung làm cho máy tìm kiếm. | [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) | Bài bị độn chữ; người chấm chất lượng coi phần độn là lý do hạ mức. |
| URL 4–7 từ, chứa từ khoá chính (L-08) | Google khuyên URL dùng từ dễ đọc, nối bằng gạch ngang; không có số từ; từ khoá trong URL gần như không ảnh hưởng thứ hạng. | [URL structure best practices](https://developers.google.com/search/docs/crawling-indexing/url-structure) · [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) | Thấp. Giữ làm quy ước nội bộ được, không nên là lỗi QC. |

**Mức ưu tiên:** Cao. Brief là nơi quyết định bài có thông tin gốc hay chỉ là bản gộp của top 10; sai từ brief thì viết và QC không cứu được.

---

## viet-bai · agent Viết content · bước A.3

**Hiện tại:** Viết bài theo brief, giữ giọng 3 bài gần nhất, áp 7 phương pháp viết cho AI và Query Fan Out, xuất Google Docs và HTML ngữ nghĩa. Ngưỡng: mật độ từ khoá chính dưới 3%, LSI đủ số lần, trùng lặp không quá 20%, đạt KT-01 đến KT-12 và AI-01 đến AI-07. Số liệu không nguồn thì đặt `[CẦN KHÁCH BỔ SUNG]`.

**Bổ sung đề xuất:**

| # | Bổ sung gì | Đặt vào mục nào của skill | Nguồn Google (tên trang + URL) | Giúp agent / giúp SEO thế nào |
|---|---|---|---|---|
| 1 | Viết phần «Giá trị riêng» đã ghi trong brief thành nội dung thật trong bài (kinh nghiệm, số liệu, ảnh, quy trình của khách). Không tự dựng kinh nghiệm: câu kiểu «chúng tôi đã thử», «theo kinh nghiệm của đội» chỉ viết khi tài liệu khách có căn cứ; chưa có thì đặt `[CẦN KHÁCH BỔ SUNG]`. | Cách làm, bước 4 và bước 7; Tiêu chuẩn đầu ra (trỏ PF-01, PF-02) | [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Search Quality Rater Guidelines, mục 3.4](https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf) | Kinh nghiệm trực tiếp là chữ E đầu của E-E-A-T. Agent là AI nên không có kinh nghiệm thật; quy tắc này chặn việc bịa, vốn là lỗi nặng hơn thiếu. |
| 2 | Tự kiểm sự thật trước khi nộp: mọi khẳng định trong bài, kể cả Meta Title, Meta Description và alt ảnh, đối chiếu lại với nguồn của brief. Ghi danh sách câu đã đối chiếu vào bảng tự chấm. | Cách làm, thêm vào bước 10; Tiêu chuẩn đầu ra (trỏ PF-03) | [Google Search's guidance on using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content) | Google nêu mô hình sinh văn bản có thể tạo thông tin sai và yêu cầu rà, kiểm chứng trước khi đăng, gồm cả title, meta description, structured data, alt. |
| 3 | Đưa phần hữu ích nhất lên đầu mỗi phần; không viết thêm cho đủ số chữ. Bài đủ ý mà ngắn hơn số từ của brief thì nộp kèm ghi chú, đưa vào «Cần CEO quyết». | Cách làm, bước 4; Tiêu chuẩn đầu ra (trỏ PF-06) | [Search Quality Rater Guidelines, mục 5.2.2](https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf) · [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) | Người chấm chất lượng hạ mức trang có nhiều phần độn đẩy nội dung chính xuống dưới. |
| 4 | Thứ tự ưu tiên khi viết: câu văn tự nhiên đứng trên chỉ tiêu lặp. LSI nào phải lặp gượng mới đủ số lần thì viết tự nhiên, ghi «không đạt số lần, lý do» và đưa vào «Cần CEO quyết». | Cách làm, bước 9; Tiêu chuẩn đầu ra (trỏ PF-08) | [Spam policies, mục keyword stuffing](https://developers.google.com/search/docs/essentials/spam-policies) · [How results are automatically generated](https://www.google.com/search/howsearchworks/how-search-works/ranking-results/) | Google định nghĩa nhồi từ khoá là lặp từ tới mức câu văn không tự nhiên, không theo tỉ lệ phần trăm. Hợp LUAT-DUYET: agent chọn phương án, ghi lý do, làm tiếp. |
| 5 | Ảnh: dùng thẻ `<img>` có `src`; alt mô tả ảnh trong ngữ cảnh đoạn văn, không nhồi từ khoá; tên tệp ngắn, mô tả đúng ảnh; ảnh đặt cạnh đoạn liên quan; định dạng Google hỗ trợ (JPEG, PNG, WebP, AVIF, GIF, SVG, BMP). | Cách làm, bước 8 | [Google image SEO best practices](https://developers.google.com/search/docs/appearance/google-images) | Google cảnh báo nhồi từ khoá vào alt có thể bị coi là spam. Yêu cầu «alt chứa thực thể» hiện tại dễ đẩy agent sang nhồi. |
| 6 | Link ngoài: nguồn uy tín dùng để dẫn chứng thì để link thường, không gắn nofollow. Chỉ gắn `nofollow` khi không tin nguồn; link trả tiền gắn `sponsored`. Anchor mô tả trang đích, ngắn gọn. | Cách làm, bước 9; sửa KT-09 ở tiêu chuẩn | [Link best practices for Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) · [Qualify your outbound links to Google](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links) | Google ghi rõ nofollow không dùng cho mọi link ngoài; dẫn nguồn là cách tạo độ tin cậy. Xem L-06. |
| 7 | Dữ liệu «ai viết, viết thế nào»: bản HTML có tên tác giả thật, ngày đăng và ngày cập nhật có nhãn rõ. Việc có ghi chú bài được AI hỗ trợ hay không: agent soạn sẵn một câu ghi chú, đưa vào «Cần CEO quyết». Không ghi AI là tác giả. | Cách làm, bước 11; Đầu ra | [Creating helpful content, phần «Who, How, Why»](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [Google Search's guidance about AI-generated content (blog 02/2023)](https://developers.google.com/search/blog/2023/02/google-search-and-ai-content) · [Influencing your byline dates](https://developers.google.com/search/docs/appearance/publication-dates) | Google khuyên nêu cách tạo nội dung ở chỗ người đọc có thể thắc mắc, và nói ghi AI làm tác giả không phải cách nên làm. Đây là quyết định thương hiệu của khách nên thuộc CEO. |
| 8 | H1 và Title mô tả đúng nội dung, không phóng đại, không hứa điều bài không trả lời. | Cách làm, bước 3 (ghi đề xuất khi heading của brief phóng đại); Tiêu chuẩn đầu ra (trỏ PF-05) | [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [Search Quality Rater Guidelines, mục 5.2](https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf) | Tiêu đề phóng đại là bằng chứng chất lượng thấp theo hướng dẫn người chấm; KT-02 lại đang yêu cầu «yếu tố thu hút». |

**Chỗ đang lệch với Google:**

| Skill / tiêu chuẩn đang ghi | Google hướng dẫn | Nguồn | Rủi ro nếu giữ |
|---|---|---|---|
| «Rải từ khoá chính, LSI đủ số lần, mật độ từ khoá chính dưới 3%» (L-01, L-02) | Google không có ngưỡng mật độ. Nhồi từ khoá được xét bằng việc lặp làm câu không tự nhiên. | [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies) | Ngưỡng 3% rất rộng: bài 1.500 từ được lặp cụm từ khoá hơn 40 lần vẫn «đạt», trong khi đã là nhồi từ khoá theo cách Google mô tả. Số lần tối thiểu của 40–80 LSI đẩy theo hướng ngược lại với viết tự nhiên. |
| Thân bài «theo chunk: mỗi đoạn một ý, tách ra vẫn hiểu, mở bằng tên thực thể» vì AI trích xuất (L-12) | Google: không cần chia nội dung thành mẩu nhỏ để AI hiểu; không cần viết theo cách riêng cho tìm kiếm AI. | [AI optimization guide, phần mythbusting](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | Mở mọi đoạn bằng tên thực thể làm văn lặp, gần với nhồi từ. Đoạn rõ một ý là tốt cho người đọc; nên giữ với lý do đó, bỏ lý do «cho AI». |
| «Video kèm tiêu đề, mô tả, transcript» vì AI đọc transcript | Trang hướng dẫn video của Google không nhắc transcript; bài blog không phải «watch page» nên video trong bài khó lên kết quả video. | [Video SEO best practices](https://developers.google.com/search/docs/appearance/video) | Thấp. Transcript vẫn có ích cho người đọc; không nên là dòng bắt buộc. |
| External link theo KT-09: mọi link ngoài mang `rel="nofollow"` (L-06) | Chỉ dùng nofollow khi không tin nguồn, không dùng cho mọi link ngoài. | [Link best practices for Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) | Đi ngược hướng dẫn; bài tự tuyên bố không tin chính nguồn mình dẫn. |
| «Kiểm trùng lặp; vượt 20% thì viết lại đoạn trùng» (L-07) | Google không có ngưỡng phần trăm trùng lặp. Chép rồi sửa nhẹ bằng từ đồng nghĩa vẫn là scraping; diễn đạt lại nguồn mà không thêm giá trị vẫn là chất lượng thấp nhất. | [Spam policies, mục scraping](https://developers.google.com/search/docs/essentials/spam-policies) · [Search Quality Rater Guidelines, mục 4.6.6](https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf) | «Viết lại đoạn trùng» cho qua công cụ đúng là việc Google mô tả là không thêm giá trị. Qua công cụ không có nghĩa là bài có nội dung gốc. |
| «Viết kết bài: tóm tắt và CTA» | Google không có hướng dẫn riêng cho việc này. | — | Không có. |

**Mức ưu tiên:** Cao. Đây là nơi agent AI viết hàng loạt theo lô tuần; không có quy tắc về kinh nghiệm thật và kiểm sự thật thì cả lô rơi vào đúng nhóm Google gọi là nội dung quy mô lớn ít giá trị.

---

## qc-content-chuyen-mon · agent QC dự án · bước A.4 lớp 1

**Hiện tại:** Chấm độc lập 12 dòng KT-01 đến KT-12 bằng phép đếm (ký tự meta, tỉ lệ H2/H3, mật độ, số LSI và số lần, alt, nofollow, URL, tỉ lệ trùng lặp), đối chiếu brief, chấm riêng AI-01 đến AI-07. Kết luận Đạt khi không dòng KT nào Không đạt; chỉ số tháng: tỉ lệ bài phải sửa lần 2 không quá 20%.

**Bổ sung đề xuất:**

| # | Bổ sung gì | Đặt vào mục nào của skill | Nguồn Google (tên trang + URL) | Giúp agent / giúp SEO thế nào |
|---|---|---|---|---|
| 1 | Chấm thêm khối PF-01 đến PF-08 (xem mục tiêu chuẩn dùng chung), ghi ở mục riêng «Vì người đọc» như cách đang làm với khối AI. Khối này có quyết định kết luận hay không: agent tạm chọn «PF-02, PF-03 luôn là lỗi phải sửa; các dòng còn lại báo riêng», đưa vào «Cần CEO quyết». | Cách làm, sau bước 7; Tiêu chuẩn đầu ra; Đầu ra (thêm mục) | [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) | QC đang chấm 12 dòng hình thức; không dòng nào trả lời các câu hỏi tự đánh giá của Google. Bài đạt 12/12 vẫn có thể là bài Google coi là ít giá trị. |
| 2 | Kiểm sự thật độc lập: QC tự đối chiếu từng số liệu, tên riêng, mốc thời gian, khẳng định kỹ thuật với nguồn của brief; kiểm cả Meta Title, Meta Description, alt. Lỗi sự thật dễ kiểm là lỗi phải sửa. | Cách làm, mở rộng bước 7 | [Guidance on using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content) · [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) (câu hỏi về lỗi sự thật dễ kiểm chứng) | Bài do AI viết, AI chấm; Google yêu cầu rà và kiểm chứng nội dung AI trước khi đăng. Bước này là lớp kiểm chứng duy nhất trước khi tới khách. |
| 3 | Dòng «lặp không tự nhiên»: đọc title, heading, thân bài, alt, anchor; chỗ nào lặp từ khoá làm câu gượng thì ghi lỗi, kể cả khi mật độ và số lần LSI «đạt». Dòng này đứng trên KT-05, KT-06 khi hai bên mâu thuẫn. | Cách làm, bước 3–5; Tiêu chuẩn đầu ra (PF-08) | [Spam policies, mục keyword stuffing](https://developers.google.com/search/docs/essentials/spam-policies) · [Influencing your title links](https://developers.google.com/search/docs/appearance/title-link) · [Google image SEO best practices](https://developers.google.com/search/docs/appearance/google-images) | Hiện QC trả bài vì thiếu số lần lặp nhưng không có dòng nào trả bài vì lặp quá tay. Thêm dòng này để hai phía cân nhau. |
| 4 | Soát theo lô, một lần mỗi lô tuần: các bài trong lô có cùng khuôn câu, cùng đoạn mở, chỉ đổi từ khoá hay không. Ghi vào mục «Chỉ số tháng». | Cách làm, bước 11; Đầu ra | [Spam policies, mục scaled content abuse](https://developers.google.com/search/docs/essentials/spam-policies) · [Search Quality Rater Guidelines, mục 4.6.5](https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf) | Chính sách scaled content xét trên nhiều trang của site, không xét từng bài. QC từng bài riêng lẻ không thấy được vấn đề này. |
| 5 | Kiểm link ngoài theo hướng dẫn Google: link dẫn nguồn uy tín không cần nofollow; link trả tiền phải có `sponsored` hoặc `nofollow`; anchor mô tả, không dài, không nhồi từ. | Cách làm, bước 3 (thay phép đếm nofollow) | [Link best practices for Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) · [Qualify your outbound links](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links) | Sửa chỗ lệch L-06 ở khâu chấm. |
| 6 | Report ghi rõ: QC là lớp máy chấm; người thật rà chuyên môn là khách ở A.5 và CEO. Bài có cờ YMYL mà brief chưa có tên người rà thì nêu ở đầu report. | Đầu ra | [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) (câu hỏi: nội dung có do chuyên gia viết hoặc rà không) | Không tạo cổng; chỉ để CEO và Account biết bài nào cần người thật đọc kỹ. |

**Chỗ đang lệch với Google:**

| Skill / tiêu chuẩn đang ghi | Google hướng dẫn | Nguồn | Rủi ro nếu giữ |
|---|---|---|---|
| Kết luận Đạt chỉ dựa trên 12 dòng KT (đếm ký tự, tỉ lệ, mật độ, số LSI) | Các con số này không có trong tài liệu Google (L-01 đến L-05). Thước của Google là hữu ích, gốc, đúng, đáng tin. | [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [SEO Starter Guide, mục những thứ không nên tập trung](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) | QC cho «Đạt» bài nhạt đủ chỉ tiêu, trả bài tốt lệch 2 ký tự. Tỉ lệ sửa lần 2 đo sai thứ cần đo. |
| Đếm `nofollow` trên mọi external link (KT-09b, L-06) | Nofollow chỉ khi không tin nguồn. | [Link best practices for Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) | QC đang bắt lỗi bài làm đúng theo Google. |
| KT-10 trùng lặp không quá 20% bằng công cụ (L-07) | Không có ngưỡng phần trăm; diễn đạt lại không thêm giá trị vẫn là chất lượng thấp. | [Search Quality Rater Guidelines, mục 4.6.6](https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf) | Dòng «không copy» đạt trong khi bài là bản viết lại. |
| Khối AI-01 đến AI-07 chấm «viết cho AI» (L-12) | Không cần tối ưu riêng cho AI Overviews, AI Mode; cùng nền SEO và nội dung vì người đọc. | [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) · [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | Chấm thứ Google nói không cần (chunk), bỏ sót thứ Google nói cần nhất (nội dung không đại trà). |

**Mức ưu tiên:** Cao. QC là thước; thước lệch thì agent viết sẽ tối ưu theo thước, không theo Google.

---

## qc-content-tieu-chuan · agent QC dự án · bước A.4 lớp 2

**Hiện tại:** Chấm trên mã HTML 12 dòng H-01 đến H-12 (một H1, thứ bậc heading, thẻ danh sách, bảng, trích dẫn, anchor) và 9 dòng B-01 đến B-09 (breadcrumb, ngày cập nhật, sapo trước mục lục, thanh tác giả, chia sẻ, sidebar 5 bài). Kết luận chỉ dựa trên dòng [Bài]; lỗi [Trang] chuyển agent Onsite.

**Bổ sung đề xuất:**

| # | Bổ sung gì | Đặt vào mục nào của skill | Nguồn Google (tên trang + URL) | Giúp agent / giúp SEO thế nào |
|---|---|---|---|---|
| 1 | Dòng mới [Bài] về ảnh: ảnh nội dung dùng `<img>` có `src` (không dùng ảnh nền CSS), có alt, định dạng Google hỗ trợ, đuôi tệp đúng loại tệp. | Tiêu chuẩn (thêm dòng vào `html-ngu-nghia-bo-cuc-blog.md`); Cách làm, bước 5 | [Google image SEO best practices](https://developers.google.com/search/docs/appearance/google-images) | Google không lập chỉ mục ảnh CSS. Lớp 2 chấm trên mã nên bắt được ngay. |
| 2 | Dòng mới [Bài] về link: mọi link là `<a>` có `href` trỏ URL thật; anchor không rỗng, mô tả trang đích, không quá dài; ảnh làm link phải có alt. | Mở rộng H-12 | [Link best practices for Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) | Google chỉ đi theo link dạng `<a href>`. H-12 hiện mới bắt anchor kiểu «tại đây». |
| 3 | Dòng mới về ngày: ngày hiển thị có nhãn «Đăng» hoặc «Cập nhật»; ngày trong dữ liệu có cấu trúc (`datePublished`, `dateModified`) trùng ngày hiển thị; không dùng ngày tương lai. Phần dữ liệu là [Bài], phần hiển thị là [Trang]. | Mở rộng B-03 | [Influencing your byline dates in Google Search](https://developers.google.com/search/docs/appearance/publication-dates) | Ngày lệch giữa hiển thị và markup làm Google chọn sai ngày trên kết quả. |
| 4 | Dòng mới về tác giả: tên tác giả hiển thị có link tới trang tác giả; markup `author` đúng kiểu `Person` hoặc `Organization`, `author.name` chỉ chứa tên, có `url`. Phần markup chấm ở bước 5.1; lớp 2 chỉ kiểm dữ liệu tác giả có trong bài. | Mở rộng B-06; ghi chú trỏ bước 5.1 | [Article structured data](https://developers.google.com/search/docs/appearance/structured-data/article) · [Creating helpful content, phần «Who»](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) | Khớp phần «ai viết» của Google với dòng B-06 đang có. |
| 5 | Dòng mới [Bài]: nội dung quan trọng (bảng giá, thông số, các bước) có ở dạng chữ, không chỉ nằm trong ảnh. | Cách làm, bước 5; Tiêu chuẩn | [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) | Google nêu «nội dung quan trọng có ở dạng văn bản» trong danh sách việc nên làm để xuất hiện ở tính năng AI. |
| 6 | Dòng mới [Trang]: nội dung chính phân biệt rõ với phần khác; không có quảng cáo, popup che nội dung. | Cách làm, bước 7 | [Understanding page experience in Google Search results](https://developers.google.com/search/docs/appearance/page-experience) | Đây là các câu tự đánh giá page experience của Google; bố cục sidebar, banner, form của B-08, B-09 chưa có dòng nào kiểm việc này. |
| 7 | Ghi chú mức độ: thứ bậc heading (H-02) và HTML ngữ nghĩa là việc nên làm cho người đọc và trình đọc màn hình; không ghi là «điều kiện để AI hiểu». | Ghi chú của tiêu chuẩn | [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) · [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | Google nói không phụ thuộc thứ tự heading và HTML ngữ nghĩa là khuyến nghị, không bắt buộc. Agent hiểu đúng lý do thì xử lý ca lạ đúng hơn. |

**Chỗ đang lệch với Google:**

| Skill / tiêu chuẩn đang ghi | Google hướng dẫn | Nguồn | Rủi ro nếu giữ |
|---|---|---|---|
| Khối FAQ (AI-02) và FAQ schema được Cẩm nang gọi là phần quan trọng nhất cho SEO | Kết quả nhiều định dạng FAQ không còn hiển thị trên Google Search từ 07/05/2026; tài liệu FAQ đã gỡ. Không cần schema đặc biệt cho tính năng AI. | [Latest documentation updates](https://developers.google.com/search/updates) · [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | Agent thêm FAQ và schema FAQ vì kỳ vọng lợi ích hiển thị không còn tồn tại. FAQ chỉ nên có khi người đọc cần. |
| B-07 biểu tượng chia sẻ; B-08 hai cột; B-09 sidebar 5 bài | Google không có hướng dẫn riêng cho việc này. | — | Không có rủi ro SEO; là quy ước giao diện của SEODO. |
| H-01 đúng một `<h1>` | Google không có hướng dẫn bắt buộc một H1 trong các trang đã mở; Google khuyên tiêu đề chính nổi bật nhất trang, ví dụ đặt trong `<h1>` hiển thị đầu tiên. | [Influencing your title links](https://developers.google.com/search/docs/appearance/title-link) | Thấp. Giữ được; lý do đúng là để Google chọn đúng tiêu đề chính làm title. |

**Mức ưu tiên:** Vừa. Lớp này phần lớn đã hợp với Google; bổ sung chủ yếu là vài dòng kiểm ảnh, link, ngày, tác giả mà Google có hướng dẫn cụ thể.

---

## sang-loc-content · agent Audit Content · bước C.1

**Hiện tại:** Mỗi tháng lấy số GSC (Clicks, Impressions, Average Position, CTR) và GA4 (Users, Average Engagement Time, Bounce Rate) cho bài đã đăng đủ 2–3 tháng, xếp vào 3 nhóm bệnh: ít hoặc không traffic, tụt hạng, time on page dưới 20 giây. Ngưỡng nhóm 1 và nhóm 2 nguồn chưa quy định; so hai kỳ liền nhau cùng độ dài.

**Bổ sung đề xuất:**

| # | Bổ sung gì | Đặt vào mục nào của skill | Nguồn Google (tên trang + URL) | Giúp agent / giúp SEO thế nào |
|---|---|---|---|---|
| 1 | Trước khi xếp nhóm 2, loại nguyên nhân không thuộc nội dung, làm một lần cho cả site: lỗi kỹ thuật (báo cáo Page indexing, Crawl stats), thao tác thủ công, vấn đề bảo mật, chuyển URL, lỗi ghi số liệu (trang Data anomalies), đợt cập nhật thuật toán. Ghi kết quả ở đầu bảng. | Cách làm, thêm bước trước bước 6; Tiêu chuẩn đầu ra | [Debugging drops in Google Search traffic](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops) | Google liệt kê 7 nhóm nguyên nhân tụt traffic; skill hiện quy mọi ca tụt về nội dung nên dễ kê sai đơn. |
| 2 | Kiểm mùa vụ trước khi kết luận tụt: xem biểu đồ 16 tháng và so cùng kỳ năm trước; đối chiếu truy vấn chính với Google Trends. Tụt theo mùa thì ghi «theo mùa», không xếp nhóm bệnh. | Cách làm, bước 3 và bước 6 | [Debugging drops in Google Search traffic](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops) | So hai kỳ liền nhau (cách đang làm) không phân biệt được tụt do mùa với tụt do bài. |
| 3 | Tách tụt nhỏ và tụt lớn. Google lấy ví dụ: từ vị trí 2 xuống 4 là tụt nhỏ, không nên sửa mạnh; từ 4 xuống 29 là tụt lớn, cần tự đánh giá nội dung. Thêm cột «Mức tụt». Ngưỡng số cụ thể nguồn chưa quy định: đưa vào «Cần CEO quyết». | Cách làm, bước 6 nhóm 2; Đầu ra (cột bổ sung) | [Debugging drops in Google Search traffic](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops) · [Google Search's core updates and your website](https://developers.google.com/search/docs/appearance/core-updates) | Tránh việc đem bài đang chạy tốt ra sửa mạnh vì dao động nhỏ, điều Google khuyên không làm. |
| 4 | Thêm một dạng chẩn đoán: hiển thị giữ nguyên nhưng lượt nhấp giảm, hoặc hiển thị cao mà CTR thấp. Google gợi ý đây là vấn đề title và snippet kém hấp dẫn hoặc nội dung chưa khớp truy vấn. Ghi nhãn «CTR thấp» (nhãn mới, đưa vào «Cần CEO quyết»). | Cách làm, bước 6; Đầu ra | [Debugging drops in Google Search traffic](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops) · [Performance report: Common tasks and use cases](https://support.google.com/webmasters/answer/17010961?hl=en) | Ba nhóm bệnh hiện tại không có nhóm nào ứng với ca «có hiển thị, không ai bấm», trong khi cách chữa (viết lại title, mô tả) rẻ nhất. |
| 5 | Với mỗi URL có nhóm bệnh, xuất thêm danh sách truy vấn mà trang đang hiển thị (tab Queries lọc theo trang) và truy vấn mất nhiều lượt nhấp nhất (sắp theo cột chênh lệch). | Cách làm, bước 3; Đầu ra (cột bổ sung «Truy vấn chính») | [Performance report: Common tasks and use cases](https://support.google.com/webmasters/answer/17010961?hl=en) · [Debugging drops in Google Search traffic](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops) | Bước C.2 có căn cứ để xét lệch intent bằng dữ liệu thật, không phải đoán từ một từ khoá trong Keyword Map. |
| 6 | Ghi chú dữ liệu: Google xác nhận lỗi ghi số làm sai Impressions, CTR, Average Position từ 13/05/2025 tới 27/04/2026 (Clicks không bị ảnh hưởng). Kỳ so sánh chạm vào khoảng này thì chỉ so bằng Clicks. Mỗi kỳ mở trang Data anomalies kiểm lỗi mới. | Cách làm, bước 3; Tiêu chuẩn đầu ra | [Data anomalies in Search Console](https://support.google.com/webmasters/answer/6211453) | Tránh kết luận «tụt hạng» dựa trên số bị ghi sai. |
| 7 | Lọc theo loại tìm kiếm và xem riêng: Web (văn bản), Web (multimodal), Image, Video. Ghi loại tìm kiếm đã dùng ở đầu bảng. | Cách làm, bước 3; Tiêu chuẩn đầu ra | [Debugging drops in Google Search traffic](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops) · [Performance report (Search results): Overview](https://support.google.com/webmasters/answer/7576553) | Trang tụt ở tìm kiếm hình ảnh cần cách chữa khác tụt ở tìm kiếm web. |
| 8 | Cột bổ sung «Hiển thị trong tính năng AI»: lấy từ báo cáo Generative AI performance của Search Console (chỉ có lượt hiển thị theo trang, quốc gia, thiết bị, ngày; không có lượt nhấp, vị trí, truy vấn). Chưa có báo cáo thì ghi «chưa có số». | Đầu vào; Đầu ra | [Generative AI performance report (Search)](https://support.google.com/webmasters/answer/16984139?hl=en) · [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | Đây là nguồn số chính chủ về AI Overviews và AI Mode; Google nhắc công cụ bên thứ ba không có quyền vào hệ thống nội bộ của Google. |
| 9 | Sửa nhánh «chưa index»: sau khi Chuyên viên SEO loại lỗi kỹ thuật, URL vẫn chưa index thì đưa lại C.2 như một ca chất lượng nội dung. | Cách làm, bước 5 | [In-depth guide to how Google Search works](https://developers.google.com/search/docs/fundamentals/how-search-works) | Google nêu nội dung chất lượng thấp là một lý do trang không được lập chỉ mục; skill đang coi đây thuần là lỗi kỹ thuật. |
| 10 | Khi có đợt core update trong kỳ: chờ ít nhất một tuần sau khi đợt cập nhật xong, so tuần sau với tuần trước khi bắt đầu, rồi mới phân nhóm. | Cách làm, bước 3 | [Google Search's core updates and your website](https://developers.google.com/search/docs/appearance/core-updates) | Tránh chẩn đoán khi thứ hạng còn đang dao động. |

**Chỗ đang lệch với Google:**

| Skill / tiêu chuẩn đang ghi | Google hướng dẫn | Nguồn | Rủi ro nếu giữ |
|---|---|---|---|
| Nhóm 3 «Time on page dưới 20 giây» là một nhóm bệnh SEO; Cẩm nang gọi time on page, bounce rate là «chỉ số hành vi không tốt» (L-14) | Các trang Google đã mở không nêu time on page, bounce rate hay dwell time là tín hiệu xếp hạng. Google nói nguồn đúng cho hiệu suất tìm kiếm là Search Console; Analytics dùng để xem hành vi trên site, và khi mức tương tác giảm thì xem lại nội dung có khớp truy vấn không. GA4 định nghĩa phiên có tương tác là phiên dài hơn 10 giây, hoặc có sự kiện chính, hoặc từ 2 lượt xem trang. | [Using Search Console and Google Analytics data for SEO](https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console) · [Understanding page experience](https://developers.google.com/search/docs/appearance/page-experience) | Ngưỡng 20 giây không có căn cứ từ Google; bài trả lời nhanh, đúng (người đọc xong việc trong 15 giây) bị xếp là bệnh. Nên giữ nhóm 3 như tín hiệu trải nghiệm để xem lại độ khớp intent, không gọi là tín hiệu thứ hạng. |
| Phân nhóm 2 theo Average Position hoặc Clicks | Google khuyên nhìn xu hướng lượt hiển thị và lượt nhấp nhiều hơn vị trí; vị trí chỉ xét khi tụt mạnh và kéo dài. | [Performance report: Common tasks and use cases](https://support.google.com/webmasters/answer/17010961?hl=en) · [Debugging drops in Google Search traffic](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops) | Vị trí trung bình dao động theo số truy vấn mới mà trang được hiển thị; dùng riêng nó dễ báo tụt giả. |
| Mốc tuổi bài 2–3 tháng | Google: thay đổi có thể thấy sau vài giờ tới vài tháng. Không lệch. | [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) | Không có. |

**Mức ưu tiên:** Cao. Google có hẳn một quy trình chẩn đoán bằng báo cáo Hiệu suất; skill hiện mới dùng một phép so hai kỳ, và đang dùng số Impressions, Position của giai đoạn Google xác nhận ghi sai.

---

## ke-hoach-toi-uu-lai · agent Audit Content · bước C.2

**Hiện tại:** Mỗi URL nhận checklist theo nhóm bệnh (nhóm 1 có 5 hạng mục, nhóm 2 có 4, nhóm 3 có 5), gồm intent so top 5, on-page, làm mới và viết thêm 300–500 từ, internal link từ 3–5 bài, đề xuất 1–3 backlink, đoạn 2–3 dòng, 100 từ đầu. Ghi số gốc, đo lại sau 2–4 tuần, kết luận cải thiện, không đổi hay xấu đi.

**Bổ sung đề xuất:**

| # | Bổ sung gì | Đặt vào mục nào của skill | Nguồn Google (tên trang + URL) | Giúp agent / giúp SEO thế nào |
|---|---|---|---|---|
| 1 | Thêm hạng mục «Tự đánh giá vì người đọc» cho nhóm 1 và nhóm 2: trả lời các câu hỏi của Google trên bài (có thông tin gốc không, có hơn các trang khác không, người đọc có phải tìm lại không, có lỗi sự thật không, ai viết). Ghi hiện trạng rồi mới kê việc. | Cách làm, bước 1 và bước 3 (trỏ PF-01 đến PF-08) | [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [Google Search's core updates and your website](https://developers.google.com/search/docs/appearance/core-updates) | Khi tụt mạnh, Google khuyên tự đánh giá bằng bộ câu hỏi này và so với trang đang phục vụ người tìm tốt hơn; checklist hiện tại chỉ có on-page, độ dài, link. |
| 2 | Thêm checklist cho ca «CTR thấp»: viết lại title (mô tả đúng, không lặp từ, khớp H1, bỏ năm cũ), viết lại mô tả (riêng, cụ thể), sửa đoạn mở cho khớp truy vấn đang hiển thị. | Cách làm, bước 1 (nhóm mới, cần CEO quyết nhãn) | [Influencing your title links](https://developers.google.com/search/docs/appearance/title-link) · [Control your snippets](https://developers.google.com/search/docs/appearance/snippet) · [Performance report: Common tasks and use cases](https://support.google.com/webmasters/answer/17010961?hl=en) | Việc rẻ nhất, đo được nhanh nhất trong các việc tối ưu lại. |
| 3 | Thay «viết thêm 300–500 từ» bằng «bổ sung phần còn thiếu»: liệt kê truy vấn trang đang hiển thị mà bài chưa trả lời (từ C.1), viết phần đó; phần lỗi thời thì sửa hoặc bỏ. Không đặt chỉ tiêu số từ. | Cách làm, bước 1 nhóm 2 | [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) | Google nói không có số chữ ưu tiên và thêm bớt nhiều nội dung chỉ để trông «mới» không giúp gì. |
| 4 | Quy tắc ngày: chỉ đổi ngày cập nhật khi nội dung thay đổi đáng kể; ngày hiển thị có nhãn «Cập nhật», trùng `dateModified`. Không đổi ngày đăng thành hôm nay. | Cách làm, bước 5 (làm rõ câu đang có) | [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [Influencing your byline dates](https://developers.google.com/search/docs/appearance/publication-dates) | Skill đã đúng hướng; cần ghi rõ để agent không làm theo dòng «cập nhật ngày publish thành thời gian hiện tại» của Cẩm nang. |
| 5 | Tụt nhỏ thì không sửa mạnh: URL có «Mức tụt» nhỏ ở C.1 chỉ theo dõi, không viết lại. | Cách làm, bước 2–3 | [Debugging drops in Google Search traffic](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops) | Tiết kiệm khối lượng «Tối ưu Content lên TOP» của hợp đồng cho bài thật sự cần. |
| 6 | Thêm lựa chọn «gộp hoặc gỡ» cho bài không cứu được: Google coi xoá là phương án cuối, chỉ khi nội dung không sửa được hoặc cả cụm làm ra chủ yếu cho máy tìm kiếm. Agent soạn đề xuất, đưa vào «Cần CEO quyết»; không tự gỡ. | Cách làm, bước 11; Đầu ra | [Google Search's core updates and your website](https://developers.google.com/search/docs/appearance/core-updates) | Skill hiện chỉ có vòng lặp «không cải thiện thì quay lại C.1», không có lối ra cho bài đã audit 2–3 lần. Hợp LUAT-DUYET mục 5 vì đây là việc sửa website. |
| 7 | Nhóm 3: thay «thêm poll, quiz, câu hỏi mở để giữ chân» bằng «đưa câu trả lời lên đầu, nội dung chính dễ phân biệt, bỏ phần độn và thứ che nội dung». | Cách làm, bước 1 nhóm 3 | [Search Quality Rater Guidelines, mục 5.2.2](https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf) · [Understanding page experience](https://developers.google.com/search/docs/appearance/page-experience) | Mục tiêu theo Google là người đọc hài lòng, không phải thời gian ở lại dài hơn. |
| 8 | Đo lại: ngoài mốc 2–4 tuần, ghi thêm một mốc xem lại sau vài tháng cho URL kết luận «không đổi». Số tháng cụ thể nguồn chưa quy định: đưa vào «Cần CEO quyết». Ghi chú thay đổi vào annotation của Search Console. | Cách làm, bước 7 và bước 10 | [Google Search's core updates and your website](https://developers.google.com/search/docs/appearance/core-updates) · [Performance report: Common tasks and use cases](https://support.google.com/webmasters/answer/17010961?hl=en) | Google nêu một số thay đổi có hiệu lực sau vài ngày, đánh giá đầy đủ có thể mất vài tháng. Kết luận «không đổi» sau 4 tuần có thể sớm. |

**Chỗ đang lệch với Google:**

| Skill / tiêu chuẩn đang ghi | Google hướng dẫn | Nguồn | Rủi ro nếu giữ |
|---|---|---|---|
| Nhóm 2: «làm mới, viết thêm 300–500 từ» (L-15) | Không có số chữ ưu tiên; thêm nội dung để trông mới không giúp gì; phần độn là dấu hiệu chất lượng thấp. | [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [Search Quality Rater Guidelines, mục 5.2.2](https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf) | Bài dài thêm nhưng loãng hơn; tốn khối lượng hợp đồng. |
| Cẩm nang 3.2: «cập nhật ngày publish thành thời gian hiện tại», thêm mục «Cập nhật mới nhất 2026» (L-15) | Đổi ngày khi nội dung không đổi đáng kể là dấu hiệu nội dung làm cho máy tìm kiếm. | [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) | Skill đã chặn một phần ở bước 5; Cẩm nang vẫn là tài liệu agent được trỏ tới ở bước 1. |
| Nhóm 1 và 2: đề xuất «2–3 backlink», «1–2 backlink» cho mỗi bài (L-15) | Mua bán link để tăng hạng là link spam; link trả tiền phải gắn `sponsored` hoặc `nofollow`. | [Spam policies, mục link spam](https://developers.google.com/search/docs/essentials/spam-policies) | Checklist content biến thành lệnh đặt link theo định mức. Việc này thuộc nhóm Offpage; ở đây chỉ nên ghi «đề xuất xem xét». |
| Meta Title 55–65 (Quy trình) và dưới 60 (Cẩm nang) | Cả hai đều không có trong tài liệu Google; không giới hạn độ dài. | [Influencing your title links](https://developers.google.com/search/docs/appearance/title-link) | Skill đang tốn một bước để phân xử hai con số đều không có căn cứ. |
| Nhóm 3 chữa bằng «đoạn 2–3 dòng», «yếu tố tương tác» để tăng time on page (L-14) | Google không có hướng dẫn riêng cho việc này; các trang đã mở không coi time on page là tín hiệu. | [Using Search Console and Google Analytics data for SEO](https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console) | Tối ưu cho một chỉ số Google không dùng theo tài liệu công khai. |

**Mức ưu tiên:** Cao. Ba trong số các việc kê đơn hiện tại (viết thêm chữ, đổi ngày, đặt link theo định mức) nằm đúng trong danh sách Google cảnh báo.

---

## chien-luoc-hub-spoke · agent Chiến lược content · bước 2.7

**Hiện tại:** Chia mỗi silo thành cụm, mỗi cụm một hub và các spoke lấy từ Keyword Map; liệt kê truy vấn con của hub theo Query Fan Out, truy vấn đủ lớn thì đề xuất spoke mới; phân loại bài theo Mô hình SEO; ghi bộ kỹ thuật viết với ngưỡng H2 60–70%, H3 80–90% LSI, Meta Title 55–65, 40–80 LSI; lập bảng phân bổ 4 giai đoạn.

**Bổ sung đề xuất:**

| # | Bổ sung gì | Đặt vào mục nào của skill | Nguồn Google (tên trang + URL) | Giúp agent / giúp SEO thế nào |
|---|---|---|---|---|
| 1 | Điều kiện tách spoke: ngoài 4 điều kiện của Cẩm nang, thêm «bài mới phục vụ một nhu cầu riêng của người đọc và khách có thông tin riêng để viết». Không tách bài cho từng truy vấn fan-out hay từng biến thể. | Cách làm, bước 4; Tiêu chuẩn đầu ra | [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Spam policies, mục scaled content abuse và doorway](https://developers.google.com/search/docs/essentials/spam-policies) | Google nêu thẳng việc tạo trang cho từng truy vấn fan-out là vi phạm. Skill đang dùng Query Fan Out để sinh spoke nên cần chốt chặn này ngay tại đây. |
| 2 | Cột «Nguồn thông tin riêng» cho mỗi bài viết mới: khách có gì để bài này không đại trà (chuyên gia, số liệu, ảnh, case). Bài chưa có nguồn riêng vẫn xếp vào cấu trúc, đánh dấu «cần khách bổ sung». | Cách làm, bước 6; Đầu ra (bảng hub–spoke) | [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) | Biết từ đầu cụm nào khách mạnh thật để xếp trước; Account có danh sách xin tư liệu sớm. |
| 3 | Kiểm «site có trọng tâm»: bài Content Ngành loại 2 («ngoài cụm») và bài theo xu hướng chỉ giữ khi khách có chuyên môn thật về chủ đề đó; ghi lý do giữ cho từng bài. | Cách làm, bước 5; Tiêu chuẩn đầu ra | [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) | Google hỏi site có mục đích chính rõ ràng không và cảnh báo việc viết nhiều chủ đề với hy vọng vài bài lên, viết chủ đề ngách không có chuyên môn chỉ vì traffic. |
| 4 | Với URL trạng thái «đã có» và «tối ưu lại»: lấy truy vấn thật từ Search Console để gán truy vấn con, thay cho suy đoán. | Đầu vào; Cách làm, bước 4 | [Performance report: Common tasks and use cases](https://support.google.com/webmasters/answer/17010961?hl=en) | Truy vấn con của hub dựa trên dữ liệu Google ghi nhận. |
| 5 | Ghi chú về liên kết: mỗi trang quan trọng có ít nhất một link từ trang khác trong site; không có con số link lý tưởng. | Tiêu chuẩn đầu ra (bổ sung cho dòng spoke thuộc hub) | [Link best practices for Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) | Khớp cấu trúc hub–spoke với đúng điều Google yêu cầu về internal link, không hơn. |
| 6 | Bộ kỹ thuật viết: thêm dòng trỏ khối PF (vì người đọc) cạnh dòng trỏ KT; ngưỡng số chỉ ghi sau khi CEO chốt lại ở tiêu chuẩn. | Cách làm, bước 7; Tiêu chuẩn đầu ra | [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) | Chiến lược gửi khách không cam kết những ngưỡng Google nói không nên tập trung. |

**Chỗ đang lệch với Google:**

| Skill / tiêu chuẩn đang ghi | Google hướng dẫn | Nguồn | Rủi ro nếu giữ |
|---|---|---|---|
| Bước 7 và checklist chép ngưỡng: H2 60–70%, H3 80–90% LSI, Meta Title 55–65, 40–80 LSI (L-02, L-03, L-04) | Các ngưỡng này không có trong tài liệu Google. | [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) · [Influencing your title links](https://developers.google.com/search/docs/appearance/title-link) | Ngưỡng đi vào tài liệu chiến lược gửi khách, thành cam kết khó rút. |
| Truy vấn con «đủ lớn, khác intent» thì đề xuất spoke mới | Không lệch nếu bài mới có giá trị riêng; lệch khi dùng để phủ biến thể truy vấn. | [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | Site mọc nhiều bài mỏng cùng chủ đề; Google thường chỉ hiện tối đa hai kết quả của một site ở nhóm đầu ([A guide to Google Search ranking systems](https://developers.google.com/search/docs/appearance/ranking-systems-guide)). |
| Mô hình hub–spoke, silo, phân loại URL SEO, Content Ngành | Google không có hướng dẫn riêng cho việc này. Google chỉ khuyên liên kết tới các trang liên quan trong ngữ cảnh và bảo đảm mỗi trang quan trọng có ít nhất một link nội bộ. | [Link best practices for Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) | Không có. |

**Mức ưu tiên:** Vừa. Cấu trúc không trái Google; việc cần thêm là chốt chặn «không tách bài theo biến thể truy vấn» và cột nguồn thông tin riêng.

---

## content-calendar · agent Chiến lược content · bước 2.7

**Hiện tại:** Lập lịch 6 tháng từ bảng hub–spoke: xếp trọn từng cụm, hub trước spoke, cụm chứa từ khoá cam kết lên đầu, mỗi tháng đúng số bài hợp đồng, không tháng trống, chia đều theo tuần.

**Bổ sung đề xuất:**

| # | Bổ sung gì | Đặt vào mục nào của skill | Nguồn Google (tên trang + URL) | Giúp agent / giúp SEO thế nào |
|---|---|---|---|---|
| 1 | Xếp theo mùa vụ: tra Google Trends cho từ khoá chính của từng cụm; cụm có đỉnh mùa thì đăng trước đỉnh. Ghi căn cứ ở cột Ghi chú. Khoảng cách «trước bao lâu» nguồn chưa quy định: đưa vào «Cần CEO quyết». | Cách làm, bước 6 | [Debugging drops in Google Search traffic, phần Google Trends](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops) · [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) | Google khuyên dùng Trends để nhận ra mùa vụ và chuẩn bị nội dung trước khi nhu cầu lên; thay đổi có thể mất vài tuần tới vài tháng mới thấy. |
| 2 | Cột «Tư liệu khách»: có, chưa có. Trong cùng một cụm, bài đã có tư liệu riêng xếp trước; bài chưa có thì Account xin trước ngày viết. | Cách làm, bước 9; Đầu ra (cột) | [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | Tránh tới tuần viết mới phát hiện bài không có gì riêng, phải viết đại trà cho kịp lịch. |
| 3 | Dòng kiểm cuối bảng: số bài viết mới mỗi tháng so với số bài khách có đủ tư liệu để rà. Chênh lớn thì ghi vào «Cần CEO quyết» (giữ nhịp hợp đồng hay giãn). | Tiêu chuẩn đầu ra; Đầu ra | [Spam policies, mục scaled content abuse](https://developers.google.com/search/docs/essentials/spam-policies) · [Guidance on using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content) | Lịch hiện chạy theo số bài hợp đồng. Google không cấm đăng nhiều, nhưng nhiều trang do AI tạo mà không thêm giá trị là vi phạm. CEO cần thấy rủi ro này bằng số. |
| 4 | Thêm vào lịch các mốc xem lại bài đã đăng (cập nhật hoặc gỡ nội dung lỗi thời), nối với bước C.1. | Cách làm, bước 8 | [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) | Google khuyên giữ nội dung cập nhật, bỏ nội dung không còn phù hợp. |

**Chỗ đang lệch với Google:**

| Skill / tiêu chuẩn đang ghi | Google hướng dẫn | Nguồn | Rủi ro nếu giữ |
|---|---|---|---|
| «Mỗi tháng đúng số bài theo hợp đồng, không dồn, không để tháng trống» | Google không có hướng dẫn riêng về tần suất đăng. Google cảnh báo việc sản xuất nhiều nội dung để mong vài bài lên, và nói thêm nội dung để site trông «mới» không giúp thứ hạng. | [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) | Áp lực đủ số bài mỗi tháng là nguyên nhân gốc của bài đại trà. Đây là điều khoản hợp đồng, thuộc CEO quyết. |
| Xếp trọn cụm, hub trước spoke, mốc 6–8 tuần, 4 tuần dữ liệu GSC | Google không có hướng dẫn riêng cho việc này. | — | Không có. |

**Mức ưu tiên:** Thấp. Skill này xếp lịch, ít chạm vào thứ Google hướng dẫn; hai bổ sung đáng làm là mùa vụ và cột tư liệu khách.

---

## gui-duyet-content · agent Chăm sóc khách hàng · bước A.5

**Hiện tại:** Soạn tin gửi lô bài đã qua QC 2 lớp cho khách, hạn phản hồi 3 ngày theo hợp đồng, ghi sổ lịch sử, phân loại Duyệt hoặc Yêu cầu sửa, xử lý quá hạn theo điều khoản «mặc định duyệt». Skill chưa có dòng Tham khảo.

**Bổ sung đề xuất:**

| # | Bổ sung gì | Đặt vào mục nào của skill | Nguồn Google (tên trang + URL) | Giúp agent / giúp SEO thế nào |
|---|---|---|---|---|
| 1 | Tin gửi khách nêu rõ ba việc cần khách làm với mỗi bài: xác nhận thông tin đúng (số liệu, quy trình, tên sản phẩm); điền các chỗ `[CẦN KHÁCH BỔ SUNG]`; thêm kinh nghiệm, ví dụ thật nếu có. | Cách làm, bước 2 | [Guidance on using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content) · [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) | Khách là người thật duy nhất có chuyên môn trong chuỗi A.2 → A.6. Google yêu cầu rà và kiểm chứng nội dung AI; câu hỏi tự đánh giá có mục «nội dung do chuyên gia viết hoặc rà». |
| 2 | Bảng «Duyệt lô» thêm cột «Người rà phía khách» (tên, chức danh) và cột «Chỗ cần bổ sung còn mở». Tên người rà dùng làm dữ liệu «người rà chuyên môn» khi đăng nếu khách đồng ý. | Đầu ra; Tiêu chuẩn đầu ra | [Creating helpful content, phần «Who»](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [Search Quality Rater Guidelines, mục 2.5.2](https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf) | Có căn cứ thật cho dòng tác giả, người rà trên bài; không phải dựng. |
| 3 | Bài còn `[CẦN KHÁCH BỔ SUNG]` mà khách duyệt hoặc mặc định duyệt: không tự điền, không tự xoá; ghi vào «Cần CEO quyết» kèm phương án (đăng bản đã bỏ câu thiếu căn cứ, hoặc chờ). | Cách làm, bước 6–7 | [Guidance on using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content) | «Mặc định duyệt» theo hợp đồng không biến thông tin chưa kiểm thành thông tin đúng. Hợp LUAT-DUYET: agent chọn phương án, làm tiếp. |
| 4 | Bài có cờ YMYL: tin gửi đề nghị khách chỉ định người có chuyên môn rà; quá hạn thì nêu riêng ở «Cần CEO quyết». | Cách làm, bước 2 và bước 7 | [Creating helpful content, phần E-E-A-T](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [Search Quality Rater Guidelines, mục 3.4.1](https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf) | Nhóm chủ đề này Google đòi độ chính xác cao nhất. |
| 5 | Hỏi khách một lần mỗi dự án: có ghi chú «bài có AI hỗ trợ» trên trang hay không, ai đứng tên tác giả. Ghi câu trả lời vào sổ lịch sử khách. | Cách làm, bước 2 (lô đầu tiên) | [Google Search's guidance about AI-generated content (blog 02/2023)](https://developers.google.com/search/blog/2023/02/google-search-and-ai-content) | Google khuyên nêu cách tạo nội dung ở chỗ người đọc có thể thắc mắc và đặt byline chính xác; đây là quyết định của khách và CEO. |
| 6 | Sửa ví dụ ở bước 8: yêu cầu của khách làm bài đúng hơn, tự nhiên hơn (kể cả bớt từ khoá lặp) thì làm theo; chỉ đưa vào «Cần CEO quyết» khi yêu cầu làm bài sai sự thật hoặc phóng đại. | Cách làm, bước 8 | [Spam policies, mục keyword stuffing](https://developers.google.com/search/docs/essentials/spam-policies) · [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) | Hiện bước 8 coi mọi yêu cầu trái tiêu chuẩn viết bài là điểm cần quyết; nhiều yêu cầu của khách lại đúng ý Google hơn tiêu chuẩn. |

**Chỗ đang lệch với Google:** Không có. Google không có hướng dẫn riêng cho việc gửi khách duyệt, SLA hay «mặc định duyệt».

**Mức ưu tiên:** Vừa. Skill không lệch, nhưng đây là điểm duy nhất trong chuỗi có người thật có chuyên môn đọc bài; dùng đúng thì giải được yêu cầu «kinh nghiệm thật, có người rà» của Google mà không thêm bước.

---

## Tiêu chuẩn dùng chung cần sửa

Hai tệp `tieu-chuan/ky-thuat-viet-bai.md` và `tieu-chuan/html-ngu-nghia-bo-cuc-blog.md` là thước chung của brief, viết bài và QC. Sửa ở đây thì 6 skill đổi theo. Mọi thay đổi ngưỡng cần CEO quyết vì ngưỡng lấy từ Quy trình v6.2.

### A. `tieu-chuan/ky-thuat-viet-bai.md` — các chỗ lệch

| Mã | Tiêu chuẩn đang ghi | Google hướng dẫn | Nguồn | Rủi ro nếu giữ | Đề xuất |
|---|---|---|---|---|---|
| L-01 | KT-06a: mật độ từ khoá chính dưới 3%, công thức tạm tính số lần ÷ tổng số từ | Google không có ngưỡng mật độ. Nhồi từ khoá là lặp tới mức câu không tự nhiên; Google ví dụ người tìm không muốn trang lặp một từ hàng trăm lần. | [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies) · [How results are automatically generated](https://www.google.com/search/howsearchworks/how-search-works/ranking-results/) | Trần 3% quá rộng nên không chặn được nhồi từ; lại cho cảm giác «đạt là an toàn». | Bỏ phép tính phần trăm khỏi điều kiện đạt. Thay bằng PF-08 (đọc và bắt chỗ lặp gượng). |
| L-02 | KT-06b, c: 40–80 LSI mỗi bài, mỗi LSI đủ số lần tối thiểu | Tài liệu Search Central không có khái niệm «LSI keyword» (tìm trên developers.google.com không ra trang nào nhắc tới). Google nói hệ thống hiểu từ đồng nghĩa và khái niệm liên quan, không cần phủ mọi biến thể hay viết theo cách riêng. | [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) · [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [A guide to Google Search ranking systems](https://developers.google.com/search/docs/appearance/ranking-systems-guide) | Chi phí dựng, gán, đếm 40–80 cụm cho mỗi bài ở ba bước (2.5, A.2, A.4); văn lặp; bài tốt bị trả. | Đổi bộ LSI thành «danh sách ý và thực thể con cần đề cập»: chấm có đề cập hay không, bỏ số lần tối thiểu và bỏ sàn 40. |
| L-03 | KT-05b, c: 60–70% H2 chứa từ khoá chính hoặc phụ, 80–90% H3 chứa LSI | Google không có hướng dẫn riêng về tỉ lệ. Google nói không có số heading lý tưởng, không phụ thuộc thứ tự heading; từ khoá xuất hiện ở heading và thân bài là một tín hiệu liên quan; riêng với title, Google nói không có lý do để lặp cùng từ nhiều lần. | [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) · [How results are automatically generated](https://www.google.com/search/howsearchworks/how-search-works/ranking-results/) · [Influencing your title links](https://developers.google.com/search/docs/appearance/title-link) | Heading gượng; tiêu chuẩn đã phải có ghi chú riêng cho ca «4 H2 không rơi đúng dải», tức thước tự mâu thuẫn. | Giữ KT-05a (một H1 chứa chủ đề chính). Thay b, c bằng «mỗi heading mô tả đúng phần bên dưới bằng từ người tìm dùng» (đã có ở H-05). |
| L-04 | KT-02: Meta Title 55–65 ký tự, từ khoá ở đầu, có «yếu tố thu hút (số, năm, tính từ)» | Không giới hạn độ dài thẻ title; bị cắt theo bề rộng thiết bị. Nên mô tả đúng, ngắn gọn, riêng từng trang, không lặp từ, thương hiệu ngắn gọn. Năm cũ trong title là lý do Google viết lại. Tiêu đề phóng đại là bằng chứng chất lượng thấp. | [Influencing your title links](https://developers.google.com/search/docs/appearance/title-link) · [Search Quality Rater Guidelines, mục 5.2](https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf) | Chấm ký tự thay cho chấm nội dung; «yếu tố thu hút» đẩy về phía giật tít; năm trong title thành nợ cập nhật. | Điều kiện đạt theo 5 ý của Google. Số ký tự chỉ ghi là «mốc tham khảo để không bị cắt», không phải lỗi. Bỏ «năm» khỏi danh sách yếu tố thu hút. |
| L-05 | KT-03: Meta Description 150–160 ký tự, chứa từ khoá chính 1–2 lần | Không giới hạn độ dài; snippet chủ yếu lấy từ nội dung trang, Google chỉ dùng meta description khi nó mô tả trang đúng hơn. Nên riêng từng trang, có thông tin cụ thể, không là chuỗi từ khoá. | [Control your snippets in search results](https://developers.google.com/search/docs/appearance/snippet) | Như L-04. | Điều kiện đạt: riêng, tóm tắt đúng, có ít nhất một thông tin cụ thể. Số ký tự là mốc tham khảo. |
| L-06 | KT-09b: external link «mang `rel="nofollow"`» | Nofollow chỉ khi không tin nguồn, không dùng cho mọi link ngoài; link thường tới nguồn dẫn chứng không cần thuộc tính `rel`; link trả tiền dùng `sponsored`. | [Link best practices for Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) · [Qualify your outbound links to Google](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links) | Đi ngược hướng dẫn. Bài dẫn nguồn uy tín rồi tự đánh dấu là không tin nguồn đó. | Sửa thành: nguồn uy tín để link thường; nofollow cho nguồn không tin; sponsored cho link trả tiền. Đây là chỗ lệch rõ nhất, nên sửa trước. |
| L-07 | KT-10: tỉ lệ trùng lặp không quá 20% theo công cụ | Google không có ngưỡng phần trăm. Chép rồi sửa nhẹ, thay từ đồng nghĩa vẫn là scraping; gần như toàn bài là diễn đạt lại nguồn khác, ít công, ít giá trị thêm thì xếp mức thấp nhất, kể cả có ghi nguồn. | [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies) · [Search Quality Rater Guidelines, mục 4.6.6](https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf) | Qua công cụ bị hiểu là «nội dung gốc». Với bài AI viết, tỉ lệ trùng chữ luôn thấp nên dòng này gần như không lọc được gì. | Giữ làm phép kiểm phụ. Thêm PF-01 làm dòng chính về tính gốc. |
| L-08 | KT-12: URL 4–7 từ, chứa từ khoá chính, không dấu | Dùng từ dễ đọc theo ngôn ngữ người dùng, nối bằng gạch ngang; không có số từ; từ khoá trong URL gần như không ảnh hưởng thứ hạng. | [URL structure best practices](https://developers.google.com/search/docs/crawling-indexing/url-structure) · [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) | Thấp. | Giữ làm quy ước nội bộ; ghi rõ không phải yêu cầu của Google. |
| L-09 | KT-07: tên tệp «chứa từ khoá»; AI-04: tên tệp và alt «chứa thực thể» | Tên tệp ngắn, mô tả đúng ảnh; alt hữu ích, đủ thông tin, hợp ngữ cảnh trang; không nhồi từ khoá vào alt vì có thể bị coi là spam. | [Google image SEO best practices](https://developers.google.com/search/docs/appearance/google-images) | Mọi ảnh cùng mang một cụm từ khoá trong tên tệp và alt. | Bỏ «chứa từ khoá», «chứa thực thể»; giữ «mô tả đúng nội dung ảnh» (KT-07 đã có vế này). |
| L-10 | KT-04, KT-08: từ khoá in đậm hoặc in nghiêng | Google không có hướng dẫn riêng cho việc này. | — | Thấp; in đậm nhiều làm khó đọc. | Giữ theo brief, ghi là quy ước trình bày. |
| L-11 | Độ dài bài, số chữ mỗi H2 theo brief (brief lấy theo bài top SERP) | Không có số chữ ưu tiên, không có độ dài trang lý tưởng; viết theo số chữ là dấu hiệu nội dung cho máy tìm kiếm. | [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) · [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | Độn chữ. | Số từ trong brief là ước lượng phạm vi, không là dòng chấm. |
| L-12 | Phần B «7 phương pháp viết cho AI» | Xem bảng B bên dưới. | [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) | Chấm thứ Google nói không cần, sót thứ Google nói cần nhất. | Đổi tên phần B, giữ các dòng hợp Google, thêm khối PF. |

### B. «7 phương pháp viết cho AI» so với hướng dẫn của Google về tính năng AI

Google nêu: không có yêu cầu bổ sung hay tối ưu đặc biệt nào để xuất hiện ở AI Overviews và AI Mode; trang chỉ cần được lập chỉ mục và đủ điều kiện hiển thị snippet. Việc ảnh hưởng nhiều nhất là nội dung không đại trà.

| Dòng | Cẩm nang và tiêu chuẩn đang ghi | Google hướng dẫn | Kết luận |
|---|---|---|---|
| AI-01 Chunk | Chia đoạn «nguyên tử» để AI lấy cả đoạn; mở đoạn bằng tên thực thể | Không cần chia nội dung thành mẩu nhỏ để AI hiểu. | Lệch về lý do. Giữ «mỗi đoạn một ý rõ» như quy tắc dễ đọc; bỏ «mở mọi đoạn bằng tên thực thể». |
| AI-02 Định dạng trích xuất | Bảng, danh sách, FAQ kèm schema FAQ vì «AI thích đọc» | Trình bày rõ bằng heading, phần mục là tốt cho người đọc. Không cần markup hay schema đặc biệt; kết quả FAQ đã ngừng hiển thị từ 07/05/2026. Không thể đánh dấu trang để lên featured snippet. | Giữ định dạng theo nội dung. Bỏ kỳ vọng về schema FAQ. Nguồn thêm: [Featured snippets and your website](https://developers.google.com/search/docs/appearance/featured-snippets) · [Latest documentation updates](https://developers.google.com/search/updates). |
| AI-03 Nêu rõ nguồn | Số liệu, khẳng định có nguồn cạnh bên | Khớp: Google hỏi nội dung có nguồn rõ, có bằng chứng chuyên môn, có lỗi sự thật không. | Giữ. Đây là dòng hợp Google nhất của phần B. |
| AI-04 Thực thể trên media | Tên tệp, alt chứa thực thể; video có transcript | Alt mô tả đúng, không nhồi; trang video của Google không nhắc transcript. Nên có ảnh, video chất lượng hỗ trợ cho chữ. | Sửa theo L-09. Transcript là tuỳ chọn. |
| AI-05 Nội dung ngữ nghĩa | H1 thực thể chính, H2 và H3 thực thể con, nhắc thực thể con dưới mỗi heading | Google không có hướng dẫn riêng cho việc này. Google nói không cần viết theo cách riêng cho tìm kiếm AI. | Giữ ở mức «heading đúng chủ đề»; bỏ yêu cầu nhắc thực thể dưới mỗi heading. |
| AI-06 Định lượng hoá | Thay cụm mơ hồ bằng số có nguồn | Khớp với yêu cầu chính xác, kiểm chứng được. | Giữ, kèm điều kiện đang có: chỉ dùng số thật. |
| AI-07 Biểu đồ tri thức nội bộ | Internal link giữa các trang liên quan, nối bằng schema | Internal link giúp Google tìm trang: khớp. Structured data phải khớp nội dung hiển thị; không có schema riêng cho AI. | Giữ phần internal link. |
| Thiếu | Không có dòng nào về nội dung không đại trà, kinh nghiệm trực tiếp | Đây là khuyến nghị số một của Google cho tính năng AI. | Thêm PF-01, PF-02. |
| Thiếu | Không nhắc tới tệp llms.txt trong hai tệp tiêu chuẩn | Google Search không dùng llms.txt; có hay không đều không ảnh hưởng. | Không cần thêm; ghi chú để agent không đề xuất như việc SEO. |

### C. Khối mới đề xuất thêm vào `ky-thuat-viet-bai.md`: «Vì người đọc» (PF)

Mỗi dòng chấm Đạt, Không đạt hoặc Không áp dụng như các dòng khác. Dòng nào quyết định bài đạt: CEO quyết; phương án tạm của agent là PF-02 và PF-03 luôn là lỗi phải sửa.

| Mã | Điều kiện | Nguồn Google |
|---|---|---|
| PF-01 Giá trị riêng | Bài có thông tin gốc lấy từ tài liệu khách (kinh nghiệm làm thật, số liệu nội bộ, ảnh hoặc quy trình thật, case, nhận định chuyên gia), ghi rõ nằm dưới heading nào. | [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) |
| PF-02 Kinh nghiệm không dựng | Mọi câu thể hiện kinh nghiệm trực tiếp đều có căn cứ trong tài liệu khách; không có tác giả, chuyên gia, đánh giá bịa. | [Creating helpful content, phần «Who»](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [Search Quality Rater Guidelines, mục 3.4](https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf) |
| PF-03 Đúng sự thật | Mọi khẳng định kiểm chứng được (trong bài, title, meta description, alt) đã đối chiếu với nguồn; không có lỗi sự thật dễ kiểm. | [Guidance on using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content) |
| PF-04 Xong việc | Bài trả lời trọn câu «người đọc cần làm được gì» ghi trong brief; người đọc không phải tìm lại để có câu trả lời chính. | [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) |
| PF-05 Tiêu đề đúng | Title và H1 mô tả đúng nội dung, không phóng đại, không hứa điều bài không có. | [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [Influencing your title links](https://developers.google.com/search/docs/appearance/title-link) |
| PF-06 Không độn | Phần hữu ích nhất nằm đầu mỗi phần; không có đoạn viết cho đủ chữ. | [Search Quality Rater Guidelines, mục 5.2.2](https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf) |
| PF-07 Ai viết | Bài có tên tác giả thật; bài có cờ YMYL có tên người rà chuyên môn. | [Creating helpful content, phần «Who»](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) |
| PF-08 Lặp tự nhiên | Không chỗ nào trong title, heading, thân bài, alt, anchor lặp từ khoá làm câu gượng. Dòng này đứng trên mọi chỉ tiêu số lần. | [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies) |
| PF-09 Theo lô | Các bài trong một lô không dùng chung khuôn câu, khuôn đoạn chỉ đổi từ khoá. Chấm một lần mỗi lô. | [Spam policies, mục scaled content abuse](https://developers.google.com/search/docs/essentials/spam-policies) · [Search Quality Rater Guidelines, mục 4.6.5](https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf) |

Lưu ý khi dùng khối PF: Google nói E-E-A-T không phải một yếu tố xếp hạng cụ thể, và hướng dẫn người chấm chất lượng không dùng trực tiếp để xếp hạng ([Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)). Khối PF là thước chất lượng, không phải danh sách «làm đủ thì lên hạng»; agent không ghi lời hứa thứ hạng dựa trên khối này.

### D. `tieu-chuan/html-ngu-nghia-bo-cuc-blog.md`

| Mã | Tiêu chuẩn đang ghi | Google hướng dẫn | Nguồn | Đề xuất |
|---|---|---|---|---|
| L-13a | H-02 thứ bậc heading đúng; cả tệp lấy nguồn từ Cẩm nang «HTML ngữ nghĩa, technical cho AI» | Thứ tự heading giúp trình đọc màn hình, Google không phụ thuộc vào nó. HTML ngữ nghĩa là khuyến nghị, không bắt buộc; Google hiểu được HTML chưa hoàn hảo. | [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) · [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | Giữ các dòng H; sửa phần lý do thành «cho người đọc và khả năng truy cập». Không cần đổi cách chấm. |
| L-13b | H-12 chỉ cấm anchor «bấm vào đây», «tại đây» | Anchor mô tả, ngắn gọn, liên quan cả hai trang; không quá dài; không nhồi từ khoá; link phải là `<a href>`; ảnh làm link cần alt. | [Link best practices for Google](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) | Mở rộng H-12 theo đủ các ý này. |
| L-13c | B-03 «ngày cập nhật hiển thị gần tiêu đề» | Ngày hiển thị có nhãn (Đăng, Cập nhật), khớp `datePublished`, `dateModified`; không dùng ngày tương lai. | [Influencing your byline dates](https://developers.google.com/search/docs/appearance/publication-dates) | Thêm nhãn và điều kiện khớp markup. |
| L-13d | B-06 thanh tác giả đủ ảnh, tên, mô tả, link | Khớp phần «Who». Markup tác giả: kiểu `Person` hoặc `Organization`, `author.name` chỉ có tên, có `url`. Hồ sơ tác giả bịa là lừa dối. | [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [Article structured data](https://developers.google.com/search/docs/appearance/structured-data/article) | Thêm câu «tác giả là người thật hoặc tổ chức thật»; trỏ bước 5.1 cho phần markup. |
| L-13e | Chưa có dòng về ảnh trong mã | Ảnh dùng `<img src>`, không dùng ảnh nền CSS; định dạng BMP, GIF, JPEG, PNG, WebP, SVG, AVIF; ảnh gần đoạn liên quan. | [Google image SEO best practices](https://developers.google.com/search/docs/appearance/google-images) | Thêm một dòng [Bài]. |
| L-13f | Chưa có dòng về nội dung chính và thứ che nội dung | Nội dung chính dễ phân biệt; quảng cáo, popup không che nội dung. | [Understanding page experience](https://developers.google.com/search/docs/appearance/page-experience) | Thêm một dòng [Trang]. |
| L-13g | B-07 chia sẻ mạng xã hội; B-08 hai cột; B-09 sidebar 5 bài; B-04 mục lục sau sapo | Google không có hướng dẫn riêng cho việc này. | — | Giữ làm quy ước giao diện; ghi rõ không phải yêu cầu của Google. |

### E. Chỗ lệch nằm ở Cẩm nang mà skill audit trỏ tới

| Mã | Cẩm nang đang ghi | Google hướng dẫn | Nguồn |
|---|---|---|---|
| L-14 | Time on page dưới 20 giây, bounce rate «cực cao» là chỉ số hành vi xấu, dùng để chọn bài audit | Các trang đã mở không nêu time on page, bounce rate, dwell time là tín hiệu xếp hạng. Trang cách hoạt động của Search chỉ nói Google dùng dữ liệu tương tác tổng hợp, ẩn danh để đánh giá kết quả có liên quan với truy vấn không; đó là dữ liệu của Google Search, không phải số GA4 của site. | [How results are automatically generated](https://www.google.com/search/howsearchworks/how-search-works/ranking-results/) · [Using Search Console and Google Analytics data for SEO](https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console) · [Understanding page experience](https://developers.google.com/search/docs/appearance/page-experience) |
| L-15 | Cập nhật ngày publish thành hiện tại; viết thêm 300–500 từ; 2–3 backlink mỗi bài; title dưới 60 ký tự; alt chứa từ khoá | Xem các dòng tương ứng ở skill `ke-hoach-toi-uu-lai`. | [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies) |

### F. Viết bài bằng AI hàng loạt: vị trí của bộ skill so với Google

- Google không cấm nội dung do AI tạo; nội dung được xét theo chất lượng, không theo cách tạo ra ([blog 02/2023](https://developers.google.com/search/blog/2023/02/google-search-and-ai-content), [Guidance on using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)).
- Vi phạm xảy ra khi tạo nhiều trang mà không thêm giá trị cho người dùng, bất kể tạo bằng cách nào ([Spam policies](https://developers.google.com/search/docs/essentials/spam-policies)). Hướng dẫn người chấm bản 11/09/2025 xếp mức thấp nhất cho trang mà gần như toàn bộ nội dung chính là sao chép, diễn đạt lại hoặc do AI tạo với ít công sức, ít tính gốc, ít giá trị thêm.
- Chuỗi hiện tại (brief gom heading top 10 → AI viết → AI chấm theo phép đếm → khách có 3 ngày, quá hạn mặc định duyệt) chưa có điểm nào bắt buộc thông tin gốc hay người thật kiểm sự thật. Ba bổ sung giải việc này mà không thêm cổng: mục «Giá trị riêng» ở brief, khối PF ở tiêu chuẩn, và ba việc nhờ khách làm ở A.5.

---

## Trang Google đã mở

Mở bằng WebFetch ngày 11/11/2026, trừ khi ghi khác.

**Search Central: nền tảng và chính sách**
1. Creating helpful, reliable, people-first content — https://developers.google.com/search/docs/fundamentals/creating-helpful-content
2. Google Search's guidance on using generative AI content on your website — https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
3. Optimizing your website for generative AI features on Google Search (hướng dẫn mới 15/05/2026) — https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
4. Guidance on third-party SEO tools, services, and advice — https://developers.google.com/search/docs/fundamentals/third-party-seo
5. SEO Starter Guide — https://developers.google.com/search/docs/fundamentals/seo-starter-guide
6. In-depth guide to how Google Search works — https://developers.google.com/search/docs/fundamentals/how-search-works
7. Google Search Essentials — https://developers.google.com/search/docs/essentials
8. Spam policies for Google web search — https://developers.google.com/search/docs/essentials/spam-policies

**Search Central: hiển thị trên kết quả**
9. Influencing your title links in search results — https://developers.google.com/search/docs/appearance/title-link
10. Control your snippets in search results — https://developers.google.com/search/docs/appearance/snippet
11. Featured snippets and your website — https://developers.google.com/search/docs/appearance/featured-snippets
12. Google image SEO best practices — https://developers.google.com/search/docs/appearance/google-images
13. Video SEO best practices — https://developers.google.com/search/docs/appearance/video
14. AI features and your website — https://developers.google.com/search/docs/appearance/ai-features
15. Article structured data — https://developers.google.com/search/docs/appearance/structured-data/article
16. Influencing your byline dates in Google Search — https://developers.google.com/search/docs/appearance/publication-dates
17. Understanding page experience in Google Search results — https://developers.google.com/search/docs/appearance/page-experience
18. Google Search's core updates and your website — https://developers.google.com/search/docs/appearance/core-updates
19. A guide to Google Search ranking systems — https://developers.google.com/search/docs/appearance/ranking-systems-guide

**Search Central: thu thập, liên kết, URL**
20. Link best practices for Google — https://developers.google.com/search/docs/crawling-indexing/links-crawlable
21. Qualify your outbound links to Google — https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links
22. URL structure best practices for Google Search — https://developers.google.com/search/docs/crawling-indexing/url-structure

**Search Central: theo dõi và chẩn đoán**
23. Debugging drops in Google Search traffic — https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops
24. Using Search Console and Google Analytics data for SEO — https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console
25. Latest documentation updates (nhật ký thay đổi tài liệu; chỉ đọc được 100.000 ký tự đầu, gồm toàn bộ năm 2026) — https://developers.google.com/search/updates

**Trợ giúp Search Console**
26. Performance report (Search results): Overview and basic setup — https://support.google.com/webmasters/answer/7576553
27. Performance report (Search results): Common tasks and use cases — https://support.google.com/webmasters/answer/17010961?hl=en
28. Generative AI performance report (Search) — https://support.google.com/webmasters/answer/16984139?hl=en
29. Data anomalies in Search Console — https://support.google.com/webmasters/answer/6211453

**Blog Search Central và trang Google khác**
30. Google Search's guidance about AI-generated content (08/02/2023) — https://developers.google.com/search/blog/2023/02/google-search-and-ai-content
31. Top ways to ensure your content performs well in Google's AI experiences on Search (21/05/2025) — https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search
32. Announcing web multimodal Search performance reporting in Search Console (24/09/2026) — https://developers.google.com/search/blog/2026/09/web-multimodal-in-sc
33. How results are automatically generated (How Search Works) — https://www.google.com/search/howsearchworks/how-search-works/ranking-results/
34. Search Quality Rater Guidelines, bản 11/09/2025, 182 trang — https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf (chuyển hướng tới static.googleusercontent.com). WebFetch không đọc được PDF; đã tải tệp về và trích chữ để đọc các mục 2.5.2, 3.4, 4.6.5, 4.6.6, 5.2.2 và đoạn về tiêu đề trang.

**Chưa kiểm được trên trang Google**
- Tài liệu FAQ structured data (https://developers.google.com/search/docs/appearance/structured-data/faqpage): địa chỉ này không còn trả về trang tài liệu mà trả về trang nhật ký thay đổi. Thông tin «kết quả FAQ ngừng hiển thị từ 07/05/2026, tài liệu gỡ ngày 15/06/2026» lấy từ trang 25 và trang 29.
- Phát biểu chính thức của Google về «LSI keyword»: tìm trong developers.google.com và support.google.com không ra trang nào nhắc tới khái niệm này. Kết luận trong báo cáo chỉ là «tài liệu Google không có khái niệm này», không phải «Google đã bác bỏ».
- Time on page, bounce rate: không trang nào đã mở nói đây là tín hiệu xếp hạng, cũng không trang nào nói rõ là không dùng. Báo cáo chỉ ghi đúng mức đó.
- Chưa mở: Search Status Dashboard, trang trợ giúp «Search generative AI control» (https://support.google.com/webmasters/answer/16908024), trang trợ giúp về lọc và so sánh nâng cao của báo cáo Hiệu suất, Google Trends. Các chỗ nhắc tới chúng trong báo cáo dựa trên trang 3, 18, 23 và 27.
- Ví dụ «từ vị trí 2 xuống 4», «từ 4 xuống 29» lấy từ trang 18 và 23; Google không đặt ngưỡng số cho tụt nhỏ, tụt lớn.
