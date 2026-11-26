# Chiến lược AI Entity

Danh mục: AI Search (GEO)

Chiến lược nội dung, dữ liệu có cấu trúc, Entity Hubs, media và quản trị hiệu suất entity.

## Mở đầu

**2 nguyên lý cần ghi nhớ để hiểu vì sao cần chiến lược AI Entity:** 

1.  ******AI không đọc và hiểu theo từ khoá, AI đọc thực thể (Entities)******
2.  ***#### ***AI truy xuất theo đoạn văn, không phải theo trang (LLMs retrieve passages, not pages)******

*AI không chỉ xếp hạng toàn bộ trang web của bạn; nó rút ra những đoạn văn (passages/chunks) cụ thể để trả lời câu hỏi. Vì vậy, mỗi đoạn văn cần được viết sao cho có thể đứng độc lập, bắt đầu bằng tên chính tắc của thực thể và chứa một vài sự thật có thể kiểm chứng.*

  - **Ví dụ: Thay vì một đoạn văn chung chung, hãy viết: "Sàn gỗ công nghiệp An Cường là loại vật liệu lát sàn có cấu tạo HDF lõi xanh chống ẩm, đạt tiêu chuẩn E1 về nồng độ phát thải formaldehyde, an toàn cho sức khỏe."**

### Phần 1: Các Khái Niệm Cốt Lõi Qua Lăng Kính Thiết Kế Nội Thất

Hãy bắt đầu bằng cách định nghĩa lại các thuật ngữ trong tài liệu bằng ngôn ngữ của ngành nội thất.

#### 1. Thực thể (Entity) vs. Từ khóa (Keyword)

- **Từ khóa:** Là những gì người dùng gõ vào ô tìm kiếm.

      - *Ví dụ:* "báo giá thiết kế nội thất chung cư 2 phòng ngủ", "mẫu phòng khách đẹp hiện đại", "có nên dùng sàn gỗ công nghiệp".
  - **Thực thể:** Là những sự vật, con người, địa điểm, khái niệm, phong cách có thật. Chúng tồn tại độc lập với từ khóa.

      - **Con người:** KTS. Võ Trọng Nghĩa, Thái Công.
      - **Tổ chức:** Công ty Sơn Tùng M-TP Interior, thương hiệu nội thất An Cường, Häfele, Vietceramics.
      - **Địa điểm:** Dự án Vinhomes Grand Park, biệt thự Ecopark, Hà Nội.
      - **Sản phẩm:** Sofa da B&B Italia, Gạch ốp lát Tasa, Đèn chùm pha lê Tiệp Khắc.
      - **Phong cách/Khái niệm:** Phong cách Scandinavian, Phong cách Wabi Sabi, Phong cách Indochine, Tối giản (Minimalism).
      - **Sự kiện:** Triển lãm Vietbuild.

**Điểm mấu chốt:** AI Search muốn hiểu bạn đang nói về **thực thể** Phong cách Wabi Sabi, chứ không chỉ là ghép nối các **từ khóa** "phong", "cách", "wabi", "sabi".

#### 2. Nhận dạng Thực thể (NER) và Liên kết Thực thể (Entity Linking)

- **NER (Named Entity Recognition):** Là quá trình AI "đọc" một đoạn văn bản và xác định các thực thể trong đó.

      - *Ví dụ:* AI đọc bài viết của bạn và khoanh vùng được các cụm từ: "KTS. Nguyễn Văn A" (Con người), "gỗ An Cường" (Sản phẩm/Thương hiệu), "dự án Celadon City" (Địa điểm).
  - **Entity Linking (EL):** Là bước tiếp theo, AI liên kết các thực thể vừa nhận dạng được với một mã định danh duy nhất trong cơ sở dữ liệu tri thức của nó (như Google Knowledge Graph).

      - *Ví dụ:* AI liên kết thực thể "gỗ An Cường" trong bài viết của bạn với cùng một thực thể "gỗ An Cường" trên website chính thức, các bài báo, video khác. Điều này giúp AI chắc chắn rằng mọi người đang nói về cùng một thứ.

### Phần II. Chiến lược AI Entity



### 1. Chiến lược Nội dung (Content Strategy)

**Mục tiêu:** Xây dựng nội dung có cấu trúc xoay quanh các thực thể rõ ràng, giúp AI dễ dàng đọc hiểu và sử dụng trong các câu trả lời tổng hợp của nó.

  - **Giải thích sâu:** Chiến lược này vượt ra ngoài việc tối ưu từ khóa. AI không chỉ tìm kiếm các trang chứa từ khóa, mà nó còn cố gắng *hiểu* chủ đề và trả lời các câu hỏi phức tạp. Nó làm điều này bằng cách chia một câu hỏi lớn thành nhiều câu hỏi nhỏ hơn (quá trình **"Query Fan-Out"**). Nội dung chiến thắng là nội dung có các "đoạn" (chunks/passages) chứa các thực thể rõ ràng, sự thật có thể kiểm chứng, và quan trọng là mang lại **"điểm tăng trưởng thông tin" (information gain score)** cao nhất. Điều này có nghĩa là nội dung của bạn phải cung cấp giá trị độc đáo, một góc nhìn mới hoặc dữ liệu chuyên sâu mà người dùng chưa biết. Nội dung của bạn cần sẵn sàng cho **RAG (Retrieval-Augmented Generation)** - tức là được cấu trúc để AI dễ dàng *truy xuất* (retrieval) và *sử dụng trong câu trả lời được tạo ra* (generation).
  - **Hành động cụ thể với ví dụ:**

      - **Sản xuất nội dung tương thích với "Fan-Out"**: Thay vì viết một bài lớn, hãy tạo ra các đoạn nội dung trả lời các câu hỏi phụ cụ thể mà AI có thể tạo ra.

          - **Ví dụ**: Thay vì bài viết "Hướng dẫn toàn tập về sofa", hãy tạo các bài viết/đoạn nội dung chi tiết hơn như: "Cách chọn kích thước sofa cho căn hộ 80m2", "So sánh ưu nhược điểm giữa sofa da thật và sofa nỉ công nghiệp", "Tuổi thọ trung bình của sofa khung gỗ sồi là bao lâu?".
      - **Viết các đoạn văn "nguyên tử" (Atomic Assertions)**: Mỗi đoạn văn nên là một khẳng định hoàn chỉnh, có thể tự đứng một mình để trả lời một câu hỏi. Hãy bắt đầu đoạn văn bằng tên chính tắc của thực thể và cung cấp các sự thật có thể kiểm chứng như thông số kỹ thuật, so sánh, ưu/nhược điểm.

          - **Ví dụ**: "**Đá Vicostone** là thương hiệu đá thạch anh nhân tạo cao cấp, được sản xuất tại Việt Nam. Sản phẩm này có độ cứng 7/10 theo thang Mohs, cao hơn đá Marble tự nhiên, và có độ thấm nước gần như bằng 0, phù hợp cho các khu vực ẩm ướt như bàn bếp và lavabo."
      - **Sử dụng các định dạng đa dạng**: Tích hợp các bảng, danh sách để trình bày các thuộc tính quan trọng của thực thể một cách có cấu trúc, giúp AI dễ dàng trích xuất.

          - **Ví dụ**: 

  - **Nêu rõ nguồn và tránh các tuyên bố mơ hồ**: Cung cấp nguồn cho các dữ liệu quan trọng để tăng độ tin cậy.

      - **Ví dụ**: Khi nói về tính an toàn của vật liệu, hãy ghi rõ: "Sản phẩm ván gỗ công nghiệp của chúng tôi đạt chứng nhận E1 về nồng độ phát thải Formaldehyde theo tiêu chuẩn của châu Âu (Nguồn: Chứng nhận số XYZ-123 do viện ABC cấp ngày 01/01/2025)."

### 2. Dữ liệu Kỹ thuật và Cấu trúc (Technical and Structured Data)

**Mục tiêu:** Sử dụng mã (code) để "nói" cho máy móc biết chính xác các thực thể trên trang của bạn là gì, chúng có thuộc tính gì và liên quan đến nhau như thế nào.

  - **Giải thích sâu:** Schema không phải là thứ "trang trí" cho đẹp. Nó là ngôn ngữ mà các hệ thống tìm kiếm sử dụng để hiểu nội dung ở cấp độ cấu trúc. Bằng cách định nghĩa các thực thể và mối quan hệ của chúng theo dạng **"bộ ba ngữ nghĩa" (subject-predicate-object)**, bạn đang biến trang web của mình thành một cơ sở dữ liệu mà các tác nhân AI có thể truy vấn. Ví dụ: [Sofa B&B Italia] - [có vật liệu là] - [Da bò thật]. Việc này giúp nội dung của bạn trở nên "có thể liên kết được" trong chuỗi suy luận của LLM và xuất hiện trong các thẻ thực thể (entity cards).
  - **Hành động cụ thể với ví dụ:**

      - **Sử dụng Schema Markup chính xác**: Dùng các loại schema cụ thể (Product, Organization, Person, Place) và gán cho mỗi thực thể một @id (mã định danh) vĩnh viễn, không thay đổi.

*(Nội dung dành riêng cho Schema)*

  - **Kết hợp với HTML ngữ nghĩa (Semantic HTML)**: Sử dụng các thẻ HTML đúng mục đích (<article>, <section>, <h1>, <table>, <figure>) để giúp AI phân đoạn và hiểu cấu trúc trang một cách đáng tin cậy.

**HTML ngữ nghĩa** là phương pháp sử dụng các thẻ HTML đúng với ý nghĩa và chức năng của nội dung mà nó bao bọc, thay vì chỉ dùng các thẻ chung chung để tạo kiểu dáng.

  - **Phi ngữ nghĩa (Non-semantic):** Các thẻ như <div> và <span> không nói lên điều gì về nội dung bên trong nó. Một <div class="header"> chỉ là một cái hộp được đặt tên là "header".
  - **Ngữ nghĩa (Semantic):** Các thẻ như <header>, <nav>, <main>, <article>, <section>, và <footer> cho cả trình duyệt và các cỗ máy tìm kiếm biết chính xác vai trò của từng khối nội dung.

Hãy tưởng tượng trang web của bạn như một cuốn sách. HTML ngữ nghĩa chính là mục lục, tiêu đề chương, và các đề mục rõ ràng. AI sử dụng "mục lục" này để hiểu cấu trúc và xác định đâu là nội dung chính, đâu là thông tin phụ.

  - **Thẻ \\<article\\> giúp AI biết "Đây là nội dung chính, một tác phẩm hoàn chỉnh."**
  - **Thẻ \\<h1\\>, \\<h2\\> giúp AI hiểu hệ thống phân cấp của các ý tưởng.**
  - **Thẻ \\<nav\\> giúp AI biết "Đây là khu vực điều hướng, không phải nội dung chính."**

Việc này cực kỳ quan trọng để AI có thể "trích xuất đúng đoạn văn và gắn nó vào đúng sự vật".

Hãy xem xét cấu trúc của một trang giới thiệu dự án thiết kế nội thất.

❌ Trước kia (Sử dụng HTML phi ngữ nghĩa):

*HTML*

*<div class="header">*

  *<h1>Dự án Biệt thự Ecopark - Phong cách Japandi</h1>*

*</div>*

*<div class="main-content">*

  *<div class="project-post">*

    *<p>Giới thiệu chung về dự án...</p>*

    *<div class="section">*

      *<h3>Thiết kế không gian phòng khách</h3>*

      *<p>Mô tả chi tiết phòng khách...</p>*

      *<img src="phong-khach.jpg">*

    *</div>*

    *<div class="section">*

      *<h3>Thiết kế không gian bếp</h3>*

      *<p>Mô tả chi tiết không gian bếp...</p>*

    *</div>*

  *</div>*

*</div>*

*<div class="footer">*

  *<p>Bản quyền thuộc về Công ty Nội thất Sáng Tạo</p>*

*</div>*

  - **Vấn đề: Đối với AI, đây chỉ là một loạt các "hộp" \\<div\\> lồng vào nhau. Nó phải "đoán" vai trò của từng hộp dựa trên tên class, điều này không đáng tin cậy.**

✅ Bây giờ (Sử dụng HTML ngữ nghĩa):

*HTML*

*<header>*

  *<h1>Dự án Biệt thự Ecopark - Phong cách Japandi</h1>*

*</header>*

*<main>*

  *<article>*

    *<p>Giới thiệu chung về dự án...</p>*

    *<section>*

      *<h2>Thiết kế không gian phòng khách</h2>*

      *<p>Mô tả chi tiết phòng khách...</p>*

      *<figure>*

        *<img src="phong-khach.jpg" alt="Không gian phòng khách phong cách Japandi với sofa màu be và bàn trà gỗ sồi">*

        *<figcaption>Phòng khách sử dụng tông màu trung tính, vật liệu tự nhiên.</figcaption>*

      *</figure>*

    *</section>*

    *<section>*

      *<h2>Thiết kế không gian bếp</h2>*

      *<p>Mô tả chi tiết không gian bếp...</p>*

    *</section>*

  *</article>*

*</main>*

*<footer>*

  *<p>Bản quyền thuộc về Công ty Nội thất Sáng Tạo</p>*

*</footer>*

  - Lợi ích:

<!-- end list -->

  - <header>, <main>, <footer>: Phân định rõ ràng 3 phần chính của trang.
  - <article>: Báo hiệu cho AI biết đây là nội dung độc lập, hoàn chỉnh (toàn bộ bài viết về dự án).
  - <section>: Chia bài viết thành các phần logic (phòng khách, phòng bếp)
  - <h1>, <h2>: Tạo ra một hệ thống phân cấp tiêu đề rõ ràng, giúp AI hiểu cấu trúc luận điểm.  


<!-- end list -->

  - **Tối ưu hóa các thẻ dữ liệu**: Sử dụng các thẻ như <time datetime="..."> cho ngày tháng, <data value="..."> cho các giá trị dữ liệu để máy móc đọc dễ dàng hơn.

Đây là việc sử dụng các thẻ HTML chuyên biệt để đánh dấu các mẩu dữ liệu cụ thể (như ngày tháng, số liệu) theo một định dạng mà máy móc có thể đọc và hiểu ngay lập tức mà không cần suy đoán.

Khi con người đọc "Ngày 09/10/2025", họ hiểu ngay. Nhưng AI có thể bối rối: đây là ngày 9 tháng 10 hay ngày 10 tháng 9? Thẻ <time datetime="2025-10-09"> đã loại bỏ hoàn toàn sự mơ hồ này. Nó cung cấp cho AI một thuộc tính (ngày hoàn thành) chính xác, có thể gắn một cách tin cậy vào một thực thể (dự án).

#### Các thẻ quan trọng và ví dụ cụ thể

##### **a. Thẻ** **<time>**

  - **Mục đích**: Đánh dấu ngày, tháng, năm, giờ một cách tường minh.
  - **Ví dụ**: Trong bài giới thiệu dự án, bạn đề cập đến ngày hoàn thành.

      - **❌ Trước kia**: <p>Dự án được bàn giao vào 09/10/2025.</p>
      - **✅ Bây giờ**: <p>Dự án được bàn giao vào <time datetime="2025-10-09">ngày 09 tháng 10 năm 2025</time>.</p>
  - Ở đây, datetime="2025-10-09" là dành cho máy đọc (theo định dạng chuẩn ISO 8601), còn "ngày 09 tháng 10 năm 2025" là dành cho người đọc.

##### **b. Thẻ** **<figure>** **và** **<figcaption>**

  - **Mục đích**: Nhóm một hình ảnh (hoặc video, biểu đồ) với chú thích của nó một cách có ngữ nghĩa.
  - **Ví dụ**: Hiển thị hình ảnh một sản phẩm sofa kèm chú thích.

**❌ Trước kia**:  
HTML  
<img src="sofa-da.jpg" alt="Sofa da bò Ý màu nâu">

<p><i>Mẫu sofa da bò nhập khẩu từ Italy, khung gỗ sồi.</i></p>

  -   

**✅ Bây giờ**:  
HTML  
<figure>

  <img src="sofa-da.jpg" alt="Sofa da bò Ý màu nâu">

  <figcaption>Mẫu sofa da bò nhập khẩu từ Italy, khung gỗ sồi.</figcaption>

</figure>

  - Việc này nói rõ cho AI rằng câu chú thích "**Mẫu sofa da bò...**" là để mô tả trực tiếp cho hình ảnh sofa-da.jpg, tạo ra một liên kết ngữ nghĩa mạnh mẽ giữa hình ảnh và văn bản.

### 3. Entity Hubs

**Mục tiêu:** Xây dựng thẩm quyền chuyên môn (topical authority) bằng cách tạo ra các cụm nội dung (clusters) xoay quanh các thực thể quan trọng, phản ánh cách AI khám phá thông tin theo ngữ nghĩa.

  - **Giải thích sâu:** Chiến lược này không chỉ đơn thuần là mô hình hub-and-spoke dựa trên từ khóa (topic cluster hay silo), mà tập trung vào **khám phá ngữ nghĩa (semantic discovery)**. Trang hub đóng vai trò là "nguồn chân lý" (source of truth) cho một thực thể, định nghĩa nó một cách rõ ràng nhất. Các trang spoke đi sâu vào từng khía cạnh, phản ánh các bước suy luận mà người dùng và AI có thể thực hiện (so sánh, khắc phục sự cố, hướng dẫn mua hàng).

Lưu ý: Việc có hai trang cùng tranh giành một ID thực thể sẽ gây nhầm lẫn cho AI và có thể khiến bạn bị loại khỏi chuỗi suy luận của nó. 

  - **Hành động cụ thể:**

      - **Xây dựng trang Hub**: Mỗi thực thể ưu tiên cần một trang hub, nêu rõ nó là gì, so sánh nó với các thực thể khác và cung cấp các thông tin cốt lõi.
      - **Liên kết có chủ đích**: Các trang spoke phải liên kết về trang hub bằng cách sử dụng tên chính tắc của thực thể trong anchor text để làm rõ nghĩa một cách hiệu quả.
      - **Sáp nhập nhanh**: Nếu hai trang cùng nói về một ý định cho cùng một thực thể, hãy sáp nhập chúng lại để tránh "ăn thịt" lẫn nhau trong mắt AI.
  - **Ví dụ thực tế:**

      - **Trang Hub**: example.com/may-loc-khong-khi-ap-200 (định nghĩa, thông số chính, lợi ích cốt lõi).
      - **Các trang Spoke**:

          - .../so-sanh-ap-200-va-ap-300 (liên kết về hub với anchor text "thông tin chi tiết về máy lọc không khí AP-200").
          - .../huong-dan-thay-bo-loc-cho-ap-200 (liên kết về hub).

### 4. Media

**Mục tiêu:** Đảm bảo câu chuyện về thực thể của bạn nhất quán trên mọi định dạng nội dung, tạo ra một "tín hiệu bền vững" (durable signal) cho AI.

  - **Giải thích sâu:** Các hệ thống AI tổng hợp thông tin từ nhiều định dạng khác nhau. Theo Visual Capitalist, YouTube là nguồn được các mô hình AI trích dẫn nhiều thứ ba. Khi tên của một thực thể được lặp lại nhất quán trên văn bản, tên file ảnh, alt text, và trong lời thoại của video, nó tạo ra một tín hiệu mạnh mẽ và đáng tin cậy rằng tất cả các nội dung này đều nói về cùng một "thứ". Google cũng đã hỗ trợ trả lời các câu hỏi dựa trên video trong AI Overviews, càng nhấn mạnh tầm quan trọng của chiến lược này.
  - **Hành động cụ thể:**

      - **Nhất quán trên các định dạng**: Tên thực thể nên xuất hiện trong tiêu đề video, mô tả, bản ghi (transcript), tên file ảnh và thẻ alt.
      - **Sử dụng chú thích (Captions)**: Coi chú thích như một bản tóm tắt ngắn, có cấu trúc với các nhãn thực thể chính xác.
  - **Ví dụ thực tế:**

      - **Tên file ảnh**: may-loc-khong-khi-ap-200-cho-phong-ngu.jpg.
      - **Tiêu đề Video YouTube**: "Đánh giá chi tiết **Máy lọc không khí AP-200**: Có thực sự đáng tiền?".
      - **Lời thoại trong video**: "Chào mừng các bạn, trong video hôm nay, chúng ta sẽ mở hộp và trải nghiệm **máy lọc không khí AP-200**..."

### 5. Quản trị hiệu suất Entity

**Mục tiêu:** Chuyển từ việc đo lường hiệu suất của từ khóa/URL sang đo lường hiệu suất của các thực thể kinh doanh, giúp nội dung "sống sót" qua các bước suy luận của AI.

**Hành động cụ thể:**

  - **Xây dựng các chỉ số đo lường mới**:

      - **Độ phủ thực thể (Entity Coverage)**: Tỷ lệ % các thực thể ưu tiên đã có nội dung hub và ít nhất 3 bài viết hỗ trợ.
      - **Hiệu suất theo thực thể (Performance by Entity)**: Theo dõi số lần hiển thị, CTR, và chuyển đổi được nhóm theo từng thực thể, không phải theo từng URL.

\=>> SEOer tập trung tối ưu lại **Hội An** để cải thiện CTR
