# Tiêu chuẩn Keyword Map

**Dùng chung cho skill:** `keyword-map` · `viet-brief` · `dang-bai-website` · `thuc-thi-internal-link` · `doc-tin-hieu-b0` · `nghiem-thu-bo-content`

**Nguồn:** Quy trình v6.2 (bước 2.6, B.0, đầu ra ②, bước NT) · `../cam-nang/huong-dan-offpage-link-building.md` mục 7.1, 7.4, 7.6 · `../cam-nang/cau-truc-silo-topic-cluster-internal-link.md` Phần 2 mục 4 · `../cam-nang/outline-content-quy-trinh-9-buoc.md` bước 8.

Quy trình v6.2 quy định ba luật cho Keyword Map: bám cấu trúc silo đã chốt ở bước 2.2; 1 URL / 1 từ khoá chính; không từ khoá nào bị hai URL cùng nhận. Tài liệu «Hướng dẫn nghiên cứu & phân nhóm từ khoá» mà Quy trình dẫn chưa có trong Cẩm nang, nên danh sách cột ở mục 1 dựng theo nhu cầu của các bước dùng Keyword Map (A.2, A.6, B.0, C.0, NT). Leader SEO đổi danh sách cột thì sửa tại tệp này, không sửa riêng trong từng skill.

Keyword Map là bảng đối chiếu: mỗi dòng là một URL đích và từ khoá chính của URL đó. Mọi bước sau so «Google chọn URL nào» với «mình định URL nào» bằng bảng này, nên một dòng sai kéo sai cả brief, internal link và kế hoạch offpage.

**Đối chiếu biểu mẫu thật (10/11/2026).** Bảng «Các con Agent» dẫn biểu mẫu Keyword Map là sheet «Từ khóa bổ trợ» (https://docs.google.com/spreadsheets/d/1-zc6tyvV0vLM6KOav0kPS2m3YjwPFFSXQA9I5MDl1Hw/edit?gid=1688938853). Bản tải về `../bieu-mau/1-zc6tyvV0-1688938853.csv` chỉ có tiêu đề «CẤU TRÚC CONTENT» và «Link chi tiết», không có hàng cột. Cột gần nhất có trong mẫu SEODO là mẫu phân tích từ khoá bước 2.4 (`../bieu-mau/15NsG0ZIAP.csv`: STT · Dạng bài · Loại key · Nhóm 2 · Nhóm 1 · Key chính · Search volume · Docs) và file mẫu chung 2.2 · 2.4 · 2.6 (`../bieu-mau/1BtmddGH0n-1880750644.csv`: Tầng · Nhóm · Nguyên tắc). Vì vậy giữ 17 cột dưới; cột thứ ba ghi tên cột tương ứng ở mẫu SEODO, cột ghi «cột bổ sung, cần SEODO xác nhận» là cột skill cần mà mẫu chưa có. Mẫu còn hai cột chưa có ở đây: «Loại key» và «Docs» (link tài liệu bài); skill ghi thêm hai cột này ở cuối bảng khi nộp theo mẫu SEODO.

## 1. Cột bắt buộc

| Cột | Ghi gì | Cột ở biểu mẫu SEODO |
| --- | --- | --- |
| Mã dòng | Mã cố định của dòng, không đổi khi sửa nội dung (ví dụ KM-001). Nhật ký thay đổi dẫn theo mã này. | cột bổ sung, cần SEODO xác nhận |
| Silo | Tên danh mục Level 1 mà URL thuộc về, đúng tên trong bảng silo phiên bản mới nhất ở bước 2.2. | Nhóm 2 (mẫu phân tích từ khoá) |
| Tầng | Level 0, 1, 2 hoặc 3 theo bảng silo. | Tầng (file mẫu chung 2.2 · 2.4 · 2.6) |
| URL cha | URL cấp trên trực tiếp trong silo. Level 0 để trống. | cột bổ sung, cần SEODO xác nhận |
| Loại trang | Trang chủ · danh mục · danh mục con · sản phẩm hoặc dịch vụ · bài Big Content · bài Small Content. | Dạng bài |
| Nhóm từ khoá | Tên nhóm ở bảng phân nhóm bước 2.4. | Nhóm 1 |
| Từ khoá chính | Đúng một từ khoá. | Key chính (bôi vàng = key chính) |
| Từ khoá phụ | Các từ khoá còn lại của nhóm, cùng search intent với từ khoá chính. | các dòng key còn lại trong nhóm |
| Từ khoá cam kết | Có / Không, đối chiếu phụ lục KPI của hợp đồng. Đánh cho từng từ khoá chính và phụ. | cột bổ sung, cần SEODO xác nhận |
| Search intent | Thông tin · thương mại · mua hàng, xác định từ SERP ở bước 2.4. | cột bổ sung, cần SEODO xác nhận |
| Lượng tìm kiếm | Số từ công cụ từ khoá, hoặc «chưa có số». | Search volume |
| Nguồn số | Tên công cụ và ngày lấy số. Để trống khi «chưa có số». | cột bổ sung, cần SEODO xác nhận |
| URL đích | Đúng một URL, ghi đầy đủ đường dẫn. | cột bổ sung, cần SEODO xác nhận |
| Trạng thái URL | Đã có · Tạo mới · Gộp và 301 (kèm URL cũ). | cột bổ sung, cần SEODO xác nhận |
| Trạng thái trang | Tối ưu trang có sẵn · Tạo mới · Đã cập nhật. Trang có sẵn khớp intent thì ghi «Tối ưu trang có sẵn» trước khi xét tạo mới. Agent đăng bài hoặc sửa trang xong thì đổi sang «Đã cập nhật». | cột bổ sung, cần SEODO xác nhận |
| Ngày cập nhật gần nhất | Ngày trang được đăng hoặc sửa nội dung gần nhất. Trang chưa làm để trống. | cột bổ sung, cần SEODO xác nhận |
| Ghi chú | Website đang chạy: URL đang nhận impression theo GSC lúc lập, kèm số impression tuyệt đối, khoảng ngày và bộ lọc đã dùng (truy vấn đúng từ khoá, tab Pages, loại Web, quốc gia); từ khoá vắng mặt ghi «không có dữ liệu GSC». Điểm cần Leader SEO quyết kèm phương án đã chọn. | cột bổ sung, cần SEODO xác nhận |

Đầu bảng ghi: tên miền, số phiên bản, ngày, người lập, người duyệt (Leader SEO).

- [ ] Bảng có đủ 17 cột trên, đúng tên, cộng hai cột «Loại key» và «Docs» của mẫu SEODO.
- [ ] Không ô nào ở cột Silo, Tầng, Nhóm từ khoá, Từ khoá chính, Search intent, URL đích, Trạng thái URL để trống.
- [ ] Đầu bảng có số phiên bản, ngày và tên vai trò người duyệt.

## 2. Luật 1 URL / 1 từ khoá chính

- [ ] Mỗi dòng có đúng một URL đích và đúng một từ khoá chính.
- [ ] Không URL đích nào xuất hiện ở hai dòng.
- [ ] Không từ khoá chính nào xuất hiện ở hai dòng.
- [ ] Không từ khoá nào, chính hay phụ, nằm ở hai dòng. Đây là điều kiện «không từ khoá nào bị hai URL cùng nhận».
- [ ] Mỗi nhóm từ khoá ở bảng phân nhóm bước 2.4 có đúng một dòng, tức đúng một URL đích. Không nhóm nào thiếu URL, không nhóm nào chia cho hai URL.
- [ ] Số dòng Keyword Map bằng số nhóm từ khoá ở bảng phân nhóm bước 2.4.
- [ ] 100% từ khoá cam kết trong phụ lục KPI có mặt đúng một lần, là từ khoá chính hoặc từ khoá phụ, và có cờ «Có» ở cột Từ khoá cam kết.

## 3. Luật bám cấu trúc silo bước 2.2

- [ ] 100% URL đích có trong bảng silo phiên bản mới nhất ở bước 2.2.
- [ ] Silo, Tầng và URL cha của từng dòng trùng với bảng silo.
- [ ] Đường dẫn URL phản ánh đúng quan hệ cha con của silo vật lý: trang con nằm dưới thư mục của danh mục cha, trừ URL cũ đã được ghi lý do giữ nguyên trong bảng silo.
- [ ] Mỗi sản phẩm chỉ thuộc một chuyên mục.
- [ ] Loại trang của URL đích khớp search intent của nhóm: SERP toàn trang danh mục hay trang dịch vụ thì URL đích không phải bài blog, và ngược lại.
- [ ] URL tạo mới chứa từ khoá chính và phần tên trang dài 4–7 chữ.
- [ ] URL tạo mới theo quy ước đặt tên: từ ngữ mô tả nội dung, chữ thường, nối bằng gạch ngang, không tham số thừa (`tu-khoa-cau-truc-theo-google.md` mục 2). Quy ước này không là lý do đổi URL cũ.
- [ ] Không dòng nào tự thêm trang ngoài silo. Cần trang mới thì sửa silo ở bước 2.2 trước, rồi mới thêm dòng; ghi thay đổi silo vào mục «Cần Leader SEO quyết».

## 4. Luật số liệu

- [ ] Mọi ô Lượng tìm kiếm là số lấy từ công cụ, có Nguồn số đi kèm, hoặc ghi «chưa có số».
- [ ] Không ô nào là số ước lượng, số làm tròn theo cảm tính hay số gõ lại từ trí nhớ.
- [ ] Dòng nào chọn từ khoá chính khi «chưa có số» có ghi lý do chọn và nằm trong mục «Cần Leader SEO quyết».

## 5. Ghi thay đổi Keyword Map

Từ phiên bản đầu, mọi thay đổi đi qua nhật ký. Agent lập hoặc sửa xong là dùng, không dừng chờ: ghi nhật ký, nộp Leader SEO. Leader SEO trả dòng nào thì sửa dòng đó và ghi tiếp nhật ký.

**Khi nào được đổi**

- Căn cứ là hai phép đo ở mục 7.4 của `../cam-nang/huong-dan-offpage-link-building.md`: báo cáo Truy vấn ↔ Trang của GSC (cách đọc: `nguong-b0.md` mục 3, «Cách đọc số GSC») và test [từ khoá + brand], chạy đúng điều kiện ở `nguong-b0.md` mục 4. Chạy kèm URL Inspection (canonical khai báo, canonical Google chọn) để gắn nhãn «trùng nội dung»; URL Inspection không thay hai phép đo.
- Phân lại từ khoá trong Keyword Map là bước thứ tư, làm sau khi đã (1) chỉnh title, H1, meta description, (2) sửa internal link, (3) gộp bài và 301, và đã đo lại sau mỗi bước.
- Ngoại lệ đi thẳng tới đổi Keyword Map: URL Google chọn khớp intent người dùng tốt hơn URL mình định. Khi đó đổi Keyword Map theo Google và ghi loại là **Thay đổi chủ đích**, không ghi là lỗi.

**Bốn loại thay đổi**

| Loại | Dùng khi | Có tính là lỗi của bước 2.4–2.6 không |
| --- | --- | --- |
| Thay đổi chủ đích | Google chọn URL khác và chọn hợp lý hơn; đổi URL đích theo Google | Không |
| Sửa lỗi Keyword Map | Hai URL cùng nhận một từ khoá, nhóm sai intent, từ khoá gán nhầm URL | Có |
| Bổ sung | Thêm nhóm từ khoá và URL mới sau khi silo đã sửa ở bước 2.2 | Không |
| Trùng nội dung (canonical) | URL Inspection cho thấy Google chọn canonical của URL đích là URL khác: Google đã gộp hai trang trùng nội dung. Sửa bằng canonical hoặc 301 | Không. Là việc onsite, không phải lỗi phân nhóm |

Tách loại vì bước B.0 ghi từ khoá lệch URL là «cannibalization / lỗi Keyword Map»; thay đổi chủ đích hay ca Google gộp trang trùng nội dung mà ghi chung vào đó thì số lỗi của dự án bị đội lên sai.

**Nhật ký thay đổi** là một trang tính trong cùng tệp, gồm các cột: Ngày · Mã dòng · Từ khoá chính · URL đích cũ · URL đích mới · Loại thay đổi · Căn cứ (số liệu GSC, kết quả test brand kèm điều kiện chạy, kết quả URL Inspection, ngày đo) · Việc kéo theo · Người đề xuất · Người duyệt · Ngày đo lại.

- [ ] Mỗi thay đổi có một dòng nhật ký đủ 11 cột.
- [ ] URL đích cũ còn nguyên trong nhật ký, không bị ghi đè mất.
- [ ] Cột Căn cứ có số liệu lấy từ GSC và kết quả test [từ khoá + brand] kèm ngày đo, điều kiện chạy; có kết quả URL Inspection. Không ghi «theo cảm nhận», «thấy hợp lý hơn».
- [ ] Loại thay đổi là một trong bốn loại trên.
- [ ] Thay đổi loại «Thay đổi chủ đích» có một câu nêu vì sao URL Google chọn khớp intent hơn.
- [ ] Sau thay đổi, bảng vẫn đạt toàn bộ mục 2 và mục 3.
- [ ] Cột Việc kéo theo ghi đủ: xử lý URL cũ (301 hoặc nhận từ khoá chính khác), sửa kế hoạch internal link để anchor chính dồn về URL mới, sửa Content Calendar và các brief chưa viết.
- [ ] URL cũ 301 thì Việc kéo theo ghi thêm: redirect vĩnh viễn một bước thẳng tới URL mới, giữ ít nhất 1 năm; sửa mọi link nội bộ và sitemap sang URL mới (`thuc-thi-onsite.md`, mục «Đổi URL và chuyển trang»); yêu cầu lập chỉ mục lại URL mới trong hạn mức (`do-luong.md` mục 9).
- [ ] Số phiên bản tăng một bậc, có tên vai trò người duyệt.
- [ ] Ngày đo lại nằm trong 2–4 tuần sau khi thay đổi được thực thi, đo bằng đúng hai phép đo ở trên.
- [ ] Một từ khoá không bị đổi URL quá 2 vòng. Tới vòng thứ ba thì lập hồ sơ leo thang theo mục 7.6, không đổi tiếp.
- [ ] Không xoá từ khoá cam kết khỏi Keyword Map. Đề xuất đổi từ khoá cam kết đi theo hồ sơ leo thang mục 7.6, không xử lý bằng nhật ký này.

## 6. Mỗi skill dùng tệp này thế nào

| Skill | Bước | Dùng phần nào |
| --- | --- | --- |
| `keyword-map` | 2.6 | Lập bảng và tự chấm mục 1–4. Lần đổi sau này làm theo mục 5. Sau khi đăng hoặc sửa trang, cập nhật «Trạng thái trang» và «Ngày cập nhật gần nhất». |
| `viet-brief` | A.2 | Lấy nguyên từ khoá chính, từ khoá phụ, URL đích. Thấy dòng sai thì chuyển agent «Chiến lược SEO» sửa theo mục 5 và ghi vào mục «Cần Leader SEO quyết»; không tự sửa trong brief. |
| `dang-bai-website` | A.6 | Đăng đúng URL đích. |
| `thuc-thi-internal-link` | A.6 | Anchor chính của một từ khoá chỉ trỏ về URL đích của từ khoá đó. |
| `doc-tin-hieu-b0` | B.0 | Bản đối chiếu cho tín hiệu ① (≥ 70% từ khoá chính có impression và URL nhận impression khớp URL trong Keyword Map) và điều kiện chặn (không từ khoá chính nào có ≥ 2 URL cùng nhận trên 10% impression). Luôn đối chiếu với phiên bản mới nhất. Ngưỡng đầy đủ: `nguong-b0.md`. |
| `nghiem-thu-bo-content` | C.0 | Từ khoá lệch URL thì đề xuất thay đổi theo mục 5. |

## 7. Cảnh báo theo nguồn ngoài

Mọi số ở mục 1–5 là số cứng: không có số nào đánh dấu «linh hoạt». Chỗ nguồn ngoài nói khác thì agent ghi một dòng «Cảnh báo» ở cột Ghi chú (số đo, số chuẩn, nguồn ngoài nói gì). Cảnh báo không đổi kết quả chấm của dòng.

| Số nội bộ | Nguồn ngoài nói gì | Ghi ở «Cảnh báo» |
| --- | --- | --- |
| URL tạo mới chứa từ khoá chính, phần tên trang dài 4–7 chữ (mục 3) | Google ghi từ khoá trong đường dẫn gần như không ảnh hưởng xếp hạng và không nêu độ dài URL; Google chỉ khuyên dùng từ ngữ mô tả nội dung | URL lệch chuẩn: số chữ đo được, chuẩn 4–7 chữ. Dòng vẫn tính trượt cho tới khi sửa URL |
| Hai phép đo làm căn cứ đổi Keyword Map; đo lại sau 2–4 tuần; tối đa 2 vòng (mục 5) | Google không có hướng dẫn riêng cho test [từ khoá + brand]; kết quả tìm kiếm đổi theo địa điểm, lịch sử, cài đặt. Google không nêu số tuần chờ | Điều kiện chạy test brand; kết quả URL Inspection. Chi tiết: `nguong-b0.md` mục 12 |
| Điều kiện chặn của B.0: ≥ 2 URL cùng nhận trên 10% impression (mục 6) | Google không có ngưỡng 10% | Theo `nguong-b0.md` mục 12 |

