> Trích nguyên văn các mục skill này dùng, từ `tieu-chuan/tin-hieu-theo-google.md` của kho msc-seo-skills. Không sửa chữ, không sửa số. Bản đầy đủ: `tieu-chuan/tin-hieu-theo-google.md`.

# Tín hiệu B.0, nghiệm thu, cannibalization và bài mới đăng: đọc số và sửa theo Google

## 4. Ngày index của một URL

- URL Inspection chỉ có ngày crawl gần nhất (Last crawl). Search Console không có trường ngày được index lần đầu.
- Mốc dùng thay, theo thứ tự: (1) ngày đầu tiên URL Inspection ghi «URL is on Google», lấy từ hồ sơ bằng chứng của `dang-bai-website`; (2) ngày đầu tiên URL có impression trong báo cáo Performance. Ghi mốc nào đã dùng cạnh ngày.
- Không có cả hai: ghi «chưa có ngày index», không điền ngày đoán.
- Hai mốc này là SEODO chọn để mốc 4 tuần và 6–8 tuần có ngày lấy từ công cụ. Ghi vào «Cần Leader SEO quyết» ở lần đầu dùng cho một dự án.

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

