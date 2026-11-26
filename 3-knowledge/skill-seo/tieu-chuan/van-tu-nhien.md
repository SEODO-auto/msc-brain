# Tiêu chuẩn văn tự nhiên

Thước chung để brief, bài viết mới và bài tối ưu lại đọc như người trong nghề viết. Ba bên dùng cùng một bộ dòng:

- Agent «Content» ghi vào brief những thứ các dòng VTN cần (tư liệu, luận điểm, dạng dàn bài) ở bước A.2.
- Agent «Content» tự chấm sau lượt soát thứ hai, trước khi nộp (bước A.3).
- Agent «QC» chấm độc lập (bước A.4) và chấm lại bài tối ưu lại (bước C.2).

**Nguồn:** quyết định của SEODO 21/10/2026 về văn không mang dấu hiệu AI (ba mức cấm, hạn chế, theo ngữ cảnh) · `~/.claude/skills/viet-dung-giong-seodo/references/van-phong-seodo.md` · `~/.claude/skills/viet-dung-giong/references/mau-van-may.json` · `../bao-cao-google/8-van-tu-nhien.md` · Wikipedia «Signs of AI writing» (đọc 11/11 và 12/11/2026) · Leader SEO duyệt đợt 3 ngày 12/11/2026.

## 0. Phạm vi và cách chấm

- Mỗi dòng nhận đúng một kết quả: **Đạt**, **Không đạt**, **Không áp dụng** (kèm lý do một câu), hoặc **Cảnh báo** với dòng đang dùng ngưỡng tạm chọn (xem «Bộ ngưỡng tạm, cần Leader SEO chốt»).
- Dòng Không đạt trích nguyên văn câu hoặc heading vi phạm và vị trí (dưới H2 nào). Dòng Cảnh báo ghi số đo và ngưỡng, ví dụ `Cảnh báo · VTN-14 · 3/7 H2 câu hỏi · ngưỡng tạm 1/3`.
- QC không ghi lỗi kiểu «nghe như AI» khi không gắn được với một mã VTN và một đoạn trích (xem «Dấu hiệu không dùng để kết luận»).
- Khối VTN không thay và không miễn con số nào của `ky-thuat-viet-bai.md` (số LSI, số lần từng LSI, mật độ từ khoá, tỉ lệ heading, số chữ theo brief). Sửa theo một dòng VTN mà làm lệch một số chuẩn, hoặc viết đủ số chuẩn thì vướng một dòng VTN: agent không tự chọn bên nào, ghi Cảnh báo và Tư vấn theo mục «Cách chấm» của tệp đó, người duyệt quyết.
- Dòng quyết định bài đạt (phương án tạm, Leader SEO chốt): VTN-04, VTN-06 và mọi chi tiết không truy được về tab «Tư liệu người thật» (VTN-01) là lỗi phải sửa. Các dòng còn lại được chấm, Không đạt thì ghi việc sửa và báo riêng.

Hai giới hạn giữ xuyên suốt:

1. **Không bịa.** Không dựng kinh nghiệm, số liệu, trích dẫn, tên người, đánh giá để bài «giống người». Chất người chỉ đến từ tư liệu thật do khách và nhân sự cấp. Chỗ thiếu ghi `[cần MSC xác nhận: …]`.
2. **Không hứa «không ai phát hiện là AI viết».** Đạt khối VTN nghĩa là bài hết các dấu hiệu có trong danh sách tại ngày chấm. Người đọc có kinh nghiệm vẫn có thể nhận ra; dấu hiệu đổi theo từng đời mô hình.

## A. Chất người từ đầu vào

- [ ] **VTN-01 · Tư liệu.** Mỗi H2 chính có ít nhất một chi tiết mang mã TL, truy được về tab «Tư liệu người thật» của dự án. H2 không có tư liệu thì ghi «cần khách bổ sung», không tự nghĩ ví dụ.
- [ ] **VTN-02 · Luận điểm.** Bài có một câu luận điểm ghi trong brief, xuất hiện trong sapo, có căn cứ là tư liệu.
- [ ] **VTN-03 · Dàn bài.** Dạng dàn bài đã ghi trong brief kèm lý do; không trùng dạng với bài liền trước trong cùng cụm. Khung «là gì, lợi ích, cách làm, FAQ» chỉ dùng khi intent đúng là định nghĩa.

## B. Cụm và ký tự

Ba mức theo quyết định của SEODO 21/10/2026. Danh sách chọn lọc, không cấm đại trà: chỉ cấm dấu hiệu văn máy thật; từ marketing thường vẫn dùng được có điều kiện.

- [ ] **VTN-04 · Cụm cấm bằng 0.** Không có cụm nào ở mức «cấm hẳn» trong thân bài, sapo, kết bài, title, meta description.
- [ ] **VTN-05 · Cụm hạn chế.** Mỗi cụm ở mức «hạn chế» xuất hiện không quá một lần trong bài, và câu chứa nó có chi tiết cụ thể (số, tên việc, ngành). Được: «Bí quyết của mẫu này nằm ở lớp mút [độ dày theo tư liệu]». Không được: «Bí quyết giúp không gian bứt phá».
- [ ] **VTN-06 · Ký tự cấm bằng 0.** Trong câu văn không có: gạch ngang dài chèn giữa câu, mũi tên, dấu tick, ngôi sao, chấm tròn gõ tay, emoji, chỗ giữ chỗ còn sót (`[Tên thương hiệu]`), ký hiệu markdown sót (`**`, `##`), link có tham số `utm_source` của công cụ AI. Gạch nối trong khoảng số («5–7») không tính.

| Mức | Cụm | Cách xử lý |
|---|---|---|
| Cấm hẳn | Trong thời đại số, kỷ nguyên số, thời đại 4.0 (để mở bài) · Hơn bao giờ hết · Không thể phủ nhận · Đóng vai trò quan trọng, then chốt · Chìa khoá thành công · Khai phá tiềm năng · Hãy cùng khám phá · Điều này cho thấy · Tóm lại, Nói tóm lại, Kết luận (mở đoạn kết) · Một cách hiệu quả, một cách nhanh chóng · các cụm mức «nặng» của `mau-van-may.json` · lớp bài dài ở «Phụ lục» | Bỏ, viết lại bằng chi tiết thật. |
| Hạn chế | Bí quyết · Hành trình · Nâng tầm · Bứt phá, đột phá · Giải pháp toàn diện, tối ưu · Đừng bỏ lỡ · Bạn có biết…? · Thấu hiểu · Trải nghiệm tuyệt vời | Tối đa một lần mỗi bài, câu đó có chi tiết cụ thể. |
| Theo ngữ cảnh | Các cụm mức «đối chiếu» của `mau-van-may.json`: tốt nhất, số một, được nhiều người tin dùng, các chuyên gia cho rằng, hàng nghìn khách… | Chỉ giữ khi tư liệu hoặc hồ sơ khách có đúng ý đó và có nguồn; không có thì bỏ. |

## C. Câu và đoạn

Ví dụ lấy ngành nội thất làm minh hoạ. Chỗ trong ngoặc vuông là dữ kiện phải lấy từ tư liệu khách, không tự điền.

- [ ] **VTN-07 · Khuôn câu.** Không có «không chỉ… mà còn», «không phải… mà là» quá một lần mỗi khuôn trong bài (ngưỡng tạm chọn); không bộ ba tính từ cho đủ nhịp; không hai chấm rồi «tiết lộ»; không mệnh đề nhận định treo cuối câu («…, góp phần nâng cao chất lượng sống»).
  - Câu máy: «Sofa da không chỉ mang lại vẻ đẹp sang trọng mà còn thể hiện đẳng cấp của gia chủ.»
  - Câu sửa: «Da bò thật dùng [số năm theo tư liệu] năm vẫn không nổ mặt nếu dưỡng dầu định kỳ.»
- [ ] **VTN-08 · Nhịp.** Không ba đoạn liền nhau cùng số câu; có xen câu ngắn, đoạn một câu cho ý chốt. Số đo nhịp (độ dài câu trung bình, số câu mỗi đoạn, tỉ lệ đoạn một câu) nằm trong khoảng của 3 bài mẫu giọng của dự án. Ngưỡng tạm chọn: lệch thì Cảnh báo.
  - Câu máy: năm đoạn liền, đoạn nào cũng ba câu, câu nào cũng dài gần bằng nhau.
  - Câu sửa: đoạn giải thích dài, tiếp theo một đoạn một câu nêu điều cần nhớ.
- [ ] **VTN-09 · Mở bài.** Câu đầu sapo có chi tiết cụ thể do brief chỉ định. Không mở bằng bối cảnh thời đại, câu hỏi tu từ chung, định nghĩa từ điển, lời mời «Hãy cùng…», câu dẫn «Bài viết dưới đây sẽ…».
  - Câu máy: «Trong thời đại ngày nay, sofa đóng vai trò quan trọng trong không gian sống.»
  - Câu sửa: «Phòng khách [diện tích] kê sofa dài [số đo] thì lối đi còn chưa tới [số đo].»
- [ ] **VTN-10 · Kết bài.** Chốt việc người đọc làm tiếp, có một thông tin cụ thể và một CTA (KT-11). Không «Tóm lại», «Kết luận», «Hy vọng bài viết», «Trên đây là», «Qua bài viết trên», không đoạn «thách thức và triển vọng» khi bài không có số liệu thị trường có nguồn.
  - Câu máy: «Tóm lại, sofa da thật là lựa chọn đáng cân nhắc. Hy vọng bài viết đã giúp bạn.»
  - Câu sửa: «Trước khi đặt, đo chiều dài bức tường định kê và gửi số đo cho cửa hàng để được báo mẫu vừa.»
- [ ] **VTN-11 · Câu đầu mỗi H2.** Câu đầu dưới mỗi H2 trả lời ngay điều heading hỏi hoặc hứa; không nhắc lại heading, không câu dẫn.
  - Câu máy: dưới H2 «Cách bảo quản sofa da»: «Bảo quản sofa da là việc rất quan trọng mà ai cũng cần biết.»
  - Câu sửa: «Lau khô mặt da mỗi tuần trong mùa nồm.»
- [ ] **VTN-12 · Câu dùng chung.** Thay tên thương hiệu và ngành trong câu bằng tên khác: câu vẫn đúng y nguyên thì là câu rỗng, viết lại bằng một việc kiểm được hoặc xoá.
  - Câu máy: «Chúng tôi luôn đặt chất lượng và sự hài lòng của khách hàng lên hàng đầu.»
  - Câu sửa: «Mỗi bộ sofa được chụp ảnh khung gỗ trước khi bọc, gửi kèm phiếu giao hàng.» (chỉ viết khi tư liệu có việc này)
- [ ] **VTN-13 · Quy kết mơ hồ.** «Các chuyên gia cho rằng», «nhiều nghiên cứu cho thấy», «được nhiều người tin dùng» phải có tên người, tên nguồn có trong tư liệu; không có thì bỏ câu. Nối với AI-06 và AI-03 của `ky-thuat-viet-bai.md`.
  - Câu máy: «Các chuyên gia cho rằng sofa da tốt cho sức khoẻ.»
  - Câu sửa: ghi tên người và nguồn có thật trong tư liệu, hoặc bỏ câu.

## D. Định dạng và giọng

- [ ] **VTN-14 · Heading.** Viết hoa như câu thường, tên riêng giữ hoa; không hai H2 liền nhau cùng khuôn mở. Số H2 dạng câu hỏi không quá 1/3, không tính mục FAQ (ngưỡng tạm chọn: lệch thì Cảnh báo).
  - Heading máy: «Sofa Da Thật Là Gì?» · «Tại sao nên chọn sofa da thật?» · «Làm thế nào để bảo quản sofa da thật?»
  - Heading sửa: «Phân biệt da thật với da công nghiệp bằng ba phép thử tại cửa hàng» · «Lịch bảo dưỡng sofa da theo mùa»
- [ ] **VTN-15 · Danh sách.** Danh sách chỉ dùng cho nội dung song song; không có danh sách mà các gạch đầu dòng cùng mở bằng nhãn đậm kèm dấu hai chấm; số mục theo nội dung thật, không mặc định 3 hoặc 5; không câu dẫn «Dưới đây là 5 lợi ích…».
  - Danh sách máy: «**Bền bỉ:** Sofa da có tuổi thọ cao. **Sang trọng:** Sofa da nâng tầm không gian.»
  - Sửa: viết thành đoạn có chi tiết, hoặc bảng khi so từ ba tiêu chí trở lên.
- [ ] **VTN-16 · In đậm.** Từ khoá chính in đậm một lần ở sapo; ngoài ra chỉ in đậm thuật ngữ lần đầu xuất hiện và con số người đọc cần để quyết; không in đậm cả câu, không in đậm mọi lần từ khoá xuất hiện.
- [ ] **VTN-17 · Giọng.** Xưng hô và tên sản phẩm theo quy tắc giọng của dự án (`quy-tac-viet.md`). Chỗ so sánh có khuyến nghị kèm điều kiện, không né bằng «tuỳ nhu cầu của bạn», «mỗi loại đều có ưu nhược điểm riêng».
  - Câu máy: «Mỗi loại đều có ưu nhược điểm riêng, tuỳ vào nhu cầu của bạn.»
  - Câu sửa: «Nhà có trẻ nhỏ nên chọn da công nghiệp phủ lớp chống bám: vết bút bi lau được bằng khăn ẩm.» (khi tư liệu xác nhận)

## Theo lô

Chấm một lần mỗi lô, kết quả ghi vào PF-09 của `ky-thuat-viet-bai.md`. So các bài trong lô theo bốn chỗ: câu đầu sapo, câu kết, năm chữ đầu đoạn mở mỗi H2, khung H2. Hai bài trở lên trùng khuôn ở cùng một chỗ, chỉ đổi từ khoá, thì PF-09 Không đạt; trích các câu trùng.

## Công cụ

Viết hai lượt. Lượt 1 viết theo brief và tư liệu. Lượt 2 chạy máy soi, sửa hết lỗi nặng, đọc lại theo các dòng C và D, chạy lại máy soi. Nộp kèm kết quả lần chạy cuối.

Lệnh (Node 18+; trên máy Leader SEO: `export PATH=$HOME/.local/node/bin:$PATH`):

```
node <GỐC>/cong-cu/soi-van-bai-dai.cjs bai.html \
  --tu-khoa "từ khoá chính,từ khoá phụ 1,từ khoá phụ 2" --y-con lsi.txt \
  --quy-tac <dự án>/quy-tac-viet.md --ho-so <dự án>/tu-lieu-va-brief.md \
  [--so-chu-h2 300-500] [--json]
```

- Đọc HTML hoặc markdown. Bỏ qua heading khi soi cụm, bỏ qua trích dẫn (`<blockquote>`, dòng mở bằng `>`).
- `--tu-khoa`: từ khoá chính đứng đầu. `--y-con`: tệp bộ LSI của brief, mỗi dòng một LSI, không kèm số lần. Từ khoá và LSI được miễn lỗi «lặp cụm» của máy soi; việc miễn này không miễn PF-08.
- Mỗi lỗi in mã dòng (VTN-xx, PF-xx) và H2 chứa nó. Mức NẶNG phải sửa; mức nhẹ đọc lại và sửa nếu đúng là khuôn.
- Phần «Cảnh báo» in hai loại. Loại một: số đo lệch số chuẩn linh hoạt của `ky-thuat-viet-bai.md` (KT-02, KT-03, KT-05, KT-06, số chữ mỗi H2); mỗi dòng loại này agent viết thêm Tư vấn và đưa vào «Cần Leader SEO quyết», người duyệt quyết. Loại hai: số đo lệch ngưỡng tạm chọn của VTN-08, VTN-14; chỉ ghi số đo. Máy soi chưa đếm số LSI đã dùng và số lần từng LSI (KT-06b, KT-06c): agent đếm bằng lệnh tìm chuỗi, ghi phép đếm.
- Phần «Số đo» in: số câu mỗi đoạn, tỉ lệ đoạn một câu, độ dài câu, số H2 câu hỏi, số bộ ba, in đậm và gạch đầu dòng trên 1.000 chữ, tỉ lệ chữ trong danh sách, câu văn dịch và câu sáo trên 1.000 chữ, mật độ từ khoá chính, số chữ mỗi H2. Chạy cùng lệnh trên 3 bài mẫu giọng để có mốc so.
- Mã thoát 1 khi còn lỗi nặng. `--tu-kiem` chạy bài kiểm của công cụ.
- Máy soi là phép khớp mẫu: bắt cụm và ký tự, không hiểu nghĩa. Bài né hết cụm mà vẫn theo khuôn vẫn lọt; dòng VTN-01, 02, 03, 11, 12 phải đọc bằng mắt.

Luật sửa: thay bằng chi tiết thật từ tư liệu, hoặc xoá câu. Không đổi từ đồng nghĩa cho qua máy, không dùng công cụ viết lại («humanizer»).

## Bộ ngưỡng tạm, cần Leader SEO chốt

Nguồn chưa quy định các con số dưới đây cho tiếng Việt. Đây là số mới do agent tạm chọn để chấm được, Leader SEO đồng ý dùng thử ngày 12/11/2026; không số nào thay một số của Quy trình v6.2, Cẩm nang hay `ky-thuat-viet-bai.md`. Lệch ngưỡng thì ghi Cảnh báo, không tính Không đạt cho tới khi Leader SEO chốt. Phương án ưu tiên về lâu dài: lấy ngưỡng từ số đo trên 3 bài mẫu giọng của từng dự án.

| Ngưỡng | Dòng | Tạm chọn | Lý do |
|---|---|---|---|
| Số lần mỗi khuôn câu đối («không chỉ… mà còn», «không phải… mà là») | VTN-07 | tối đa 1 lần mỗi bài | Theo luật văn phong SEODO: cấm khuôn này khi lặp lại nhiều lần trong một bài. |
| Chuỗi đoạn liền cùng số câu | VTN-08 | không quá 2 đoạn liền | Bắt kiểu đoạn đều nhau mà luật văn phong SEODO cấm; ba đoạn là mức nhỏ nhất thấy được nhịp lặp. |
| Chỉ số nhịp | VTN-08 | nằm trong khoảng của 3 bài mẫu giọng | Chưa có số chung; đo trên bài mẫu thật thay vì đoán. |
| H2 dạng câu hỏi | VTN-14 | không quá 1/3, không tính FAQ | Đủ chỗ cho H2 hỏi đúng câu người tìm gõ, chặn chuỗi H2 cùng khuôn hỏi. |
| Câu dài trong máy soi | VTN-08 | 35 chữ (dự án có `quy-tac-viet.md` ghi số khác thì theo tệp đó) | Bản gốc đặt 25 chữ cho caption; bài blog cần câu giải thích dài hơn. |

Mức «một lần mỗi cụm hạn chế» (VTN-05) không nằm trong bảng này vì Leader SEO đã chốt ngày 21/10/2026.

## Công cụ dò AI bên ngoài

- Không là tiêu chí đạt. Chỉ chạy khi Leader SEO hoặc khách yêu cầu.
- Khi chạy: ghi tên công cụ, ngày, điểm của bài, và điểm của 3 bài mẫu người viết cùng website làm mốc.
- Công cụ dò cho xác suất, không cho kết luận chắc chắn; luôn có dương tính giả, và kém chính xác hơn với văn pha người và máy. Không dựa vào một lần chạy.
- Bài cao hơn mốc thì rà lại khối VTN và tư liệu. Không sửa bài để hạ điểm, không dùng công cụ «humanizer».

## Dấu hiệu không dùng để kết luận

Các dấu hiệu dưới đây không đủ để ghi lỗi; Wikipedia xếp chúng vào nhóm dấu hiệu không hiệu quả, và nhắc các dấu hiệu chỉ là gợi ý, không phải bằng chứng:

- Ngữ pháp sạch, chính tả đúng.
- Văn «nhạt», văn trang trọng hay văn «bóng bẩy» nói chung.
- Một từ nối đứng riêng («Ngoài ra», «Bên cạnh đó»).
- Một cụm đơn lẻ không thuộc mức cấm.

QC chỉ ghi lỗi khi gắn được với một mã VTN và một đoạn trích. Nhiều dấu hiệu dồn trong một bài mới đáng kể.

## Ngoại lệ

- Lời trích nguyên văn của khách, chuyên gia giữ nguyên dù chứa cụm trong danh sách. Đặt trong `<blockquote>` (markdown: dòng mở bằng `>`); máy soi bỏ qua phần này.
- Tên riêng, tên sản phẩm, thuật ngữ ngành không tính là cụm cấm (ví dụ chữ «hàng đầu» nằm trong tên riêng). Ghi «Không áp dụng» kèm lý do.

## Minh bạch

Khối VTN là yêu cầu về chất lượng văn và giá trị bài. Không dùng khối này để dựng tác giả ảo hay để che việc dùng AI ở nơi người đọc cần biết; Google khuyên nói rõ ai viết và viết thế nào. Việc có ghi chú «AI hỗ trợ» trên bài hay không do Leader SEO quyết.

## Cập nhật

- Mỗi quý (chu kỳ tạm chọn) rà lại: trang Wikipedia «Signs of AI writing», các câu bị gạch trong các lần đọc mù, phản hồi của khách khi duyệt bài.
- Thêm, bớt mẫu trong lớp bài dài; ghi ngày và lý do vào cuối tệp này.
- Mẫu nào đã thành «dấu hiệu lịch sử» thì hạ mức. Ví dụ: Wikipedia xếp việc lạm dụng gạch ngang dài vào nhóm dấu hiệu lịch sử, mốc 2022 đến 9/2026; luật SEODO vẫn cấm ký tự này (VTN-06) theo quyết định của SEODO 21/10/2026, rà lại ở lần cập nhật kế tiếp.

## Phụ lục · Danh sách cụm cho bài SEO

- Bản gốc: `~/.claude/skills/viet-dung-giong/references/mau-van-may.json` (77 mẫu). Các mẫu ngành đồ uống trong bản gốc giữ nguyên, không ảnh hưởng bài ngành khác; lời giải thích của vài mẫu nhắc «quán», «món» vì viết cho caption.
- Lớp riêng cho bài dài nằm trong `../cong-cu/soi-van-bai-dai.cjs` (hằng `LOP_BAI_DAI`, `HAN_CHE`), không sửa tệp của skill gốc. Lớp này là tổng hợp của SEODO, chưa có nguồn ngoài bằng tiếng Việt:
  - Cấm hẳn: «Hy vọng bài viết», «Qua bài viết trên», «Trên đây là», «Bài viết dưới đây sẽ», «Vậy… là gì? Hãy cùng… tìm hiểu», «Như vậy, có thể thấy», «Tóm lại», «Kết luận» mở đoạn, «hơn bao giờ hết», «kỷ nguyên số», «chìa khoá thành công», «khai phá tiềm năng», «điều này cho thấy», «một cách hiệu quả», «tuỳ vào nhu cầu của bạn», «mỗi loại đều có ưu nhược điểm riêng», câu trò chuyện với người ra đề («Dưới đây là bài viết…»), chỗ giữ chỗ, gạch ngang dài, ký hiệu trang trí.
  - Hạn chế: chín cụm ở bảng mục B.
  - Theo ngữ cảnh: «nhiều nghiên cứu cho thấy» và các mẫu «đối chiếu» của bản gốc.
- Sáu cặp sai và đúng theo ngành của từng dự án lập theo `~/.claude/skills/viet-dung-giong/references/phuong-phap-giong.md`, mục 6, lưu trong `quy-tac-viet.md` của dự án.

**Tham khảo:** [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) · [Ahrefs: What's the Point of AI Detectors?](https://ahrefs.com/blog/whats-the-point-of-ai-detectors/)
