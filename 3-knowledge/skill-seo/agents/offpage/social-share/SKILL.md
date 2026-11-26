---
name: social-share
description: Lập kế hoạch chia sẻ các bài vừa đăng lên kênh social và cộng đồng (thêm Reddit), soạn bản không link và bản có link cho từng bài theo quy tắc từng nền tảng; Team SEO đăng bằng tài khoản chính danh của MSC sau khi Leader SEO duyệt. Dùng sau mỗi lô bài của luồng Bài SEO website đã lên trang.
---

# Chia sẻ bài lên Social

**Agent MSC:** Offpage · **Luồng:** sau mỗi lô bài của 05 · Bài SEO website (giao lẻ qua MSC Workflow) · **Người duyệt:** Leader SEO · **Gốc:** SEODO 09-offpage/social-share · **Nguồn:** Bảng «Các con Agent», dòng «Chia sẻ bài lên Social (Reddit…)» · Checklist offpage, mục «VI. Share social»
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Tham khảo:** [Content Policy (Reddit)](https://www.redditinc.com/policies/content-policy) · [Reddit Help Center](https://support.reddithelp.com) · [Chính sách spam của Google Search](https://developers.google.com/search/docs/essentials/spam-policies)

## Khi nào dùng

- Sau mỗi lô bài của luồng 05 Bài SEO website đã lên trang (skill `dang-bai-website`) và URL đang mở được.
- Không dùng cho Social cho Page SEO, 100 social mỗi URL: skill `social-page-seo`. Hồ sơ social của thương hiệu, bác sĩ: `brand-social`, `author-social`.

## Đầu vào

- Danh sách bài vừa đăng của luồng 05: URL, tiêu đề, từ khoá chính; nhóm từ khoá theo Keyword Map.
- Danh sách kênh của MSC: các Brand Social cho đăng bài (sổ của `brand-social`), thêm Reddit.
- Trang quy tắc của từng nền tảng và từng cộng đồng định đăng.
- Tên brand và hashtag lĩnh vực; Compass: giọng thương hiệu, Luật không làm, Bộ số chính thức.
- Sổ share theo mẫu đính kèm `../../../bieu-mau/1vAYShvabt.csv`.
- Checklist offpage, mục «VI. Share social», theo mẫu đính kèm `../../../bieu-mau/1Zjuh3sLg7-22460889.csv`.
- Số traffic giới thiệu ở Nexus.
- Tệp định mức: `../../../tieu-chuan/dinh-muc-offpage.md` mục 5, 12.

Thiếu đầu vào nào thì làm phần làm được, ghi «chưa có» cho phần thiếu, nêu rõ thiếu gì và ai cấp: danh sách bài từ luồng 05, sổ kênh từ agent Entity. Chưa có bài nào đã đăng thì dừng. Không đoán quy tắc cộng đồng khi chưa đọc trang quy tắc.

## Cách làm

1. Đọc Compass › Luật không làm và Bộ số chính thức trước khi viết; nội dung y tế, giá, số liệu không có ở đó hoặc ở Knowledge thì ghi «[cần MSC xác nhận: …]», không tự viết.
2. Lấy các bài của lô có URL mở được. Bài chưa lên trang để lại lô sau.
3. Chọn kênh cho từng bài. Đọc trang quy tắc của từng nền tảng và từng cộng đồng (ví dụ từng subreddit) trước khi lập kế hoạch; ghi link trang quy tắc và ba điểm: có cho đăng link không, giới hạn tự quảng bá, điều kiện tài khoản. Cộng đồng cấm link quảng bá hoặc cấm quảng cáo dịch vụ y tế thì loại, vì bài sẽ bị xoá và tài khoản bị khoá. Tiêu chí chính để chọn kênh là có người đọc đúng lĩnh vực.
4. Lập kế hoạch share: mỗi dòng một bài, một kênh, ngày dự kiến. Nhịp đăng: nguồn chưa quy định; agent chọn nhịp thưa, ghi lý do, đưa vào «Cần Leader SEO quyết».
5. Soạn hai bản nội dung cho mỗi bài theo biểu mẫu: bản không link và bản có link. Theo checklist mục VI: tối thiểu 300 ký tự, có từ khoá chính; 3–4 hashtag gồm 1 từ khoá chính, 1 brand, 2 lĩnh vực; mô tả mỗi kênh khác nhau; nền tảng có DR > 30, số lấy từ công cụ (DR là chỉ số bên thứ ba, Google không có hướng dẫn riêng). Quy tắc nền tảng khác checklist thì theo nền tảng, ghi lý do.
6. Viết để người trong cộng đồng thấy có ích khi chưa bấm link; link là nguồn đọc thêm.
7. Không spam: không đăng dồn, không đăng lặp một link ở nhiều cộng đồng trong thời gian ngắn, vì Google cảnh báo quảng bá quá mức có thể bị coi là thao túng kết quả tìm kiếm. Không tài khoản giả: không lập tài khoản để tự bình luận hay bình chọn. Nêu quan hệ với thương hiệu khi cộng đồng yêu cầu.
8. Nộp kế hoạch và nội dung. Đăng là việc Team SEO làm sau khi Leader SEO duyệt, bằng tài khoản chính danh của MSC Leader SEO chỉ định; agent không tự đăng.
9. Sau khi đăng: ghi link bài đã đăng và ngày đăng; kiểm bài còn sống và index (mốc của checklist: trên 50% URL bài share được index); ghi traffic giới thiệu từ từng kênh (Nexus), số phản hồi, bình luận. Index ghi theo mục 12 tệp định mức; tỉ lệ đo được ghi so với mốc, chưa đạt thì ghi rõ «chưa đạt». Cảnh báo ghi kèm, không đổi kết luận: index trang của nền tảng khác không do đội kiểm soát, nền tảng có thể noindex bài của thành viên mới. Bài bị xoá thì ghi lý do, loại cộng đồng đó ở lô sau.

## Tiêu chuẩn đầu ra

- [ ] Mỗi bài trong kế hoạch có URL đang mở được và có trong danh sách bài đã đăng.
- [ ] Mỗi kênh, mỗi cộng đồng có link trang quy tắc và ba điểm đã đọc; không cộng đồng nào cấm link quảng bá.
- [ ] Mỗi bài có đủ bản không link và bản có link.
- [ ] Nội dung tối thiểu 300 ký tự, có từ khoá chính, 3–4 hashtag đúng cơ cấu; chỗ theo quy tắc nền tảng có ghi lý do.
- [ ] Không nội dung y tế, giá, số liệu nào ngoài Compass và Knowledge.
- [ ] Không hai kênh nào dùng cùng một đoạn nội dung.
- [ ] Không có tài khoản giả, không có kế hoạch tự bình luận hay bình chọn.
- [ ] Nhịp đăng có lý do và nằm trong «Cần Leader SEO quyết».
- [ ] Sau khi đăng: mỗi dòng có link bài đã đăng, ngày đăng, trạng thái còn sống, index (thấy hoặc không thấy qua site:, ngày kiểm), traffic giới thiệu, số phản hồi; tỉ lệ index của lô ghi so với mốc trên 50%.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Kết quả bước trên MSC Workflow, sổ «Share social: <lô bài>» trên Google Sheets, đúng cột biểu mẫu: STT · Nhóm Từ Khóa · Link thực thi · Nội dung đăng bài không link · Nội dung đăng bài có link. «Link thực thi» là URL bài trên website MSC. Cột bổ sung, cần Leader SEO xác nhận: Kênh · Link trang quy tắc · Ngày dự kiến · Link bài đã đăng · Ngày đăng · Còn sống · Index · Traffic giới thiệu · Phản hồi, bình luận.

Nộp Leader SEO.

Bước kế tiếp: Leader SEO duyệt thì Team SEO đăng theo kế hoạch và trả link vào sổ; lô bài sau chạy lại skill này. Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả.

Mục «Cần Leader SEO quyết»: tài khoản dùng để đăng; nhịp đăng; link share có ghi vào sổ theo dõi offpage và tính vào khối lượng link hay không (nguồn chưa quy định, agent tạm để ở sổ riêng, chưa tính; ghi chú theo Google: link do người dùng đăng thường gắn ugc hoặc nofollow).
