# Luật chuyển skill SEO của SEODO sang MSC

Nguồn: /Users/doankien/doankien-academy/seodo-skills/agents/ (bộ 10 agent, 65 skill). KHÔNG sửa thư mục nguồn.
Đích: /Users/doankien/doankien-academy/msc-seo-skills/agents/<agent-msc>/<ten-skill>/SKILL.md
Tài liệu tham chiếu (tieu-chuan, cam-nang, bieu-mau, nguon-bang, nganh, cong-cu) được chép nguyên sang msc-seo-skills/ cùng cấu trúc, nên mọi đường dẫn `../../../...` trong skill giữ nguyên.

## Bối cảnh MSC
- MSC Clinic / Mescells là phòng khám. Phòng Marketing nội bộ TỰ làm SEO cho website của chính mình. Không có khách hàng dịch vụ, hợp đồng, SLA, nghiệm thu, báo cáo gửi khách, phiếu bàn giao, onboarding khách, Account, BD.
- Thông tin phòng khám không viết vào skill. Skill chỉ chỉ đúng chỗ lấy trong kiến trúc 4 tầng của MSC Workflow:
  - **Compass** (tầng 1): North Star, khách hàng mục tiêu theo dịch vụ, luật không làm (gồm luật quảng cáo y tế), bộ số chính thức được nói ra ngoài, nhận diện và giọng thương hiệu, mục tiêu quý từng team, dịch vụ và bảng giá.
  - **Nexus** (tầng 2): số liệu GSC, GA4, Ads, lead, lịch hẹn, tin nhắn, cuộc gọi. Chưa có số thì ghi «chưa có trong Nexus», không tự điền.
  - **Knowledge** (tầng 3): skill của team, tài liệu MSC đã cấp (dịch vụ, mô tả dịch vụ, giấy phép, bác sĩ, bài mẫu giọng, FAQ, ảnh được phép dùng, chân dung khách hàng).
  - **Hồ sơ dự án**: website, NAP, thông tin thương hiệu.
- Luồng MSC: 05 Bài SEO website · 06 Technical SEO hằng tuần · 07 Cập nhật bài cũ · 08 Local SEO. Việc khác giao lẻ qua MSC Workflow.
- Luật hệ thống MSC: agent chỉ ĐỌC; mọi việc ghi ra ngoài (sửa website, đăng bài, sửa GTM/GA4, đặt link) phải qua bước có người duyệt hoặc do người làm. Agent soạn sẵn, đề xuất lệnh, người bấm.

## Luật viết lại
1. Giữ nguyên `name` trong frontmatter, khuôn 5 mục, mọi tiêu chuẩn, ngưỡng, con số định lượng, mọi đường dẫn `../../../...`. Không thêm, không bớt số.
2. **Người duyệt** (thay mọi «CEO», «SEO Manager», «Chuyên viên SEO duyệt»):
   - Chiến lược từ khoá, cấu trúc, technical, entity, offpage, GEO, đo lường: **Leader SEO**.
   - Brief, bài viết, QC nội dung, đăng bài: **Team SEO**.
   - Ngân sách, master plan, kế hoạch 6 tháng, số bài mỗi tháng: **Quản lý Marketing** duyệt, Leader SEO lập.
   - «Cần CEO quyết» → «Cần Leader SEO quyết» (hoặc Quản lý Marketing với việc ngân sách).
3. **Người làm**: «Chuyên viên SEO» → «Team SEO»; «Dev/Coder» → «Quản trị website MSC»; «Account», «BD» → bỏ, đầu vào lấy theo mục Bối cảnh.
4. **Bỏ hẳn** bước, đầu vào, đầu ra chỉ dành cho khách dịch vụ: gửi khách duyệt, SLA, hợp đồng, KPI cam kết, tỉ lệ nghiệm thu, sổ lịch sử khách, báo cáo gửi khách, phụ thuộc phía khách, «tự gửi report cho CEO».
5. **Số theo hợp đồng** (số bài, ngân sách, KPI cam kết, ngày hết hợp đồng) → lấy từ Compass › Mục tiêu quý từng team và kế hoạch Quản lý Marketing duyệt. Chưa có thì ghi «chưa có mục tiêu ở Compass», không tự đặt.
6. **Chữ «khách»**: khi chỉ khách thuê SEODO → đổi thành «MSC» (vd «tư liệu thật của khách» → «tài liệu MSC đã cấp ở Knowledge»). Khi chỉ người dùng / bệnh nhân / khách của phòng khám → viết «khách hàng của MSC» hoặc «người bệnh» cho rõ, không để mập mờ.
7. **Mã bước, mốc ngày Quy trình v6.2** (A.2, B.4, 2.7, 4.3, D+14, T-7…) → đổi thành tên luồng MSC khi khớp, hoặc mô tả nhịp (lần đầu / hằng tuần / hằng tháng / khi Leader SEO giao). Tên skill khác vẫn được nhắc nếu skill đó có trong bộ MSC; skill không có trong bộ MSC (uoc-luong-khoi-luong, phan-tich-khach-hang, thu-ho-so-doanh-nghiep, gui-duyet-content, so-lich-su-khach, bao-cao-tuan, bao-cao-thang, ho-so-nghiem-thu, soat-bo-cuc-web-ban-hang, cham-file-minh-chung, quan-ly-folder-du-an…) → đổi thành nguồn tương ứng ở Compass / Nexus / Knowledge / Hồ sơ dự án, hoặc bỏ.
8. **Sửa ra ngoài**: chỗ nào agent «tự sửa qua SSH / admin / GTM / GA4», «tự đặt link», «tự đăng» → đổi thành: agent soạn sẵn thay đổi kèm cách kiểm và cách hoàn tác; người (Quản trị website MSC / Team SEO) làm sau khi Leader SEO duyệt; agent kiểm lại sau khi người làm xong.
9. **Luật y tế**: KHÔNG dán khối luật vào skill. Skill sinh nội dung ra ngoài (brief, bài, GBP, social, offpage, GEO, schema có claim) thêm MỘT dòng ở phần Luật: «Đọc Compass › Luật không làm và Bộ số chính thức trước khi viết; nội dung y tế, giá, số liệu không có ở đó hoặc ở Knowledge thì ghi «[cần MSC xác nhận: …]», không tự viết.» Skill QC nội dung thêm một mục kiểm khớp Compass › Luật không làm.
10. **Biểu mẫu nội bộ SEODO** (Master Sheet, container GTM mẫu SEODO, tab nguon-bang, folder dự án): giữ đường dẫn tới tệp mẫu (đã chép sang), nhưng ghi «theo mẫu đính kèm» thay cho tên công cụ nội bộ SEODO. Bỏ Lark, folder «[Đẩy]».
11. Ngay dưới H1 ghi một dòng: `**Agent MSC:** <tên> · **Luồng:** <luồng hoặc nhịp> · **Người duyệt:** <vai> · **Gốc:** SEODO <agent>/<skill>`, thay dòng «**Agent:** … **Bước:** … **Người duyệt:** CEO …» cũ; giữ phần «Nguồn» và «Tham khảo».
12. Thêm một dòng ngay sau dòng trên: «Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.»
13. Phần «Đầu ra»: nộp là kết quả bước trong việc trên MSC Workflow (bảng, văn bản), Google Docs/Sheets nếu cần; «Bước kế tiếp» ghi theo luồng MSC.
14. Văn: tiếng Việt tự nhiên, câu ngắn, không văn máy, không ký tự trang trí.
15. Tự kiểm khi xong (grep trên tệp đích): frontmatter `name` trùng tên thư mục; có dòng «**Agent MSC:**»; không còn «CEO» (trừ dòng ở luật 12), «Account», «SLA», «hợp đồng» (trừ dòng ở luật 12), «nghiệm thu» theo nghĩa hợp đồng, «D+», «Lark».
