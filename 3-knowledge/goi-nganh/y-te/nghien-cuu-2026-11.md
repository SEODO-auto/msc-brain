# Hồ sơ nghiên cứu ngành Y tế (tháng 11/2026)

Ngày nghiên cứu: 26/11/2026. Thị trường: Việt Nam.
Phạm vi: bệnh viện, phòng khám đa khoa và chuyên khoa, nha khoa, thẩm mỹ y khoa, xét nghiệm, nhà thuốc, thiết bị y tế.
Tệp này là hồ sơ bằng chứng cho `goi-nganh.md`. Mọi con số về website đối thủ trong tệp là số quan sát ngày 26/11/2026, không phải tiêu chuẩn của SEODO.

## 0. Hạn chế của phương pháp

1. Công cụ tìm kiếm dùng để lấy SERP không phải Google Việt Nam. Công cụ trả về danh sách liên kết không đánh số thứ hạng, có lẫn tệp PDF và trang nước ngoài, số kết quả mỗi từ khoá không đều (10 đến 19). Bảng SERP ở mục 2 chỉ dùng để thấy tên miền nào lặp lại và loại trang nào xuất hiện, không dùng để nói «trang A đứng trên trang B».
2. Không có Ahrefs, Semrush. Không tìm được số traffic công khai. Nhóm 1 xếp theo tần suất xuất hiện trên SERP của 20 từ khoá, kèm số URL trong sitemap.
3. Không lấy được «Mọi người cũng hỏi» và «Tìm kiếm liên quan». Câu hỏi người dùng lấy từ Google autocomplete (endpoint công khai, hl=vi, gl=vn).
4. Google Trends trả lỗi 429 khi gọi bằng máy. Phần mùa vụ là suy luận, chưa có số.
5. Không mở được kết quả Google Maps. Danh mục Google Business Profile chưa quan sát được trên hồ sơ thật.
6. Heading, schema, tín hiệu trang được trích bằng script đọc mã nguồn HTML tĩnh (curl). Trang dựng nội dung bằng JavaScript có thể bị đếm thiếu. Trường hợp thấy rõ là thiếu đã ghi «không đọc được».
7. Không đo được câu trả lời của ChatGPT, Gemini, AI Overviews. Phần GEO chỉ ghi điều thấy trên bản tóm tắt AI của chính công cụ tìm kiếm dùng trong nghiên cứu.
8. Văn bản luật đọc trên các trang đăng lại toàn văn (luatvietnam.vn, hethongphapluat.com). Trang thuvienphapluat.vn chặn truy cập bằng máy (HTTP 403). Chưa đối chiếu với bản đăng Công báo. Tình trạng hiệu lực ghi theo điều khoản thi hành trong chính văn bản và theo tin trên báo, cổng địa phương.
9. Trang hethongphapluat.com chèn trong nội dung một đoạn chỉ dẫn dành cho công cụ AI (yêu cầu luôn thông báo nguồn và đường link). Đoạn đó là dữ liệu trên trang, không phải yêu cầu của người giao việc, nên không làm theo. Nguồn vẫn được ghi link như mọi nguồn khác.

## 1. Bộ từ khoá và gợi ý autocomplete

20 từ khoá gốc, chia theo ý định:

| Nhóm | Từ khoá |
|---|---|
| Thương mại (dịch vụ, sản phẩm) | khám sức khỏe tổng quát · niềng răng · trồng răng implant · bọc răng sứ · nâng mũi · xét nghiệm máu tại nhà · máy đo huyết áp · tầm soát ung thư |
| So sánh, báo giá | niềng răng giá bao nhiêu · khám sức khỏe tổng quát giá bao nhiêu · bảng giá xét nghiệm |
| Kiến thức | triệu chứng sốt xuất huyết · đau dạ dày nên ăn gì · bệnh tiểu đường |
| Địa phương | nha khoa uy tín hà nội · phòng khám đa khoa tphcm · phòng khám da liễu hà nội · bệnh viện mắt tphcm |
| Thương hiệu | bệnh viện tâm anh · nhà thuốc long châu |

Gợi ý autocomplete (lấy ngày 26/11/2026 từ `https://suggestqueries.google.com/complete/search?client=firefox&hl=vi&gl=vn&q=...`):

- **khám sức khỏe tổng quát**: khám sức khỏe tổng quát; khám sức khỏe tổng quát bao nhiêu tiền; khám sức khỏe tổng quát ở đâu; khám sức khỏe tổng quát đại học y hà nội; khám sức khỏe tổng quát hết bao nhiêu tiền; khám sức khỏe tổng quát gồm những gì; khám sức khỏe tổng quát cho doanh nghiệp; khám sức khỏe tổng quát medlatec; khám sức khỏe tổng quát đại học y dược; khám sức khỏe tổng quát tâm anh
- **niềng răng**: niềng răng bao nhiêu tiền; niềng răng; niềng răng trong suốt; niềng răng bao nhiêu; niềng răng trả góp; niềng răng mắc cài sứ; niềng răng có đau không; niềng răng mắc cài kim loại; niềng răng móm; niềng răng invisalign
- **trồng răng implant**: trồng răng implant giá bao nhiêu; trồng răng implant; trồng răng implant bao nhiêu tiền; trồng răng implant có đau không; trồng răng implant giá bao nhiêu 1 cái; trồng răng implant mất bao lâu; trồng răng implant có đau ko; trồng răng implant ở bệnh viện răng hàm mặt tphcm; trồng răng implant số 7 giá bao nhiêu; trồng răng implant có vĩnh viễn không
- **bọc răng sứ**: bọc răng sứ; bọc răng sứ bao nhiêu tiền; bọc răng sứ giá bao nhiêu 1 chiếc; bọc răng sứ bao nhiêu tiền 1 cái; bọc răng sứ giá bao nhiêu; bọc răng sứ có đau không; bọc răng sứ có tốt không; bọc răng sứ giá; bọc răng sứ có bị hôi miệng không; bọc răng sứ vĩnh viễn
- **nâng mũi**: nâng mũi bao nhiêu tiền; nâng mũi; nâng mũi cấu trúc là gì; nâng mũi giá bao nhiêu tiền; nâng mũi cấu trúc; nâng mũi chỉ; nâng mũi bệnh viện đại học y dược; nâng mũi hết bao nhiêu tiền; nâng mũi bán cấu trúc là như thế nào; nâng mũi chỉ là gì
- **xét nghiệm máu tại nhà**: xét nghiệm máu tại nhà; xét nghiệm máu tại nhà medlatec; xét nghiệm máu tại nhà medlatec giá; xét nghiệm máu tại nhà đà nẵng; xét nghiệm máu tại nhà diag; xét nghiệm máu tại nhà giá bao nhiêu; xét nghiệm máu tại nhà hcm; xét nghiệm máu tại nhà hải phòng; xét nghiệm máu tại nhà ở hà nội; xét nghiệm máu tại nhà ở huế
- **máy đo huyết áp**: máy đo huyết áp; máy đo huyết áp omron; máy đo huyết áp tốt; máy đo huyết áp microlife; máy đo huyết áp omron hem-8712; máy đo huyết áp điện tử; máy đo huyết áp long châu; máy đo huyết áp cơ; máy đo huyết áp nhà thuốc long châu; máy đo huyết áp bao nhiêu tiền
- **tầm soát ung thư**: tầm soát ung thư cổ tử cung; tầm soát ung thư; tầm soát ung thư bao nhiêu tiền; tầm soát ung thư cổ tử cung giá bao nhiêu; tầm soát ung thư cổ tử cung bao nhiêu tiền; tầm soát ung thư cổ tử cung bao lâu làm 1 lần; tầm soát ung thư ở đâu tốt nhất hà nội; tầm soát ung thư cổ tử cung bao lâu có kết quả; tầm soát ung thư cổ tử cung là gì; tầm soát ung thư là gì
- **niềng răng giá bao nhiêu**: niềng răng giá bao nhiêu; niềng răng giá bao nhiêu 2026; niềng răng giá bao nhiêu và bao lâu; niềng răng giá bao nhiêu 1 hàm; niềng răng giá bao nhiêu 2025; niềng răng giá bao nhiêu 2024; niềng răng giá bao nhiêu ở nhật; niềng răng giá bao nhiêu mắc cài kim loại; niềng răng giá bao nhiêu trả góp; niềng răng giá bao nhiêu nha khoa đăng lưu
- **khám sức khỏe tổng quát giá bao nhiêu**: khám sức khỏe tổng quát giá bao nhiêu; khám sức khỏe tổng quát giá bao nhiêu tâm anh; gói khám sức khỏe tổng quát giá bao nhiêu; gói khám sức khỏe tổng quát vinmec giá bao nhiêu
- **bảng giá xét nghiệm**: bảng giá xét nghiệm medlatec; bảng giá xét nghiệm máu medlatec 2026; bảng giá xét nghiệm máu tại nhà medlatec; bảng giá xét nghiệm máu tại nhà medlatec 2026; bảng giá xét nghiệm nipt; bảng giá xét nghiệm bệnh viện tâm anh; bảng giá xét nghiệm nipt gene solution; bảng giá xét nghiệm máu medlatec; bảng giá xét nghiệm nipt 2026; bảng giá xét nghiệm bệnh viện da liễu trung ương
- **triệu chứng sốt xuất huyết**: triệu chứng sốt xuất huyết; triệu chứng sốt xuất huyết ở trẻ em; triệu chứng sốt xuất huyết ở người lớn; triệu chứng sốt xuất huyết ở trẻ 10 tuổi; triệu chứng sốt xuất huyết trẻ em; triệu chứng sốt xuất huyết lần 2; triệu chứng sốt xuất huyết ở trẻ em 1 tuổi; triệu chứng sốt xuất huyết nhẹ; triệu chứng sốt xuất huyết có dấu hiệu cảnh báo; triệu chứng sốt xuất huyết dengue
- **đau dạ dày nên ăn gì**: đau dạ dày nên ăn gì; đau dạ dày nên ăn gì và kiêng gì; đau dạ dày nên ăn gì buổi sáng; đau dạ dày nên ăn gì kiêng gì; đau dạ dày nên ăn gì uống gì; đau dạ dày nên ăn gì và không nên ăn gì; đau dạ dày nên ăn gì là tốt nhất; đau dạ dày nên ăn gì và uống gì; đau dạ dày nên ăn gì buổi tối; đau dạ dày nên ăn gì khi đói
- **bệnh tiểu đường**: bệnh tiểu đường; bệnh tiểu đường có nguy hiểm không; bệnh tiểu đường nên ăn gì; bệnh tiểu đường có lây không; bệnh tiểu đường có chữa được không; bệnh tiểu đường là gì; bệnh tiểu đường có dấu hiệu gì; bệnh tiểu đường uống nước gì tốt; bệnh tiểu đường có chữa khỏi được không; bệnh tiểu đường kiêng ăn gì
- **nha khoa uy tín hà nội**: nha khoa uy tín hà nội; nha khoa uy tín hà nội voz; nha khoa uy tín hà nội gần đây; top nha khoa uy tín hà nội; nha khoa uy tín nhất hà nội; review nha khoa uy tín hà nội; nha khoa niềng răng uy tín hà nội; địa chỉ nha khoa uy tín hà nội; bệnh viện nha khoa uy tín hà nội; nha khoa trồng răng uy tín hà nội
- **phòng khám đa khoa tphcm**: phòng khám đa khoa tphcm; phòng khám đa khoa tphcm tuyển dụng; phòng khám đa khoa yersin tphcm; phòng khám đa khoa medlatec tphcm; phòng khám đa khoa ở tphcm; phòng khám đa khoa đại phước tphcm; phòng khám đa khoa tâm anh tphcm; phòng khám đa khoa tốt ở tphcm; phòng khám đa khoa ngọc minh tphcm; phòng khám đa khoa toàn diện tphcm
- **phòng khám da liễu hà nội**: phòng khám da liễu hà nội; phòng khám da liễu hà nội hoàng quốc việt; phòng khám da liễu hà nội phốt; phòng khám da liễu hà nội chi phí; phòng khám da liễu hà nội địa chỉ; phòng khám da liễu hà nội có uy tín không; phòng khám da liễu hà nội nguyễn xiển; phòng khám da liễu hà nội gần đây; phòng khám da liễu hà nội phạm văn đồng; phòng khám da liễu hà nội minh khai
- **bệnh viện mắt tphcm**: bệnh viện mắt tphcm; bệnh viện mắt tphcm điện biên phủ; bệnh viện mắt tphcm website; bệnh viện mắt tphcm có khám thứ 7 không; bệnh viện mắt tphcm cổng nguyễn thông; bệnh viện mắt tphcm giờ làm việc; bệnh viện mắt tphcm có khám chủ nhật không; bệnh viện mắt tphcm địa chỉ; bệnh viện mắt tphcm có làm chủ nhật không; bệnh viện mắt tphcm tuyển dụng 2026
- **bệnh viện tâm anh**: bệnh viện tâm anh; bệnh viện tâm anh hà nội; bệnh viện tâm anh tphcm; bệnh viện tâm anh quận 7; bệnh viện tâm anh tân bình; bệnh viện tâm anh thành phố hồ chí minh; bệnh viện tâm anh ở đâu; bệnh viện tâm anh cầu giấy; bệnh viện tâm anh tuyển dụng; bệnh viện tâm anh long biên
- **nhà thuốc long châu**: nhà thuốc long châu; nhà thuốc long châu hà nội; nhà thuốc long châu thái nguyên; nhà thuốc long châu gần nhất; nhà thuốc long châu gần đây; nhà thuốc long châu mấy giờ mở cửa; nhà thuốc long châu cần thơ; nhà thuốc long châu huế; nhà thuốc long châu hải phòng; nhà thuốc long châu gần đầy trong vòng 800m

Nhận xét rút từ gợi ý:

- Hậu tố giá xuất hiện ở hầu hết từ khoá dịch vụ: «bao nhiêu tiền», «giá bao nhiêu», «giá bao nhiêu 1 cái», «1 hàm», «trả góp». Có hậu tố năm («2026», «2025», «2024»).
- Hậu tố lo ngại: «có đau không», «có tốt không», «có bị hôi miệng không», «có vĩnh viễn không», «có nguy hiểm không», «có lây không», «có chữa được không».
- Hậu tố thời gian: «mất bao lâu», «bao lâu làm 1 lần», «bao lâu có kết quả».
- Hậu tố đối tượng: «ở trẻ em», «ở người lớn», «trẻ 10 tuổi», «cho doanh nghiệp».
- Hậu tố địa điểm: tên tỉnh thành, tên đường, «gần đây», «gần nhất», «ở đâu».
- Hậu tố vận hành cho từ khoá cơ sở y tế: «giờ làm việc», «có khám thứ 7 không», «có khám chủ nhật không», «địa chỉ», «tuyển dụng».
- Hậu tố thương hiệu ghép vào từ khoá chung: tên bệnh viện, tên chuỗi xét nghiệm, tên chuỗi nhà thuốc, tên hãng thiết bị và mã máy.
- Hậu tố cộng đồng: «voz», «review», «top».
- Hậu tố phương pháp, vật liệu: «mắc cài sứ», «mắc cài kim loại», «trong suốt», «invisalign», «cấu trúc», «bán cấu trúc», «chỉ».

## 2. Bảng SERP rút gọn

Cách đọc: liệt kê tên miền và loại trang theo thứ tự công cụ trả về. Xem hạn chế 1.

| # | Từ khoá | Kết quả (tên miền: loại trang) |
|---|---|---|
| 1 | khám sức khỏe tổng quát | nhathuoclongchau.com.vn: bài blog (3) · tamanhhospital.vn: trang gói khám, trang dịch vụ, bài blog · vinmec.com: trang chuyên khoa, trang chủ đề (tag) nhiều URL · hellobacsi.com: bài blog · moit.gov.vn: PDF |
| 2 | niềng răng | nhathuoclongchau.com.vn: bài blog (2) · vinmec.com: trang chủ đề · vnexpress.net: bài báo (2) · tuoitre.vn: bài báo, trang tag · pharmacity.vn: bài blog · bachmai.gov.vn: bài tin · hellobacsi.com: bài blog · bangkokhospital.com: bài blog · PDF nước ngoài (2) |
| 3 | trồng răng implant | tamanhhospital.vn: trang thủ thuật kỹ thuật · nhathuoclongchau.com.vn: bài blog (2) · vinmec.com: bài blog, trang chủ đề · vnexpress.net: bài báo · hellobacsi.com: trang dịch vụ đặt lịch (2) · pharmacity.vn: bài blog (2) · medpro.vn: bài giá · bangkokhospital.com (2) · trang vệ tinh trên sites.google.com, hackmd.io, docs.google.com |
| 4 | bọc răng sứ | vnexpress.net: bài báo (2) · vinmec.com: trang chủ đề (2) · nhathuoclongchau.com.vn: bài blog (2) · hellobacsi.com: trang dịch vụ đặt lịch (2) · trungtamthuoc.com: bài blog · baomoi.com · pharmacity.vn: bài blog (2) · vietbao.vn: trang tag · sites.google.com: trang vệ tinh |
| 5 | nâng mũi | vinmec.com: trang chủ đề (2) · nhathuoclongchau.com.vn: bài blog (2) · vnexpress.net: bài báo (2) · hellobacsi.com: bài blog (2) · bangkokhospital.com · apollohospitals.com · znews.vn · trungtamthuoc.com (2) · tapchiyhcd.vn: bài tạp chí khoa học · pharmacity.vn |
| 6 | xét nghiệm máu tại nhà | nhathuoclongchau.com.vn: bài blog (5) · medpro.vn: bài tin · pharmacity.vn: bài blog (2) · hellobacsi.com: bài blog (2) · kantesti.net: bài blog (4) · lsvn.vn: trang tag · cancer.org: PDF |
| 7 | máy đo huyết áp | dienmayxanh.com: bài kinh nghiệm (9) · cellphones.com.vn: trang danh mục · vinmec.com: trang chủ đề (2) · nhathuoclongchau.com.vn: bài blog (2) · hellobacsi.com: bài blog · meta.vn: trang danh mục |
| 8 | tầm soát ung thư | msdmanuals.com: bài chuyên môn · tamanhhospital.vn: trang dịch vụ (3) · vnexpress.net: bài báo (2) · mass.gov, cancer.org, mdanderson.org: PDF tiếng Việt |
| 9 | niềng răng giá bao nhiêu | nhathuoclongchau.com.vn: bài blog (15) · thegioididong.com: bài hỏi đáp · znews.vn: bài báo · hellobacsi.com: bài blog |
| 10 | khám sức khỏe tổng quát giá bao nhiêu | tamanhhospital.vn: bài blog (2), trang gói khám · nhathuoclongchau.com.vn: bài blog (4) · hellobacsi.com: bài blog (2), trang gói đặt lịch · momo.vn: bài blog · medpro.vn: bài tin (2) |
| 11 | bảng giá xét nghiệm | vinmec.com: PDF bảng giá (2) · vbpl.moj.gov.vn, caselaw.vn, luatvietnam.vn: nghị quyết, quyết định giá dịch vụ của tỉnh · docs.google.com (3) · geocities.ws: trang vệ tinh · kantesti.net |
| 12 | triệu chứng sốt xuất huyết | msdmanuals.com (2) · hellobacsi.com: bài blog (2) · nhathuoclongchau.com.vn: bài blog (7), trang bệnh · vov.vn: bài báo · vinmec.com: bài blog (2), trang chủ đề · pharmacity.vn: bài blog, trang bệnh |
| 13 | đau dạ dày nên ăn gì | vinmec.com: bài blog (3) · vov.vn · tuoitre.vn · nhathuoclongchau.com.vn: bài blog (7) · tamanhhospital.vn: bài blog (3) · hellobacsi.com: bài blog (2) |
| 14 | bệnh tiểu đường | fda.gov: PDF (2) · msdmanuals.com (2) · vnexpress.net: trang chủ đề (2) · hellobacsi.com: trang chuyên đề · vinmec.com: trang chủ đề · tamanhhospital.vn: trang bệnh · pharmacity.vn: bài blog (2) · bangkokhospital.com · PDF nước ngoài (4) |
| 15 | nha khoa uy tín hà nội | toplist.vn: bài top (15) · hellobacsi.com: trang hồ sơ cơ sở · medpro.vn: bài tin, trang danh bạ theo chuyên khoa và tỉnh · mytour.vn: bài top |
| 16 | phòng khám đa khoa tphcm | tamanhhospital.vn: bài blog · ecopharma.com.vn: trang danh bạ theo quận (2) · vnexpress.net: bài PR · pharmacity.vn · hellobacsi.com: trang danh bạ · hackmd.io (2) và nhiều PDF đặt trên tên miền .edu, .gov, .ac nước ngoài (bài vệ tinh của phòng khám) |
| 17 | phòng khám da liễu hà nội | tamanhhospital.vn: bài blog · hellobacsi.com: bài blog (4), trang hồ sơ cơ sở (6), trang danh bạ · nhathuoclongchau.com.vn: bài blog (2) · vinmec.com: trang cơ sở · medpro.vn: bài tin |
| 18 | bệnh viện mắt tphcm | sggp.org.vn: trang tag · hellobacsi.com: bài hướng dẫn đi khám (6), trang hồ sơ cơ sở (3) · tamanhhospital.vn: bài blog (3) · medpro.vn: bài tin (4) |
| 19 | bệnh viện tâm anh | tamanhhospital.vn: trang chủ, tin tức, trang thiết bị, giải thưởng · hellobacsi.com: trang hồ sơ cơ sở (2) |
| 20 | nhà thuốc long châu | nhathuoclongchau.com.vn: trang cửa hàng theo địa chỉ và theo tỉnh, trang giới thiệu, trang chuyên đề · tuoitre.vn, tienphong.vn: bài PR |

Tần suất tên miền trên 20 từ khoá (đếm theo «có xuất hiện ít nhất một lần»):

| Tên miền | Số từ khoá có mặt | Loại website |
|---|---|---|
| hellobacsi.com | 17/20 | Cổng nội dung sức khoẻ kèm đặt lịch |
| nhathuoclongchau.com.vn | 12/20 | Chuỗi nhà thuốc |
| vinmec.com | 11/20 | Hệ thống bệnh viện |
| tamanhhospital.vn | 10/20 | Hệ thống bệnh viện |
| pharmacity.vn | 8/20 | Chuỗi nhà thuốc |
| vnexpress.net | 7/20 | Báo |
| medpro.vn | 6/20 | Nền tảng đặt khám |
| bangkokhospital.com | 4/20 | Bệnh viện nước ngoài có bản tiếng Việt |
| msdmanuals.com | 3/20 | Cẩm nang y khoa |
| trungtamthuoc.com | 2/20 | Nhà thuốc trực tuyến |
| toplist.vn | 1/20 (chiếm 15 liên kết của từ khoá đó) | Trang xếp hạng top |
| dienmayxanh.com | 1/20 (chiếm 9 liên kết của từ khoá đó) | Bán lẻ điện máy |

Điều thấy được:

- Từ khoá dịch vụ nha khoa, thẩm mỹ, xét nghiệm (2, 3, 4, 5, 6, 9): phần lớn kết quả là bài blog của chuỗi nhà thuốc, cổng sức khoẻ, bệnh viện lớn và báo. Website của phòng khám chuyên khoa hầu như vắng mặt trong bộ kết quả của công cụ này.
- Từ khoá «... uy tín + tỉnh thành» (15, 16, 17): kết quả là bài top, trang danh bạ của nền tảng đặt khám, trang hồ sơ cơ sở. Không phải trang chủ của một phòng khám.
- Từ khoá tên bệnh viện công (18): kết quả là bài «hướng dẫn đi khám», «bảng giá», «giờ làm việc» do bên thứ ba viết.
- Từ khoá thiết bị (7): bán lẻ điện máy chiếm bằng bài kinh nghiệm và trang danh mục.
- Từ khoá bảng giá (11): tệp PDF bảng giá của bệnh viện và văn bản giá dịch vụ của Nhà nước.
- Có bài vệ tinh đặt trên sites.google.com, hackmd.io, docs.google.com và PDF trên tên miền .edu, .gov nước ngoài ở các từ khoá phòng khám, nha khoa (3, 4, 11, 16).

## 3. Bảng mẫu website

18 website mở được. 2 website không mở được: nhathuoclongchau.com.vn (HTTP 403 với cả curl và WebFetch), thammykangnam.com.vn (không kết nối được).

Ghi chú cột sitemap: số URL đếm ngày 26/11/2026, không phải tiêu chuẩn.

### Nhóm 1: có mặt nhiều trên SERP (không có số traffic, xếp theo tần suất SERP)

| Tên miền | Lý do chọn | Sitemap: số URL theo loại | Cách thu khách (trang chủ) | Schema thấy được |
|---|---|---|---|---|
| hellobacsi.com | 17/20 từ khoá | Chỉ đếm 120/200 sitemap con: bài viết theo năm 2021 đến 2026 khoảng 5.266 · danh mục 328 · công cụ sức khoẻ 47 · chuyên đề 32 | Đặt lịch gói tiêm, xét nghiệm, khám ngay trên trang chủ · Zalo · không có link tel | Trang chủ: Organization, WebSite, WebPage · Bài: MedicalWebPage, MedicalCondition, Person, BreadcrumbList, có reviewedBy |
| nhathuoclongchau.com.vn | 12/20 từ khoá | Không mở được (403) | Không mở được | Không mở được |
| vinmec.com | 11/20 từ khoá | Chỉ đếm 120/235 sitemap con: bài viết tiếng Việt 86.281 · trang tag 21.000 · bài tiếng Anh 3.819 · bác sĩ 1.087 (vi) và 879 (en) · bệnh 695 · cơ sở 197 · giải phẫu 192 · thuốc 192 | Đặt lịch · hotline (15 link tel) · form «để lại thông tin nhận tư vấn» trong bài · ứng dụng | Trang chủ: Organization, WebSite · Bài: NewsArticle, Person, BreadcrumbList |
| tamanhhospital.vn | 10/20 từ khoá | bài viết 9.483 · tin tức 5.535 · tư vấn hỏi đáp 3.971 · bệnh 1.477 · chuyên gia 1.288 · cơ thể người 283 · thuốc 266 · livestream 220 · thủ thuật kỹ thuật 202 · tiêm chủng 193 · thành tựu 159 · hoạt chất 93 · thiết bị y tế 54 · khoa 52 · dịch vụ đặc biệt 28 | Đặt lịch khám · 12 link tel · 2 form · 15 video YouTube nhúng · mục đối tác bảo hiểm | Trang chủ: Hospital, MedicalClinic, ContactPoint, PostalAddress, Person · Trang gói khám và trang bệnh: MedicalWebPage · Bài: Article, Person |
| pharmacity.vn | 8/20 từ khoá | bài viết 48.342 · sản phẩm 7.829 · bệnh 1.179 · cửa hàng 357 · danh mục sản phẩm 226 · trang tĩnh 103 · landing page 100 · nhóm bệnh 36 | Mua hàng trực tuyến · hotline · Zalo · tra cứu bệnh · tìm nhà thuốc · «tư vấn ngay» | Trang chủ: MedicalBusiness, GeoCoordinates, OpeningHoursSpecification · Bài: NewsArticle, Person · Sản phẩm: Product, AggregateRating, Review, Brand |
| medpro.vn | 6/20 từ khoá | trang theo địa phương 1.164 · bài y khoa 757 · cơ sở y tế 168 · bài dịch vụ 146 · bài thuốc 105 · trang tĩnh 97 · gói khám 66 · chuyên khoa 42 · bác sĩ 7 | Đặt khám theo cơ sở, bác sĩ, chuyên khoa · ứng dụng · Zalo | Trang chủ: Organization, MobileApplication, Service, OfferCatalog, ReserveAction, NewsArticle · Bài: Article, Person |

### Nhóm 2: nội dung tốt (có giá cụ thể, có người đứng tên chuyên môn, có ngày cập nhật, có trang pháp lý)

| Tên miền | Lý do chọn | Sitemap: số URL theo loại | Cách thu khách | Schema thấy được |
|---|---|---|---|---|
| medlatec.vn | Trang gói xét nghiệm có danh sách chỉ số và bảng; mục công bố cơ sở đủ điều kiện; hỏi đáp bác sĩ | hỏi đáp 5.994 · từ điển bệnh lý 1.113 · từ điển dược chất 603 · gói khám 237 · bác sĩ 199 · video 198 · danh mục 99 · dịch vụ 47 · chuyên khoa 19 · 2 sitemap tin tức tải lỗi, không đếm được | Đặt lịch lấy mẫu tận nơi · đặt lịch khám tại cơ sở · tra cứu kết quả · 13 form · Zalo · đường dây nóng | Hospital, LocalBusiness, OrderAction, PostalAddress |
| diag.vn | Trang gói xét nghiệm nêu đối tượng, chỉ số theo nhóm, thời gian có kết quả, lưu ý trước xét nghiệm, FAQ; chân trang ghi số giấy phép hoạt động | bài kiến thức 3.990 · sản phẩm xét nghiệm lẻ 1.995 · trang tĩnh 115 · điểm lấy mẫu 92 · gói xét nghiệm 76 · quận huyện 56 · bác sĩ 50 · danh mục 50 · tỉnh thành 12 | Đặt lịch · lấy mẫu tại nhà · tra cứu kết quả · hotline · Zalo · 3 form | Organization, WebSite, WebPage, BreadcrumbList |
| nhakhoakim.com | Trang chi nhánh có bảng giá theo nhóm dịch vụ; có trang chính sách bảo hành, cơ sở pháp lý phòng khám, chính sách miễn trừ, FAQ | bài viết 1.755 · bác sĩ 128 · chi nhánh 32 · danh mục 27 · trang tĩnh 19 | Đặt hẹn · hotline (9 link tel) · Zalo · trả góp · bảo hiểm liên kết | Organization, WebSite; bài: Article, Person |
| nhakhoaparis.vn | Trang bảng giá ghi tháng cập nhật, có mục «vì sao chi phí có thể khác bảng giá», «một báo giá rõ ràng gồm những gì»; có trang quy trình kiểm duyệt nội dung; chân trang ghi số giấy phép và người chịu trách nhiệm nội dung | bài viết 2.122 · trang tĩnh 40 (gồm landing page theo thành phố) · danh mục 23 | Đặt lịch thăm khám · 8 link tel · Zalo, WhatsApp · 5 đến 7 form · trả góp · công cụ ước tính chi phí | Hospital, MedicalOrganization, Person, ServiceChannel |
| hongngochospital.vn | Trang gói tầm soát chia theo cơ quan; chân trang ghi số giấy phép và người chịu trách nhiệm nội dung; 4 ngôn ngữ | Tiếng Việt: tư vấn 2.209 · tin 605 · bác sĩ 412 · dịch vụ 153 · trang tĩnh 90 · chuyên khoa 26 · hướng dẫn 25. Có bản en, kr, cn cho từng loại | Đặt lịch · hotline tư vấn và cấp cứu · 8 đến 10 form | Hospital, GeoCoordinates, OpeningHoursSpecification; trang dịch vụ: MedicalWebPage, Service, OfferCatalog, Offer |
| benhvienthucuc.vn | Kho nội dung lớn, có hỏi đáp chuyên gia, thư viện ảnh và video | bài viết 42.944 · danh mục 1.625 · danh mục bài 975 · video 906 · danh mục gói 500 · gói khám 147 · chuyên khoa 25 | Đặt lịch · Zalo · 2 form | Không thấy JSON-LD trên trang chủ |
| youmed.vn | Bài hướng dẫn đi khám có bảng giá, giờ làm việc, tách có và không có bảo hiểm y tế; có khối «tin tưởng nội dung từ chúng tôi», người tham vấn | bài viết 9.093 · bác sĩ 900 · danh mục 113 · video 86 | Đặt khám · tư vấn trực tuyến · ứng dụng | MedicalBusiness, Person; bài: BlogPosting, Person |

### Website xem thêm (không tính vào hai nhóm)

| Tên miền | Ghi chú |
|---|---|
| bookingcare.vn | Sàn đặt khám. Sitemap: cẩm nang 7.287 · lý do khám 2.095 · cơ sở 1.341 · cộng đồng hỏi đáp 799 · địa điểm 420 · chuyên khoa 275 |
| docosan.com | Sàn đặt khám. Sitemap: bác sĩ 2.388 · phòng khám 2.290 · chuyên khoa 78. Trang chủ có FAQPage, VideoObject |
| nhathuocankhang.com | Chuỗi nhà thuốc. robots.txt khai sitemap riêng cho bệnh viện, bác sĩ, hiệu thuốc, hoạt chất, sản phẩm. Chỉ mở trang chủ |
| benhvienthammykangnam.vn | Trang đích thẩm mỹ. Chưa chắc là website chính của thương hiệu. Dùng làm ví dụ bố cục trang đích |
| thammyvienngocdung.com | Thẩm mỹ. Mở trang bảng giá điều trị da |
| meta.vn | Bán lẻ thiết bị. Mở trang danh mục máy đo huyết áp |
| umcclinic.com.vn | Phòng khám. Sitemap 58 URL một cấp. Chỉ đếm sitemap |

## 4. Ghi chép từng trang đã mở

Trích bằng script từ mã nguồn ngày 26/11/2026.

### tamanhhospital.vn

- Trang chủ `https://tamanhhospital.vn/`: menu gồm Dành cho khách hàng, Hỏi đáp, Đặt lịch khám, Giới thiệu, Chuyên khoa, Chuyên gia bác sĩ, Dịch vụ đặc biệt, Danh mục kỹ thuật, Tiện nghi, Giải thưởng, Tin tức, Ưu đãi, Tư vấn trực tuyến, Cẩm nang bệnh học, Kiến thức y khoa, Tạp chí, Đào tạo, Liên hệ.
- Trang thương mại `https://tamanhhospital.vn/goi-kham-suc-khoe-tong-quat/`: H1 nêu «các gói khám sức khỏe tổng quát». H2: là gì, bao gồm những gì, ưu điểm, tham khảo các gói, quy trình khám, cần chuẩn bị gì. 30 H3, mỗi gói một H3 chia theo giới và hạng (Bạc, Vàng, Bạch Kim, VIP). 28 bảng. 1 video. 22 link tel. Ghi «Cập nhật lần cuối 27/12/2025». Schema MedicalWebPage. Tác giả trong schema là tên bệnh viện.
- Bài blog `https://tamanhhospital.vn/dau-da-day-nen-an-gi/`: H2 trả lời thẳng câu hỏi, 17 H3 là từng nhóm thực phẩm. Tác giả trong schema là bác sĩ có học vị (ThS.BS.CKI). Có mục nguồn tham khảo. Ghi ngày cập nhật 15/05/2025.
- Trang bệnh `https://tamanhhospital.vn/benh/dai-thao-duong/`: H1 dùng cả hai tên «đái tháo đường (tiểu đường)». H2: là gì, phân loại, dấu hiệu, nguyên nhân, nguy hiểm thế nào, xét nghiệm và chẩn đoán, có chữa được không, phòng ngừa. Schema MedicalWebPage có reviewedBy. dateModified 07/08/2026.

### vinmec.com

- Trang chủ: menu theo trung tâm chuyên khoa (Tim mạch, Ung bướu, Nhi, Sức khoẻ phụ nữ, Sức khoẻ tổng quát, Vắc xin, Thần kinh), Tìm bác sĩ, Bảo hiểm, Tra cứu thuốc, Tin tức. Có bản tiếng Anh.
- Trang thương mại `https://www.vinmec.com/vie/chuyen-khoa-suc-khoe-tong-quat-vinmec/`: H2 gồm lý do chọn, số gói tầm soát, cơ sở vật chất, trải nghiệm khách hàng, khám cá nhân, khám doanh nghiệp. H3 mô tả quy trình trong ngày khám (tiếp đón, thực hiện danh mục, nghỉ và ăn nhẹ, tư vấn kết quả) và tên 3 hạng gói. Không có bảng giá trong HTML (bảng giá nằm ở tệp PDF riêng, thấy trên SERP từ khoá 11).
- Bài blog `https://www.vinmec.com/vie/bai-viet/benh-sot-xuat-huyet-trieu-chung-va-cach-phong-ngua`: H2 phân biệt với sốt rét, triệu chứng, chẩn đoán, phòng ngừa, biến chứng. Có form «để lại thông tin nhận tư vấn» giữa bài. Ghi «Cập nhật 06-01-2025». Có nguồn tham khảo. Tác giả trong schema là tên website.

### hellobacsi.com

- Bài blog `https://hellobacsi.com/benh-truyen-nhiem/sot-xuat-huyet/cac-trieu-chung-sot-xuat-huyet/`: đầu bài ghi «Tham vấn y khoa: Bác sĩ ... · Nội khoa · tên bệnh viện», «Tác giả: ...», «Ngày cập nhật 18/09/2025». H2: là bệnh gì, triệu chứng, khi nào cần đi khám, điều trị thế nào. H3 chia triệu chứng phổ biến, theo giai đoạn, ở trẻ em. Có FAQ, câu miễn trừ «không thay thế». Schema MedicalWebPage + MedicalCondition + reviewedBy.
- Trang dịch vụ đặt lịch `https://hellobacsi.com/care/dich-vu/boc-rang-su-8641/`: H2 Về dịch vụ, Quá trình chuẩn bị, Chi tiết dịch vụ, Chi tiết địa chỉ, Phương thức thanh toán, Câu hỏi thường gặp. Có giá. Không thấy JSON-LD.

### pharmacity.vn

- Bài blog `https://www.pharmacity.vn/sot-xuat-huyet.htm` và trang bệnh `https://pharmacity.vn/benh/sot-xuat-huyet.html`: hai URL cùng chủ đề, H2 gần trùng nhau (là gì, nguyên nhân, triệu chứng, các giai đoạn, khi nào gặp bác sĩ, chẩn đoán, điều trị, phòng ngừa). Có tên dược sĩ kiểm duyệt, nguồn tham khảo, FAQ, câu «Thông tin trong bài viết chỉ mang tính chất tham khảo». Chân trang có link Giấy phép kinh doanh, Quy chế hoạt động, Chính sách nội dung.
- Trang sản phẩm thuốc kê đơn `https://www.pharmacity.vn/thuoc-dieu-tri-tang-huyet-ap-suy-tim-diovan-160mg.html`: ghi số đăng ký thuốc, nhãn «Sản phẩm cần tư vấn từ dược sĩ», nút «Tìm nhà thuốc», «Tư vấn ngay», không thấy nút thêm vào giỏ trong HTML tĩnh. H2 theo tờ hướng dẫn: là gì, thành phần, công dụng, cách dùng, lưu ý, tác dụng phụ, bảo quản, thông tin sản xuất, FAQ. H3 có chống chỉ định, thai kỳ, cho con bú, quá liều, quên liều. Câu «Thông tin về liều lượng nêu trên chỉ có tính chất tham khảo». Schema Product, AggregateRating, Review.

### medpro.vn

- Bài `https://medpro.vn/tin-tuc/gia-trong-rang-implant`: tiêu đề ghép giá với «top 5 địa chỉ uy tín TPHCM». H3 là tên 5 cơ sở. Ghi ngày xuất bản và «Cập nhật lần cuối 09/11/2026». Tác giả ghi tên nền tảng.
- Trang danh bạ `https://medpro.vn/co-so-y-te/benh-vien-phong-kham-ha-noi/nha-khoa`: H1 «Bệnh viện và phòng khám Nha khoa tại TP. Hà Nội». Danh sách cơ sở có nút đặt lịch. Chỉ có BreadcrumbList.

### medlatec.vn

- Trang dịch vụ `https://medlatec.vn/dich-vu/kham-suc-khoe-tong-quat`: dạng landing page, không có H1, H2 trong HTML, 49 H3 là số liệu ung thư và tỷ lệ sống sau 5 năm. 1 form.
- Trang gói `https://medlatec.vn/danh-sach-goi-kham-suc-khoe/goi-xet-nghiem-theo-doi-sot`: H2 Thông tin gói khám, Mô tả, Danh sách các xét nghiệm. 2 bảng, 11 form đặt lịch. Thẻ title rỗng.

### diag.vn

- Trang gói `https://diag.vn/panel/goi-xet-nghiem-loang-xuong/`: H2 Đối tượng cần xét nghiệm, Tổng quan, Các gói xét nghiệm, Thời gian có kết quả, Lưu ý trước xét nghiệm, Vì sao nên chọn, Câu hỏi thường gặp, Gói nên mua kèm. H3 là nhóm chỉ số kèm số chỉ số. Chân trang: «Giấy phép hoạt động khám bệnh, chữa bệnh số: 06454/HCM-GPHĐ cấp bởi Sở Y tế Thành phố Hồ Chí Minh» kèm địa chỉ.
- Trang điểm lấy mẫu `https://diag.vn/location/quan-tan-binh-lac-long-quan/`: H1 dùng chung «Tìm chi nhánh», không có H2. Nội dung riêng của chi nhánh mỏng.

### nhakhoakim.com

- Trang chủ: menu Giới thiệu (đội ngũ bác sĩ, chính sách bảo hành, bảo hiểm liên kết, tiêu chuẩn chất lượng, hệ thống phòng khám, cơ sở pháp lý phòng khám), Dịch vụ (13 dịch vụ), Bảng giá, Tin tức, Kiến thức răng miệng, Ưu đãi, Đặt hẹn.
- Bài blog `https://nhakhoakim.com/nieng-rang-choi-the-thao-duoc-khong.html`: 2 H2, 5 H3, 4 video nhúng. Tác giả ghi tên thương hiệu. Ghi «Cập nhật lần cuối 25/11/2025».
- Trang chi nhánh `https://nhakhoakim.com/chi-nhanh/nha-khoa-kim-phan-van-tri`: H2 Giới thiệu chung, Lợi thế, Bảng giá dịch vụ tại chi nhánh, Chính sách trả góp. H3 là nhóm dịch vụ trong bảng giá. 1 bảng, 1 video.
- URL `/bang-gia` trả 404 (bảng giá ở URL khác, không tìm tiếp).

### nhakhoaparis.vn

- Trang bảng giá `https://nhakhoaparis.vn/bang-gia-dich-vu-nha-khoa`: H1 có năm. Ghi «Cập nhật bảng giá 11/2026». H2 theo dịch vụ (niềng răng, bọc răng sứ, implant, All-on, tẩy trắng, nhổ răng, hàn trám, lấy cao răng, phẫu thuật hàm), rồi «Ước tính tổng chi phí của bạn», «Vì sao chi phí của bạn có thể khác bảng giá?», «Một báo giá rõ ràng gồm những gì?», «Câu hỏi thường gặp về giá». Chân trang: số giấy phép hoạt động do Sở Y tế Hà Nội cấp kèm ngày cấp, «Chịu trách nhiệm nội dung: ...».
- Trang đích theo thành phố `https://nhakhoaparis.vn/trong-rang-implant-tai-ha-noi`: H2 theo mạch lo lắng, công nghệ, hành trình 5 bước, số khách hàng, bác sĩ, FAQ, kêu gọi. Không có JSON-LD.
- Sitemap có `/quy-trinh-kiem-duyet-noi-dung-2`, `/chinh-sach-noi-dung`, `/cam-ket-trong-rang-implant-paris`, `/hang-tru-implant`, và các trang `/kiem-tra-...` (công cụ tự kiểm tra).

### hongngochospital.vn

- Trang dịch vụ `https://hongngochospital.vn/vi/tam-soat-ung-thu`: H2 là 7 gói theo cơ quan (tổng thể, tiêu hoá, phụ khoa, gan, phổi, tuyến giáp, tuyến tiền liệt), rồi «địa chỉ tầm soát ... tại Hà Nội», Dịch vụ liên quan, Đăng kí khám. 10 form. Schema Hospital, MedicalWebPage, Service, OfferCatalog, Offer, City. Chân trang: «Giấy phép hoạt động cơ sở khám chữa bệnh số 106/BYT-GPHĐ. Ngày cấp: 09/10/2025. Người chịu trách nhiệm nội dung: ...».

### youmed.vn

- Bài `https://youmed.vn/tin-tuc/huong-dan-quy-trinh-kham-chua-benh-tai-benh-vien-an-binh/`: H2 Sơ lược, Cơ sở vật chất và chuyên khoa, Địa chỉ và thời gian làm việc, Quy trình khám, Kinh nghiệm đi khám, Bảng giá một số dịch vụ, khối «Tin tưởng nội dung từ chúng tôi». H3 tách người có và không có bảo hiểm y tế. 2 bảng. Đăng 09/01/2020, cập nhật 19/11/2026.

### Thẩm mỹ, thiết bị

- `https://benhvienthammykangnam.vn/`: H1 nêu «được Bộ Y tế cấp phép». H2: sáu điều bạn có thể tự kiểm chứng, khách hàng từng băn khoăn, các đại phẫu thực hiện ở tuyến bệnh viện, quy trình 5 bước, môi trường bệnh viện không phải thẩm mỹ viện, trả lời băn khoăn, để bác sĩ gọi lại. Có khối «Hồ sơ pháp lý và thông tin cơ sở» ghi số giấy phép do Bộ Y tế cấp, câu «Kết quả thẩm mỹ phụ thuộc cơ địa từng người», «không thay thế chỉ định của bác sĩ sau thăm khám trực tiếp», lời mời tự tra cứu giấy phép.
- `https://thammyvienngocdung.com/bang-gia-dieu-tri-da/`: H2 bảng giá, yếu tố ảnh hưởng giá, uy tín, hình ảnh thực tế khách hàng, FAQ. 1 bảng, 13 form. Chân trang ghi «Giấy phép quảng cáo số: 161/2025/XNQC-SYTHCM do Sở Y tế TP.HCM cấp ngày 10/04/2025». Schema Article có reviewedBy.
- `https://meta.vn/may-do-huyet-ap-c3158`: trang danh mục có bài tư vấn dài bên dưới lưới sản phẩm. H2 là gì, có những loại nào, công dụng, lưu ý khi chọn mua, lưu ý khi sử dụng, giá bao nhiêu, mua ở đâu. Schema ItemList, Product, Offer, AggregateRating, MerchantReturnPolicy, OfferShippingDetails.

## 5. Bảng điểm chung

Mẫu đếm: 12 website mở được của hai nhóm (hellobacsi, vinmec, tamanhhospital, pharmacity, medpro, medlatec, diag, nhakhoakim, nhakhoaparis, hongngochospital, benhvienthucuc, youmed). Đếm trên các trang đã mở, không phải toàn website.

| Đặc điểm | Có ở | Ghi chú |
|---|---|---|
| Lời gọi «đặt lịch» hoặc «đặt hẹn» trên trang chủ | 11/12 | Trừ chuỗi nhà thuốc (mua hàng trực tuyến) |
| Link gọi điện (tel:) trên trang chủ | 10/12 | |
| Mục hoặc trang «đội ngũ bác sĩ, chuyên gia» | 10/12 | 8/12 có sitemap riêng cho trang bác sĩ |
| Kho bài kiến thức lớn (từ khoảng 1.700 URL trở lên) | 11/12 | Trừ medpro (khoảng 1.000 bài) |
| Link Zalo | 9/12 | |
| Có chữ «bảo hiểm» (đối tác bảo hiểm, bảo lãnh viện phí) | 8/12 | Chủ yếu bệnh viện, xét nghiệm, nha khoa |
| Giá công khai trên trang (bảng giá, giá gói, giá sản phẩm) | 8/12 | tamanh, medlatec, diag, kim, paris, hongngoc, pharmacity, youmed. vinmec để ở PDF |
| Ngày cập nhật hiển thị trên bài hoặc trang giá | 7/12 | |
| Schema loại cơ sở y tế trên trang chủ (Hospital, MedicalClinic, MedicalBusiness, MedicalOrganization) | 6/12 | 5/12 chỉ có Organization, 1/12 không có JSON-LD |
| Trang riêng cho từng cơ sở, chi nhánh, điểm lấy mẫu | 6/12 | vinmec, pharmacity, medpro, diag, kim, youmed (hồ sơ cơ sở) |
| Loại trang «bệnh» tách khỏi bài blog | 5/12 | tamanh, vinmec, medlatec, pharmacity, hellobacsi |
| Tên người có chuyên môn đứng tên hoặc tham vấn trên bài đã mở | 5/12 | tamanh, hellobacsi, pharmacity, youmed, diag (cố vấn). 4/12 ghi tác giả là tên thương hiệu |
| Câu miễn trừ trên bài | 5/12 | hellobacsi, youmed, pharmacity, kim, thucuc |
| Bản tiếng nước ngoài | 5/12 | vinmec, medlatec, diag, kim, hongngoc |
| Mục nguồn tham khảo cuối bài | 4/12 | tamanh, vinmec, pharmacity, youmed |
| Kho hỏi đáp bác sĩ trả lời | 4/12 | tamanh, medlatec, hongngoc, thucuc |
| Trang chính sách nội dung hoặc quy trình kiểm duyệt | 4/12 | paris, pharmacity, hellobacsi, youmed |
| Số giấy phép hoạt động khám bệnh, chữa bệnh ghi ở chân trang đã mở | 3/12 | diag, paris, hongngoc. Thêm 2 trang thẩm mỹ ngoài mẫu |
| Schema MedicalWebPage trên trang nội dung | 3/12 | tamanh, hellobacsi, hongngoc |
| Trả góp | 3/12 | kim, paris, tamanh |

Xếp loại:

- Gần như bắt buộc (từ 7/12, tương đương mức 7/10 của brief): đặt lịch trên trang chủ, gọi điện một chạm, mục bác sĩ, kho bài kiến thức, Zalo, giá công khai, thông tin bảo hiểm, ngày cập nhật.
- Chỉ nhóm nội dung tốt mới có: người tham vấn y khoa có chức danh và nơi công tác, schema reviewedBy, nguồn tham khảo, trang quy trình kiểm duyệt nội dung, trang bảng giá giải thích vì sao giá thực tế khác bảng giá, trang gói xét nghiệm liệt kê chỉ số và thời gian trả kết quả, số giấy phép và người chịu trách nhiệm nội dung ở chân trang.
- Cả ngành làm yếu (khoảng trống):
  - Số giấy phép hoạt động và phạm vi chuyên môn ít khi hiện trên trang (3/12), trong khi đây là nội dung bắt buộc của quảng cáo dịch vụ khám chữa bệnh (mục 6).
  - Trang chi nhánh, điểm lấy mẫu mỏng, dùng chung H1.
  - Tác giả ghi tên thương hiệu thay vì người có chuyên môn (4/12).
  - Hai URL cùng một chủ đề bệnh trên một tên miền (bài blog và trang bệnh).
  - Thẻ title rỗng hoặc lấy câu trong bài làm title, trang dịch vụ không có H1, H2 trong HTML.
  - Website phòng khám chuyên khoa vắng mặt trên các từ khoá dịch vụ chung của công cụ tìm kiếm đã dùng.

## 6. Nguồn pháp lý

Ngành thuộc nhóm ảnh hưởng tới sức khoẻ (YMYL). Các văn bản dưới đây đã mở và đọc điều khoản. Tình trạng ghi theo điều khoản thi hành trong văn bản.

### 6.1. Luật Quảng cáo (bản hợp nhất)

- Văn bản: Văn bản hợp nhất số 88/VBHN-VPQH năm 2025, hợp nhất Luật Quảng cáo số 16/2012/QH13 với các luật sửa đổi, mới nhất là Luật số 75/2025/QH15 ngày 16/6/2025, hiệu lực từ 01/01/2026.
- Link đã mở: https://luatvietnam.vn/thuong-mai/van-ban-hop-nhat-88-vbhn-vpqh-nam-2025-do-van-phong-quoc-hoi-ban-hanh-hop-nhat-luat-quang-cao-409764-d5.html
- Điều 7 khoản 5: cấm quảng cáo «Thuốc kê đơn; thuốc không kê đơn nhưng được cơ quan nhà nước có thẩm quyền khuyến cáo hạn chế sử dụng hoặc sử dụng có sự giám sát của thầy thuốc». Khoản 4: cấm quảng cáo sản phẩm sữa thay thế sữa mẹ cho trẻ dưới 24 tháng, sản phẩm dinh dưỡng bổ sung cho trẻ dưới 06 tháng, bình bú và vú ngậm nhân tạo.
- Điều 8 khoản 8: cấm dùng hình ảnh, lời nói, chữ viết của cá nhân khi chưa được người đó đồng ý. Khoản 9: cấm quảng cáo không đúng hoặc gây nhầm lẫn về chất lượng, giá, công dụng, thời hạn bảo hành. Khoản 10: cấm so sánh với sản phẩm, dịch vụ cùng loại của bên khác khi không có tài liệu hợp pháp chứng minh. Khoản 11: cấm dùng «nhất», «duy nhất», «tốt nhất», «số một» hoặc từ tương tự khi không có tài liệu hợp pháp chứng minh.
- Điều 15a (bổ sung bởi Luật 75/2025/QH15): nghĩa vụ của người chuyển tải sản phẩm quảng cáo. Khoản 3: người có ảnh hưởng phải xác minh độ tin cậy của người quảng cáo, kiểm tra tài liệu, không giới thiệu khi chưa sử dụng hoặc chưa hiểu rõ, và «Thông báo về việc quảng cáo ngay trước và trong khi thực hiện hoạt động quảng cáo».
- Điều 19 khoản 1: nội dung quảng cáo phải trung thực, chính xác, rõ ràng, không gây hiểu nhầm về tính năng, chất lượng, công dụng, tác dụng. Khoản 2: ghi chú, khuyến cáo, cảnh báo phải đầy đủ, rõ ràng, dễ tiếp cận, chữ có màu tương phản với nền. Khoản 4: Chính phủ quy định danh mục và yêu cầu nội dung cho sản phẩm, hàng hoá, dịch vụ đặc biệt.
- Điều 20 khoản 4: quảng cáo sản phẩm, dịch vụ đặc biệt phải có văn bản hoặc thông tin chứng nhận được phép lưu hành hoặc thực hiện tại Việt Nam. Điểm a: quảng cáo thuốc theo pháp luật về dược. Điểm b: mỹ phẩm phải có phiếu công bố. Điểm đ: dịch vụ khám bệnh, chữa bệnh phải có giấy phép hành nghề hoặc giấy phép hoạt động. Điểm e: thiết bị y tế phải có số lưu hành hoặc giấy phép nhập khẩu, trừ loại không phải cấp.
- Điều 23: quảng cáo trên mạng gồm cả trang thông tin điện tử, mạng xã hội, ứng dụng. Khoản 2 điểm a: phải có dấu hiệu nhận diện để phân biệt nội dung quảng cáo với nội dung khác. Điểm c: nội dung được dẫn tới từ quảng cáo phải tuân thủ pháp luật. Điểm đ: người dùng mạng xã hội khi quảng cáo phải có dấu hiệu phân biệt nội dung quảng cáo hoặc được tài trợ. Khoản 7: gỡ quảng cáo vi phạm chậm nhất 24 giờ kể từ khi có yêu cầu.

### 6.2. Nghị định 342/2025/NĐ-CP quy định chi tiết Luật Quảng cáo

- Ban hành 26/12/2025. Điều 32: hiệu lực từ 15/02/2026; Nghị định 181/2013/NĐ-CP và Nghị định 70/2021/NĐ-CP hết hiệu lực; sửa Điều 62 Nghị định 98/2021/NĐ-CP thành «Quy định quảng cáo thiết bị y tế được thực hiện theo quy định pháp luật về quảng cáo».
- Link đã mở: https://hethongphapluat.com/nghi-dinh-342-2025-nd-cp-huong-dan-luat-quang-cao
- Điều 3: danh mục sản phẩm, hàng hoá, dịch vụ đặc biệt gồm mỹ phẩm; thực phẩm; sữa và sản phẩm dinh dưỡng cho trẻ nhỏ; hoá chất, chế phẩm diệt côn trùng, diệt khuẩn; thiết bị y tế; dịch vụ khám bệnh, chữa bệnh; thuốc; và các nhóm khác.
- Điều 4 (mỹ phẩm): phải có tên mỹ phẩm, tính năng công dụng, tên và địa chỉ tổ chức công bố sản phẩm, cảnh báo. Khoản 2: không được gây hiểu nhầm mỹ phẩm là thuốc. Khoản 4: không dùng hình ảnh, trang phục, tên, thư tín, bài viết của đơn vị, cơ sở y tế, bác sỹ, dược sỹ, nhân viên y tế khác.
- Điều 5 (thực phẩm): phải có tên thực phẩm, tên và địa chỉ tổ chức chịu trách nhiệm về sản phẩm. Khoản 2: thực phẩm bảo vệ sức khoẻ phải có cụm từ «Thực phẩm bảo vệ sức khỏe»; thực phẩm bổ sung phải có «Thực phẩm bổ sung»; thực phẩm dinh dưỡng y học phải có «Thực phẩm dinh dưỡng y học» và «Sử dụng cho người bệnh với sự giám sát của nhân viên y tế». Khoản 3: thực phẩm bảo vệ sức khoẻ phải nêu công dụng, cảnh báo sức khoẻ nếu có, và khuyến cáo «Thực phẩm này không phải là thuốc và không có tác dụng thay thế thuốc chữa bệnh».
- Điều 8 (thiết bị y tế): phải có tên thiết bị, mục đích sử dụng; tên, địa chỉ chủ sở hữu số lưu hành hoặc cơ sở nhập khẩu; cảnh báo liên quan tới sức khoẻ người dùng, điều kiện bảo quản nếu có. Khoản 4: không dùng hình ảnh, thông tin của đơn vị, cơ sở y tế, bác sỹ, dược sỹ, nhân viên y tế khác.
- Điều 9 (dịch vụ khám bệnh, chữa bệnh): nội dung quảng cáo phải có «Tên, địa chỉ, số giấy phép hoạt động, thời gian hoạt động của cơ sở khám bệnh, chữa bệnh» và «Phạm vi hoạt động chuyên môn do cơ quan có thẩm quyền về y tế phê duyệt».
- Điều 13 khoản 2: quảng cáo thuốc theo pháp luật về dược.
- Điều 17: quảng cáo không ở vùng cố định (che nội dung) phải tắt được bằng một lần tương tác; ảnh tĩnh không có thời gian chờ tắt; video, ảnh động chờ tắt tối đa 05 giây.
- Điều 18: gỡ quảng cáo vi phạm chậm nhất 24 giờ kể từ khi có yêu cầu.

### 6.3. Luật Khám bệnh, chữa bệnh số 15/2023/QH15 và Nghị định 96/2023/NĐ-CP

- Luật hiệu lực từ 01/01/2024. Link đã mở (bản gốc): https://luatvietnam.vn/y-te/luat-15-2023-qh15-242305-d1.html
- Có bản hợp nhất số 26/VBHN-VPQH năm 2026 (thấy trong kết quả tìm kiếm, chưa mở được). Xem mục 9.
- Điều 7 khoản 4 và khoản 15: cấm khám chữa bệnh không đúng phạm vi hành nghề, phạm vi hoạt động; cấm cung cấp dịch vụ khi không có giấy phép hoạt động.
- Điều 7 khoản 17: cấm «Lợi dụng hình ảnh, tư cách của người hành nghề để phát ngôn, tuyên truyền, khuyến khích người bệnh sử dụng phương pháp khám bệnh, chữa bệnh chưa được công nhận».
- Điều 7 khoản 20: cấm «Quảng cáo vượt quá phạm vi hành nghề hoặc vượt quá phạm vi hoạt động chuyên môn đã được cơ quan có thẩm quyền phê duyệt; lợi dụng kiến thức y học để quảng cáo gian dối về khám bệnh, chữa bệnh».
- Điều 7 khoản 21: cấm đăng thông tin quy kết trách nhiệm của người hành nghề, cơ sở khi xảy ra sự cố y khoa mà chưa có kết luận của cơ quan có thẩm quyền.
- Điều 7 khoản 11: người hành nghề không được bán thuốc dưới mọi hình thức, trừ thuốc cổ truyền theo các trường hợp luật nêu.
- Điều 110 khoản 8 (theo số thứ tự trong bản đã mở): cơ sở tư nhân «được quyền quyết định và phải kê khai giá, niêm yết công khai giá dịch vụ khám bệnh, chữa bệnh». Số điều cần đối chiếu lại trên bản hợp nhất.
- Nghị định 96/2023/NĐ-CP, hiệu lực 01/01/2024. Link đã mở: https://luatvietnam.vn/y-te/nghi-dinh-96-2023-nd-cp-quy-dinh-chi-tiet-mot-so-dieu-luat-kham-benh-chua-benh-288711-d1.html
- Điều 40 khoản 12: cơ sở cung cấp dịch vụ thẩm mỹ có dùng thuốc, chất, thiết bị can thiệp vào cơ thể người (phẫu thuật, thủ thuật, tiêm, chích, bơm, chiếu tia, sóng, đốt, can thiệp xâm lấn khác) hoặc xăm, phun, thêu có gây tê dạng tiêm phải được thành lập theo hình thức bệnh viện, phòng khám đa khoa hoặc phòng khám chuyên khoa.

### 6.4. Luật Dược (bản hợp nhất) và Nghị định 163/2025/NĐ-CP

- Văn bản hợp nhất số 76/VBHN-VPQH năm 2026, hợp nhất Luật Dược số 105/2016/QH13 với Luật số 44/2024/QH15 (hiệu lực 01/7/2025) và các luật sau đó.
- Link đã mở: https://luatvietnam.vn/thuc-pham/van-ban-hop-nhat-76-vbhn-vpqh-2026-hop-nhat-luat-duoc-430282-d5.html
- Điều 6 khoản 15: cấm «Thông tin, quảng cáo, tiếp thị, kê đơn, tư vấn, ghi nhãn, hướng dẫn sử dụng có nội dung dùng để phòng bệnh, chữa bệnh, chẩn đoán bệnh, điều trị bệnh, giảm nhẹ bệnh, điều chỉnh chức năng sinh lý cơ thể người đối với sản phẩm không phải là thuốc, trừ trang thiết bị y tế».
- Điều 6 khoản 17: cấm bán lẻ theo phương thức thương mại điện tử đối với thuốc kê đơn (trừ trường hợp cách ly y tế theo luật), thuốc phải kiểm soát đặc biệt, thuốc thuộc Danh mục thuốc hạn chế bán lẻ. Khoản 19: cấm kinh doanh thuốc qua phương tiện không phải sàn thương mại điện tử, ứng dụng bán hàng, website bán hàng có chức năng đặt hàng trực tuyến.
- Điều 42 khoản 4: cơ sở kinh doanh dược theo phương thức thương mại điện tử phải đăng tải Giấy chứng nhận đủ điều kiện kinh doanh dược, Chứng chỉ hành nghề dược của người chịu trách nhiệm chuyên môn, thông tin thuốc đã được phê duyệt; cơ sở bán lẻ phải tổ chức tư vấn, hướng dẫn trực tuyến; chỉ bán lẻ thuốc không kê đơn không thuộc diện kiểm soát đặc biệt và hạn chế bán lẻ.
- Điều 79: quảng cáo thuốc phải đúng nội dung đã được Bộ Y tế xác nhận. Thuốc được quảng cáo phải thuộc Danh mục thuốc không kê đơn, không thuộc diện hạn chế sử dụng, giấy đăng ký lưu hành còn hiệu lực.
- Nghị định 163/2025/NĐ-CP, ban hành 29/6/2025, hiệu lực 01/7/2025. Link đã mở: https://hethongphapluat.com/nghi-dinh-163-2025-nd-cp-huong-dan-va-bien-phap-de-to-chuc-thi-hanh-luat-duoc/chuong-7 và `/chuong-3`.
- Điều 41: thông tin phải đăng khi bán thuốc trực tuyến gồm tên cơ sở, địa chỉ, số Giấy chứng nhận, ngày cấp, cơ quan cấp; họ tên, số Chứng chỉ hành nghề dược của người chịu trách nhiệm chuyên môn; thông tin thuốc (tên, số đăng ký, thành phần, dạng bào chế, quy cách, hạn dùng, cơ sở sản xuất, chỉ định, chống chỉ định, liều dùng, cách dùng). Thông tin thuốc phải ở chuyên mục riêng, không lẫn với sản phẩm không phải thuốc.
- Điều 103: nội dung bắt buộc của quảng cáo thuốc, có lời dặn «Đọc kỹ hướng dẫn sử dụng trước khi dùng» và số giấy xác nhận nội dung quảng cáo.
- Điều 104 khoản 6: các từ không được dùng khi quảng cáo thuốc gồm «điều trị tận gốc», «tiệt trừ», «chuyên trị», «hàng đầu», «đầu bảng», «đầu tay», «lựa chọn», «chất lượng cao», «đảm bảo 100%», «an toàn», «dứt», «cắt đứt», «chặn đứng», «giảm ngay», «giảm liền», «giảm tức thì», «khỏi ngay», «khỏi hẳn», «yên tâm», «không lo», «khỏi lo», «khuyên dùng», «hotline» và từ tương tự.
- Điều 104 khoản 7: chỉ định không được đưa vào quảng cáo thuốc gồm lao, phong; bệnh lây qua đường tình dục; mất ngủ; kích dục; ung thư, khối u; cắt cơn cai nghiện ma tuý; đái tháo đường và rối loạn chuyển hoá tương tự; viêm gan vi rút, bệnh nguy hiểm mới nổi.
- Điều 104 khoản 11, 13, 15, 16: không dùng danh nghĩa, thư cảm ơn của tổ chức, cá nhân; không dùng hình ảnh, tên, biểu tượng của cán bộ y tế; không dùng câu mách bảo, truyền miệng; không dùng hình ảnh người bệnh để mô tả công dụng không phù hợp tài liệu.

### 6.5. Thực phẩm bảo vệ sức khoẻ

- Nghị định 15/2018/NĐ-CP. Link đã mở: https://hethongphapluat.com/nghi-dinh-15-2018-nd-cp-huong-dan-luat-an-toan-thuc-pham.html
- Điều 26: thực phẩm bảo vệ sức khoẻ, thực phẩm dinh dưỡng y học, thực phẩm dùng cho chế độ ăn đặc biệt, sản phẩm dinh dưỡng cho trẻ đến 36 tháng phải đăng ký nội dung trước khi quảng cáo.
- Điều 27: nội dung quảng cáo phải phù hợp công dụng đã công bố; không dùng hình ảnh, thiết bị, trang phục, tên, thư tín của cơ sở y tế, bác sỹ, dược sỹ, nhân viên y tế, thư cảm ơn của người bệnh, bài viết của bác sỹ, dược sỹ để quảng cáo thực phẩm; thực phẩm bảo vệ sức khoẻ phải có khuyến cáo «Thực phẩm này không phải là thuốc và không có tác dụng thay thế thuốc chữa bệnh».
- Tình trạng: Nghị định 46/2026/NĐ-CP ngày 26/01/2026 từng thay Nghị định 15/2018. Nghị quyết 15/2026/NQ-CP ngày 06/4/2026 tạm ngưng hiệu lực Nghị định 46/2026 và Nghị quyết 66.13/2026/NQ-CP cho tới khi Luật An toàn thực phẩm (sửa đổi) và nghị định hướng dẫn có hiệu lực; trong thời gian đó tiếp tục áp dụng Nghị định 15/2018. Nguồn đã mở: https://thesaigontimes.vn/saigontimes/tam-ngung-ap-dung-nghi-dinh-46-ve-an-toan-thuc-pham-2/ . Chưa mở được toàn văn Nghị quyết 15/2026.
- Nghị quyết 21/2026/NQ-CP ngày 29/4/2026: từ 01/7/2026 Chủ tịch UBND cấp tỉnh cấp giấy xác nhận nội dung quảng cáo thực phẩm bảo vệ sức khoẻ. Nguồn đã mở: https://hatinh.gov.vn/vi/bai-viet/tu-17-ubnd-cac-tinh-thanh-pho-se-cap-phep-quang-cao-thuc-pham-bao-ve-suc-khoe
- Luật An toàn thực phẩm (sửa đổi): theo kết quả tìm kiếm ngày 26/11/2026, dự án được thảo luận tại Kỳ họp thứ 2 Quốc hội khoá XVI (24/10/2026), dự kiến thông qua tại Kỳ họp thứ 3. Chưa mở nguồn gốc. Xem mục 9.

### 6.6. Xử phạt: Nghị định 87/2026/NĐ-CP

- Ban hành 27/3/2026. Điều 93: hiệu lực từ 15/5/2026, thay Nghị định 38/2021/NĐ-CP và các nghị định sửa đổi.
- Link đã mở: https://luatvietnam.vn/vi-pham-hanh-chinh/nghi-dinh-87-2026-nd-cp-xu-phat-vi-pham-hanh-chinh-trong-van-hoa-va-quang-cao-431418-d1.html
- Điều 6: mức phạt tối đa trong lĩnh vực quảng cáo là 100.000.000 đồng với cá nhân, 200.000.000 đồng với tổ chức. Mức ghi trong các điều là mức với cá nhân, tổ chức gấp 02 lần.
- Điều 51 (người có ảnh hưởng): phạt 40 đến 60 triệu đồng khi không xác minh, không kiểm tra tài liệu, thông báo quảng cáo không đầy đủ; 60 đến 80 triệu đồng khi không thông báo; 80 đến 100 triệu đồng khi giới thiệu sản phẩm, dịch vụ chưa sử dụng hoặc chưa hiểu rõ.
- Điều 68: phạt 30 đến 40 triệu đồng khi quảng cáo sản phẩm, dịch vụ đặc biệt mà không có văn bản chứng nhận được phép lưu hành, thực hiện; hoặc không được cơ quan có thẩm quyền xác nhận nội dung trước khi quảng cáo «theo quy định». Vi phạm cùng hành vi từ 02 lần trong 06 tháng có thể bị tước giấy phép hoạt động khám bệnh, chữa bệnh từ 01 đến 03 tháng.
- Điều 69 (thuốc) khoản 4 điểm a: phạt 30 đến 40 triệu đồng khi quảng cáo sản phẩm không phải thuốc (trừ thiết bị y tế) có nội dung phòng bệnh, chữa bệnh, chẩn đoán, điều trị, giảm nhẹ bệnh, điều chỉnh chức năng sinh lý. Điểm b: dùng thư cảm ơn, lời cảm ơn của người bệnh để quảng cáo thuốc.
- Điều 71 (thực phẩm): phạt 5 đến 10 triệu đồng khi thiếu cụm từ «Thực phẩm bảo vệ sức khỏe»; 10 đến 15 triệu đồng khi thiếu công dụng, cảnh báo, khuyến cáo; 20 đến 30 triệu đồng khi đăng, dẫn, trích ý kiến người bệnh mô tả thực phẩm có tác dụng điều trị bệnh.
- Điều 73 (thiết bị y tế): phạt 5 đến 10 triệu đồng khi nội dung không phù hợp giấy lưu hành hoặc thiếu cảnh báo; 10 đến 20 triệu đồng khi thiếu tên thiết bị, mục đích sử dụng, tên địa chỉ chủ sở hữu số lưu hành hoặc cơ sở nhập khẩu; 20 đến 30 triệu đồng khi dùng hình ảnh, thông tin của cơ sở y tế, bác sỹ, dược sỹ, nhân viên y tế.
- Điều 75 (dịch vụ khám bệnh, chữa bệnh): phạt 15 đến 20 triệu đồng khi thiếu tên, địa chỉ, số giấy phép hoạt động, thời gian hoạt động hoặc phạm vi hoạt động chuyên môn; 20 đến 30 triệu đồng khi quảng cáo chẩn đoán, lựa chọn giới tính phôi, thai nhi hoặc môi giới hiến, nhận bộ phận cơ thể vì mục đích thương mại; 30 đến 40 triệu đồng khi quảng cáo lúc chưa có giấy phép hoạt động hoặc chứng chỉ hành nghề; 40 đến 60 triệu đồng khi quảng cáo vượt phạm vi hành nghề hoặc phạm vi hoạt động chuyên môn. Kèm tước giấy phép hoạt động từ 01 đến 06 tháng tuỳ hành vi, buộc gỡ quảng cáo.

### 6.7. Xác nhận nội dung quảng cáo dịch vụ khám bệnh, chữa bệnh

- Thông tư 18/2025/TT-BYT phân cấp việc cấp giấy xác nhận nội dung quảng cáo dịch vụ khám bệnh, chữa bệnh về cơ quan chuyên môn y tế cấp tỉnh, dẫn chiếu Thông tư 09/2015/TT-BYT. Nguồn đã mở (bài tường thuật): https://lsvn.vn/phan-cap-tham-quyen-cap-giay-xac-nhan-noi-dung-quang-cao-dich-vu-kham-chua-benh-a159242.html
- Trên một website đã mở có ghi số giấy xác nhận quảng cáo do Sở Y tế cấp tháng 4/2025 (mục 4, phần thẩm mỹ).
- Nghị định 87/2026 Điều 68 vẫn có chế tài cho việc không xác nhận nội dung «theo quy định».
- Chưa xác định được sau khi Nghị định 181/2013 hết hiệu lực (15/02/2026) thì thủ tục theo Thông tư 09/2015 còn bắt buộc với dịch vụ khám bệnh, chữa bệnh hay không. Bài phân tích https://lsvn.vn/quang-cao-san-pham-dac-biet-nhung-rui-ro-phap-ly-doanh-nghiep-de-bo-qua-a181926.html nêu việc thuộc danh mục đặc biệt không tự động phát sinh nghĩa vụ xin xác nhận, phải đối chiếu quy định chuyên ngành. Xem mục 9.
- Công văn 997/KCB-QLHN năm 2026 của Cục Quản lý Khám, chữa bệnh yêu cầu tăng kiểm tra, hậu kiểm, nêu tình trạng «quảng cáo, đăng tải thông tin về dịch vụ khám bệnh, chữa bệnh không đúng quy định». Link đã mở: https://luatvietnam.vn/y-te/cong-van-997-kcb-qlhn-2026-kiem-tra-hau-kiem-cac-co-so-kham-chua-benh-436564-d6.html

### 6.8. Dữ liệu cá nhân về sức khoẻ

- Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15, hiệu lực 01/01/2026 (theo kết quả tìm kiếm, chưa mở toàn văn luật).
- Nghị định 356/2025/NĐ-CP, hiệu lực 01/01/2026. Link đã mở: https://hethongphapluat.com/nghi-dinh-356-2025-nd-cp-huong-dan-luat-bao-ve-du-lieu-ca-nhan
- Điều 4 khoản 1 điểm d: «Tình trạng sức khỏe» là dữ liệu cá nhân nhạy cảm. Khoản 2: khi xử lý dữ liệu nhạy cảm phải có quy định phân quyền giới hạn truy cập, quy trình xử lý và biện pháp bảo mật.
- Liên quan tới SEO: form đặt lịch, form «gửi ảnh để bác sĩ đánh giá», chat, công cụ tự kiểm tra, ảnh trước sau của khách.

### 6.9. Google và YMYL

- Trang «Creating helpful, reliable, people-first content» (đã mở): https://developers.google.com/search/docs/fundamentals/creating-helpful-content . Nội dung liên quan: hệ thống xếp hạng coi trọng E-E-A-T hơn với chủ đề ảnh hưởng tới sức khoẻ, tài chính, an toàn; «Of these aspects, trust is most important.»; nên làm rõ ai tạo nội dung (byline dẫn tới thông tin tác giả), tạo như thế nào, vì sao tạo.
- Search Quality Rater Guidelines: https://services.google.com/fh/files/misc/hsw-sqrg.pdf (bản tổng quan) và https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf . Tải được tệp nhưng không trích được chữ bằng công cụ hiện có. Không ghi nhận định nào từ tệp này. Xem mục 9.
- FAQ rich result: trang tài liệu của Google ghi tính năng không còn hiện trên Google Search từ 07/5/2026, tài liệu bị gỡ 15/6/2026. Link đã mở: https://developers.google.com/search/docs/appearance/structured-data/faqpage . Khớp với `tieu-chuan/entity.md` mục VIII.5.
- LocalBusiness structured data (đã mở): https://developers.google.com/search/docs/appearance/structured-data/local-business . Bắt buộc `name`, `address`. Khuyến nghị `geo`, `openingHoursSpecification`, `telephone`, `url`, `department`. Nên dùng loại con cụ thể nhất. `department` dùng cho bộ phận con có giờ, số điện thoại riêng.
- Hướng dẫn trình bày doanh nghiệp trên Google (đã mở): https://support.google.com/business/answer/3038177?hl=vi . Bác sĩ, nha sĩ là «cá nhân hành nghề», được có hồ sơ riêng nếu tiếp khách trực tiếp và liên hệ được tại địa điểm đã xác minh; mỗi người một hồ sơ; tiêu đề hồ sơ cá nhân chỉ gồm tên người hành nghề. Khoa, phòng trong bệnh viện được có hồ sơ riêng khi tên và danh mục khác với hồ sơ chính. Tên hồ sơ không thêm mô tả dịch vụ, địa điểm, giờ hoạt động. Chọn ít danh mục, cụ thể nhất.

## 7. Nguồn bổ sung

### 7.1. Mùa vụ (suy luận, chưa có số)

Google Trends không lấy được. Các ý dưới đây suy từ lịch ngành và từ dấu hiệu trên website mẫu (trang chủ một chuỗi nhà thuốc có khối «Nhóm bệnh theo mùa»; một cổng sức khoẻ có chuyên đề «bệnh theo mùa»; autocomplete có hậu tố năm cho từ khoá giá).

- Bệnh theo mùa: sốt xuất huyết theo mùa mưa; cúm, viêm đường hô hấp lúc giao mùa và mùa lạnh; tay chân miệng theo năm học.
- Khám sức khoẻ: khám doanh nghiệp theo kế hoạch năm của công ty; khám đi học, đi làm theo mùa tuyển sinh, tuyển dụng.
- Nha khoa thẩm mỹ, thẩm mỹ y khoa: tăng trước Tết Nguyên đán và dịp nghỉ hè; giảm trong tuần Tết.
- Từ khoá giá: cần cập nhật theo năm vì người dùng gõ kèm năm.

### 7.2. Schema hợp ngành (từ quan sát mục 3, 4 và tài liệu Google mục 6.9)

- Cơ sở: Hospital, MedicalClinic, MedicalBusiness, MedicalOrganization (đều là loại con của LocalBusiness hoặc Organization trên schema.org), kèm PostalAddress, GeoCoordinates, OpeningHoursSpecification, ContactPoint.
- Trang nội dung y khoa: MedicalWebPage có reviewedBy, lastReviewed; Article, NewsArticle, BlogPosting có author là Person.
- Trang bệnh: MedicalCondition (thấy ở 1 website).
- Trang dịch vụ, gói: Service, OfferCatalog, Offer (thấy ở 1 website).
- Sản phẩm thiết bị, hàng không phải thuốc: Product, Offer, AggregateRating, Review, MerchantReturnPolicy, OfferShippingDetails.
- Chung: BreadcrumbList, Organization, WebSite.
- Google chỉ có rich result cho một phần trong số này. Việc chọn loại, thuộc tính và cách kiểm theo `tieu-chuan/entity.md`.

### 7.3. Nền tảng của ngành

| Nền tảng | Link | Dùng để |
|---|---|---|
| Bộ Y tế | https://moh.gov.vn/ | Nguồn dẫn cho hướng dẫn chẩn đoán, điều trị, số liệu dịch |
| Cục Quản lý Khám, chữa bệnh | https://kcb.vn/ | Văn bản chuyên môn, công văn kiểm tra; nguồn dẫn |
| Cục Quản lý Dược | https://dav.gov.vn/ | Thông tin thuốc, thu hồi thuốc, danh mục |
| Cục An toàn thực phẩm | https://vfa.gov.vn/ | Cảnh báo quảng cáo thực phẩm bảo vệ sức khoẻ vi phạm |
| Cổng dịch vụ công Bộ Y tế | https://dichvucong.moh.gov.vn/ | Thủ tục, tra cứu hồ sơ |
| Báo Sức khoẻ và Đời sống | https://suckhoedoisong.vn/ | Báo ngành: PR, nguồn dẫn |
| Tạp chí Y học Việt Nam | https://tapchiyhocvietnam.vn/ | Bài nghiên cứu để dẫn nguồn; nơi bác sĩ của khách có bài |
| Chuyên mục sức khoẻ của báo lớn | https://vnexpress.net/suc-khoe · https://tuoitre.vn/suc-khoe.htm · https://thanhnien.vn/suc-khoe.htm | PR, bài chuyên gia trả lời |
| Cổng hỏi đáp sức khoẻ | https://alobacsi.com/ | Hỏi đáp bác sĩ, hồ sơ bác sĩ |
| Nền tảng đặt khám | https://medpro.vn/ · https://bookingcare.vn/ · https://youmed.vn/ · https://www.docosan.com/ · https://hellobacsi.com/ (mục care) | Hồ sơ cơ sở và hồ sơ bác sĩ (entity, NAP), đánh giá, đang chiếm SERP từ khoá địa phương |
| Trang xếp hạng top | https://toplist.vn/ | Đang chiếm SERP «... uy tín + tỉnh thành» |
| Diễn đàn | https://voz.vn/ (chặn bot, không mở được) · https://www.webtretho.com/ (trả mã 301, chưa xem nội dung) | Autocomplete có hậu tố «voz», «review» |

Chưa tìm được website chính thức của Hội Răng Hàm Mặt Việt Nam, Hiệp hội Bệnh viện tư nhân Việt Nam, Tổng hội Y học Việt Nam, hội phẫu thuật tạo hình thẩm mỹ. Chưa tìm được địa chỉ cổng tra cứu giấy phép hoạt động, người hành nghề, số lưu hành thiết bị y tế, số đăng ký thuốc. Xem mục 9.

### 7.4. Câu hỏi thật của người mua (gom từ autocomplete mục 1)

- Giá: bao nhiêu tiền, giá một đơn vị (1 cái, 1 chiếc, 1 hàm, răng số 7), có trả góp không, có bảo hiểm thì hết bao nhiêu, bảng giá của một thương hiệu cụ thể.
- Đau và an toàn: có đau không, có nguy hiểm không, có bị hôi miệng không, biến chứng.
- Độ bền và thời gian: có vĩnh viễn không, mất bao lâu, bao lâu làm một lần, bao lâu có kết quả.
- Chọn nơi: ở đâu tốt, uy tín, gần đây, review, top, so giữa bệnh viện công và tư.
- Chọn phương pháp: mắc cài sứ hay kim loại hay trong suốt; cấu trúc, bán cấu trúc hay chỉ; hãng máy nào.
- Gói gồm gì: khám tổng quát gồm những gì, nên xét nghiệm gì, cho doanh nghiệp.
- Bệnh: triệu chứng theo đối tượng (trẻ em, người lớn), theo mức độ (nhẹ, có dấu hiệu cảnh báo), nên ăn gì, kiêng gì, có lây không, có chữa được không.
- Vận hành: địa chỉ, giờ làm việc, có khám thứ 7, chủ nhật không, mấy giờ mở cửa.

### 7.5. Tìm kiếm bằng AI (chỉ điều quan sát được)

Quan sát trên bản tóm tắt AI của công cụ tìm kiếm dùng trong nghiên cứu (không phải ChatGPT, Gemini hay AI Overviews), với 20 từ khoá:

- Bản tóm tắt thường trích: định nghĩa một câu, danh sách phương pháp hoặc loại, khoảng giá kèm tên nguồn, số bước quy trình, danh sách triệu chứng theo giai đoạn, khoảng thời gian (thời gian hồi phục, thời gian điều trị).
- Khi các nguồn nêu giá khác nhau, bản tóm tắt đặt các khoảng giá cạnh nhau và ghi là chưa thống nhất.
- Nhiều lần bản tóm tắt tự ghi chú nguồn là trang thương mại, quảng cáo, chưa có nguồn Bộ Y tế, cần hỏi bác sĩ.
- Với từ khoá địa phương, bản tóm tắt liệt kê tên cơ sở kèm địa chỉ, hotline, giờ làm việc lấy từ trang danh bạ và bài top.

### 7.6. Thuật ngữ nghề thấy trên các trang đã mở

- Cơ sở và pháp lý: giấy phép hoạt động khám bệnh, chữa bệnh (dạng số thấy được: số/HCM-GPHĐ, số/BYT-GPHĐ, số/HNO-GPHĐ); phạm vi hoạt động chuyên môn; danh mục kỹ thuật; giấy phép hành nghề (trước đây là chứng chỉ hành nghề); người chịu trách nhiệm chuyên môn; giấy xác nhận nội dung quảng cáo (số/năm/XNQC-...); số đăng ký thuốc (dạng VN-số-năm); số lưu hành thiết bị y tế; Giấy chứng nhận đủ điều kiện kinh doanh dược; thuốc kê đơn, thuốc không kê đơn; thực phẩm bảo vệ sức khoẻ.
- Chức danh: GS, PGS, TS, ThS, BS, BS CKI, BS CKII, dược sĩ; «tham vấn y khoa», «cố vấn chuyên môn», «kiểm duyệt nội dung».
- Tên bệnh song song: đái tháo đường và tiểu đường; đau dạ dày và đau bao tử; sốt xuất huyết Dengue.
- Nha khoa: chỉnh nha, mắc cài kim loại, mắc cài sứ, mắc cài tự khoá, khay trong suốt, hàm duy trì; trụ implant, abutment, mão sứ, ghép xương, nâng xoang, All-on-4, All-on-6; bọc răng sứ, răng toàn sứ, răng sứ kim loại, mặt dán sứ veneer; lấy tuỷ, nha chu, cạo vôi răng (lấy cao răng), răng khôn.
- Thẩm mỹ: nâng mũi cấu trúc, bán cấu trúc, bọc sụn, sụn tự thân; cắt mí; đại phẫu, tiểu phẫu; thẩm mỹ viện khác bệnh viện thẩm mỹ, phòng khám chuyên khoa thẩm mỹ.
- Xét nghiệm: gói xét nghiệm (panel), chỉ số, xét nghiệm lẻ, lấy mẫu tại nhà, thời gian có kết quả, nhịn ăn trước xét nghiệm; NIPT, HPV, PSA, STD; máu mao mạch và máu tĩnh mạch.
- Khám: khám lâm sàng, cận lâm sàng, chẩn đoán hình ảnh, nội soi, tầm soát, gói khám theo giới và độ tuổi, khám sức khoẻ doanh nghiệp, bảo lãnh viện phí, bảo hiểm y tế.
- Thiết bị: máy đo huyết áp bắp tay, cổ tay, máy cơ, máy điện tử; đơn vị mmHg; huyết áp tâm thu, tâm trương; mã máy theo hãng.

## 8. Danh sách link đã mở

Website ngành (ngày 26/11/2026): các URL nêu ở mục 3 và 4, cùng sitemap và robots.txt của từng tên miền:
`https://tamanhhospital.vn/sitemap_index.xml` · `https://www.vinmec.com/sitemap.xml` · `https://medlatec.vn/sitemap.xml` · `https://diag.vn/sitemap_index.xml` · `https://hongngochospital.vn/sitemap.xml` · `https://benhvienthucuc.vn/sitemap.xml` · `https://nhakhoakim.com/sitemap_index.xml` · `https://nhakhoaparis.vn/sitemap.xml` · `https://youmed.vn/tin-tuc/sitemap_index.xml` · `https://hellobacsi.com/sitemap/sitemap.xml` · `https://www.pharmacity.vn/sitemaps/sitemaps.xml` · `https://medpro.vn/sitemap.xml` · `https://www.docosan.com/sitemap.xml` · `https://bookingcare.vn/sitemap.xml` · `https://umcclinic.com.vn/sitemap.ashx`.

Pháp lý và Google: các link nêu ở mục 6.

## 9. Chưa kiểm chứng

1. Thứ hạng thật trên Google Việt Nam của 20 từ khoá. Bảng SERP lấy từ công cụ khác.
2. Số traffic của mọi website mẫu.
3. Nội dung nhathuoclongchau.com.vn (tên miền có mặt ở 12/20 từ khoá) vì bị chặn 403.
4. Thủ tục xác nhận nội dung quảng cáo dịch vụ khám bệnh, chữa bệnh theo Thông tư 09/2015/TT-BYT còn bắt buộc sau 15/02/2026 hay không. Chưa mở được toàn văn Thông tư 18/2025/TT-BYT và chưa thấy văn bản thay Thông tư 09/2015.
5. Trang web, bài blog của chính cơ sở y tế có bị cơ quan quản lý coi là «quảng cáo» và phải đủ nội dung theo Điều 9 Nghị định 342/2025 hay không. Luật Quảng cáo Điều 19 khoản 3 loại trừ một số thông tin giới thiệu hàng hoá, dịch vụ khỏi «nội dung quảng cáo», ranh giới với nội dung SEO chưa có hướng dẫn mà nghiên cứu này mở được.
6. Luật Khám bệnh, chữa bệnh: chưa mở bản hợp nhất 26/VBHN-VPQH năm 2026 nên chưa chắc Điều 7 và điều về niêm yết giá giữ nguyên số điều, nguyên chữ. Điểm tựa: Nghị định 87/2026 Điều 75 khoản 4 (ban hành 27/3/2026) dùng đúng cách diễn đạt của Điều 7 khoản 20.
7. Toàn văn Nghị quyết 15/2026/NQ-CP và Nghị quyết 21/2026/NQ-CP. Tình trạng Luật An toàn thực phẩm (sửa đổi) tại ngày 26/11/2026.
8. Nghị định 98/2021/NĐ-CP về thiết bị y tế: chỉ biết Điều 62 đã được sửa. Chưa mở các nghị định sửa đổi khác và quy định phân loại, số lưu hành hiện hành.
9. Nghị định xử phạt trong lĩnh vực y tế (trước đây là Nghị định 117/2020/NĐ-CP) và nghị định xử phạt về dữ liệu cá nhân: chưa mở, chưa biết bản hiện hành.
10. Quy định riêng về mỹ phẩm, về quảng cáo trên nền tảng (chính sách y tế của Google Ads, Meta): chưa mở.
11. Danh mục và thuộc tính Google Business Profile mà cơ sở y tế Việt Nam đang dùng.
12. Website hiệp hội ngành và cổng tra cứu giấy phép, người hành nghề, số lưu hành, số đăng ký thuốc.
13. Mùa vụ theo tháng: chưa có số.
14. Search Quality Rater Guidelines: chưa đọc được nội dung tệp PDF.
15. Hành vi của ChatGPT, Gemini, AI Overviews với câu hỏi y tế tiếng Việt.
16. Tên miền benhvienthammykangnam.vn có phải website chính thức của thương hiệu hay không.
