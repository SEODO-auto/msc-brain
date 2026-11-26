# Văn tự nhiên: đề xuất bổ sung cho nhóm skill Content

Soạn ngày 11/11/2026. Tệp này chỉ đề xuất, không sửa skill nào. Danh sách đề xuất chi tiết từng dòng nằm ở `8-van-tu-nhien.jsonl` (89 dòng, cùng thư mục). Tệp này xây tiếp trên `2-content.md` (khối PF «Vì người đọc», mục «Giá trị riêng của bài»), không lặp lại các đề xuất ở đó.

Yêu cầu của CEO: brief, outline và bài do agent sản xuất đọc tự nhiên như người trong nghề viết. Hai giới hạn giữ xuyên suốt:

1. Không bịa kinh nghiệm, số liệu, trích dẫn, tên người để «giả người». Chất người chỉ đến từ tư liệu thật do khách và nhân sự cấp.
2. Không hứa rằng không ai phát hiện được. Mục tiêu là gỡ hết các dấu hiệu đã biết và có bước kiểm đo được.

## 1. Tóm tắt hướng đề xuất

Bốn lớp, mỗi lớp trả lời một câu hỏi:

| Lớp | Câu hỏi | Skill | Ý chính |
|---|---|---|---|
| A. Đầu vào | Bài lấy chất người ở đâu? | `phan-tich-khach-hang`, `viet-brief`, `gui-duyet-content` | Lập tab «Tư liệu người thật» có mã TL; brief gán mã TL cho từng H2, có luận điểm, góc nhìn, dạng dàn bài; khách đọc bài theo ba câu hỏi về giọng. |
| B. Luật viết | Viết thế nào để không ra khuôn? | `viet-bai`, `tieu-chuan/ky-thuat-viet-bai.md` | Viết hai lượt, lượt hai chạy máy soi và sửa bằng chi tiết thật; luật mở bài, kết bài, câu đầu H2, nhịp, khuôn câu, định dạng; học giọng từ bài mẫu đã chốt. |
| C. Kiểm | Đo bằng gì? | `qc-content-chuyen-mon`, `qc-content-tieu-chuan` | Khối VTN chấm Đạt hoặc Không đạt; QC tự chạy máy soi; đối chiếu mã TL; so nhịp với bài mẫu; soát theo lô; đọc mù do người làm; công cụ dò AI chỉ để tham khảo. |
| D. Chiến lược, tối ưu lại | Làm trước ở đâu, sửa bài cũ thế nào? | `chien-luoc-hub-spoke`, `ke-hoach-toi-uu-lai` | Mỗi cụm có chuyên gia và nguồn dữ liệu riêng; cụm đủ tư liệu làm trước; bài cũ gỡ theo thứ tự năm bước, thay bằng tư liệu chứ không đổi chữ. |

Điểm mấu chốt rút từ nguồn: danh sách cụm cấm chỉ gỡ được lớp vỏ. Bài sạch cụm mà không có chi tiết riêng vẫn đọc ra văn máy, vì câu nào cũng đúng cho mọi công ty. Vì vậy hơn nửa số đề xuất nằm ở lớp A và ở việc đánh mã tư liệu để kiểm.

## 2. Bảng dấu hiệu văn máy trong tiếng Việt

Cách đọc bảng:

- Ví dụ lấy ngành nội thất làm minh hoạ. Con số trong cột «Câu sửa» là số giả định để thấy dạng câu, không phải dữ liệu. Khi viết thật, số phải lấy từ tư liệu khách cấp.
- Cột «Nguồn» ghi căn cứ. «SEODO» là danh sách nội bộ (`van-phong-seodo.md`, `mau-van-may.json` kèm mã mẫu). «Wikipedia» là trang «Signs of AI writing» bản mở ngày 11/11/2026, kèm tên mục. «Tổng hợp» là suy luận của báo cáo này, chưa có nguồn riêng cho tiếng Việt.
- Một dấu hiệu đứng riêng không chứng minh được gì. Wikipedia nhấn mạnh các dấu hiệu chỉ là gợi ý; nhiều dấu hiệu dồn trong một bài mới đáng kể.

| # | Dấu hiệu | Ví dụ câu máy | Câu sửa | Nguồn |
|---|---|---|---|---|
| 1 | Mở bài bằng bối cảnh thời đại | «Trong thời đại ngày nay, sofa đóng vai trò quan trọng trong không gian sống hiện đại.» | «Phòng khách 18 m² kê sofa dài quá 2,2 m thì lối đi còn chưa tới 80 cm.» | SEODO: cụm cấm, mẫu `mo-dau-the-gioi` · Wikipedia: nhấn quá mức vào tầm quan trọng và xu hướng lớn |
| 2 | Lời mời kiểu hướng dẫn viên | «Hãy cùng khám phá cách chọn sofa da thật qua bài viết dưới đây.» | Bỏ câu. Vào thẳng: «Chọn sofa da thật cần xem ba chỗ: mặt da, đường may, khung.» | SEODO: mẫu `cung-kham-pha`, `duoi-day-la` |
| 3 | Khuôn «không chỉ… mà còn», «không phải… mà là» | «Sofa da không chỉ mang lại vẻ đẹp sang trọng mà còn thể hiện đẳng cấp của gia chủ.» | «Da bò thật dùng 10 năm vẫn không nổ mặt nếu lau dầu dưỡng 6 tháng một lần.» | Wikipedia: negative parallelisms · SEODO: mẫu `khong-chi-ma-con`, `khong-phai-ma-la` |
| 4 | Bộ ba tính từ cho đủ nhịp | «Một lựa chọn bền bỉ, sang trọng và tinh tế.» | Giữ một ý có số: «Khung gỗ sồi sấy, bảo hành 5 năm.» | Wikipedia: rule of three · SEODO: kiểu câu cấm |
| 5 | Kết bài kiểu bài văn | «Tóm lại, sofa da thật là lựa chọn đáng cân nhắc. Hy vọng bài viết đã giúp bạn hiểu rõ hơn.» | «Trước khi đặt, đo chiều dài bức tường định kê và gửi số đo cho cửa hàng; mẫu nào vừa sẽ được báo trong ngày.» | Wikipedia: section summaries, collaborative communication · SEODO: mẫu `tom-lai`, `cam-on-doc` |
| 6 | Gạch ngang dài chèn giữa câu | «Sofa góc — lựa chọn của nhiều gia đình — chiếm khá nhiều diện tích.» | «Sofa góc chiếm nhiều diện tích. Phòng dưới 18 m² nên chọn sofa văng.» | SEODO: ký tự cấm, mẫu `gach-dai` · Wikipedia: xếp vào dấu hiệu «lịch sử» từ 9/2026, chỉ có nghĩa khi đi cùng dấu hiệu khác |
| 7 | In đậm tràn lan, gạch đầu dòng dạng «nhãn đậm: mô tả» | «**Bền bỉ:** Sofa da có tuổi thọ cao. **Sang trọng:** Sofa da nâng tầm không gian.» | Viết thành đoạn văn có số liệu, hoặc bảng so sánh khi có từ ba tiêu chí trở lên. | Wikipedia: mục Style (boldface, inline-header vertical lists) · SEODO: ký tự cấm |
| 8 | Mọi đoạn dài bằng nhau, câu cùng một nhịp | Năm đoạn liền nhau, đoạn nào cũng ba câu, câu nào cũng khoảng 20 chữ. | Xen câu ngắn. Đoạn một câu cho ý chốt. Đoạn dài cho phần cần giải thích. | SEODO: kiểu câu cấm · Reinhart và cộng sự (PNAS 2025): mô hình ít biến thiên phong cách hơn người, nghiên cứu trên tiếng Anh |
| 9 | H2 câu hỏi lặp khuôn | «Sofa da thật là gì?» · «Tại sao nên chọn sofa da thật?» · «Làm thế nào để bảo quản sofa da thật?» | «Phân biệt da thật với da công nghiệp bằng ba phép thử tại cửa hàng» · «Lịch bảo dưỡng sofa da theo mùa» | Tổng hợp · Dòng H-05 của tiêu chuẩn HTML · Wikipedia: mục và đoạn kết theo công thức |
| 10 | Giọng trung tính, không có quan điểm | «Mỗi loại đều có ưu nhược điểm riêng, tuỳ vào nhu cầu của bạn.» | «Nhà có trẻ dưới 5 tuổi nên chọn da công nghiệp: vết bút bi lau được bằng khăn ẩm.» | Wikipedia: vague attributions, overgeneralization · SEODO: câu hỏi số 2 của «mắt agent» |
| 11 | Câu dùng được cho mọi công ty | «Chúng tôi luôn đặt chất lượng và sự hài lòng của khách hàng lên hàng đầu.» | Thay bằng một việc kiểm được: «Mỗi bộ sofa được chụp ảnh khung gỗ trước khi bọc, gửi kèm phiếu giao hàng.» | SEODO: kiểu câu cấm, mẫu `chung-toi-tu-hao`, `chat-luong-hang-dau` |
| 12 | Thổi phồng ý nghĩa | «Sự ra đời của dòng sofa này đánh dấu bước ngoặt trong ngành nội thất.» | «Dòng này ra mắt tháng 3, hiện có 4 màu.» | Wikipedia: undue emphasis on significance · SEODO: mẫu `thoi-phong-buoc-ngoat`, `dong-vai-tro` |
| 13 | Mệnh đề nhận định treo cuối câu | «Sofa có ngăn chứa đồ, giúp tối ưu không gian, góp phần nâng cao chất lượng sống.» | «Ngăn dưới sofa chứa vừa hai bộ chăn mùa đông.» | Wikipedia: superficial analyses (cụm «-ing» cuối câu) · Reinhart: mệnh đề phân từ gấp 2 đến 5 lần người viết (tiếng Anh; áp sang tiếng Việt là tổng hợp) |
| 14 | Mượn lời chuyên gia chung chung | «Các chuyên gia cho rằng sofa da tốt cho sức khoẻ.» | Ghi tên người và nguồn có thật trong tư liệu, hoặc bỏ câu. | Wikipedia: vague attributions · SEODO: mẫu `muon-loi-chuyen-gia` |
| 15 | Tránh chữ «là», «có» | «Mẫu sofa này sở hữu thiết kế hiện đại và đóng vai trò như điểm nhấn của căn phòng.» | «Mẫu này có tay vịn mỏng 8 cm, hợp phòng hẹp.» | Wikipedia: avoidance of basic copulatives · SEODO: mẫu `so-huu`, `vong-thay-cho-la` |
| 16 | Văn dịch | «Sofa được sản xuất bởi đội ngũ thợ lành nghề một cách tỉ mỉ. Đây là một trong những mẫu bán chạy.» | «Thợ của xưởng đóng khung và bọc da bằng tay.» | SEODO: nhóm `van-dich` (`duoc-tao-ra-boi`, `mot-cach`, `mot-trong-nhung`) |
| 17 | Câu hỏi tu từ mở đoạn | «Bạn đã bao giờ tự hỏi vì sao sofa nhanh xuống cấp? Vậy đâu là nguyên nhân?» | «Sofa nỉ xẹp đệm sau hai năm thường do mút dưới 30 kg/m³.» | SEODO: mẫu `ban-co-bao-gio`, kiểu câu cấm |
| 18 | Dấu hai chấm rồi «tiết lộ» | «Câu trả lời nằm ở một yếu tố: chất liệu.» | «Chất liệu quyết định tuổi thọ sofa.» | SEODO: kiểu câu cấm |
| 19 | Từ nối đứng đầu mọi đoạn | «Bên cạnh đó,… Ngoài ra,… Hơn nữa,… Đặc biệt,…» | Bỏ từ nối, để ý sau nối vào chi tiết của ý trước. | SEODO: mẫu `hon-nua` (mức nhẹ) · Wikipedia: từ nối đứng riêng không phải dấu hiệu đáng tin |
| 20 | Câu trò chuyện với người ra đề, chỗ giữ chỗ còn sót | «Dưới đây là bài viết chuẩn SEO về sofa da.» · «[Tên thương hiệu] cam kết…» | Xoá. Đây là lỗi phải sửa trước khi nộp. | Wikipedia: collaborative communication, placeholder text |
| 21 | Dấu vết kỹ thuật | Link có `utm_source=chatgpt.com`, ký hiệu markdown sót (`**`, `##`), link nguồn không mở được. | Gỡ tham số, sửa mã, thay nguồn mở được và đúng nội dung. | Wikipedia: markup irregularities, citations |
| 22 | Tính từ khen rỗng | «Sản phẩm chất lượng hàng đầu, dịch vụ chuyên nghiệp, tận tâm.» | Kể việc: «Giao và lắp trong 48 giờ ở nội thành.» | SEODO: nhóm `sao-rong`, `hua-qua` · Wikipedia: giọng quảng bá, dấu hiệu «lịch sử» 2023 đến 2025 |
| 23 | Câu dẫn liệt kê, phần nào cũng kết bằng danh sách 3 hoặc 5 gạch đầu dòng | «Dưới đây là 5 lợi ích nổi bật của sofa da:» | Vào thẳng ý đầu. Số mục theo nội dung thật, không mặc định 3 hoặc 5. | SEODO: mẫu `duoi-day-la`, `tieu-de-liet-ke` · Wikipedia: rule of three |
| 24 | Đoạn kết «thách thức và triển vọng» | «Dù còn nhiều thách thức, thị trường sofa da hứa hẹn tiếp tục phát triển.» | Bỏ, trừ khi bài có số liệu thị trường có nguồn. | Wikipedia: outline-like conclusions about challenges and future prospects |
| 25 | Viết Hoa Mỗi Chữ Đầu trong heading, emoji đầu dòng | «5 Cách Chọn Sofa Da Thật Cho Phòng Khách Nhỏ» | «5 cách chọn sofa da thật cho phòng khách nhỏ» | Wikipedia: mục Style (title case, emoji) · SEODO: ký tự cấm |
| 26 | Đổi từ đồng nghĩa liên tục để tránh lặp | «ghế sofa… sản phẩm này… món nội thất này… chiếc ghế thư giãn này» | Gọi đúng một tên: «sofa». | Wikipedia: elegant variation (dấu hiệu yếu, mô hình đời cũ) · SEODO: sửa bằng chi tiết thật, không đổi từ văn vẻ |

Hai dấu hiệu theo dõi ở mức nhẹ, suy từ nghiên cứu tiếng Anh (Reinhart và cộng sự: GPT-4o dùng danh hoá gấp 2,1 lần người viết): danh hoá dày kiểu «việc tối ưu hoá», «sự phát triển của»; và chuỗi «, mang lại…», «, từ đó…» cuối câu. Chưa có nghiên cứu trên tiếng Việt.

Dấu hiệu không dùng để kết luận, theo mục «Ineffective indicators» của Wikipedia: ngữ pháp sạch, văn «nhạt» hoặc văn «bóng bẩy» nói chung, một từ nối đứng riêng. QC không ghi lỗi kiểu «nghe như AI» nếu không gắn được với một mã và một đoạn trích.

## 3. Mục lục đề xuất của `tieu-chuan/van-tu-nhien.md`

Tệp chưa được tạo. Dưới đây là mục lục và nội dung chính của từng mục. Mã dòng VTN-01 đến VTN-17 để các skill trỏ tới, giống cách đang làm với KT, AI, H, B và PF.

**0. Phạm vi và cách chấm**
- Áp cho brief, bài viết mới, bài tối ưu lại. Ba bên dùng chung: agent Outline, agent Viết content tự chấm, agent QC chấm độc lập.
- Mỗi dòng nhận Đạt, Không đạt hoặc Không áp dụng; dòng Không đạt trích nguyên văn và vị trí.
- Hai giới hạn: không bịa; không hứa «không ai phát hiện được».
- Dòng nào quyết định bài đạt: CEO chốt. Phương án tạm: VTN-04, VTN-06 và tư liệu không truy được về kho là lỗi phải sửa.

**A. Chất người từ đầu vào**
- VTN-01 Tư liệu: mỗi H2 chính có ít nhất một chi tiết mang mã TL, truy được về tab «Tư liệu người thật».
- VTN-02 Luận điểm: bài có một câu luận điểm ghi trong brief, xuất hiện trong sapo, có căn cứ là tư liệu.
- VTN-03 Dàn bài: dạng dàn bài đã ghi trong brief kèm lý do; không trùng dạng với bài liền trước trong cụm; khung «là gì, lợi ích, cách làm, FAQ» chỉ dùng khi intent đúng là định nghĩa.

**B. Cụm và ký tự (máy đếm)**
- VTN-04 Cụm cấm bằng 0.
- VTN-05 Mỗi cụm hạn chế không quá một lần, câu chứa nó có chi tiết cụ thể.
- VTN-06 Ký tự cấm trong câu văn bằng 0: gạch ngang dài, mũi tên, dấu tick, sao, chấm tròn gõ tay, emoji.
- Ba mức theo quyết định CEO 21/10/2026: cấm hẳn, hạn chế, theo ngữ cảnh. Không cấm đại trà.

**C. Câu và đoạn**
- VTN-07 Khuôn câu: «không chỉ… mà còn», «không phải… mà là», bộ ba, hai chấm «tiết lộ», mệnh đề nhận định treo cuối câu.
- VTN-08 Nhịp: không ba đoạn liền cùng số câu; chỉ số nhịp nằm trong khoảng của 3 bài mẫu giọng.
- VTN-09 Mở bài: câu đầu sapo có chi tiết cụ thể do brief chỉ định; không bối cảnh thời đại, không câu hỏi tu từ chung, không định nghĩa.
- VTN-10 Kết bài: chốt việc người đọc làm tiếp, một thông tin cụ thể, một CTA; không «Tóm lại», «Hy vọng bài viết», «Trên đây là».
- VTN-11 Câu đầu mỗi H2 trả lời ngay; không nhắc lại heading, không câu dẫn.
- VTN-12 Câu dùng chung: phép thử đổi tên thương hiệu và ngành.
- VTN-13 Quy kết mơ hồ: «các chuyên gia», «nhiều nghiên cứu» phải có tên người, tên nguồn.

**D. Định dạng và giọng**
- VTN-14 Heading: số H2 câu hỏi không quá 1/3 ngoài FAQ; không hai H2 liền cùng khuôn mở; viết hoa như câu thường.
- VTN-15 Danh sách: chỉ cho nội dung song song; không gạch đầu dòng nhãn đậm lặp; số mục theo nội dung.
- VTN-16 In đậm: từ khoá chính một lần ở sapo, thuật ngữ lần đầu, con số cần để quyết; không in đậm cả câu.
- VTN-17 Giọng: xưng hô và tên sản phẩm theo quy tắc giọng dự án; chỗ so sánh có khuyến nghị kèm điều kiện.

**E. Theo lô**
- Câu đầu sapo, câu kết, năm chữ đầu mỗi đoạn mở H2 và khung H2 của các bài trong lô không trùng khuôn. Nối với PF-09.

**F. Quy trình hai lượt và công cụ**
- Lượt 1 viết, lượt 2 soát: máy soi, sửa, 7 câu «mắt agent», soi lại.
- Lệnh chạy, tệp quy tắc giọng và tệp tư liệu của dự án, cách đọc kết quả.
- Luật sửa: thay bằng chi tiết thật hoặc xoá; không đổi từ đồng nghĩa; không dùng công cụ viết lại.

**G. Phép thử đọc mù**
- Ai đọc, đọc gì, ghi gì, kết quả dùng vào đâu. Mẫu phiếu ba cột: Bài · Người, máy hay không chắc · Câu gây nghi.

**H. Công cụ dò AI bên ngoài**
- Không là tiêu chí đạt; chạy kèm bài mẫu để có mốc; không sửa để hạ điểm; không «humanizer».

**I. Bộ ngưỡng tạm, cần CEO chốt**
- Mọi con số chưa có nguồn nằm ở đây, ghi «tạm chọn, lý do».

**K. Ngoại lệ, minh bạch, cập nhật**
- Lời trích nguyên văn giữ nguyên; tên riêng, thuật ngữ không tính là cụm cấm.
- Khối VTN không dùng để dựng tác giả ảo hay che việc dùng AI ở nơi người đọc cần biết.
- Rà danh sách mỗi quý (chu kỳ tạm chọn); hạ mức mẫu đã thành «dấu hiệu lịch sử».

**Phụ lục**
- Bảng dấu hiệu tiếng Việt (bảng ở mục 2 của tệp này).
- Danh sách cụm cho bài SEO: trỏ `mau-van-may.json` và lớp bổ sung cho bài dài.
- Sáu cặp sai và đúng theo ngành của từng dự án, lập theo `phuong-phap-giong.md` mục 6.

## 4. Tài sản SEODO dùng lại được

| Tài sản | Đường dẫn | Dùng lại thế nào cho skill SEO content | Lưu ý |
|---|---|---|---|
| Máy soi văn, bản gốc | `/Users/doankien/.claude/skills/viet-dung-giong/scripts/soi-van.cjs` | Dùng ngay cho bài của khách: `node soi-van.cjs bai.md --quy-tac <quy-tac-viet.md dự án> --ho-so <tư liệu và brief> --json`. Bắt cụm văn máy, văn dịch, từ cấm riêng của công ty, câu dài, lặp cụm, số không có trong hồ sơ. Không dùng mạng, không ghi tệp. | Cần Node 18+ (`export PATH=$HOME/.local/node/bin:$PATH`). Đọc markdown hoặc văn bản thường, chưa đọc HTML. Chưa đo đoạn và định dạng. Báo «lặp cụm» cho chính từ khoá chính. |
| Máy soi văn, bản SEODO | `/Users/doankien/.claude/skills/viet-dung-giong-seodo/scripts/soi-van.cjs` | Chỉ dùng cho nội dung của chính SEODO (caption, bài về SEODO). | Chạy thử 11/11/2026 trên một bài blog mẫu: báo thiếu #SEODO và coi in đậm là lỗi nặng. Không hợp bài blog của khách. |
| Danh sách mẫu văn máy | `/Users/doankien/.claude/skills/viet-dung-giong/references/mau-van-may.json` (77 mẫu) · bản SEODO `/Users/doankien/.claude/skills/viet-dung-giong-seodo/references/mau-van-may.json` (85 mẫu, thêm 8 mẫu riêng SEODO) | Nền của VTN-04, VTN-05. Mỗi mẫu có lý do và cách thay, dùng được cho report QC. | Một số mẫu thuộc ngành đồ uống, không ảnh hưởng bài ngành khác. Cần thêm lớp cụm riêng cho bài blog dài (xem jsonl). |
| Luật văn phong | `/Users/doankien/.claude/skills/viet-dung-giong-seodo/references/van-phong-seodo.md` | Nguồn của ký tự cấm, cụm cấm, cụm hạn chế, kiểu câu cấm và bốn bước tự kiểm. Chép cấu trúc vào `van-tu-nhien.md`. | Viết cho caption; mức «một cụm hạn chế mỗi bài» áp cho bài dài là ngưỡng tạm. |
| Gemini soát văn dịch, văn AI | `/Users/doankien/.claude/skills/viet-dung-giong/scripts/soat-gemini.cjs` và `hang-rao-chu.cjs` cùng thư mục | Một mô hình khác đọc lại bài, đề xuất sửa cách nói; hàng rào chữ chặn đề xuất thêm số, tên, ý mới. | Gửi bài, quy tắc, hồ sơ tới Google. Cần `GEMINI_API_KEY`. Mỗi lần tối đa 12 đề xuất nên bài dài phải chạy theo từng H2. Cần người chọn đề xuất. CEO quyết có áp cho bài khách không. |
| Phương pháp tìm giọng | `/Users/doankien/.claude/skills/viet-dung-giong/references/phuong-phap-giong.md` | Cách đo giọng trên 3 đến 5 bài mẫu thật để ra quy tắc giọng dự án; cách lập sáu cặp sai và đúng theo ngành. | Nguyên tắc «không bịa giọng», «đo trên bài mẫu, không đoán» khớp luật không tự đặt con số. |
| Khuôn quy tắc viết | `/Users/doankien/.claude/skills/viet-dung-giong/templates/quy-tac-viet.md` · công cụ ghép `templates/ghep-viet.cjs` | Khuôn tệp `quy-tac-viet.md` cho từng dự án khách, đúng dạng máy soi đọc được. | Mẫu đã điền của SEODO: `/Users/doankien/.claude/skills/viet-dung-giong-seodo/seodo/quy-tac-viet.md`. |
| 7 câu «mắt agent» và luật trung thực | `/Users/doankien/.claude/skills/viet-dung-giong-seodo/SKILL.md`, mục 4 (C3, C4) và mục 5 | Bước đọc lại sau máy soi; phép thử «công ty khác chép nguyên văn vẫn đúng»; luật sửa bằng chi tiết thật. | Hai câu hỏi về ảnh và Fanpage không áp cho bài blog. |
| Bài mẫu và bài kiểm | `/Users/doankien/.claude/skills/viet-dung-giong-seodo/vi-du/SD-1023-02-ban-may.md` (bản cố tình viết kiểu AI) · `scripts/*.test.cjs` | Dùng làm bài kiểm khi mở rộng máy soi cho bài dài; mẫu cách viết bài kiểm `node --test`. | Bài kiểm `soi-van.test.cjs` bản gốc chạy đạt 5/5 ngày 11/11/2026. |
| Quyết định của CEO | `/Users/doankien/.claude/projects/-Users-doankien-doankien-academy/memory/seodo-copy-no-ai-style.md` | Căn cứ cho ba mức cấm, hạn chế, theo ngữ cảnh và cho luật mở bài bằng nỗi đau cụ thể. | Danh sách đầy đủ theo ghi nhớ nằm ở `seodo-brand/so-tay-template/tools/build_content.py`. |

Chưa có sẵn, cần dựng thêm (đề xuất lớp b trong jsonl): bản máy soi cho bài dài đo được số câu mỗi đoạn, chuỗi đoạn cùng độ dài, bộ ba, tỉ lệ H2 câu hỏi, mật độ in đậm, gạch đầu dòng nhãn đậm, miễn «lặp cụm» cho từ khoá và LSI, đọc HTML. Nên đặt ở `seodo-skills/cong-cu/`, không sửa tệp trong skill gốc.

## 5. Điều rút từ nguồn ngoài, kèm mức tin cậy

| Điều rút ra | Nguồn | Mức tin cậy |
|---|---|---|
| Danh mục dấu hiệu văn AI chia nhóm: nội dung, ngôn ngữ, định dạng, câu trò chuyện sót lại, lỗi mã, lỗi nguồn. Các dấu hiệu chỉ là gợi ý. Dấu hiệu đổi theo đời mô hình (gạch ngang dài, giọng quảng bá, câu tóm tắt cuối đoạn nay xếp vào «lịch sử»). | Wikipedia: Signs of AI writing | Khá. Do cộng đồng biên tập viên đúc kết từ nhiều bản nháp, có dẫn nghiên cứu. Viết cho bách khoa thư tiếng Anh, không phải cho blog marketing tiếng Việt. |
| Người thường phân biệt văn người và văn máy gần mức ngẫu nhiên. Một bản thảo 2025 được trang dẫn: người chấm có kinh nghiệm nhận đúng 90% văn AI, nhận nhầm 3,3% văn người. Danh mục tham khảo của trang có bài của Russell và cộng sự (2025) kết luận người hay dùng ChatGPT để viết dò văn AI chính xác. | Wikipedia, mục Caveats và danh mục tham khảo | Vừa. Số liệu đọc qua trang Wikipedia, chưa mở bài gốc. |
| Mô hình có khác biệt hệ thống về ngữ pháp và tu từ so với người và ít biến thiên phong cách hơn. GPT-4o dùng mệnh đề phân từ gấp 5,3 lần, danh hoá gấp 2,1 lần. | Reinhart và cộng sự, PNAS 2025 | Cao cho tiếng Anh. Chưa có cho tiếng Việt. |
| Từ vựng «thừa» tăng đột ngột sau khi có LLM; ước tính ít nhất 13,5% tóm tắt y sinh năm 2024 có qua LLM. | Kobak và cộng sự, Science Advances 2025 (chỉ đọc tóm tắt) | Cao cho văn khoa học tiếng Anh. Ít liên quan trực tiếp tới blog tiếng Việt. |
| Công cụ dò AI là mô hình xác suất, luôn có dương tính giả, kém đi với văn pha người và máy, với văn đã «humanize», với loại văn khác dữ liệu huấn luyện. Không quyết định dựa trên một kết quả; nên lấy mốc từ nhiều bài cùng tác giả. | Ahrefs (hai bài về công cụ dò) | Khá. Ahrefs cũng bán công cụ dò nên có lợi ích liên quan. |
| Bảy công cụ dò báo nhầm trung bình 61,22% bài luận TOEFL của người viết không phải bản ngữ; 97,80% bài bị ít nhất một công cụ báo. | Liang và cộng sự 2023 | Cao cho bối cảnh đã đo (tiếng Anh, 91 bài). Công cụ đã đổi nhiều từ 2023. |
| 600.000 trang ở top 20: tương quan giữa tỉ lệ AI và thứ hạng là 0,011; 4,6% trang thuần AI, 13,5% thuần người, 81,9% pha trộn; trang đứng số 1 có xu hướng ít AI hơn một chút. | Ahrefs, 7/2025 | Vừa. Tương quan, dựa trên công cụ dò của chính Ahrefs. |
| 42.000 trang blog ở top 10: bài công cụ xếp là «người viết» chiếm vị trí 1 khoảng 80%, bài thuần AI khoảng 9 đến 10%. Khuyến nghị: người rà ở mỗi bước có AI, biên tập do người làm, thêm ý kiến chuyên gia và dữ liệu riêng, theo dõi kết quả theo cách sản xuất. | Semrush, dữ liệu 11/2025 | Vừa. Tương quan, dựa trên GPTZero, không nêu sai số của công cụ. |
| Thêm thông tin mới so với các trang đang xếp hạng: dữ liệu gốc, kinh nghiệm trực tiếp, ý kiến chuyên gia, câu hỏi chưa ai trả lời. Diễn đạt lại không thêm thông tin. Google chưa xác nhận dùng điểm «information gain». | Ahrefs: Information Gain · Semrush: Information Gain | Khá về cách làm. Thấp về việc đây có phải yếu tố xếp hạng. |
| Google không cấm nội dung AI; yêu cầu kiểm sự thật, có giá trị thêm; nhiều trang không thêm giá trị là scaled content abuse; khuyên nói rõ ai viết và viết thế nào, không dựng tác giả giả. | Google Search Central (ba trang) | Cao. Nguồn chính thức. Đã phân tích kỹ ở `2-content.md`. |
| Dấu hiệu văn ChatGPT bản tiếng Việt (gạch ngang dài, đoạn đều, kết luận, lạm dụng danh sách). | howmanywords.app | Thấp. Trang quảng bá công cụ dò, không ghi tác giả, ví dụ đều bằng tiếng Anh. Chỉ dùng để đối chiếu, không làm căn cứ. |

## 6. Các trang đã mở (11/11/2026)

Mở bằng công cụ đọc trang; nội dung được diễn đạt lại.

1. Wikipedia: Signs of AI writing, đọc đủ ba phần của trang: https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing
2. Wikipedia tiếng Việt: Viết bài bằng mô hình ngôn ngữ lớn (trang quy định, không có danh mục dấu hiệu): https://vi.wikipedia.org/wiki/Wikipedia:Viết_bài_bằng_mô_hình_ngôn_ngữ_lớn
3. Google: Guidance on using generative AI content: https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
4. Google: Creating helpful, reliable, people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
5. Google: Spam policies, mục scaled content abuse: https://developers.google.com/search/docs/essentials/spam-policies
6. Ahrefs: AI-Generated Content Does Not Hurt Your Google Rankings: https://ahrefs.com/blog/ai-generated-content-does-not-hurt-your-google-rankings/
7. Ahrefs: What Is Information Gain in SEO?: https://ahrefs.com/blog/information-gain/
8. Ahrefs: How Do AI Content Detectors Work?: https://ahrefs.com/blog/how-do-ai-content-detectors-work/
9. Ahrefs: What's the Point of AI Detectors?: https://ahrefs.com/blog/whats-the-point-of-ai-detectors/
10. Ahrefs: E-E-A-T: https://ahrefs.com/blog/eeat-seo/
11. Semrush: Does AI Content Rank in Search?: https://www.semrush.com/blog/does-ai-content-rank-in-search-data-study/
12. Semrush: Does Google Penalize AI Content?: https://www.semrush.com/blog/does-google-penalize-ai-content/
13. Semrush: Information Gain: https://www.semrush.com/blog/information-gain/
14. Reinhart và cộng sự, «Do LLMs write like humans?», bản đầy đủ: https://arxiv.org/html/2410.16107
15. Liang và cộng sự, «GPT detectors are biased against non-native English writers», bản đầy đủ: https://arxiv.org/html/2304.02819v3
16. Kobak và cộng sự, «Delving into LLM-assisted writing in biomedical publications through excess vocabulary», chỉ phần tóm tắt: https://arxiv.org/abs/2406.07016
17. howmanywords.app, bài về dấu hiệu văn ChatGPT (tin cậy thấp): https://howmanywords.app/vi/blog/dau-hieu-phong-cach-viet-chatgpt

Không mở được, nên không dùng làm căn cứ: trang của OpenAI về bộ phân loại văn AI (lỗi 403) và bản tạp chí Patterns của bài Liang và cộng sự (lỗi 403). Đã tìm trang Wikipedia tiếng Việt tương ứng với «Signs of AI writing» bằng ô tìm kiếm của vi.wikipedia.org: chưa có.

Tệp nội bộ đã đọc: `KHUON-SKILL.md`, `LUAT-DUYET.md`, tám skill trong đề bài, `tieu-chuan/ky-thuat-viet-bai.md`, `tieu-chuan/html-ngu-nghia-bo-cuc-blog.md`, mục lục hai cẩm nang (7 phương pháp, 9 bước), `bao-cao-google/2-content.md`, toàn bộ tài sản ở mục 4.

## 7. Giới hạn

Nói thẳng những điều bộ đề xuất này không bảo đảm được:

1. **Không bảo đảm «không ai nhận ra».** Khối VTN chỉ gỡ các dấu hiệu đã có trong danh sách. Theo các nghiên cứu Wikipedia dẫn, người chấm có kinh nghiệm nhận ra văn máy tốt hơn nhiều so với người thường, và dấu hiệu đổi theo từng đời mô hình. Đạt VTN nghĩa là «hết dấu hiệu đã biết tại ngày chấm».
2. **Chất người phụ thuộc khách.** Khách không cấp tình huống thật, số liệu, ảnh, ý kiến chuyên gia thì bài chỉ sạch câu chữ, vẫn rỗng. Bộ đề xuất chọn ghi «cần khách bổ sung» thay vì bịa; hệ quả là có bài phải lùi lịch hoặc ngắn đi.
3. **Máy soi là phép khớp mẫu.** Nó bắt cụm và ký tự, không hiểu nghĩa. Bài né hết cụm mà vẫn theo khuôn sẽ lọt. Nó cũng có thể báo nhầm (ví dụ chữ «hàng đầu» trong một tên riêng). Bản hiện tại chưa đo đoạn, chưa đo định dạng, chưa đọc HTML, và được viết cho caption ngắn.
4. **Mọi ngưỡng số mới đều là tạm.** Chưa nguồn nào đưa ngưỡng cho tiếng Việt. Các ngưỡng «một lần mỗi khuôn», «không ba đoạn liền cùng số câu», «H2 câu hỏi không quá 1/3» là phương án tạm để CEO chốt. Cách chắc hơn là lấy ngưỡng từ số đo trên bài mẫu của từng dự án.
5. **Phần tiếng Việt là tổng hợp.** Nghiên cứu ngôn ngữ tìm được đều làm trên tiếng Anh. Bảng dấu hiệu tiếng Việt dựa trên danh sách nội bộ của SEODO và phép chuyển từ dấu hiệu tiếng Anh; chưa được kiểm trên một tập bài tiếng Việt có nhãn.
6. **Công cụ dò AI không đáng làm thước.** Chúng cho xác suất, có dương tính giả, và chưa tìm thấy nguồn nào đo độ chính xác trên tiếng Việt. Điểm thấp không chứng minh bài tốt; điểm cao không chứng minh bài do máy viết.
7. **Đọc mù có mẫu nhỏ.** Một người đọc một hoặc hai bài mỗi lô không cho kết luận thống kê. Giá trị chính của bước này là các câu bị gạch, dùng để cập nhật danh sách.
8. **QC vẫn là máy chấm máy.** Agent QC là mô hình ngôn ngữ, có cùng điểm mù với agent viết. Ba thứ bù lại: máy soi theo luật cố định, một mô hình khác đọc lại (Gemini), và người thật (khách, người đọc mù, CEO).
9. **Văn tự nhiên va với vài ngưỡng hiện có.** Chỉ tiêu 40 đến 80 LSI kèm số lần lặp, tỉ lệ từ khoá trong H2 và H3, yêu cầu kết bài «tóm tắt», quy tắc in đậm từ khoá đều kéo bài về phía khuôn. Những chỗ này `2-content.md` đã nêu (L-01, PF-08) và cần CEO quyết ở nguồn; trước khi quyết, khối VTN chỉ làm được trong khoảng còn lại.
10. **Không chứng minh được tác động tới thứ hạng.** Hai nghiên cứu lớn cho kết quả khác nhau và đều là tương quan dựa trên công cụ dò. Báo cáo không hứa bài «văn tự nhiên» sẽ lên hạng.
11. **Mục tiêu là chất lượng văn, không phải che giấu.** Google khuyên nói rõ ai viết và viết thế nào ở nơi người đọc cần biết, và coi tác giả dựng lên là lừa dối. Khối VTN không thay cho quyết định của CEO về việc ghi chú AI hỗ trợ.
12. **Số liệu nguồn ngoài đọc qua công cụ tóm tắt trang.** Trước khi chép con số nào vào tài liệu chính thức hoặc gửi khách, nên mở lại trang gốc để đối chiếu.

## 8. Các điểm cần CEO quyết (17 dòng lớp b trong jsonl)

| Điểm | Phương án đề xuất |
|---|---|
| Khối VTN có quyết định bài đạt không | Tạm: cụm cấm, ký tự cấm và tư liệu không truy được là lỗi phải sửa; còn lại báo riêng. |
| Bộ ngưỡng tạm của VTN | Chốt một lần ở `van-tu-nhien.md`; ưu tiên lấy từ số đo bài mẫu. |
| Đọc mù do người làm mỗi lô | Một người, một bài mỗi lô, lẫn với bài mẫu. Tăng thời gian mỗi lô. |
| Nguồn học giọng | Đổi «3 bài gần nhất» thành «3 bài mẫu giọng đã chốt». |
| Sửa KT-11 (kết bài), KT-04 và KT-08 (in đậm), AI-01 (câu mở bằng tên thực thể), B-05 | Sửa theo hướng ghi trong jsonl. |
| Bài và cụm không có tư liệu | Lùi trong Calendar, làm cụm đủ tư liệu trước. |
| Số chữ mỗi H2 | Ghi theo nội dung từng phần, bỏ con số tối thiểu chung. |
| Phỏng vấn chuyên gia mỗi cụm; người làm nghề phía khách đọc một bài mỗi lô | Thêm việc cho khách và Account. |
| Dùng Gemini soát bài của khách | Cần chìa API, gửi nội dung tới Google, cần người chọn đề xuất. |
| Dựng máy soi cho bài dài | Agent tự làm trong `seodo-skills/cong-cu/`, có bài kiểm. |
| Kiểm kê dấu vết văn máy trên bài đã đăng | Nằm ngoài khối lượng «Tối ưu Content lên TOP». |
