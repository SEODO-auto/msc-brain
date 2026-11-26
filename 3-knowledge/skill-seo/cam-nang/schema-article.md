# Schema Article

Danh mục: Schema

Schema Article đạt E-E-A-T cao nhất: tam giác vàng, bằng chứng tin cậy và chuyên môn.

## Mở đầu

**Mục đích:** Báo cho Google biết: "Đây là một bài viết, một tác phẩm sáng tạo nội dung", phân biệt nó với trang sản phẩm, trang liên hệ, hay trang chủ.

## 1. Cách sử dụng (Để đạt E-E-A-T cao nhất)

Schema Article được đặt trên các trang bài viết chi tiết (blog, tin tức, bài hướng dẫn...). Để đạt hiệu quả cao nhất, bạn phải **kết nối nó theo "Tam giác Vàng E-A-T"**:

1.  **Kết nối với** **Person** **(Chuyên môn - Expertise):**

      - Dùng thuộc tính author (tác giả) trong Article để trỏ @id về Schema Person của chuyên gia đã viết bài đó.
2.  **Kết nối với** **Organization** **(Thẩm quyền - Authoritativeness):**

      - Dùng thuộc tính publisher (nhà xuất bản) trong Article để trỏ @id về Schema Organization của công ty bạn.
3.  **Tăng độ Tin cậy (Trustworthiness):**

      - Sử dụng các thuộc tính nâng cao như reviewed By (được duyệt bởi), citation (trích dẫn nguồn), và dateModified (ngày cập nhật).

Sự kết hợp này tạo ra một lời khẳng định mạnh mẽ:

"Bài viết này (Article) được viết bởi một chuyên gia (Person) và được xuất bản bởi một tổ chức uy tín (Organization)."

## 2. Thông tin cần có ban đầu (Chi tiết nhất)

Đây là danh sách thông tin cần chuẩn bị, chia thành các nhóm để tối ưu E-E-A-T.

### Nhóm 1: Định danh Cốt lõi (Bắt buộc)

1.  **@type** **(Loại bài viết):** (Rất quan trọng)

      - Đừng chỉ dùng Article. Hãy dùng loại cụ thể nhất để thể hiện mức độ chuyên môn:

          - BlogPosting: Cho các bài blog thông thường.
          - NewsArticle: Cho các bài tin tức, thông cáo báo chí.
          - TechArticle: Cho các bài hướng dẫn kỹ thuật, phân tích chuyên sâu.
          - ScholarlyArticle: (Uy tín cao nhất) Cho các bài nghiên cứu, whitepaper, luận văn khoa học.
2.  **@id**: URL duy nhất của bài viết.
3.  **headline**: Tiêu đề chính của bài viết (phải khớp với thẻ H1).
4.  **image**: URL của ảnh đại diện (ảnh bìa) bài viết (nên lồng Schema ImageObject).
5.  **description**: Mô tả ngắn (thường là Sapo hoặc meta description).

### Nhóm 2: "Tam giác Vàng" E-E-A-T (Cực kỳ quan trọng)

1.  **author** **(Tác giả):**

      - **KHÔNG** chỉ ghi tên. Đây phải là một Schema Person lồng vào, hoặc (tốt nhất là) một tham chiếu @id đến trang Person của tác giả.
      - *Ví dụ:* "author": {"@id": "https://tenmienban.vn/kien-truc-su-nguyen-van-a/#person"}
2.  **publisher** **(Nhà xuất bản):**

      - **Là công ty mình**. Đây phải là một tham chiếu @id đến Schema Organization ở trang chủ.
      - *Ví dụ:* "publisher": {"@id": "https://tenmienban.vn/#organization"}

### Nhóm 3: Bằng chứng Tin cậy & Kinh nghiệm (Trust & Experience)

1.  **datePublished**: Ngày đăng bài viết lần đầu.
2.  **dateModified**: (Rất quan trọng cho Trust) Ngày cập nhật nội dung lần cuối.

      - *Ý nghĩa:* "Nội dung này luôn được giữ mới và chính xác."

### Nhóm 4: Bằng chứng Chuyên môn (E-E-A-T Nâng cao nhất)

1.  **reviewedBy** **(Được duyệt bởi):**

      - (Uy tín cực cao) Dùng khi bài viết được một *chuyên gia khác* (ngoài tác giả) kiểm duyệt, biên tập, hoặc fact-check. Rất quan trọng cho các chủ đề YMYL (Sức khỏe, Tài chính).
      - *VíDụ:* "reviewedBy": {"@id": "https://tenmienban.vn/chuyen-gia-fact-check-b/#person"}
2.  **citation** **(Trích dẫn):**

      - (Học thuật & Chuyên môn) Liệt kê các nguồn, nghiên cứu, bài báo khác mà bạn đã trích dẫn trong bài.
      - *Ý nghĩa:* "Bài viết này được nghiên cứu kỹ lưỡng và dựa trên các nguồn uy tín."
      - *Ví dụ:* "citation": "https://nguon-uy-tin.com/nghien-cuu-ve-vat-lieu-noi-that.pdf"
3.  **award**:

      - Nếu bài viết này (hoặc loạt bài này) đã thắng một giải thưởng báo chí, nội dung...
      - *Ví dụ:* "award": "Bài viết hay nhất về Kiến trúc 2024"
