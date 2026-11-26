> Trích nguyên văn các mục skill này dùng, từ `tieu-chuan/tin-hieu-theo-google.md` của kho msc-seo-skills. Không sửa chữ, không sửa số. Bản đầy đủ: `tieu-chuan/tin-hieu-theo-google.md`.

# Tín hiệu B.0, nghiệm thu, cannibalization và bài mới đăng: đọc số và sửa theo Google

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

