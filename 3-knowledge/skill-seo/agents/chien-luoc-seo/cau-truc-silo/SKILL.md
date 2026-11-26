---
name: cau-truc-silo
description: Dựng cấu trúc Silo / Topic Cluster phân tầng Level 0→3 và cấu trúc menu bám đúng silo đó cho website MSC, kèm sơ đồ mindmap và danh sách trang cần chỉnh, cần bổ sung. Dùng khi dựng chiến lược SEO lần đầu, sau khi Leader SEO chốt định hướng, trước khi phân nhóm từ khoá và lập Keyword Map; dùng lại khi Compass đổi danh sách dịch vụ.
---

# Cấu trúc Silo và menu

**Agent MSC:** Chiến lược SEO · **Luồng:** lần đầu dựng chiến lược; khi Compass đổi danh sách dịch vụ · **Người duyệt:** Leader SEO · **Gốc:** SEODO Chiến lược SEO/cau-truc-silo
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Nguồn:** Cấu trúc Silo / Topic Cluster & Internal Link (Phần 2) · Bố cục các trang (mục Menu) · Hướng dẫn Technical (mục 18) · Quy trình v6.2
**Tham khảo:** [Hướng dẫn SEO cho người mới bắt đầu (Google)](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) · [Cấu trúc URL (Google)](https://developers.google.com/search/docs/crawling-indexing/url-structure) · [Cấu trúc website bán hàng (Google)](https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure)

## Khi nào dùng

- Lần đầu dựng chiến lược SEO: ngày 7 → ngày 15 kể từ ngày bắt đầu đợt SEO, sau khi Leader SEO chốt định hướng SEO trên MSC Workflow.
- Khi Compass đổi danh sách dịch vụ: cập nhật cây theo danh sách mới.
- Không dùng để lập luật đi link (skill `ke-hoach-internal-link`) hay gán từ khoá vào URL (skill `phan-nhom-tu-khoa`, `keyword-map`).

## Đầu vào

- Định hướng SEO Leader SEO đã chốt: dịch vụ ưu tiên, thứ tự chủ đề.
- Danh sách dịch vụ: Compass › dịch vụ và bảng giá; Knowledge › mô tả dịch vụ.
- Từ khoá ưu tiên: danh sách gắn với mục tiêu quý của Team SEO ở Compass › Mục tiêu quý từng team, Leader SEO chốt. Chưa có thì ghi «chưa có mục tiêu ở Compass».
- Danh sách URL, cấu trúc URL, menu hiện tại của website MSC (skill `audit-technical`; địa chỉ website ở Hồ sơ dự án).
- Danh sách website đối thủ (Leader SEO cấp).
- Biểu mẫu: [file mẫu chung silo · phân nhóm · Keyword Map](https://docs.google.com/spreadsheets/d/1BtmddGH0ng_FKBcNyJIBcpyaylR88ZZDMtZdR5Kywp0/edit?gid=1880750644), theo mẫu đính kèm `../../../bieu-mau/1BtmddGH0n-1880750644.csv`; [mẫu mindmap](https://mm.tt/map/4023056841?t=vbPcZroeTJ) chưa đọc được, vẽ theo bước 10.
- Tiêu chuẩn `../../../tieu-chuan/tu-khoa-cau-truc-theo-google.md`, mục 1, 2, 3.
- Phụ lục ngành tại `../../../nganh/<ngành>/cau-truc-silo.md` nếu có (cách xếp: `../../../nganh/README.md`).

Thiếu đầu vào nào thì làm phần làm được, ghi «chưa có» ở phần thiếu, nêu thiếu gì và ai cấp; không đoán, không tự điền. Chỉ dừng khi không làm được phần nào. Compass chưa có danh sách dịch vụ: dựng silo từ danh mục đang có trên website, đánh dấu «chưa có ở Compass» và đưa vào mục «Cần Leader SEO quyết».

## Cách làm

1. Đọc phụ lục ngành nếu có; chưa có thì làm theo skill này.
2. Liệt kê dịch vụ, chủ đề từ danh sách dịch vụ ở Compass và URL hiện có, vẽ cây chủ đề: cốt lõi, phụ, hỗ trợ (`../../../cam-nang/cau-truc-silo-topic-cluster-internal-link.md`, Phần 2 mục 5A).
3. Xem danh mục, menu, URL của website đối thủ. Nhánh nhiều đối thủ có mà website MSC chưa có thì ghi «Cần bổ sung»; không thêm dịch vụ MSC không có ở Compass.
4. Xếp tầng: Level 0 trang chủ; Level 1 danh mục chính (Silo Page); Level 2 danh mục con hoặc bài Big Content; Level 3 trang dịch vụ chi tiết, bài chi tiết. Không sâu hơn Level 3, vì trang quan trọng phải cách trang chủ ≤ 3 click (Hướng dẫn Technical mục 18.3). Ghi «Đường link từ Trang chủ» cho từng trang (menu → danh mục → danh mục con → trang), vì Google hiểu cấu trúc site chủ yếu qua link (tiêu chuẩn mục 1).
5. Gán mỗi dịch vụ vào đúng một chuyên mục; hợp hai chuyên mục thì chọn một và ghi lý do, vì nằm ở hai chuyên mục sinh trùng lặp nội dung.
6. Tách khu: trang dịch vụ và content chuyên môn trong silo; content social, viral, toàn ngành vào vùng cách ly (Phần 3 mục 2.3).
7. Đặt URL theo silo vật lý: trang con dưới thư mục danh mục cha (Phần 2 mục 4B). URL đề xuất đạt sáu điều kiện ở tiêu chuẩn mục 2. Website đang chạy: đổi được thì ghi cặp URL cũ → URL mới để 301, kèm đủ điều kiện đổi URL ở tiêu chuẩn mục 2, để Leader SEO thấy chi phí và rủi ro trước khi giao; không đổi được thì giữ, ghi lý do, silo dựa vào internal link. Tiêu chuẩn Technical mục 15 cho phép `Domain/san-pham`, tài liệu Silo cấm: agent chọn một cách, ghi lý do, đưa vào «Cần Leader SEO quyết».
8. Đối chiếu từ khoá ưu tiên: mỗi từ khoá có một trang trong cây nhận được; thiếu thì thêm nhánh, ghi lý do. Trang nhận từ khoá ưu tiên và trang dịch vụ ưu tiên trong định hướng Leader SEO: ghi thêm link từ Trang chủ và từ bài viết liên quan, vì trang nhận nhiều link nội bộ hơn được Google hiểu là quan trọng hơn.
9. Đánh dấu từng trang: **Giữ**, **Cần chỉnh** (ghi chỉnh gì) hoặc **Cần bổ sung**.
10. Vẽ mindmap: gốc thương hiệu → silo → danh mục con → trang, mỗi nhánh một màu, URL dưới từng nút. Xuất PNG, SVG, .mm, PDF.
11. Dựng menu từ silo: menu chính là Level 1, menu con là Level 2, tối đa 2 cấp (mục 18.4). Trạng thái link theo `../../../cam-nang/bo-cuc-cac-trang.md` mục Menu: trang tĩnh nofollow; sản phẩm, dịch vụ cần SEO dofollow, không SEO nofollow; Tin tức dofollow; có nút về Trang chủ. Nhãn menu ngắn, đúng nội dung trang đích, không lặp. Ghi đường breadcrumb cho từng trang Level 1–3; trang hợp hai chuyên mục thì khai thêm đường breadcrumb thứ hai, không nhân đôi URL (tiêu chuẩn mục 3).
12. Điền tab mẫu chung: gắn ảnh mindmap vào ô «CẤU TRÚC CONTENT», điền cột Tầng, Nhóm; cột Nguyên tắc do `ke-hoach-internal-link` điền. Mẫu có năm tầng (Danh mục cấp 1, 2, 3 · Sản phẩm/Dịch vụ con · Blog bổ trợ): vẫn giữ Level ≤ 3, chỗ phải gộp cấp ghi vào «Cần Leader SEO quyết».

## Tiêu chuẩn đầu ra

- [ ] Có đủ bốn đầu ra: bảng cấu trúc silo, bảng menu, mindmap, tab mẫu chung đã điền.
- [ ] Mỗi trang có đúng một tầng từ Level 0 đến Level 3; không trang nào sâu hơn Level 3.
- [ ] Mỗi trang Level 1–3 có đúng một trang cha.
- [ ] Mỗi dịch vụ thuộc đúng một chuyên mục: 0 dịch vụ xuất hiện ở hai chuyên mục.
- [ ] 100% dịch vụ trong danh sách ở Compass có mặt trong cây.
- [ ] 100% từ khoá ưu tiên có trang nhận trong cây, hoặc nằm trong mục «Cần Leader SEO quyết».
- [ ] URL đề xuất nằm dưới thư mục của trang cha; URL cũ giữ nguyên thì có lý do.
- [ ] URL đề xuất đạt sáu điều kiện ở mục 2 của tiêu chuẩn.
- [ ] Mọi URL bị đổi có cặp URL cũ → URL mới và đủ điều kiện đổi URL ở mục 2 của tiêu chuẩn.
- [ ] Mỗi trang có «Đường link từ Trang chủ»; 0 trang chỉ tới được qua ô tìm kiếm của website.
- [ ] Mỗi trang có đúng một nhãn Giữ, Cần chỉnh hoặc Cần bổ sung; trang Cần bổ sung lấy từ đối thủ có ghi đối thủ nào.
- [ ] Mindmap đủ 4 tệp PNG, SVG, .mm, PDF; mọi nút khớp một dòng của bảng silo và có URL.
- [ ] Content social, viral và content toàn ngành nằm ở vùng cách ly, không gán vào silo dịch vụ.
- [ ] Mỗi mục menu trỏ tới một trang có trong bảng silo; thứ bậc menu trùng thứ bậc silo; menu không quá 2 cấp.
- [ ] Mỗi mục menu có trạng thái dofollow hoặc nofollow đúng mục Menu của Bố cục các trang; có nút về Trang chủ.
- [ ] Nhãn menu ngắn, không nhãn nào trùng nhau; mỗi trang Level 1–3 có đường breadcrumb.
- [ ] Lần đầu: nộp trong khoảng ngày 7 → ngày 15 kể từ ngày bắt đầu đợt SEO; lần cập nhật: nộp đúng hạn của việc.

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Kết quả bước trên việc ở MSC Workflow, kèm Google Sheets `cau-truc-silo_<ten-mien>_v<n>` gồm:

- **Cấu trúc silo:** Level · Tên trang · Loại trang · Trang cha · URL đề xuất · URL hiện tại · Cần 301 · Đường link từ Trang chủ · Khu · Giữ / Cần chỉnh / Cần bổ sung · Ghi chú.
- **Menu:** Cấp menu · Nhãn hiển thị · URL · Mục cha · Dofollow / Nofollow. Kèm bảng breadcrumb: Trang · Đường breadcrumb · Đường thứ hai (nếu có).
- **Mindmap:** bốn tệp `.png`, `.svg`, `.mm` (mở, sửa tiếp trong MindMeister hoặc XMind), `.pdf`.
- **Tab mẫu chung:** ảnh mindmap và bảng Tầng · Nhóm · Nguyên tắc, đúng tên cột của mẫu.
- **Cần Leader SEO quyết:** từng điểm agent đã tự chọn, phương án đã chọn và lý do.

Nộp Leader SEO. Skill không đổi URL hay menu trên website: việc đó do Quản trị website MSC làm sau khi Leader SEO duyệt.

- **Bước kế tiếp:** skill `phan-nhom-tu-khoa` và `ke-hoach-internal-link`. Việc đổi URL, 301, menu chuyển vào kế hoạch onsite (skill `ke-hoach-onsite`), kèm cách kiểm và cách hoàn tác.
- Leader SEO trả kèm lý do thì sửa đúng chỗ bị trả.
