# Cách làm HTML ngữ nghĩa (Technical cho AI)

Danh mục: Kỹ thuật SEO Technical

Semantic HTML cho AI: nhóm cấu trúc & thứ bậc, thẻ trích xuất, phân vùng & ngữ cảnh.

## Mở đầu

1.  ***## ***Tối ưu Sematic HTML******



Các hệ thống AI dựa vào cấu trúc HTML để hiểu hệ thống phân cấp và ý nghĩa của nội dung. Việc sử dụng đúng các thẻ tiêu đề (như <h1>, <h2>) giúp AI biết đâu là chủ đề chính, đâu là các ý phụ. Các thẻ danh sách (<ul>, <ol>) giúp AI dễ dàng "phân tích cú pháp" (parse) và trích xuất các mục hoặc các bước một cách rõ ràng, điều này rất quan trọng để đưa vào các câu trả lời hoặc tóm tắt của AI.



Thay vì dùng một thẻ chung chung như <div> hoặc <p> rồi định dạng cho nó trông giống như một tiêu đề, bạn sử dụng thẻ <h1> hoặc <h2>. Điều này nói cho máy (như AI và công cụ tìm kiếm) biết rằng: "Đây là một tiêu đề quan trọng".



Đây là những thẻ HTML có ngữ nghĩa quan trọng nhất, được chia thành các nhóm ưu tiên:

###  Nhóm 1: Cấu trúc & Thứ bậc (Cốt lõi)

Đây là nhóm quan trọng tuyệt đối. Chúng tạo ra "bộ xương" cho nội dung của bạn, giúp AI hiểu chủ đề chính và các ý phụ.

  - **<h1>**: Chỉ nên có **một** thẻ <h1> trên mỗi trang. Thẻ này phải chứa chủ đề chính, tiêu đề cốt lõi của trang.
  - **<h2>****,** **<h3>** **(đến** **<h6>****)**: Các thẻ này tổ chức nội dung của bạn thành các phần phụ một cách logic. AI dựa vào hệ thống phân cấp này để hiểu mối quan hệ giữa các ý.
  - **<p>**: Thẻ đoạn văn. Nó nhóm các câu có liên quan lại với nhau, giúp AI hiểu một ý tưởng hoặc lập luận hoàn chỉnh. Tức mỗi đoạn sẽ có thẻ mở <p> và thẻ đóng </p>

### ¯ Nhóm 2: Thẻ trích xuất (AI yêu thích)

AI (như trong AI Overviews) thích lấy nội dung từ các định dạng có cấu trúc rõ ràng để tạo câu trả lời.

  - **<ul>****,** **<ol>****,** **<li>**: Các thẻ danh sách (không theo thứ tự và theo thứ tự). Đây là một trong những định dạng *quan trọng nhất* để AI trích xuất. Nếu bạn đang liệt kê các tính năng, lợi ích, hoặc các bước, hãy luôn sử dụng các thẻ này.
  - **<table>**: Dùng cho dữ liệu dạng bảng (so sánh, thông số kỹ thuật). AI có thể đọc và trích xuất dữ liệu từ bảng một cách chính xác.

      - **<thead>**, **<tbody>**: Giúp phân định rõ ràng đâu là tiêu đề cột và đâu là nội dung bảng.
      - **<th>**: Xác định ô tiêu đề (rất quan trọng cho ngữ cảnh).
      - **<td>**: Xác định ô dữ liệu.
  - **<blockquote>**: Dùng để đánh dấu một trích dẫn từ nguồn khác. AI có thể dễ dàng nhận diện và sử dụng nó như một trích dẫn trong câu trả lời của mình.

### Nhóm 3: Phân vùng & Ngữ cảnh

Các thẻ này giúp AI phân biệt các phần khác nhau của trang web, cho phép nó tập trung vào nội dung chính.

  - **<main>**: Thẻ này bao bọc nội dung *chính* của trang. Nó giúp bot bỏ qua các nội dung lặp lại như thanh điều hướng và chân trang.
  - **<nav>**: Đánh dấu rõ ràng khu vực chứa liên kết điều hướng.
  - **<article>**: Hoàn hảo để bao bọc các nội dung độc lập như một bài đăng blog, một bài báo, hoặc một sản phẩm.
  - **<a>**: Thẻ liên kết. Văn bản bên trong thẻ (anchor text) cung cấp ngữ cảnh cực kỳ quan trọng cho bot về trang mà bạn đang liên kết đến.  


<!-- end list -->

1.  ***## ***Tiêu đề mang sự tóm tắt******

Các thẻ Heading phải được sử dụng để tóm tắt cho các Heading lớn hơn. AI sử dụng các tiêu đề này như những "biển chỉ dẫn" để quét và hiểu cấu trúc bài viết của bạn



  - ****Không nên:****

*<h2>Một vài điều cần biết</h2>**  
**<p>Nội dung về lợi ích...</p>**  
**<h2>Lưu ý</h2>**  
**<p>Nội dung về tác dụng phụ...</p>*

  - ****Nên:****

*<h1>Vitamin C</h1>**  
**<h2>Lợi ích chính của Vitamin C</h2>**  
**<p>Nội dung về lợi ích...</p>**  
**<h2>Tác dụng phụ nếu dùng quá liều</h2>**  
**<p>Nội dung về tác dụng phụ...</p>*

1.  ***## ***Những tiêu chí cơ bản của content******



  - Content cần thêm các con số rõ ràng, định lượng hoá text



AI thích các con số rõ ràng hơn là những khái quát mơ hồ. Một tuyên bố mơ hồ như "hầu hết người dùng" rất khó để AI xác minh. Nó không có tính thực tế. Ngược lại, một con số cụ thể như "85% người dùng" là một điểm dữ liệu "có thể trích xuất" (extractable) mà AI có thể dễ dàng lấy và so sánh với các nguồn khác. Con số này nên sử dụng trong tất cả các loại content của website bao gồm content sản phẩm, content giới thiệu,...

**Ví dụ:**

  - **Không nên:** "Rất nhiều người thích sản phẩm của chúng tôi."
  - **Nên:** "85% người dùng đánh giá sản phẩm của chúng tôi 5 sao."

<!-- end list -->

  - Những mảng cần sự uy tín cao, như Y tế hay Giáo dục, hãy đưa minh chứng ở các nguồn có nghiên cứu rõ ràng vào và trích nguồn từ nó.

**Ví dụ:**

  - **Không nên:** "Các nghiên cứu cho thấy đọc sách rất tốt cho não."
  - **Nên:** "Một nghiên cứu năm 2023 từ Đại học ABC [liên kết đến nghiên cứu] cho thấy đọc sách 30 phút mỗi ngày giúp cải thiện trí nhớ."  


<!-- end list -->

1.  ***## ***Schema toàn diện******

Bình thường, chúng ta làm Schema để vượt qua bài test của Rich Results Test. Còn bây giờ, Schema phải đóng góp vào chiến lược AI Entity một cách toàn diện. Tức nhìn vào Schema, AI sẽ dễ dàng hiểu được sự thẩm quyền, uy tín của doanh nghiệp.



Ví dụ cho Schema Person:



***Xưa***: 

*{*

  *"@type": "Person",*

  *"name": "Nguyễn Văn A"*

*}*



***Nay:***

*Cần có thêm các thông tin học vấn, bằng cấp, chứng chỉ:*

*{*

  *"@type": "Person",*

  *"name": "Tiến sĩ Nguyễn Văn A",*

  *"url": "https://www.example.com/tac-gia/nguyen-van-a", // Trang bio của tác giả*

  *"image": "https://www.example.com/hinh-anh/nguyen-van-a.jpg", // Ảnh chân dung*

  *"jobTitle": "Chuyên gia Trưởng khoa Tim mạch",*

  *"worksFor": { // Lồng ghép schema Organization*

    *"@type": "Organization",*

    *"name": "Bệnh viện Trung Ương"*

  *},*

  *"alumniOf": { // Học vấn*

    *"@type": "EducationalOrganization",*

    *"name": "Đại học Y Hà Nội"*

  *},*

  *"knowsAbout": [ // Tín hiệu chuyên môn (Expertise)*

    *"Bệnh lý tim mạch",* 

    *"Phẫu thuật tim",* 

    *"Huyết áp"*

  *],*

  *"sameAs": [ // Đây là thuộc tính quan trọng nhất để phân biệt thực thể!*

    *"https://www.linkedin.com/in/nguyen-van-a-bac-si",*

    *"https://www.facebook.com/GS.NguyenVanA",*

    *"https://www.wikidata.org/wiki/Q123456" // (Nếu có trang WikiData)*

  *]*

}
