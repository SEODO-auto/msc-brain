# Khuôn viết skill cho Agent SEODO

Mọi skill trong thư mục `agents/` viết đúng khuôn này. Đọc hết tệp trước khi viết hay sửa một skill.

## Vị trí tệp

```
seodo-skills/
  KHUON-SKILL.md            khuôn này
  LUAT-DUYET.md             CEO duyệt, không cổng, không Dev
  README.md                 bảng agent → skill
  quy-trinh/                Quy trình sản xuất dự án SEO v6.2 (nguồn)
  cam-nang/                 37 tài liệu Cẩm nang SEO (nguồn)
  tieu-chuan/               tiêu chuẩn dùng chung, nhiều skill cùng trỏ tới
  agents/<nn-agent>/<ten-skill>/SKILL.md
```

Từ một `SKILL.md`, đường dẫn tới tiêu chuẩn là `../../../tieu-chuan/<tep>.md`, tới cẩm nang là `../../../cam-nang/<tep>.md`.

## Khuôn một SKILL.md

```markdown
---
name: <ten-skill, trùng tên thư mục, không dấu, nối bằng gạch ngang>
description: <1–2 câu: skill làm ra cái gì, và dùng khi nào. Viết để agent đọc là biết có nên gọi skill này không.>
---

# <Tên skill bằng tiếng Việt có dấu>

**Agent:** <tên agent> · **Bước:** <mã bước> · **Người duyệt:** CEO · **Nguồn:** <tài liệu nguồn, hoặc «Quy trình v6.2» nếu không có cẩm nang>
**Tham khảo:** [<tên nguồn ngoài>](<link>) · [<tên>](<link>)   ← dòng tuỳ chọn, tối đa 3 nguồn

## Khi nào dùng
## Đầu vào
## Cách làm
## Tiêu chuẩn đầu ra
## Đầu ra
```

Đúng 5 mục cấp 2, đúng tên, đúng thứ tự. Không thêm mục cấp 2 khác.

### Dòng «Tham khảo» (tuỳ chọn)
- Nằm ngay dưới dòng thông tin, bắt đầu bằng `**Tham khảo:**`.
- Tối đa 3 nguồn ngoài, lấy từ cột «Cách làm (Ngoài)» của bảng «Các con Agent» (`nguon-bang/cac-con-agent.md`), dạng `[tên](link)` cách nhau bằng ` · `.
- Chỉ để đọc thêm. Ngưỡng và cách làm vẫn theo Quy trình v6.2, Cẩm nang và `tieu-chuan/`; nguồn ngoài lệch thì theo nguồn nội bộ.

### Biểu mẫu và phụ lục ngành
- Bảng có biểu mẫu nội bộ thì «Đầu vào» ghi link gốc và tệp đã tải `../../../bieu-mau/<tep>.csv`; «Đầu ra» nộp đúng tên cột của biểu mẫu. Biểu mẫu chưa đọc được thì ghi «chưa đọc được biểu mẫu, cột theo đề xuất».
- Skill có bản ngành: «Đầu vào» ghi «Phụ lục ngành của dự án tại `nganh/<ngành>/<tên-skill>.md` nếu có»; «Cách làm» có một bước đọc phụ lục đó trước khi làm. Cách xếp: `nganh/README.md`.

### Khi nào dùng
- Bước quy trình và điều kiện kích hoạt cụ thể (có gì rồi thì mới chạy).
- Một dòng «Không dùng khi…» nếu dễ nhầm với skill khác, kèm tên skill đúng.

### Đầu vào
- Danh sách thứ cần có trước khi làm: tài liệu, dữ liệu, quyền truy cập, đầu ra của skill nào.
- Câu chốt bắt buộc: thiếu đầu vào nào thì **dừng, nêu rõ thiếu gì và ai cấp**, không đoán, không tự điền.

### Cách làm
- Các bước đánh số, mỗi bước một hành động, theo đúng thứ tự làm.
- Ghi lý do ở bước dễ làm sai («vì…»), để agent xử lý được ca chưa ghi trong skill.
- Ghi cách xử lý các ca rẽ nhánh thường gặp (thiếu dữ liệu, kết quả mâu thuẫn, khách chưa cấp quyền).
- Chi tiết dài thì trỏ sang tệp cẩm nang kèm tên mục, không chép lại nguyên văn.
- Dưới 450 chữ.

### Tiêu chuẩn đầu ra
- Checklist dạng `- [ ]`, mỗi dòng một điều kiện chấm được là đạt hay không đạt, có ngưỡng số khi nguồn có.
- Tiêu chuẩn dùng chung thì trỏ tệp trong `tieu-chuan/` thay vì chép lại.
- Câu chốt bắt buộc: agent tự chấm từng dòng trước khi nộp; dòng nào không đạt thì sửa, không sửa được thì ghi rõ dòng đó và lý do trong phần nộp.

### Đầu ra
- Định dạng nộp (bảng gồm cột nào, tệp gì, đặt tên thế nào).
- Nộp CEO.
- Bước kế tiếp. CEO trả kèm lý do thì sửa đúng chỗ bị trả. Không có cổng chặn, không có trạng thái treo.
- Mục «Cần CEO quyết»: mỗi điểm cần quyết kèm phương án agent đã chọn để làm tiếp.

## Luật viết, áp cho mọi skill

1. **Không tự đặt con số.** Mọi ngưỡng, định mức, thời hạn phải lấy từ Quy trình v6.2 hoặc Cẩm nang. Nguồn không quy định thì chọn phương án hợp lý, ghi «nguồn chưa quy định, tạm chọn …, lý do …» và đưa vào mục «Cần CEO quyết»; không bịa số.
2. **Quy trình và Cẩm nang lệch nhau thì theo Quy trình v6.2** và ghi một dòng nêu chỗ lệch.
3. **Số liệu lấy từ công cụ, không gõ tay, không ước lượng.** Không có dữ liệu thì ghi «chưa có số», không điền số phỏng đoán.
4. **Người kiểm không phải người làm.** Skill làm ra đầu ra không tự kết luận «đạt» thay cho bước QC hay người duyệt; chỉ tự chấm theo checklist rồi nộp CEO.
5. **CEO duyệt và quyết, agent thực thi.** Không có cổng (G0, G1…) và không dừng chờ duyệt giữa các bước. Không có Coder/Dev: việc kỹ thuật agent tự làm, có backup, cách hoàn tác và kiểm live. Gửi khách, đăng, sửa website, mua link: làm khi CEO giao đúng việc đó. Luật đầy đủ: `LUAT-DUYET.md`.
6. **Việc chờ khách phải ghi lại:** ngày gửi, ngày nhận, số ngày trễ, mốc bị ảnh hưởng (dùng skill `so-lich-su-khach`).
7. **Tiếng Việt, câu ngắn, gọi đúng tên** vai trò và tài liệu như trong quy trình: CEO (người duyệt và quyết), Chuyên viên SEO, Chuyên viên Content, Account, BD, Khách hàng.
8. **Không ghi tên khách hàng, tên nhân sự thật** vào skill. Ví dụ dùng «khách ngành nội thất», «website-khach.vn».
9. **Không viết kiểu quảng cáo hay rào đón.** Không «hãy», «đừng quên», «lưu ý quan trọng»; viết thẳng việc cần làm.
10. Mỗi skill dài 250–600 chữ, không kể checklist.
11. **Tiêu chuẩn định lượng nội bộ không đổi theo nguồn ngoài** (CEO chốt 12/11/2026). Con số, ngưỡng, định mức, điều kiện đạt có số của Quy trình v6.2, Cẩm nang và `tieu-chuan/` giữ nguyên giá trị và vai trò chấm. Google, Semrush, Ahrefs nói khác thì ghi ở phần «Cảnh báo theo nguồn ngoài», không sửa số. Có hai loại:
    - **Số cứng:** lệch là Không đạt như nguồn nội bộ quy định.
    - **Số linh hoạt** (tệp tiêu chuẩn đánh dấu «linh hoạt», ví dụ số LSI, mật độ từ khoá): agent vẫn nhắm đúng số. Không đạt đúng số thì không tự cho qua và không ép cho đủ số; ghi «Cảnh báo» kèm số đo và số chuẩn, rồi «Tư vấn»: lệch như vậy ở trường hợp này có phù hợp không, vì sao. Người duyệt quyết.
