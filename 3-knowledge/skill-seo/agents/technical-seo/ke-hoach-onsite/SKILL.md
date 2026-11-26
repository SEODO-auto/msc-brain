---
name: ke-hoach-onsite
description: Lập kế hoạch onsite phân cấp P0 / P1 / P2 từ báo cáo audit và yêu cầu bố cục các trang, mỗi dòng có việc cần làm, phạm vi URL, người làm và điều kiện đạt khi kiểm lại. Là bước xếp lỗi theo ưu tiên của luồng 06 · Technical SEO hằng tuần; lần đầu chạy ngay sau `audit-technical`, trước `ticket-dev`.
---

# Kế hoạch onsite P0 / P1 / P2

**Agent MSC:** Technical SEO · **Luồng:** 06 · Technical SEO hằng tuần (bước xếp lỗi theo ưu tiên); lần đầu sau `audit-technical` · **Người duyệt:** Leader SEO · **Gốc:** SEODO Technical SEO/ke-hoach-onsite
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Nguồn:** Hướng dẫn Technical (Onsite) · Tiêu chuẩn Technical · Bố cục các trang
**Tham khảo:** [Yêu cầu kỹ thuật tối thiểu (Google)](https://developers.google.com/search/docs/essentials/technical) · [Chuyển site có đổi URL (Google)](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) · [Page indexing report (Search Console)](https://support.google.com/webmasters/answer/7440203?hl=en)

## Khi nào dùng

- Lần đầu: đã có báo cáo `audit-technical`.
- Trong luồng 06: mỗi khi `audit-ky-thuat-dinh-ky` hoặc `crawl-lai-onsite` trả về lỗi mới hay hồi quy cần xếp cấp.
- Không dùng để soạn việc sửa cho người làm (skill `ticket-dev`). Bố cục web bán hàng không thuộc bộ skill MSC; website có giỏ hàng thì ghi vào «Cần Leader SEO quyết».

## Đầu vào

- Báo cáo audit website (`audit-technical` hoặc kỳ `audit-ky-thuat-dinh-ky`), kèm phụ lục CMS và bảo mật vận hành.
- Bảng cấp và quy tắc quy đổi: `../../../tieu-chuan/technical.md`.
- Cách lập việc và cảnh báo theo Google: `../../../tieu-chuan/thuc-thi-onsite.md`. Các mục «…» nêu dưới đây thuộc tệp này.
- Yêu cầu bố cục: `../../../cam-nang/bo-cuc-cac-trang.md` và `../../../cam-nang/checklist-onpage-trang-chu-page-post-ecom.md`.
- Danh sách trang dịch vụ cần SEO (Compass › Dịch vụ và bảng giá, đối chiếu Keyword Map), để biết trang nào phải crawl được, index được và có link nội bộ trỏ tới.
- Cấu trúc website từ skill `cau-truc-silo` nếu đã chốt.
- Người quản trị website và nền tảng: Hồ sơ dự án.
- Biểu mẫu audit và onsite: theo mẫu đính kèm `../../../bieu-mau/1F5IAhk9MB.csv`.

Thiếu đầu vào nào thì làm phần làm được, đánh dấu «chưa có» cho phần thiếu, ghi thiếu gì và ai cấp. Chỉ dừng khi không làm được phần nào. Không đoán, không tự điền. Riêng cấu trúc silo chưa chốt thì xử lý theo bước 7.

## Cách làm

1. Đưa mọi dòng Không đạt và Chưa chấm được của báo cáo audit vào kế hoạch, mỗi hạng mục một dòng. Lỗi chưa có trong báo cáo thì chuyển `audit-technical` bổ sung bằng chứng trước, vì thiếu bằng chứng thì `crawl-lai-onsite` không chấm được. Mục 23: ghi từng lý do đúng tên trong Page indexing kèm nhóm xử lý (mục «Trạng thái Page indexing»). Dòng Không đạt của 5 hạng mục bổ sung 28–32 cũng đưa vào, cột Cấp ghi «Bổ sung». Ở luồng 06, dòng đã có trong kế hoạch đang mở thì cập nhật bằng chứng, không tạo dòng trùng.
2. Soát bố cục theo `bo-cuc-cac-trang.md` trên cả máy tính và điện thoại: Trang chủ, Menu, Footer, Liên hệ, Chuyên mục bài viết. Mỗi yêu cầu con ghi Có hoặc Thiếu, kèm URL và ảnh chụp. Ở Trang chủ, Menu, Footer soát thêm ba điểm đầu của mục «Link và rel», vì link không crawl được thì Google không tìm ra trang con. Trang giới thiệu và Bài viết thuộc tài liệu Content, không chấm ở đây.
3. Soát Checklist Onpage: phần Trang chủ; phần «Technical cho Ecom» chỉ khi website có giỏ hàng, không có thì ghi «Không áp dụng». Phần Page/Post chỉ lấy yêu cầu thuộc khuôn trang (mục lục, Author có link về Author Page, ngày xuất bản); yêu cầu về nội dung từng bài thuộc khâu content.
4. Gán cấp theo tệp tiêu chuẩn: «Quan trọng» là P0, «Trung bình» là P1; bố cục, CMS, bảo mật, khuyến nghị thêm là P2. Dòng «Bổ sung» không mang cấp và không vào mẫu số của `crawl-lai-onsite`. Không tự nâng hạ cấp; cần cấp khác thì ghi cột «Đề xuất đổi cấp» kèm lý do. CS1–CS3 (Crawl stats) cũng là dòng «Bổ sung», xếp việc sửa cùng nhóm P0; việc sửa lấy theo mục «Cách sửa khi CS1, CS2, CS3 không đạt» của tệp tiêu chuẩn, không chặn CSS, JavaScript trong robots.txt.
5. Dòng đang chặn một yêu cầu của mục «Ba yêu cầu tối thiểu» mà ở cấp P1, P2: ghi «Đề xuất đổi cấp: P0». Dòng có việc thuộc mục «Cảnh báo theo nguồn ngoài» (ví dụ canonical trang phân trang, nofollow link ra ngoài, 302, `priority`): việc cần làm vẫn theo điều kiện của tệp tiêu chuẩn; cột Ghi chú ghi «Cảnh báo» và «Tư vấn», đưa vào «Cần Leader SEO quyết». Dòng mục 17 lệch số linh hoạt ghi theo mục «Số linh hoạt ở mục 17» của tệp tiêu chuẩn.
6. Mỗi dòng ghi: việc cần làm, phạm vi URL, người làm, chương Hướng dẫn tham chiếu, điều kiện đạt khi kiểm lại chép đúng ngưỡng của tệp tiêu chuẩn. Người làm là Quản trị website MSC (mã nguồn, theme, plugin, cấu hình, hosting, DNS, redirect) hoặc Team SEO (nội dung trang, title, meta, link trong bài, thao tác trên Search Console). Agent không ghi mình là người làm, vì agent chỉ soạn việc và kiểm lại. Dòng tốc độ kiểm theo ba số của mục 22; ghi LCP, INP, CLS và khuôn trang bị ảnh hưởng ở cột Ghi chú làm cảnh báo. Dòng trang mồ côi chia hướng theo mục «Trang mồ côi». Dòng nhiều URL lỗi: sắp theo traffic tự nhiên giảm dần (số ở Nexus), ghi «sửa trước» cho nhóm đầu.
7. Ghi phụ thuộc: chờ cấu trúc silo (menu, breadcrumb, cấu trúc đường dẫn), chờ cấp quyền, chờ việc của team khác. Không tự đề xuất cấu trúc URL hay menu khi cấu trúc silo chưa chốt, vì menu phải bám silo.
8. Xếp thứ tự: P0 trước; trong cùng cấp theo mục «Thứ tự trong cùng cấp»: việc chặn ba yêu cầu tối thiểu, rồi việc nền (SSL, www và non-www, tài sản Search Console loại Tên miền), rồi redirect, canonical, sitemap, vì đổi phiên bản tên miền làm đổi mọi URL phía sau. Website nhỏ không lập việc «tối ưu crawl budget».
9. Dòng làm đổi URL đang có traffic (mục 15) đánh dấu «rủi ro cao», kèm bảng redirect 301 cho từng URL cũ và đủ tám việc của mục «Đổi URL và chuyển trang», vì đổi URL mà không redirect thì mất thứ hạng đang có. Ghi «Cảnh báo»: Google không yêu cầu cấp thư mục; «Tư vấn»: traffic của nhóm URL và phương án giữ URL cũ, áp mẫu cho URL mới. Leader SEO quyết từng trường hợp.
10. Đối chiếu lịch: `crawl-lai-onsite` chấm ở mốc crawl lại do Leader SEO đặt khi duyệt kế hoạch, cần 100% P0 và ≥ 80% P1 pass, tính trên mọi điều kiện tại mốc đó. Ghi cột «Thời gian Google ghi nhận» theo mục cùng tên; dòng Google cần lâu hơn khoảng thời gian tới mốc crawl lại thì ghi trước «có thể chưa pass ở mốc crawl lại vì chờ Google» kèm tư vấn cho Leader SEO. Dòng khó kịp thì ghi rõ, không hạ cấp cho vừa lịch.

## Tiêu chuẩn đầu ra

- [ ] Mọi dòng Không đạt và Chưa chấm được của báo cáo audit đều có trong kế hoạch, không dòng trùng.
- [ ] Mỗi dòng có đúng một cấp P0, P1 hoặc P2, khớp `../../../tieu-chuan/technical.md`.
- [ ] Mỗi dòng có việc cần làm, phạm vi URL, người làm (Quản trị website MSC hoặc Team SEO), điều kiện đạt khi kiểm lại.
- [ ] Ngưỡng trong điều kiện đạt chép đúng tệp tiêu chuẩn, không đổi số.
- [ ] Đủ 5 hạng mục bố cục (Trang chủ, Menu, Footer, Liên hệ, Chuyên mục bài viết), soát trên cả máy tính và điện thoại.
- [ ] Mỗi dòng có việc thuộc «Cảnh báo theo nguồn ngoài» có «Cảnh báo» và «Tư vấn», việc cần làm vẫn theo điều kiện của tệp tiêu chuẩn.
- [ ] Dòng chặn ba yêu cầu tối thiểu ở cấp P1, P2 có đề xuất lên P0.
- [ ] Dòng đổi URL có đánh dấu rủi ro cao, bảng redirect và đủ tám việc đi kèm.
- [ ] Dòng tốc độ kiểm theo ≤ 3 giây, Desktop ≥ 90, Mobile ≥ 70; LCP, INP, CLS ghi ở cột Ghi chú.
- [ ] Mỗi dòng có «Thời gian Google ghi nhận».
- [ ] Dòng có phụ thuộc ghi rõ chờ ai, chờ gì.
- [ ] Có tổng số dòng P0, P1, P2 để `crawl-lai-onsite` dùng làm mẫu số; dòng «Bổ sung» đếm riêng.
- [ ] Mọi đề xuất đổi cấp nằm ở cột riêng, chưa áp vào cột Cấp.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Bảng «Kế hoạch onsite», tên `ke-hoach-onsite_<ten-mien>_<ngay>`, nộp là kết quả bước xếp lỗi trong việc luồng 06 trên MSC Workflow, kèm Google Sheets, đúng cột biểu mẫu: STT · Task công việc · Tiêu chuẩn (điều kiện đạt) · Mức độ ưu tiên · Tình trạng (kết quả audit) · Cách xử lý (việc cần làm) · Người xử lý (người làm) · Tình trạng xử lý (để trống, `ticket-dev` ghi sau khi agent kiểm lại live) · Ghi chú (nếu có). Cột bổ sung, cần Leader SEO xác nhận: Cấp P0/P1/P2 · Phạm vi URL · Phụ thuộc · Đề xuất đổi cấp · Thời gian Google ghi nhận. Dòng nằm ngoài 26 hạng mục của mẫu (hạng mục bổ sung của tệp tiêu chuẩn với cột Cấp ghi «Bổ sung», bố cục, CMS, bảo mật) thì nối tiếp phía dưới, đánh mã riêng. Dưới bảng là tổng số dòng từng cấp, mốc crawl lại đề xuất, các dòng khó kịp mốc đó và mục «Cần Leader SEO quyết» (từng điểm cần quyết và phương án agent đã chọn; mỗi cảnh báo kèm tư vấn).

Nộp Leader SEO. Bước kế tiếp trong luồng 06: kế hoạch đã duyệt sang skill `ticket-dev` để soạn việc sửa cho Ops lập ticket. Leader SEO trả kèm lý do thì sửa đúng dòng bị trả; dòng thiếu bằng chứng thì bổ sung bằng `audit-technical`.
