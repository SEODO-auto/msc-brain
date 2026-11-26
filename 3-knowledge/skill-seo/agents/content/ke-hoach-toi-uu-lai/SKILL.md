---
name: ke-hoach-toi-uu-lai
description: Lập kế hoạch xử lý từng URL Leader SEO đã chọn từ bảng sàng lọc: đề xuất phần cần cập nhật theo checklist của nhóm bệnh, hoặc đề xuất gộp, 301, bỏ bài theo lô nhỏ để Leader SEO quyết, kèm số gốc và ngày đo lại sau 2–4 tuần (kết luận ở mốc này), thêm một lần đo theo dõi khoảng 8 tuần. Dùng ở luồng 07 · Cập nhật bài cũ, sau `sang-loc-content`, và chạy lại ở mốc đo lại.
---

# Kế hoạch tối ưu lại content

**Agent MSC:** Content · **Luồng:** 07 · Cập nhật bài cũ · **Người duyệt:** Leader SEO · **Gốc:** SEODO 07-content/ke-hoach-toi-uu-lai · **Nguồn:** SEO Audit Content (bước 3, bước 7)
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Tham khảo:** [Tạo nội dung hữu ích, đáng tin cậy (Google)](https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=vi) · [Google Search's core updates and your website](https://developers.google.com/search/docs/appearance/core-updates) · [Tiêu đề trang (Google)](https://developers.google.com/search/docs/appearance/title-link)

## Khi nào dùng

- Đã có bảng sàng lọc (skill `sang-loc-content`) và Leader SEO đã chọn bài cập nhật.
- Chạy lại ở ngày đo lại và ngày đo lần hai.
- Không dùng cho URL «chưa index» còn chờ rà kỹ thuật hay URL lên sai so với Keyword Map: thuộc agent Technical SEO (skill `xu-ly-cannibalization`, `audit-ky-thuat-dinh-ky`). URL Technical SEO đã loại lỗi kỹ thuật mà vẫn chưa index thì xử lý ở đây như ca chất lượng nội dung.

## Đầu vào

- Bảng sàng lọc: URL, nhóm bệnh, Mức tụt, Nguyên nhân, nhãn phụ, Truy vấn chính, Ưu tiên, số gốc; danh sách URL Leader SEO đã chọn; số GSC và GA4 ở Nexus.
- Bản bài đang đăng, brief gốc, Keyword Map, kế hoạch internal link; tài liệu MSC đã cấp ở Knowledge.
- Compass › Luật không làm, Bộ số chính thức, dịch vụ và bảng giá.
- `../../../tieu-chuan/ky-thuat-viet-bai.md` (KT, PF, bảng «Số chuẩn linh hoạt») và `../../../tieu-chuan/van-tu-nhien.md`; máy soi `../../../cong-cu/soi-van-bai-dai.cjs`.
- Số bài cập nhật trong quý: Compass › Mục tiêu quý của team SEO và kế hoạch Quản lý Marketing đã duyệt (skill `master-plan`). Chưa có thì ghi «chưa có mục tiêu ở Compass», không tự đặt.
- Phụ lục ngành của dự án tại `../../../nganh/<ngành>/ke-hoach-toi-uu-lai.md` nếu có (cách xếp: `../../../nganh/README.md`).

Thiếu đầu vào nào thì làm phần làm được, ghi «chưa có» cho phần thiếu, nêu rõ thiếu gì và ai cấp (bảng sàng lọc: skill `sang-loc-content`; số hoặc quyền GSC, GA4: Leader SEO). Không đoán, không tự điền số. Chỉ dừng khi chưa có bảng sàng lọc.

## Cách làm

1. Đọc Compass › Luật không làm và Bộ số chính thức trước khi viết; nội dung y tế, giá, số liệu không có ở đó hoặc ở Knowledge thì ghi «[cần MSC xác nhận: …]», không tự viết.
2. Đọc phụ lục ngành nếu có; chưa có thì làm theo skill này.
3. Đề xuất «không viết lại» trước khi lập việc, ghi lý do: Mức tụt nhỏ thì đề xuất chỉ theo dõi; Nguyên nhân «theo mùa», «SERP đổi», lỗi kỹ thuật; lượng tìm kiếm từ khoá chính đang giảm (Google Trends) hoặc chủ đề không còn gắn dịch vụ MSC đang làm (Compass › dịch vụ và bảng giá). Vì viết lại không chữa được các ca này và tốn công Team SEO. Các URL này vẫn giữ nhóm bệnh bảng sàng lọc đã xếp theo số GSC, GA4; agent không tự gỡ nhóm bệnh, đưa đề xuất vào «Cần Leader SEO quyết».
4. Chẩn đoán nội dung hay link: so số tên miền trỏ về của các trang đứng trên với trang MSC. Trang yếu hơn vẫn đứng trên thì vấn đề ở nội dung; trang trên mạnh hơn hẳn thì ghi «thiếu link», chuyển agent Offpage, đề xuất không viết lại như bước 3. Chưa có công cụ backlink thì ghi «chưa có số».
5. Mỗi URL dùng đúng checklist của nhóm bệnh nó mắc (`../../../cam-nang/seo-audit-content.md`, mục 3.1–3.3), vì ba bệnh có nguyên nhân khác nhau:
   - **Nhóm 1 · Ít hoặc không traffic:** search intent so với top 5; on-page cốt lõi; chất lượng nội dung; internal link từ 3–5 bài traffic cao; 2–3 backlink.
   - **Nhóm 2 · Tụt hạng:** đối thủ top 3 và xu hướng mới; làm mới, viết thêm 300–500 từ; tốc độ trang, internal link; 1–2 backlink.
   - **Nhóm 3 · Time on page < 20s:** khả năng đọc, đoạn 2–3 dòng; yếu tố trực quan; 100 từ đầu; yếu tố tương tác; heatmap nếu có.
   - **Hạng mục thêm theo Google, ghi riêng, không tính vào số hạng mục của ba checklist trên:** tự đánh giá vì người đọc (nhóm 1, 2); dấu vết văn máy (cả ba nhóm); nhóm 2: truy vấn trang đang hiển thị mà bài chưa trả lời, phần lỗi thời thì sửa hoặc bỏ; nhóm 3: đưa câu trả lời lên đầu, nội dung chính dễ phân biệt, bỏ phần độn và thứ che nội dung.
   - **Số linh hoạt:** «viết thêm 300–500 từ», «2–3 backlink», «1–2 backlink». Kế hoạch ghi đúng số. Bài không theo được số (đã đủ ý, thêm chữ thành độn; trang đã nhiều link) thì không ép và không tự bỏ: ghi «Cảnh báo» (số dự kiến, số chuẩn) và «Tư vấn», đưa vào «Cần Leader SEO quyết».
   - **Nhãn phụ «CTR thấp»:** viết lại title (mô tả đúng, không lặp từ, khớp H1, bỏ năm cũ); viết lại mô tả riêng, cụ thể; sửa đoạn mở khớp truy vấn đang hiển thị.
   - **Bài ở vị trí 2–5 với từ khoá có featured snippet trang khác giữ:** viết lại khối trả lời theo đúng dạng đang hiện (đoạn, danh sách, bảng), gọn hơn.
6. URL mắc hai nhóm thì áp cả hai checklist, gộp hạng mục trùng.
7. Với từng hạng mục, ghi hiện trạng quan sát trên bài rồi phần cần cập nhật. «Tự đánh giá vì người đọc» trả lời theo PF-01 đến PF-08: có thông tin gốc không, có hơn các trang đang đứng trên không, người đọc có phải tìm lại không, có lỗi sự thật không, ai viết. Việc không gắn với điểm yếu đã ghi thì bỏ.
8. «Dấu vết văn máy»: chạy máy soi trên bản đang đăng, ghi số lỗi nặng, nhẹ làm số gốc về văn, liệt kê theo H2 kèm nguyên văn. Gỡ theo thứ tự: dấu vết công cụ, link nguồn chết; mở và kết bài; câu đầu rỗng dưới H2; cụm cấm, khuôn câu; định dạng. Đoạn rỗng thì xoá hoặc thay bằng tư liệu có mã TL, chưa có tư liệu thì ghi «[cần MSC xác nhận: …]» (luật sửa ở `van-tu-nhien.md`, mục «Công cụ»). Ghi số chữ trước, sau. Bài nhóm 2 sau khi gỡ và bổ sung mà không thêm đủ 300–500 từ thì ghi Cảnh báo và Tư vấn, không viết thêm cho đủ.
9. Title, mô tả, heading theo KT-02, KT-03, KT-05. Chỗ lệch: Cẩm nang Audit ghi Title dưới 60 ký tự; Quy trình ghi Meta Title 55–65. Theo Quy trình. Số linh hoạt lệch thì ghi Cảnh báo kèm số đo, số chuẩn và Tư vấn; người duyệt quyết.
10. Số liệu mới lấy từ Compass › Bộ số chính thức, Knowledge hoặc nguồn có dẫn; chưa có thì ghi «[cần MSC xác nhận: …]». Chỉ đổi ngày cập nhật khi nội dung đổi thật (B-03), sửa câu chữ không tính; không đổi ngày đăng thành hôm nay, không thêm «Cập nhật mới nhất <năm>» (Cẩm nang 3.2 ghi khác thì theo tiêu chuẩn).
11. Backlink ghi thành đề xuất chuyển agent Offpage, ghi số link theo checklist (2–3 hoặc 1–2 mỗi bài); tốc độ trang ghi thành đề xuất chuyển agent Technical SEO. Backlink chỉ đề xuất cho URL đạt ngưỡng của skill `doc-tin-hieu-b0`, vì không đổ link vào URL Google chưa xác nhận.
12. URL không cứu được bằng tối ưu lại (đã audit 2–3 lần, hoặc Ưu tiên thấp cả ba) thì đề xuất một hướng: gộp rồi 301 khi hai trang tranh một từ khoá; 301 về trang sát chủ đề nhất khi chủ đề hết hợp mà trang có backlink; noindex (hoàn tác được, ưu tiên) hoặc xoá khi ít traffic, ít backlink, hết giá trị với dịch vụ MSC; viết lại từ đầu khi chủ đề vẫn đáng làm. Trang có backlink hoặc traffic kênh khác không vào diện bỏ.
13. Gom đề xuất theo lô nhỏ vào «Cần Leader SEO quyết»; Leader SEO quyết từng lô, xoá là phương án cuối. Lô được duyệt: agent soạn sẵn từng thay đổi (gộp, 301, noindex, xoá, sửa internal link trỏ tới trang bị bỏ) kèm cách kiểm và cách hoàn tác; Quản trị website MSC giữ bản sao rồi làm; agent kiểm lại sau khi làm xong. Đo xong lô này mới đề xuất lô kế. Không đặt chỉ tiêu số trang phải xoá.
14. Ghi số gốc trước tối ưu và ngày đo lại: 2–4 tuần sau ngày thay đổi lên website. Ghi thêm ngày đo lần hai khoảng 8 tuần sau ngày thay đổi (mốc tạm chọn, chỉ để theo dõi). Agent soạn dòng ghi chú thay đổi; Team SEO ghi vào annotation của Search Console.
15. So số URL cộng dồn trong quý với số bài cập nhật ở Compass › Mục tiêu quý của team SEO. Vượt thì xếp trước URL mang từ khoá ưu tiên trong mục tiêu, phần dư ghi «ngoài mục tiêu quý». Chưa có mục tiêu thì ghi «chưa có mục tiêu ở Compass». Bài tối ưu lần 2, lần 3 tính thế nào nguồn chưa quy định: agent tính mỗi lần một đơn vị, đưa vào «Cần Leader SEO quyết» để Leader SEO trình Quản lý Marketing.
16. Nộp kế hoạch cho Leader SEO. Sau khi Leader SEO duyệt: phần viết lại do agent Content làm theo skill `viet-bai`, qua QC; Team SEO cập nhật bài trên website; agent kiểm live sau khi Team SEO làm xong.
17. Tới ngày đo lại: lấy lại đúng bộ chỉ số của bảng sàng lọc, cùng nguồn số, cùng độ dài kỳ, đặt cạnh số gốc; ghi thêm số lỗi máy soi trước và sau, không gán thứ hạng tăng cho việc gỡ văn máy. Chưa có số thì ghi «chưa có trong Nexus»; hết 4 tuần vẫn chưa có thì báo Leader SEO.
18. Kết luận từng URL bằng số ở ngày đo lại 2–4 tuần: cải thiện, không đổi, xấu đi; ghi thay đổi nào có tác dụng. Lần đo thứ hai là đo thêm: ghi số cạnh kết luận. Số lần hai trái kết luận thì không tự đổi kết luận; ghi Cảnh báo (Google nói có thay đổi cần vài tháng mới thấy) và Tư vấn, đưa vào «Cần Leader SEO quyết».

Cẩm nang ghi 7 bước nhưng chỉ có nội dung bước 1, 2, 3, 7; bước 4–6 nguồn chưa quy định: agent bỏ qua, đưa vào «Cần Leader SEO quyết».

## Tiêu chuẩn đầu ra

- [ ] URL đề xuất không viết lại ở bước 3, 4 có lý do, giữ nguyên nhóm bệnh của bảng sàng lọc và nằm ở «Cần Leader SEO quyết».
- [ ] Mỗi URL được lập việc có đúng checklist của nhóm bệnh nó mắc, đủ số hạng mục: nhóm 1 có 5, nhóm 2 có 4, nhóm 3 có 5. Hạng mục thêm theo Google ghi riêng, không tính vào số này; nhãn phụ «CTR thấp» có 3.
- [ ] Mỗi hạng mục có hiện trạng, việc cần làm, người làm; mỗi việc gắn với một điểm yếu đã ghi.
- [ ] Bài nhóm 2 có việc viết thêm 300–500 từ; đề xuất backlink ghi 2–3 link (nhóm 1) hoặc 1–2 link (nhóm 2). Số nào không theo được có «Cảnh báo» và «Tư vấn» ở «Cần Leader SEO quyết»; không chỗ nào viết thêm cho đủ số.
- [ ] Không việc nào đổi ngày khi nội dung không đổi thật.
- [ ] Mỗi URL có số gốc về văn; Meta Title, Meta Description, heading chấm theo `../../../tieu-chuan/ky-thuat-viet-bai.md`; số linh hoạt lệch có Cảnh báo và Tư vấn.
- [ ] Đề xuất gộp, 301, bỏ nằm theo lô ở «Cần Leader SEO quyết», mỗi URL có điều kiện, trang đích 301 và cách hoàn tác.
- [ ] Việc backlink ghi là đề xuất chuyển agent Offpage, việc kỹ thuật ghi là đề xuất chuyển agent Technical SEO.
- [ ] Mọi thay đổi trên website có người làm, cách kiểm, cách hoàn tác; agent không tự sửa.
- [ ] Không số liệu mới nào thiếu nguồn.
- [ ] Mỗi URL có số gốc lấy từ công cụ và ngày đo lại nằm trong 2–4 tuần sau ngày thay đổi; có thêm ngày đo lần hai (khoảng 8 tuần) để theo dõi.
- [ ] Ở kỳ đo lại: mỗi URL có số trước, số sau cùng độ dài kỳ và một kết luận ghi ở mốc 2–4 tuần; số đo lần hai ghi cạnh, không thay kết luận.
- [ ] Có số URL cộng dồn trong quý đặt cạnh mục tiêu ở Compass, hoặc ghi «chưa có mục tiêu ở Compass»; URL «ngoài mục tiêu quý» nằm ở danh sách riêng.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Bảng `toi-uu-lai_<tên miền>_<tháng>`, nộp làm kết quả bước trên MSC Workflow, các cột: URL · Nhóm bệnh · Hướng xử lý · Hạng mục · Hiện trạng · Việc cần làm · Người làm · Ngày thay đổi · Số gốc · Số gốc về văn · Ngày đo lại · Số sau · Kết luận · Ngày đo lần hai · Số đo lần hai · Số chữ trước, sau · Cảnh báo và Tư vấn.

Cuối bảng có mục «Cần Leader SEO quyết»: từng Cảnh báo về số linh hoạt kèm Tư vấn; các URL đề xuất không viết lại; các lô đề xuất gộp, 301, bỏ; số liệu cần MSC xác nhận; đề xuất backlink và kỹ thuật; đề xuất kiểm kê một lượt bằng máy soi toàn bộ bài agent đã viết trước khi có khối VTN, xếp theo lỗi nặng, kèm khối lượng ước tính (nằm ngoài mục tiêu quý); điểm nguồn chưa quy định, kèm phương án agent đã chọn.

Team SEO rà, nộp Leader SEO. Bước kế tiếp: thực thi phần Leader SEO duyệt, đo lại sau 2–4 tuần, đo thêm lần hai khoảng 8 tuần để theo dõi; URL cải thiện thì đóng, kết quả ghi vào việc luồng 07 trên MSC Workflow; URL không cải thiện thì đưa lại `sang-loc-content` ở kỳ sàng lọc kế tiếp hoặc vào lô đề xuất gộp, bỏ. Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả.
