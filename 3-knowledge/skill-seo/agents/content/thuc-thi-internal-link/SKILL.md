---
name: thuc-thi-internal-link
description: Chèn internal link vào từng bài chuẩn bị đăng theo kế hoạch internal link và cấu trúc silo, lập file thống kê Internal Link, soạn danh sách link cần thêm vào bài đã đăng cho Team SEO sửa, và kiểm lại từng link sau khi bài lên. Dùng ở luồng 05 (lượt 1 trước khi đăng, lượt 2 sau khi Team SEO đăng) và luồng 07 khi bài cũ cần thêm link.
---

# Thực thi internal link

**Agent MSC:** Content · **Luồng:** 05 · Bài SEO website, trước và sau khi đăng; 07 · Cập nhật bài cũ · **Người duyệt:** Team SEO; sửa link trên bài đã đăng: Leader SEO · **Gốc:** SEODO 07-content/thuc-thi-internal-link · **Nguồn:** Cấu trúc Silo / Topic Cluster & Internal Link (Phần 3) · Quy trình v6.2
Tài liệu tham chiếu viết cho SEODO: chỗ ghi CEO hiểu là người duyệt ở dòng trên; khách hiểu là MSC; hợp đồng hiểu là mục tiêu ở Compass.
**Tham khảo:** [Liên kết để Google thu thập được (Google)](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) · [Internal Links (Moz)](https://moz.com/learn/seo/internal-link) · [Internal Links for SEO (Ahrefs)](https://ahrefs.com/blog/internal-links-for-seo/)

## Khi nào dùng

- Lượt 1: bài đã có report QC hai lớp (agent QC) và Team SEO đã duyệt, trước khi đăng.
- Lượt 2: sau khi Team SEO đăng bài theo gói của skill `dang-bai-website`.
- Không dùng để lập luật link, bảng anchor (skill `ke-hoach-internal-link`) hay để soạn gói đăng (skill `dang-bai-website`).

## Đầu vào

- Kế hoạch internal link: luật theo tầng, bảng link chi tiết, bảng anchor (skill `ke-hoach-internal-link`).
- Bảng cấu trúc silo và Keyword Map (`../../../tieu-chuan/keyword-map.md`).
- Bản bài cuối của lô (Google Docs và HTML) chuẩn bị đăng.
- File danh sách bài viết: bài nào đã đăng, URL nào (skill `dang-bai-website`).
- File thống kê Internal Link của website từ các lô trước. Nguồn gốc chỉ nêu tên cột, chưa có tệp mẫu.
- Lượt 2: quyền mở URL đã đăng; quyền xem Search Console (URL Inspection, báo cáo Links).
- Tiêu chuẩn `../../../tieu-chuan/tu-khoa-cau-truc-theo-google.md`, mục 9, 10, 11.

Thiếu đầu vào nào thì làm phần làm được, ghi «chưa có» ở phần thiếu, nêu thiếu gì và ai cấp (kế hoạch link, silo: agent Chiến lược SEO, Leader SEO duyệt). Không đoán, không tự điền. Chưa có kế hoạch internal link thì dừng, vì không có anchor để chèn.

## Cách làm

1. Với từng bài, xác định tầng, silo, trang cha theo bảng silo; lấy các dòng của bài trong bảng link chi tiết và luật của tầng đó.
2. Chèn link đúng vị trí (`../../../cam-nang/cau-truc-silo-topic-cluster-internal-link.md`, mục 2.2 và 2.7):
   - Đoạn đầu: link về trang danh mục hoặc Money Page của silo, anchor từ khoá. Bài con bắt buộc có ít nhất 1 link trỏ ngược về trang cha.
   - Dưới sapo: 2–3 link sang bài Content Ngành cùng tầng, anchor là tiêu đề bài.
   - Trên kết bài: 2–5 link sang bài cùng tầng khác.
   - Cuối bài: link về Trang chủ, dạng URL đầy đủ hoặc tên brand.
   - Link lặp về cùng một trang: từ lần hai thêm `#`.
3. Không trỏ link sang silo khác. Bài tin tức, social chỉ link với nhau hoặc về Trang chủ, vì trỏ về Landing Page dịch vụ làm loãng ngữ cảnh silo.
4. Anchor text lấy nguyên từ kế hoạch; anchor chính của một từ khoá chỉ trỏ về URL đích của từ khoá đó trong Keyword Map. Link nào kế hoạch chưa có anchor thì không chèn, ghi «Thiếu anchor» kèm anchor đề xuất vào «Cần Leader SEO quyết»; không tự đặt. Anchor của kế hoạch không qua phép thử «đọc riêng vẫn hiểu trang đích» (tiêu chuẩn mục 9): vẫn chèn đúng kế hoạch, ghi anchor đề xuất vào «Cần Leader SEO quyết».
5. Chỉ bọc link vào cụm chữ có sẵn trong bài. Phải thêm câu mới đặt được anchor thì ghi vào «Cần Leader SEO quyết», vì câu thêm chưa qua QC và Team SEO chưa duyệt. Không đặt hai link sát nhau trong cùng một câu; link ảnh phải có alt mô tả trang đích.
6. URL đích chưa đăng thì không chèn link chết: ghi «Chờ URL đích», chèn khi URL đó lên.
7. Lập danh sách link vào: bài đã đăng nào cùng silo cần thêm link về bài mới, anchor gì, vì Google tìm phần lớn trang mới qua link và mỗi trang cần ít nhất một link từ trang khác. Tìm bằng `site:<tên miền MSC> "từ khoá của bài"` hoặc lọc thân bài trong bản crawl; chọn bài cùng silo đã có traffic, không lấy trang mồ côi làm trang nguồn (tiêu chuẩn mục 10). Sửa bài đã đăng là sửa website: agent soạn sẵn từng thay đổi (bài nguồn, đoạn cũ, đoạn mới có link) kèm cách kiểm và cách hoàn tác (giữ đoạn cũ); Team SEO sửa sau khi Leader SEO duyệt; agent kiểm lại sau khi sửa xong.
8. Ghi từng link vào file thống kê, trạng thái «Chờ đăng». Xuất bảng link của bài làm bản xem trước, đưa vào gói đăng của `dang-bai-website`.
9. Lượt 2: mở URL đã đăng, kiểm từng link: đúng URL đích, đúng anchor, là thẻ `<a href>` bot đọc được, trang đích trả mã 200, không nofollow ngoài kế hoạch. Kiểm thêm theo tiêu chuẩn mục 11: `href` trỏ thẳng URL cuối cùng, không qua 301, không trỏ biến thể http, www hay tham số; link do JavaScript chèn (khối bài liên quan, mục lục) thì kiểm trên HTML đã render bằng URL Inspection, vì đó là thứ Googlebot thấy. Cập nhật trạng thái «Đã kiểm» hoặc «Lỗi» kèm lỗi gì, ghi ngày kiểm.
10. Link lỗi sau đăng: bài của lô này thì agent ghi cách sửa, Team SEO sửa trên website, agent kiểm lại; lỗi do URL đích đổi thì báo Team SEO cập nhật kế hoạch (skill `ke-hoach-internal-link`).

## Tiêu chuẩn đầu ra

- [ ] Mỗi anchor text trùng nguyên văn kế hoạch; không anchor nào tự đặt; mỗi anchor chính chỉ trỏ một URL đích.
- [ ] Bài Content Ngành có ít nhất 1 link trỏ về trang cha của silo, 2–3 link dưới sapo, 2–5 link trên kết bài. Mọi bài có 1 link về Trang chủ ở cuối bài.
- [ ] Không link nào trỏ sang silo khác; bài tin tức, social không trỏ về Landing Page dịch vụ.
- [ ] Không câu chữ nào được thêm vào bài ngoài phần đã qua QC.
- [ ] 0 câu có hai link sát nhau; mỗi link ảnh có alt; anchor không qua phép thử đọc riêng có trong «Cần Leader SEO quyết».
- [ ] Mỗi link đã chèn có một dòng trong file thống kê, đủ 5 cột của mẫu.
- [ ] Có danh sách link vào cho mỗi bài mới, hoặc ghi «không có»; mỗi thay đổi trên bài đã đăng có cách kiểm và cách hoàn tác; agent không tự sửa trên website.
- [ ] Lượt 2: 100% link của lô có trạng thái «Đã kiểm» hoặc «Lỗi» kèm ngày kiểm; không link nào trả mã khác 200 mà chưa ghi.
- [ ] Lượt 2: 0 link đi qua redirect hoặc trỏ biến thể http, www, tham số mà chưa ghi «Lỗi».
- [ ] Mọi link chưa chèn có trạng thái «Chờ URL đích» hoặc «Thiếu anchor».

Tự chấm từng dòng trước khi nộp. Dòng nào không đạt thì sửa; không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

## Đầu ra

Nộp làm kết quả bước trên MSC Workflow:

- **Bài đã chèn link:** bản Google Docs và HTML của từng bài, kèm bảng link xem trước.
- **File thống kê Internal Link** `thong-ke-internal-link_<ten-mien>.xlsx`, cột theo mẫu: URL bài chứa link · URL đích · Anchor text · Vị trí chèn · Trạng thái triển khai. Cột bổ sung, cần Leader SEO xác nhận: Cùng silo · Ngày kiểm · Ghi chú lỗi.
- **Danh sách link vào** (thay đổi cho Team SEO làm trên bài đã đăng) và mục «Cần Leader SEO quyết».

Nộp Team SEO; danh sách link vào bài đã đăng nộp Leader SEO duyệt.

Bước kế tiếp: sau lượt 1, bài sang `dang-bai-website`; sau lượt 2, file thống kê đính vào việc trên MSC Workflow, link «Lỗi» còn tồn ghi vào «Cần Leader SEO quyết». Sau đó đối chiếu báo cáo Links của Search Console xem trang đích đã được ghi nhận link nội bộ chưa; báo cáo là mẫu, link vắng chưa phải lỗi. Mốc đối chiếu nguồn chưa quy định: agent ghi ngày đối chiếu và đưa vào «Cần Leader SEO quyết». Người duyệt trả kèm lý do thì sửa đúng chỗ bị trả.
