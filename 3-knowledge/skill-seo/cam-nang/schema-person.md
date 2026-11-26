# Schema Person

Danh mục: Schema

Schema Person cho trang tác giả: định danh, chuyên môn, bằng chứng uy tín.

## Mở đầu

1.  ***## ***Cách sử dụng Schema Person******

### 1: Trang Giới thiệu Cá nhân (Bắt buộc)

- **Cách dùng:** Bạn tạo một trang riêng cho mỗi cá nhân quan trọng (CEO, Founder, tác giả, chuyên gia, bác sĩ, kiến trúc sư trưởng...).
  - **Vị trí đặt:** Đặt Schema Person hoàn chỉnh trên chính trang giới thiệu cá nhân đó.
  - **Ví dụ:** Trên trang https://ten-mien.vn/kien-truc-su-nguyen-van-a, bạn đặt Schema Person cho "Nguyễn Văn A".

### 2: Lồng ghép (Nesting) để kết nối Entity (Rất quan trọng)

Đây mới là mấu chốt để "thỏa mãn AI". Bạn dùng Schema Person để *liên kết* với các schema khác:

1.  **Kết nối với** **Article** **(Bài viết):**

      - Trong Schema Article (của bài blog, tin tức), bạn dùng thuộc tính author để trỏ đến @id của Schema Person.
      - **Ý nghĩa:** "Bài viết này được viết bởi *chuyên gia này*."
2.  **Kết nối với** **Organization** **(Tổ chức):**

      - **Cách 1 (Trong** **Person****):** Dùng thuộc tính worksFor để trỏ đến @id của Organization.

          - **Ý nghĩa:** "Cá nhân này *làm việc cho* tổ chức này."
      - **Cách 2 (Trong** **Organization****):** Dùng các thuộc tính như founder, ceo, employee để trỏ đến @id của Person.

          - **Ý nghĩa:** "Tổ chức này *được sáng lập bởi / được điều hành bởi / có nhân viên là* cá nhân này."

3. **Kết nối với các "Tác phẩm" khác:**

  - Dùng speaker trong Schema Event (nếu họ là diễn giả hội thảo).
  - Dùng author trong Schema Book (nếu họ xuất bản sách).
  - Dùng author trong Schema Review (nếu họ viết bài đánh giá chuyên môn).

## II. Thông tin cần có ban đầu (Đầy đủ nhất)

Đây là danh sách thông tin bạn cần chuẩn bị, được sắp xếp theo mức độ quan trọng để xây dựng uy tín:

### Nhóm 1: Định danh & Kết nối (Bắt buộc)

1.  **@type**: Person
2.  **@id**: (Rất quan trọng) URL duy nhất của trang giới thiệu cá nhân, thêm /#person vào cuối.

      - *Ví dụ:* https://tenmienban.vn/tac-gia/ten-nguoi/#person
3.  **name**: Tên đầy đủ của cá nhân.
4.  **url**: URL của trang giới thiệu cá nhân đó.
5.  **sameAs**: (Cực kỳ quan trọng cho E-A-T) Danh sách URL các hồ sơ mạng xã hội *định danh* cá nhân đó.

      - *Ví dụ:* Link LinkedIn, Twitter (X), Facebook cá nhân (công khai), Crunchbase, Wikipedia (nếu có), Behance, GitHub...
6.  **image**: URL ảnh chân dung rõ mặt, chuyên nghiệp.
7.  **worksFor**: Liên kết đến @id của Organization (công ty).

      - *Ví dụ:* {"@id": "https://tenmienban.vn/#organization"}

### Nhóm 2: Chuyên môn & Thẩm quyền (E-E-A-T)

1.  **jobTitle**: Chức danh chính thức.

      - *Ví dụ:* "Kiến trúc sư trưởng", "Bác sĩ Chuyên khoa II", "CEO".
2.  **description**: Mô tả ngắn về kinh nghiệm, chuyên môn.
3.  **knowsAbout**: Các chủ đề, lĩnh vực mà cá nhân này là chuyên gia.

      - *Ví dụ:* ["Thiết kế nội thất Hiện đại", "Vật liệu Xanh"]
4.  **subjectOf**: (Bằng chứng báo chí) Danh sách URL các bài báo, bài phỏng vấn, video *nói về* cá nhân này.

      - *Ví dụ:* Link bài trên CafeBiz, VnExpress, VTV... phỏng vấn họ.

### Nhóm 3: Bằng chứng Uy tín Mạnh (E-E-A-T Nâng cao)

1.  **hasCredential**: (Bằng chứng mạnh nhất) Bằng cấp, chứng chỉ hành nghề.

      - *Ví dụ:* "Chứng chỉ hành nghề Kiến trúc sư", "Thạc sĩ Quản trị Kinh doanh (MBA)".
2.  **memberOf**: Thành viên của các hiệp hội, tổ chức chuyên ngành uy tín.

      - *Ví dụ:* "Hội Kiến trúc sư Việt Nam (VAA)", "Hiệp hội Marketing Việt Nam (VMA)".
3.  **award**: Các giải thưởng cá nhân đã đạt được.

      - *Ví dụ:* "Kiến trúc sư Trẻ của năm 2023".
4.  **alumniOf**: Trường đại học, tổ chức giáo dục đã theo học.

      - *Ví dụ:* {"@type": "CollegeOrUniversity", "name": "Đại học Kiến trúc Hà Nội"}
5.  **honorificPrefix** **/** **Suffix**: Học hàm, học vị.

      - *Ví dụ:* honorificPrefix: "TS. KTS." (Tiến sĩ, Kiến trúc sư).
