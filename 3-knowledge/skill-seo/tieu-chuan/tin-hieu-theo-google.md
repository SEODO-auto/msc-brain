# Tín hiệu B.0, nghiệm thu, cannibalization và bài mới đăng: đọc số và sửa theo Google

**Dùng chung cho skill:** `doc-tin-hieu-b0` (mục 1–5, 8) · `nghiem-thu-bo-content` (mục 4–8) · `xu-ly-cannibalization` (mục 3, 9–11) · `dang-bai-website` (mục 4, 6, 12)

**Nguồn:** tài liệu chính thức của Google và bài của Ahrefs, Semrush, danh sách ở cuối tệp, đã mở từng trang để kiểm ngày 11/11/2026. Chỗ nào là quy ước của SEODO thì ghi rõ «SEODO chọn».

**Phạm vi:** tệp này nói cách đọc số, cách kiểm và cách sửa cho đúng với Google. Ngưỡng, điều kiện chặn cứng, mốc tuần, số vòng xử lý và hồ sơ leo thang vẫn theo `nguong-b0.md`; tệp này không đổi con số nào ở đó. Mọi cách kiểm ở đây chỉ thêm nhãn, «Cảnh báo» và «Tư vấn» cạnh kết quả; kết luận Đạt, Không đạt, vi phạm chặn cứng vẫn theo số của `nguong-b0.md` (danh sách chỗ nguồn ngoài nói khác: mục 12 của tệp đó). Các phần đã có ở tệp khác thì trỏ sang, không chép lại:

- Định nghĩa click, impression, position; độ trễ và giới hạn dữ liệu Search Console: `do-luong.md` mục 13, 14.
- Page indexing, báo cáo tình trạng site, Request indexing, số bất thường: `do-luong.md` mục 7, 8, 9, 16.
- Redirect, canonical, sitemap, structured data, kiểm sau sửa: `thuc-thi-onsite.md`, các mục cùng tên.

## 1. Đọc impression, position và URL khi chấm B.0

- **Ít impression chưa nói được Google chưa nhận trang.** Impression chỉ tính khi link nằm trên trang kết quả người tìm đang mở. Kết quả ở trang 2 trở đi chỉ có impression khi có người lật tới. Từ khoá đứng sâu vì vậy gần như không có impression dù đang xếp hạng. Đọc tín hiệu ① cùng tín hiệu ②.
- **Position chỉ ghi khi có impression.** Đó là vị trí cao nhất của link thuộc site (hoặc thuộc trang), rồi lấy trung bình. Một người tìm cụ thể có thể thấy vị trí khác. Google ghi không nên bám vào con số vị trí tuyệt đối. Vị trí Search Console để ở cột tham khảo; tín hiệu ② vẫn lấy từ rank tracker.
- **Hai kiểu đếm.** Bảng Queries đếm theo tài sản: hai link của site trong một lần tìm là một impression. Bảng Pages đếm theo trang: mỗi URL một impression. Tổng impression các URL của một từ khoá vì vậy có thể lớn hơn impression của từ khoá ở bảng Queries. Phép chia 10% của điều kiện chặn cứng giữ đúng cách tính ở `nguong-b0.md` mục 4: impression từng URL chia cho tổng impression của từ khoá đó. Ghi thêm ở «Cảnh báo» tỉ lệ thứ hai, tính trên tổng impression các URL ở bảng Pages đã lọc theo truy vấn; hai cách ra kết quả khác nhau thì kèm «Tư vấn».
- **Ba trạng thái của một từ khoá chính:** «đúng URL», «sai URL», «không có dữ liệu GSC». Truy vấn có quá ít người tìm bị Search Console ẩn và bị loại khi lọc theo truy vấn, nên từ khoá ngách có thể vắng mặt dù trang vẫn hiện. Từ «không có dữ liệu GSC» tính là chưa có impression khi chấm ① (`nguong-b0.md` mục 3); nhãn là thông tin. Bảng theo cụm ghi hai tỉ lệ: trên toàn mẫu và trên số từ có dữ liệu. Ngưỡng 70% so trên toàn mẫu như `nguong-b0.md` mục 4; tỉ lệ thứ hai là số tham khảo ghi ở «Cảnh báo», không dùng để so ngưỡng.
- **URL trong Search Console là canonical do Google chọn.** URL nhận impression khác URL đích: chạy URL Inspection cho URL đích, đọc Google-selected canonical. Là URL kia thì gắn nhãn «trùng nội dung». Mỗi URL có canonical riêng thì gắn nhãn «hai trang khác nội dung». Nhãn đi kèm từ khoá khi chuyển `xu-ly-cannibalization`; từ khoá vẫn tính là sai URL ở tín hiệu ①.

## 2. Kéo số qua Search Console API

Quy tắc chung (dữ liệu đã chốt, ngày theo giờ Thái Bình Dương, `rowLimit`): `do-luong.md` mục 14. Thêm cho B.0:

- Nhóm theo `query` và `page` thì số liệu gộp theo trang, theo URL canonical.
- Bộ lọc `equals` phân biệt chữ hoa, chữ thường ở chiều `query` và `page`; `contains` thì không. Lọc bằng `equals` thì chuỗi lọc trùng từng ký tự với truy vấn Search Console ghi nhận.
- API trả các dòng đứng đầu, không cam kết đủ mọi dòng. Từ khoá không có dòng trả về gắn nhãn «không có dữ liệu GSC»; khi chấm ① tính là chưa có impression (`nguong-b0.md` mục 3).
- Tệp nộp ghi tham số đã gọi: tài sản, ngày đầu, ngày cuối, loại tìm kiếm, chiều, bộ lọc, `dataState`, `rowLimit`. Kỳ sau gọi lại đúng tham số đó.

## 3. Hai URL cùng một truy vấn: ba nhãn

Hệ thống đa dạng site của Google thường không hiện quá hai kết quả của cùng một site ở nhóm kết quả đầu. Hai URL của site cùng hiện cho một truy vấn vì vậy là ca Google cho phép. Điều kiện chặn cứng 10% của `nguong-b0.md` vẫn tính như cũ: từ 2 URL trên 10% là vi phạm. Mỗi vi phạm gắn thêm một nhãn để Leader SEO và `xu-ly-cannibalization` biết đang gặp ca nào:

| Nhãn | Dấu hiệu | Lấy từ đâu |
| --- | --- | --- |
| Cùng hiện | Hai URL có impression trong cùng những ngày, vị trí gần nhau | Search Console: lọc truy vấn, xem từng URL theo ngày |
| Thay phiên | Ngày này URL này có impression, ngày khác URL kia; hoặc hai URL thay nhau giữ hạng theo tuần | Search Console theo ngày; lịch sử thứ hạng theo URL của rank tracker |
| Thoáng qua | URL thứ hai chỉ hiện một đoạn ngắn trong kỳ rồi mất | Như trên |

- Cách chia ba nhãn do SEODO suy từ trang Google về hệ thống xếp hạng, trang định nghĩa impression và bài của Ahrefs. Google không công bố quy trình này. Nguồn không có ngưỡng số ngày: ghi số ngày mỗi URL có impression trong kỳ làm bằng chứng và nêu lý do chọn nhãn.
- Nhãn là thông tin, không đổi kết quả chặn cứng. Ca «cùng hiện» và «thoáng qua» vẫn là vi phạm; ghi thêm «Cảnh báo» (nhãn, số ngày, lời Google ở đầu mục này) và «Tư vấn» cho Leader SEO: nên theo dõi hay xử lý, vì sao. `xu-ly-cannibalization` vẫn xếp dạng và soạn bước sửa; Leader SEO quyết «theo dõi» thì mới dừng sửa (Leader SEO chốt 12/11/2026, chi tiết ở `nguong-b0.md` mục 4, 12).
- Rank tracker không có lịch sử theo URL: ghi «chưa có lịch sử theo URL», gắn nhãn theo Search Console.
- Xem mọi URL của site cho một truy vấn: thêm `&filter=0` vào cuối URL trang kết quả Google để bỏ gom kết quả cùng tên miền. Đây là mẹo Ahrefs nêu (bài cập nhật 10/1/2024); Google không công bố tham số này. Kết quả không khác bản thường thì ghi «tham số không có tác dụng» và bỏ qua. Tín hiệu ③ vẫn chấm trên trang kết quả thường.

## 4. Ngày index của một URL

- URL Inspection chỉ có ngày crawl gần nhất (Last crawl). Search Console không có trường ngày được index lần đầu.
- Mốc dùng thay, theo thứ tự: (1) ngày đầu tiên URL Inspection ghi «URL is on Google», lấy từ hồ sơ bằng chứng của `dang-bai-website`; (2) ngày đầu tiên URL có impression trong báo cáo Performance. Ghi mốc nào đã dùng cạnh ngày.
- Không có cả hai: ghi «chưa có ngày index», không điền ngày đoán.
- Hai mốc này là SEODO chọn để mốc 4 tuần và 6–8 tuần có ngày lấy từ công cụ. Ghi vào «Cần Leader SEO quyết» ở lần đầu dùng cho một dự án.

## 5. Bốn kiểm loại trừ

Dùng khi một cụm tụt so với kỳ trước (B.0), khi xếp bậc 4, và khi lập hồ sơ leo thang. Ghi kết quả từng kiểm kèm ngày xem:

| Kiểm | Xem ở đâu | Có thì |
| --- | --- | --- |
| Manual actions | Search Console (`do-luong.md` mục 8) | Báo Leader SEO ngay; ghi «Cảnh báo» cạnh kết luận về content hay từ khoá, kèm «Tư vấn» |
| Security issues | Search Console (`do-luong.md` mục 8) | Báo Leader SEO ngay; ghi «Cảnh báo» cạnh kết luận về content hay từ khoá, kèm «Tư vấn» |
| Đợt cập nhật xếp hạng của Google rơi vào kỳ đo | Danh sách ranking updates tại status.search.google.com | Ghi tên đợt và ngày cạnh kết luận, đưa vào «Cần Leader SEO quyết» |
| Lỗi dữ liệu Search Console; lỗi kỹ thuật toàn site | Trang Data anomalies (`do-luong.md` mục 16); Page indexing, Crawl stats, robots.txt, mã trạng thái máy chủ | Lỗi dữ liệu: ghi chú cạnh số. Lỗi kỹ thuật: chuyển `ke-hoach-onsite` |

- Ngành có mùa vụ: so cùng kỳ năm trước (`do-luong.md` mục 16, điểm 3).
- Bốn kiểm này đi kèm hồ sơ leo thang. Hồ sơ vẫn gồm đúng bốn thứ ở `nguong-b0.md` mục 8.
- Kết quả kiểm là «Cảnh báo» và «Tư vấn» cho Leader SEO. Kết luận Đạt, Không đạt, bậc 4 và việc leo thang vẫn theo ngưỡng và mốc của `nguong-b0.md`.

## 6. Bậc 1: URL chưa index, việc theo từng lý do

Kiểm bằng URL Inspection. Toán tử `site:` không trả đủ mọi URL đã index nên không dùng làm bằng chứng. Các trường phải ghi: `do-luong.md` mục 7. «URL is on Google» nghĩa là URL đủ điều kiện hiện trên kết quả; Google không bảo đảm URL sẽ hiện. Bản index có thể khác bản đang chạy: bấm «Test live URL» để xem bản đang chạy.

| Lý do ở Page indexing | Google mô tả | Việc đề xuất | Trả về |
| --- | --- | --- | --- |
| Crawled - currently not indexed | Đã crawl, chưa index. Google ghi đây là thông báo thường gặp, chưa chắc là lỗi | Chạy URL Inspection tìm thứ đang chặn trang; so nội dung với các trang cùng cụm | Nội dung: A.2, A.3 · Kỹ thuật: `ke-hoach-onsite` (4.1) |
| Discovered - currently not indexed | Đã biết URL, chưa crawl | Không có cách sửa trực tiếp. Kiểm URL có trong sitemap và có link nội bộ từ trang đã index, rồi chờ | A.6 |
| Duplicate without user-selected canonical · Duplicate, Google chose different canonical than user | Google coi trang này trùng một trang khác | Đọc Google-selected canonical; xử lý theo mục 9. Chưa sửa thì không yêu cầu index lại | `xu-ly-cannibalization` |
| URL marked 'noindex' · URL blocked by robots.txt | Trang bị chặn index hoặc chặn crawl | Gỡ chặn nếu là URL đích | `ke-hoach-onsite` (4.1) |
| Soft 404 | Trang hiện nội dung «không tìm thấy» mà mã trả về không là 404 | Trang có nội dung thật: bổ sung nội dung chính. Trang đã gỡ: trả 404 | `ke-hoach-onsite` (4.1) |
| Page with redirect | URL chuyển hướng, không được index | Kiểm đích của chuyển hướng có đúng URL trong Keyword Map | `ke-hoach-onsite` (4.1) |

- Lý do khác: xếp theo bảng ở `do-luong.md` mục 7.
- Request indexing chỉ đề xuất sau khi đã sửa nguyên nhân, cho URL quan trọng nhất, một lần mỗi URL. Nhiều URL thì dựa vào sitemap. Hạn mức và thời gian: `do-luong.md` mục 9.
- Google ghi nên chờ ít nhất một tuần sau khi nộp sitemap hoặc yêu cầu index rồi mới coi là có vấn đề. Xem lại trạng thái index sau mốc đó; mốc đo lại sau khi sửa vẫn là 2–4 tuần (`nguong-b0.md` mục 1).
- Ca trùng lặp: sau khi sửa nội dung, Google có thể giữ các trang trong cụm trùng tới hai tuần.
- Đích là bản canonical của mỗi URL đích trong Keyword Map được index. Google không cam kết crawl, index hay hiển thị một trang nào. Không đặt đích 100% URL; URL chưa index không mặc nhiên là lỗi thực thi.

## 7. Bậc 2 và bậc 3: kiểm thêm

**Bậc 2 (đã index, 0 impression cho từ khoá chính):**

- Đối chiếu rank tracker khi xếp bậc 2. Search Console 0 impression mà rank tracker có vị trí cho URL đích: vẫn xếp bậc 2 như Cẩm nang mục 7.3 (đã index, 0 impression), ghi «Cảnh báo: rank tracker có vị trí, có thể đứng sâu hoặc truy vấn bị ẩn» (mục 1) kèm vị trí và ngày, và «Tư vấn» nên xét thêm nguyên nhân bậc 3 hay không.
- Google nêu ba lý do một trang đã index mà không hiện: nội dung không liên quan tới truy vấn; chất lượng nội dung thấp; quy tắc robots meta chặn hiển thị. Kiểm thẻ meta robots và header `X-Robots-Tag` của URL trước khi xét nội dung.
- Title và H1: từ khoá chính có trong `<title>` và trong tiêu đề chính của trang; title riêng biệt so với các trang khác trong cụm.
- Sai search intent: so loại nội dung và định dạng của bài với top 10 hiện tại, ghi mục nào lệch. SERP nặng video, trang sản phẩm hoặc trang công cụ: ghi «bài viết khó thắng với định dạng này».

**Bậc 3 (có impression, vị trí ngoài 100):**

- Dự án có công cụ backlink: ghi DR của tên miền và số tên miền trỏ về của từng trang top 10, đặt cạnh số của URL đích. Top 10 có trang thuộc site có DR ngang hoặc thấp hơn khách: nguyên nhân nghiêng về nội dung và intent. Mọi trang top 10 đều có số tên miền trỏ về cao hơn hẳn URL đích: ghi nguyên nhân «thiếu link so với top 10», không đề xuất viết thêm bài. Phần offpage của cụm vẫn theo `nguong-b0.md` mục 7; điểm này đưa vào «Cần Leader SEO quyết».
- DR là chỉ số riêng của Ahrefs, Google không dùng. Không có công cụ thì ghi «chưa có số», không ước lượng.

**Trước khi đề xuất viết thêm bài:** mở trang đứng đầu của truy vấn còn thiếu. Trang đó có hạng nhờ một chủ đề rộng hơn mà site đã có bài: đề xuất thêm một phần vào bài hiện có. Truy vấn là một chủ đề riêng thì mới đề xuất bài mới.

## 8. Cột Tính năng SERP và ba số cấp cụm

**Cột Tính năng SERP** (bảng B.0, trang tính Theo từ khoá): với mỗi từ khoá chính ghi có AI Overview không, có featured snippet không, website khách có được dẫn trong đó không. Lấy từ rank tracker nếu công cụ có cột này; không có thì mở SERP của từ khoá chính, không kèm brand, ghi tay kèm ngày. Cột này giải thích từ khoá hạng tốt mà ít click (`do-luong.md` mục 16, điểm 4).

**Ba số cấp cụm** (phiếu nghiệm thu): số tham khảo, không có ngưỡng, không thay ba tín hiệu.

| Số | Cách lấy |
| --- | --- |
| Tỉ lệ từ khoá của cụm (chính và phụ) đã có hạng | Rank tracker. Không có thì: số từ khoá có impression trong Search Console trên tổng số từ khoá của cụm trong Keyword Map |
| Click của URL hub so với tổng click các URL spoke | Search Console, bảng Pages, cùng khoảng ngày của kỳ |
| Số từ khoá của cụm có AI Overview hoặc featured snippet dẫn website khách | Cột Tính năng SERP |

## 9. Trùng nội dung: nhận diện và chọn bản chính

- Google gom các trang có nội dung chính giống hoặc rất giống nhau thành một cụm và chọn một URL làm canonical. Nhận diện: URL Inspection của URL này ghi Google-selected canonical là URL kia, hoặc Page indexing ghi lý do «Duplicate…».
- Hai hướng xử lý: làm nội dung hai trang khác nhau rõ ràng, khi cả hai cần tồn tại và nhắm hai ý định khác nhau; hoặc chỉ định bản chính.
- Chỉ định bản chính, theo độ mạnh tín hiệu Google ghi: redirect vĩnh viễn (mạnh) · `rel="canonical"` (mạnh) · có mặt trong sitemap (yếu). Các tín hiệu cộng dồn và cùng chỉ về một URL. Link nội bộ trỏ về URL canonical.
- Khai canonical là gợi ý; Google có thể chọn URL khác.
- Không dùng robots.txt, công cụ Removals hay noindex để chọn bản chính trong cùng một site.
- Nội dung trùng mà cần giữ cả hai trang cho người dùng: khai `rel="canonical"` về bản chính. Không cần giữ: 301 theo mục 10.
- Cách đặt thẻ canonical và kiểm sau sửa: `thuc-thi-onsite.md`, mục «Canonical và phân trang», «Kiểm sau sửa».

**Hai bài khác nội dung, cùng intent: ba cách không dùng** (theo Ahrefs và Semrush):

| Cách | Vì sao không dùng |
| --- | --- |
| Canonical | Chỉ dành cho trang trùng hoặc gần trùng nội dung |
| Noindex | Trang rời kết quả, không dồn tín hiệu về trang kia. Semrush coi đây là lựa chọn cuối, cho trang tag mỏng không backlink, ít traffic |
| Gỡ từ khoá hoặc link nội bộ để «giảm tối ưu» một trang | Ảnh hưởng luôn các từ khoá khác của trang đó |

## 10. Gộp bài và 301

**Trước khi đề xuất gộp,** lập bảng so hai URL:

| Số | Lấy từ đâu |
| --- | --- |
| Số tên miền trỏ về | Công cụ backlink của dự án; không có thì ghi «chưa có số» |
| Thứ hạng và impression cho từ khoá đang tranh | Rank tracker; Search Console |
| Click toàn trang trong kỳ | Search Console, bảng Pages |
| Các truy vấn khác mà URL sắp bỏ đang có click | Search Console: lọc theo trang, xem bảng Queries |

- URL mạnh hơn ở ba số đầu là URL nên giữ. URL đó khác URL đích trong Keyword Map: đề xuất đổi Keyword Map qua nhật ký thay đổi, đưa vào «Cần Leader SEO quyết»; không gộp ngược.
- URL sắp bỏ còn click từ truy vấn riêng: không đề xuất gộp. Chuyển sang tách intent hoặc để nguyên; ghi lý do và danh sách truy vấn vào «Cần Leader SEO quyết». Nguồn không có ngưỡng click: agent ghi số và nêu phương án.

**Khi gộp:** làm đủ các việc ở `thuc-thi-onsite.md`, mục «Đổi URL và chuyển trang» và «Redirect»: 301 hoặc 308 phía máy chủ, một bước, sửa link nội bộ, sửa sitemap, giữ redirect ít nhất 1 năm. Thêm cho ca gộp bài:

- Trang giữ lại chứa phần nội dung đã gộp. Dồn về một trang không liên quan thì Google có thể coi là soft 404.
- Thứ hạng có thể dao động tạm thời sau khi đổi.

**Ba dòng kiểm sau gộp,** ghi trong đề xuất:

1. Mọi link nội bộ từng trỏ URL cũ đã trỏ thẳng URL giữ lại.
2. URL cũ đã rời sitemap.
3. Dữ kiện của phần nội dung chuyển sang đã đối chiếu lại, còn đúng.

## 11. Tách hai trang bằng title, H1 và internal link

- Mỗi trang một `<title>` riêng, mô tả đúng nội dung trang, ngắn gọn, không lặp từ khoá. Title mới đạt khi đọc hai title là biết hai trang nhắm hai ý định nào.
- H1 là tiêu đề chính, nổi bật nhất trang, khớp ý `<title>`.
- Google có thể lấy chữ hiển thị trên kết quả từ `<title>`, tiêu đề chính, heading, `og:title`, anchor trong trang, hoặc chữ của link trỏ về trang. Phiếu ghi kèm các anchor đang trỏ về hai trang, để vòng sửa internal link dùng.
- Sửa internal link gồm hai việc: chữ của anchor và đích của link. Link nội bộ đang trỏ URL nhiễu mà ngữ cảnh nói về chủ đề của URL đích thì đổi đích sang URL đích. Link nhất quán về một URL giúp Google hiểu URL nào là bản chính; anchor cho Google biết trang đích nói về gì.
- Sau khi sửa xong: Request indexing một lần cho mỗi URL đã sửa, trong hạn mức (`do-luong.md` mục 9); ghi ngày vào phiếu. Với ca trùng nội dung, Google có thể giữ cụm trùng tới hai tuần sau khi sửa. Mốc đo lại 2–4 tuần của `nguong-b0.md` giữ nguyên.

## 12. Bài mới đăng: kiểm kỹ thuật theo Google

Dùng cho `dang-bai-website`. Phần chữ của bài (tiêu đề, mô tả, alt, anchor) do brief và bản cuối quyết. Agent đăng bài kiểm phần hiển thị và mã; lệch thì ghi vào phần nộp.

| Hạng mục | Kiểm gì | Ghi chú |
| --- | --- | --- |
| Ảnh | Chèn bằng thẻ `<img>` có `src`, vì Google không index ảnh CSS. Định dạng Google hỗ trợ: BMP, GIF, JPEG, PNG, WebP, SVG, AVIF. Alt và tên tệp đúng bản cuối | Tiêu chí viết alt, tên tệp: `ky-thuat-viet-bai.md`, KT-07 |
| Ảnh đại diện | Có `og:image` hoặc `primaryImageOfPage` trỏ ảnh của bài | Google khuyên tránh ảnh chung chung như logo và ảnh có chữ. Gặp thì ghi vào phần nộp, không tự đổi ảnh |
| Ngày tháng | Ngày đăng hoặc ngày cập nhật hiện trên trang, có nhãn. `datePublished`, `dateModified` trong dữ liệu Article khớp ngày hiển thị, đúng múi giờ. Không có ngày tương lai | Ngày ở cột NGÀY ĐĂNG trùng ngày trên trang |
| Dữ liệu Article | Google không đặt thuộc tính bắt buộc; nên có `headline`, `image`, `datePublished`, `dateModified`, `author` (kiểu `Person`, có `name` và `url`; mỗi tác giả một mục; `name` chỉ ghi tên). Ảnh crawl được, tối thiểu 50.000 điểm ảnh (rộng nhân cao), nên có các tỉ lệ 16:9, 4:3, 1:1 | Mỗi lô chạy Rich Results Test cho một bài. Schema do khuôn trang sinh: lỗi thì chuyển agent Technical SEO, không sửa trong bài. Quy tắc chung: `thuc-thi-onsite.md`, mục «Structured data» |
| Title và Meta Description | `<title>` và meta description trong mã nguồn trùng bản cuối; không trùng trang nào đã có trên website; H1 khớp ý `<title>` | Google không đặt giới hạn ký tự cho cả hai. Độ dài ở KT-02, KT-03 là quy ước nội bộ, giữ nguyên. Trùng trang khác: chuyển A.2, không tự sửa chữ |
| Bản di động | Mở bằng khung nhìn điện thoại: đủ nội dung, heading, ảnh, bảng, mục lục như bản máy tính | Google index bản di động. Thiếu là lỗi [Trang] |
| Link | Mỗi link là thẻ `<a>` có `href`; `rel` của từng link đúng bản cuối đã QC | Trình soạn thảo hoặc plugin tự thêm, tự bỏ `rel` thì sửa về bản cuối. Quy định `rel` cho external link theo KT-09; bước đăng không đổi |
| Canonical và index | «Test live URL» trước khi Request indexing: Page fetch thành công; Indexing allowed; User-declared canonical là chính URL bài | Google không nhận yêu cầu khi live test coi trang là không index được |

**Sau khi yêu cầu index:**

- Hạn mức, quyền, lô lớn, Indexing API: `do-luong.md` mục 9. Lô lớn dựa vào sitemap có `lastmod` đúng (`thuc-thi-onsite.md`, mục «Sitemap»).
- Căn cứ chọn mốc kiểm lại: Google ghi crawl mất từ vài ngày tới vài tuần; index thường khoảng một ngày, có ca tới một hai tuần; nên chờ ít nhất một tuần sau khi yêu cầu rồi mới coi là có vấn đề. Mốc cụ thể của SEODO do Leader SEO chốt.
- Kiểm bằng URL Inspection. Thấy «URL is on Google»: ghi ngày kiểm vào hồ sơ bằng chứng. Ngày này là mốc index dùng ở mục 4.
- Chưa index: ghi đúng lý do và chuyển theo bảng mục 6.

## Nguồn

**Search Console: đọc số**
- [What are impressions, position, and clicks?](https://support.google.com/webmasters/answer/7042828?hl=en)
- [Performance data deep dive](https://developers.google.com/search/blog/2022/10/performance-data-deep-dive)
- [Search Analytics API: query](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)
- [Debugging drops in Google Search traffic](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)
- [A guide to Google Search ranking systems](https://developers.google.com/search/docs/appearance/ranking-systems-guide)

**Index và hiển thị**
- [URL Inspection tool](https://support.google.com/webmasters/answer/9012289?hl=en)
- [Page indexing report](https://support.google.com/webmasters/answer/7440203?hl=en)
- [Ask Google to recrawl your URLs](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
- [Why is my page missing from Google Search?](https://support.google.com/webmasters/answer/7474347?hl=en)
- [How Google Search works](https://developers.google.com/search/docs/fundamentals/how-search-works)
- [site: search operator](https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site)

**Canonical, redirect, title**
- [What is canonicalization](https://developers.google.com/search/docs/crawling-indexing/canonicalization)
- [How to specify a canonical URL](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Fix canonicalization issues](https://developers.google.com/search/docs/crawling-indexing/canonicalization-troubleshooting)
- [How to move a site](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)
- [Influencing your title links in search results](https://developers.google.com/search/docs/appearance/title-link)
- [Control your snippets in search results](https://developers.google.com/search/docs/appearance/snippet)

**Bài mới đăng**
- [Google image SEO best practices](https://developers.google.com/search/docs/appearance/google-images)
- [Influence your byline dates in Google Search](https://developers.google.com/search/docs/appearance/publication-dates)
- [Article structured data](https://developers.google.com/search/docs/appearance/structured-data/article)
- [Mobile site and mobile-first indexing best practices](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing)

**Ahrefs và Semrush**
- [Ahrefs: Keyword Cannibalization: What It (Really) Is & How to Fix It](https://ahrefs.com/blog/keyword-cannibalization/)
- [Ahrefs: How to Do a SERP Analysis](https://ahrefs.com/blog/serp-analysis/)
- [Ahrefs: Long-tail Keywords](https://ahrefs.com/blog/long-tail-keywords/)
- [Ahrefs: How to Do an SEO Audit](https://ahrefs.com/blog/seo-audit/)
- [Semrush: Keyword cannibalization: How to find, fix, and prevent it](https://www.semrush.com/blog/keyword-cannibalization-guide/)
- [Semrush: Topic clusters for SEO](https://www.semrush.com/blog/topic-clusters/)
