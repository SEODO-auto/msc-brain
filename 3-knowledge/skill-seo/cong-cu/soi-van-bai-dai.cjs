#!/usr/bin/env node
/* SOI VĂN BÀI DÀI: máy soi văn cho bài blog SEO của khách (markdown hoặc HTML).

   Dựng trên máy soi gốc ~/.claude/skills/viet-dung-giong/scripts/soi-van.cjs và danh sách
   references/mau-van-may.json (đọc tại chỗ, không chép, không sửa). Thêm phần riêng cho bài dài:
     - đọc HTML (h1–h6, p, li, blockquote, td, th, title, meta description) và markdown;
     - lớp cụm riêng cho bài SEO (LOP_BAI_DAI bên dưới) và ba mức cấm, hạn chế, theo ngữ cảnh;
     - miễn lỗi «lặp cụm» cho từ khoá và bộ LSI của brief (--tu-khoa, --y-con: mỗi dòng một LSI);
     - số đo: số câu mỗi đoạn, chuỗi đoạn cùng số câu, tỉ lệ đoạn một câu, độ dài câu, bộ ba,
       tỉ lệ H2 câu hỏi, H2 cùng khuôn mở, heading viết hoa mỗi chữ, mật độ in đậm, gạch đầu dòng
       nhãn đậm, tỉ lệ chữ trong danh sách, câu văn dịch và câu sáo trên 1.000 chữ;
     - số chuẩn linh hoạt của ky-thuat-viet-bai.md: mật độ từ khoá, % H2 chứa từ khoá, % H3 chứa
       LSI, độ dài Meta Title và Meta Description, số chữ mỗi H2. Lệch số chuẩn thì in «Cảnh báo»;
       agent viết thêm «Tư vấn», đưa vào «Cần Leader SEO quyết», người duyệt quyết (luật 11, KHUON-SKILL.md).
       Máy soi chưa đếm số LSI đã dùng (40–80) và số lần của từng LSI: agent đếm riêng.
   Mỗi lỗi mang mã dòng tiêu chuẩn (VTN-xx, PF-xx, KT-xx) và H2 chứa nó.

   Cách dùng:
     node soi-van-bai-dai.cjs <bai.md|bai.html> [--tu-khoa "chính,phụ 1,phụ 2"] [--tu-khoa-tep f]
          [--y-con f] [--quy-tac quy-tac-viet.md] [--ho-so tu-lieu-va-brief.md] [--khong-ho-so]
          [--so-chu-h2 "min-max"] [--json] [--nghiem]
     node soi-van-bai-dai.cjs --tu-kiem          chạy bài kiểm (node:test)
   Biến môi trường SOI_VAN_GOC: đường dẫn khác tới soi-van.cjs bản gốc.
   Mã thoát: 0 = không có lỗi nặng · 1 = còn lỗi nặng (hoặc còn lỗi nhẹ nếu có --nghiem) · 2 = dùng sai.
   Chỉ ĐỌC tệp và in ra màn hình. Không dùng mạng, không ghi tệp, không cần gói ngoài. Node 18+. */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');

const GOC = process.env.SOI_VAN_GOC || path.join(os.homedir(), '.claude', 'skills', 'viet-dung-giong', 'scripts', 'soi-van.cjs');
let goc;
try { goc = require(GOC); } catch (e) {
  console.error('Không nạp được máy soi gốc: ' + GOC + '\nCài skill viet-dung-giong hoặc đặt SOI_VAN_GOC.'); process.exit(2);
}

/* ---------- số chuẩn và ngưỡng (một chỗ) ---------- */
// Số chuẩn nội bộ lấy từ tieu-chuan/ky-thuat-viet-bai.md, bảng «Số chuẩn linh hoạt». Không đổi số ở đây khi tệp tiêu chuẩn chưa đổi.
// Lệch số chuẩn: in Cảnh báo; agent viết thêm Tư vấn, người duyệt quyết. Máy soi không kết luận bài đạt hay không.
const MOC = {
  matDoToiDa: 3,            // KT-06: mật độ từ khoá chính dưới 3%
  h2ChuaTuKhoa: [60, 70],   // KT-05: % H2 chứa từ khoá chính hoặc phụ
  h3ChuaYCon: [80, 90],     // KT-05: % H3 chứa LSI (danh sách --y-con là bộ LSI của brief)
  title: [55, 65],          // KT-02: số ký tự Meta Title, đếm cả dấu cách
  description: [150, 160],  // KT-03: số ký tự Meta Description
};
// Ngưỡng tạm chọn của khối VTN, tieu-chuan/van-tu-nhien.md mục «Bộ ngưỡng tạm, cần Leader SEO chốt».
const NGUONG = {
  chuoiDoanCungSoCau: 3,    // VTN-08: ba đoạn liền cùng số câu thì cảnh báo
  h2CauHoiToiDa: 1 / 3,     // VTN-14: H2 dạng câu hỏi không quá 1/3, không tính FAQ
  cauToiDa: 35,             // câu dài: bài blog dài hơn caption, mặc định 35 chữ (quy-tac-viet.md ghi thì theo tệp đó)
  hanCheMoiCum: 1,          // VTN-05: mỗi cụm hạn chế tối đa một lần (quyết định CEO 21/10/2026)
};

/* ---------- lớp cụm riêng cho bài dài ---------- */
// Cụm SEODO tổng hợp, chưa có nguồn ngoài bằng tiếng Việt. Ba mức: nang (cấm hẳn), han-che, doi-chieu (theo ngữ cảnh).
const LOP_BAI_DAI = [
  { id: 'hy-vong-bai-viet', mau: 'hy vọng (rằng )?(bài viết|những chia sẻ|thông tin)', nang: 'nang', vtn: 'VTN-10', vi_sao: 'Kết bài kiểu bài văn.', thay: 'Kết bằng việc người đọc làm tiếp và một thông tin cụ thể.' },
  { id: 'qua-bai-viet', mau: 'qua (bài viết|những thông tin|nội dung) (trên|này|vừa rồi)', nang: 'nang', vtn: 'VTN-10', vi_sao: 'Câu kết tóm lại bài, không thêm thông tin.', thay: 'Xoá; kết bằng việc cần làm tiếp.' },
  { id: 'tren-day-la', mau: 'trên đây là', nang: 'nang', vtn: 'VTN-10', vi_sao: 'Câu kết khuôn mẫu.', thay: 'Xoá câu.' },
  { id: 'bai-viet-duoi-day', mau: '(bài viết|nội dung) (dưới đây|sau đây|này) sẽ', nang: 'nang', vtn: 'VTN-09', vi_sao: 'Câu dẫn bài, người đọc chưa nhận được gì.', thay: 'Vào thẳng ý đầu.' },
  { id: 'vay-la-gi-hay-cung', mau: 'vậy [^.?!\\n]{1,60}? là gì\\?[^.!\\n]{0,40}?(hãy )?cùng [^.!\\n]{0,40}?tìm hiểu', nang: 'nang', vtn: 'VTN-09', vi_sao: 'Khuôn mở bài «Vậy… là gì? Hãy cùng… tìm hiểu».', thay: 'Trả lời ngay câu hỏi trong câu đầu.' },
  { id: 'nhu-vay-co-the-thay', mau: 'như vậy,? (có thể thấy|ta thấy|chúng ta thấy)', nang: 'nang', vtn: 'VTN-10', vi_sao: 'Câu tóm lại khuôn mẫu.', thay: 'Xoá hoặc nói thẳng kết luận kèm chi tiết.' },
  { id: 'tom-lai-ket-luan', mau: '(?:^|(?<=[.!?\\n]\\s{0,3}))(tóm lại|nói tóm lại|kết luận|tổng kết lại)[,:]', nang: 'nang', vtn: 'VTN-10', vi_sao: 'Cụm cấm theo quyết định CEO 21/10/2026.', thay: 'Bỏ cụm, viết thẳng ý chốt.' },
  { id: 'hon-bao-gio-het', mau: 'hơn bao giờ hết', nang: 'nang', vtn: 'VTN-04', vi_sao: 'Cụm cấm theo quyết định CEO 21/10/2026.', thay: 'Bỏ.' },
  { id: 'ky-nguyen-so', mau: '(kỷ nguyên|thời đại) (số|4\\.0|công nghệ số)', nang: 'nang', vtn: 'VTN-04', vi_sao: 'Cụm cấm theo quyết định CEO 21/10/2026.', thay: 'Mở bằng một chi tiết cụ thể.' },
  { id: 'chia-khoa-thanh-cong', mau: 'chìa khoá (thành công|vàng)|chìa khóa (thành công|vàng)', nang: 'nang', vtn: 'VTN-04', vi_sao: 'Cụm cấm theo quyết định CEO 21/10/2026.', thay: 'Nói rõ việc cụ thể.' },
  { id: 'khai-pha-tiem-nang', mau: 'khai phá (mọi |hết )?tiềm năng', nang: 'nang', vtn: 'VTN-04', vi_sao: 'Cụm cấm theo quyết định CEO 21/10/2026.', thay: 'Nói rõ kết quả đo được.' },
  { id: 'dieu-nay-cho-thay', mau: 'điều (này|đó) cho thấy', nang: 'nang', vtn: 'VTN-04', vi_sao: 'Cụm cấm theo quyết định CEO 21/10/2026.', thay: 'Nói thẳng kết luận.' },
  { id: 'mot-cach-hieu-qua', mau: 'một cách (hiệu quả|nhanh chóng)', nang: 'nang', vtn: 'VTN-04', vi_sao: 'Cụm cấm theo quyết định CEO 21/10/2026.', thay: 'Ghi mức đo được hoặc bỏ.' },
  { id: 'tuy-nhu-cau', mau: 'tu[ỳỳ] (vào|theo) (nhu cầu|mục đích|sở thích) (của bạn|của mỗi người|mỗi người)', nang: 'nang', vtn: 'VTN-17', vi_sao: 'Né khuyến nghị.', thay: 'Khuyến nghị có điều kiện: «Nhà có [điều kiện] thì chọn [loại]».' },
  { id: 'moi-loai-uu-nhuoc', mau: 'mỗi (loại|cách|phương pháp|lựa chọn) đều có (ưu nhược điểm|ưu điểm và nhược điểm|ưu và nhược điểm) riêng', nang: 'nang', vtn: 'VTN-17', vi_sao: 'Câu trung tính, không giúp người đọc chọn.', thay: 'Nêu điều kiện chọn từng loại.' },
  { id: 'nhieu-nghien-cuu', mau: '(nhiều|các|một số) (nghiên cứu|khảo sát|thống kê) (đã )?(cho thấy|chỉ ra|chứng minh)', nang: 'doi-chieu', vtn: 'VTN-13', vi_sao: 'Quy kết mơ hồ: thiếu tên nguồn.', thay: 'Ghi tên nghiên cứu, năm, nơi công bố có trong tư liệu, hoặc bỏ.' },
  { id: 'cho-giu-cho', mau: '\\[(tên|ten|số|so|ngày|insert|brand)[^\\]]{0,40}\\]', nang: 'nang', vtn: 'VTN-06', khong_bao: true, vi_sao: 'Chỗ giữ chỗ còn sót.', thay: 'Điền dữ kiện thật hoặc xoá.' },
  { id: 'loi-voi-nguoi-ra-de', mau: '(dưới đây là|sau đây là) (bài viết|bài|nội dung|dàn ý)', nang: 'nang', vtn: 'VTN-06', vi_sao: 'Câu trò chuyện với người ra đề còn sót.', thay: 'Xoá.' },
  { id: 'gach-dai-cam', mau: '—|\\s–\\s', nang: 'nang', vtn: 'VTN-06', khong_bao: true, vi_sao: 'Gạch ngang dài chèn giữa câu (ký tự cấm).', thay: 'Tách câu hoặc dùng dấu phẩy.' },
  { id: 'ky-hieu-trang-tri', mau: '[✓✔★☆➡▶►•→⇒]', nang: 'nang', vtn: 'VTN-06', khong_bao: true, vi_sao: 'Ký hiệu trang trí, mũi tên, chấm tròn gõ tay (ký tự cấm).', thay: 'Viết bằng chữ hoặc dùng danh sách thật.' },
];
// Cụm hạn chế: tối đa một lần mỗi bài, câu chứa phải có chi tiết cụ thể (CEO 21/10/2026).
const HAN_CHE = [
  ['bi-quyet', 'bí quyết'], ['hanh-trinh', 'hành trình'], ['nang-tam', 'nâng tầm'], ['but-pha', 'bứt phá|đột phá'],
  ['giai-phap', 'giải pháp (toàn diện|tối ưu)'], ['dung-bo-lo', 'đừng bỏ lỡ'], ['ban-co-biet', 'bạn có biết'],
  ['thau-hieu', 'thấu hiểu'], ['trai-nghiem-tuyet-voi', 'trải nghiệm tuyệt vời'],
];
const KHONG_CHU = '(?<![\\p{L}\\p{N}])';
const KHONG_CHU_SAU = '(?![\\p{L}\\p{N}])';
const CAU_RE = /[^.!?…\n]+(?:[.!?…]+|(?=\n)|$)/gu;
const demChu = (s) => (s.match(/[\p{L}\p{N}]+/gu) || []).length;
const thuong = (s) => s.toLowerCase().normalize('NFC');

/* ---------- đọc bài thành khối ---------- */
function giaiMa(s) {
  return s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(Number(n)));
}
function docHtml(raw) {
  const r = raw.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi, '');
  const meta = {};
  const t = /<title\b[^>]*>([\s\S]*?)<\/title>/i.exec(r); if (t) meta.title = giaiMa(t[1].replace(/<[^>]+>/g, '')).trim();
  const d = /<meta\b[^>]*name=["']description["'][^>]*>/i.exec(r);
  if (d) { const c = /content=["']([^"']*)["']/i.exec(d[0]); if (c) meta.description = giaiMa(c[1]).trim(); }
  const khoi = [];
  const re = /<(h[1-6]|p|li|blockquote|td|th)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let m;
  while ((m = re.exec(r))) {
    const the = m[1].toLowerCase(); const inner = m[2];
    const chu = giaiMa(inner.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
    if (!chu) continue;
    const dam = [...inner.matchAll(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi)].map((x) => giaiMa(x[2].replace(/<[^>]+>/g, '')).trim());
    const nhanDam = the === 'li' && /^\s*<(strong|b)\b[^>]*>[\s\S]*?<\/\1>\s*:|^\s*<(strong|b)\b[^>]*>[^<]*:\s*<\/(strong|b)>/i.test(inner);
    const loai = /^h[1-6]$/.test(the) ? the : the === 'blockquote' ? 'trich' : (the === 'td' || the === 'th') ? 'bang' : the;
    khoi.push({ loai, chu, dam, nhanDam, ds: the === 'li' ? danhSachCua(r, m.index) : null });
  }
  return { khoi, meta, raw: r };
}
function danhSachCua(r, viTri) { // vị trí thẻ mở <ul>/<ol> gần nhất phía trước, để gom li cùng danh sách
  const truoc = r.slice(0, viTri); const a = Math.max(truoc.lastIndexOf('<ul'), truoc.lastIndexOf('<ol'));
  return a;
}
function docMarkdown(raw) {
  let r = raw.replace(/<!--[\s\S]*?-->/g, '').replace(/```[\s\S]*?```/g, '');
  const meta = {};
  const fm = /^---\n([\s\S]*?)\n---\n/.exec(r);
  if (fm) {
    const t = /^(?:title|meta_title):\s*"?(.+?)"?\s*$/mi.exec(fm[1]); if (t) meta.title = t[1];
    const d = /^(?:description|meta_description):\s*"?(.+?)"?\s*$/mi.exec(fm[1]); if (d) meta.description = d[1];
    r = r.slice(fm[0].length);
  }
  const khoi = []; let doan = []; let soDs = 0; let trongDs = false;
  const dong = () => { if (doan.length) { khoi.push(lamKhoiMd('p', doan.join(' '))); doan = []; } };
  r.split('\n').forEach((d) => {
    let m;
    if (!d.trim()) { dong(); trongDs = false; return; }
    if ((m = /^\s*(#{1,6})\s+(.*)$/.exec(d))) { dong(); trongDs = false; khoi.push(lamKhoiMd('h' + m[1].length, m[2])); return; }
    if (/^\s*>/.test(d)) { dong(); khoi.push(lamKhoiMd('trich', d.replace(/^\s*>\s?/, ''))); return; }
    if (/^\s*\|/.test(d)) { dong(); if (!/^\s*\|?\s*:?-{2,}/.test(d)) d.split('|').map((c) => c.trim()).filter(Boolean).forEach((c) => khoi.push(lamKhoiMd('bang', c))); return; }
    if ((m = /^\s*(?:[-*+]|\d+[.)])\s+(.*)$/.exec(d))) { dong(); if (!trongDs) { soDs++; trongDs = true; } const k = lamKhoiMd('li', m[1]); k.ds = soDs; khoi.push(k); return; }
    trongDs = false; doan.push(d.trim());
  });
  dong();
  return { khoi, meta, raw: r };
}
function lamKhoiMd(loai, s) {
  const dam = [...s.matchAll(/\*\*([^*]+)\*\*|__([^_]+)__/g)].map((x) => (x[1] || x[2]).trim());
  const nhanDam = loai === 'li' && /^\*\*[^*]+\*\*\s*:|^\*\*[^*]+:\*\*/.test(s.trim());
  const chu = s.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*|__([^_]+)__/g, '$1$2').replace(/(^|[^*])\*([^*]+)\*/g, '$1$2').replace(/`([^`]+)`/g, '$1').trim();
  return { loai, chu, dam, nhanDam, ds: null };
}

/* ---------- soi ---------- */
const VTN_THEO_LOAI = { 'gach-dai': 'VTN-06', 'emoji-sao': 'VTN-06', 'so-lieu-bia': 'VTN-13', 'khan-hiem-gia': 'VTN-13', 'tu-cam-cong-ty': 'VTN-17', 'so-la': 'PF-03', 'lap-cum': 'PF-08', 'cau-dai': 'VTN-08', 'nhieu-emoji': 'VTN-06', 'thieu-tai-lieu': 'PF-03' };
const VTN_THEO_ID = { 'mo-dau-the-gioi': 'VTN-09', 'cung-kham-pha': 'VTN-09', 'ban-co-bao-gio': 'VTN-09', 'khong-chi-ma-con': 'VTN-07', 'khong-phai-ma-la': 'VTN-07', 'tom-lai': 'VTN-10', 'cam-on-doc': 'VTN-10', 'muon-loi-chuyen-gia': 'VTN-13', 'duoi-day-la': 'VTN-15', 'tieu-de-liet-ke': 'VTN-15', 'chung-toi-tu-hao': 'VTN-12', 'chat-luong-hang-dau': 'VTN-12', 'cau-noi-thuong-hieu': 'VTN-12', 'dia-chi-uy-tin': 'VTN-12' };

function soiBai(bai, tuyChon) {
  const t = tuyChon || {};
  const n = goc.nap(t.file || '.', { quyTac: t.quyTac, hoSo: t.hoSo, khongHoSo: t.khongHoSo, cauToiDa: t.cauToiDa, emojiToiDa: 0 });
  const mauGoc = n.opts.mau;
  const loaiGoc = new Map(mauGoc.map((p) => [p.id, p.loai]));
  // mẫu gốc mang id làm loai để truy được; mẫu trùng cụm hạn chế bị gỡ, xử lý riêng ở VTN-05
  const mau = mauGoc.filter((p) => !['nang-tam', 'dung-bo-lo', 'hanh-trinh', 'giai-phap-toan-dien'].includes(p.id)).map((p) => ({ ...p, loai: p.id }))
    .concat(LOP_BAI_DAI.map((p) => ({ ...p, loai: p.id })));
  const vtnLop = new Map(LOP_BAI_DAI.map((p) => [p.id, p.vtn]));

  // ghép văn bản thân bài (bỏ heading, trích dẫn), nhớ khối và H2 của từng đoạn
  const tuKhoa = (t.tuKhoa || []).map(thuong).filter(Boolean);
  const yCon = (t.yCon || []).map(thuong).filter(Boolean);
  let h2 = '(trước H2 đầu)'; let text = ''; const ranh = [];
  const tenHoSo = tuKhoa.concat(yCon);
  // Bản MSC: phần phụ (mục lục, nguồn tham khảo) không soi văn; chỗ chờ xác nhận và số chú thích bị gỡ trước khi soi.
  const laPhanPhu = (x) => /^(mục lục|nguồn tham khảo|tài liệu tham khảo|nguồn)$/i.test((x || '').trim());
  const goPhu = (x) => x.replace(/\[(cần|chờ)[^\]]{0,200}\]/giu, '').replace(/\[\d+(?:[,–-]\s?\d+)*\]/g, '').replace(/[ \t]{2,}/g, ' ');
  bai.khoi.forEach((k, i) => {
    if (k.loai === 'h2') h2 = k.chu;
    k.h2 = h2;
    if (/^h[1-6]$/.test(k.loai) || k.loai === 'trich') return;
    if (laPhanPhu(h2) || /^mục lục\b/i.test(k.chu)) return;
    k.chu = goPhu(k.chu);
    ranh.push({ bd: text.length, kt: text.length + k.chu.length, i });
    text += k.chu + '\n\n';
  });
  const opts = { ...n.opts, mau, emojiToiDa: 0, cauToiDa: t.cauToiDa || (n.qtPath ? n.opts.cauToiDa : NGUONG.cauToiDa) };
  if (opts.hoSo) opts.hoSo = { ...opts.hoSo, ten: opts.hoSo.ten.concat(tenHoSo) }; else opts.hoSo = null;
  const kq = goc.soi(text, opts);
  const h2Cua = (pos) => { const r = ranh.find((x) => pos >= x.bd && pos <= x.kt); return r ? bai.khoi[r.i].h2 : ''; };

  let loi = kq.loi.filter((l) => {
    if (l.loai === 'lap-cum') { // miễn lặp cụm cho từ khoá, ý con và cụm chạm từ khoá
      const k = (/«([^»]+)»/.exec(l.vi_sao) || [])[1] || '';
      const w = k.split(' ');
      const cham = (x) => x.includes(k) || k.includes(x) || x.includes(w[0] + ' ' + w[1]) || x.includes(w[1] + ' ' + w[2]);
      if (tenHoSo.some(cham)) return false;
    }
    if (l.loai === 'so-mot' && /^(duy nhất|đầu tiên)/i.test(l.chu.trim())) { // bản MSC: chỉ bắt khi tự xếp hạng MSC, dịch vụ
      const quanh = text.slice(Math.max(0, l.bat_dau - 80), l.bat_dau + 80);
      if (!/MSC|phòng khám|dịch vụ|bác sĩ|chúng tôi/i.test(quanh)) return false;
    }
    if (l.loai === 'gach-dai' && /–/.test(l.chu) && /\d$/.test(text.slice(Math.max(0, l.bat_dau - 1), l.bat_dau))) return false; // khoảng số 5–7
    return true;
  }).map((l) => {
    const loaiChung = loaiGoc.get(l.loai) || l.loai;
    const doiChu = (x) => (typeof x === 'string' ? x.replace(/chủ quán/gi, 'người viết').replace(/quán ăn|nhà hàng/gi, 'phòng khám') : x);
    l = { ...l, vi_sao: doiChu(l.vi_sao), thay: doiChu(l.thay) };
    return { ...l, id: l.loai, loai: loaiChung, ma: vtnLop.get(l.loai) || VTN_THEO_ID[l.loai] || VTN_THEO_LOAI[loaiChung] || (l.nang === 'nang' ? 'VTN-04' : 'VTN-05'), h2: h2Cua(l.bat_dau) };
  });
  const them = (nang, ma, id, chu, vi_sao, thay, h2x) => loi.push({ nang, ma, id, loai: id, chu, vi_sao, thay, h2: h2x || '', bat_dau: -1 });
  // VTN-07, ngưỡng tạm: mỗi khuôn câu đối tối đa 1 lần mỗi bài; lần đầu hạ xuống nhẹ (đọc lại), từ lần hai là nặng
  ['khong-chi-ma-con', 'khong-phai-ma-la'].forEach((id) => loi.filter((l) => l.id === id).sort((a, b) => a.bat_dau - b.bat_dau)
    .forEach((l, j) => { if (j === 0) { l.nang = 'nhe'; l.vi_sao += ' Lần đầu trong bài: đọc lại, giữ nếu câu có chi tiết thật (ngưỡng tạm 1 lần).'; } else l.vi_sao += ` Lần thứ ${j + 1} trong bài.`; }));

  // VTN-05: cụm hạn chế
  HAN_CHE.forEach(([id, re]) => {
    const r = new RegExp(KHONG_CHU + '(?:' + re + ')' + KHONG_CHU_SAU, 'giu');
    const ds = [...text.matchAll(r)];
    ds.forEach((m, j) => {
      const cau = (text.slice(0, m.index).split(/[.!?…\n]/).pop() + text.slice(m.index).split(/[.!?…\n]/)[0]);
      const coChiTiet = /\d/.test(cau);
      if (j >= NGUONG.hanCheMoiCum) them('nang', 'VTN-05', 'han-che-' + id, m[0], `Cụm hạn chế «${m[0]}» lần thứ ${j + 1} (tối đa ${NGUONG.hanCheMoiCum} lần mỗi bài).`, 'Bỏ lần lặp.', h2Cua(m.index));
      else if (!coChiTiet) them('nhe', 'VTN-05', 'han-che-' + id, m[0], `Cụm hạn chế «${m[0]}»: câu chứa nó chưa thấy chi tiết cụ thể (số, tên việc).`, 'Thêm chi tiết thật từ tư liệu hoặc bỏ cụm.', h2Cua(m.index));
    });
  });

  // dấu vết kỹ thuật
  if (/utm_source=(chatgpt|openai|copilot|perplexity)/i.test(bai.raw)) them('nang', 'VTN-06', 'dau-vet-utm', 'utm_source=…', 'Link còn tham số utm của công cụ AI.', 'Gỡ tham số khỏi link.');
  if (bai.html) bai.khoi.forEach((k) => { if (/\*\*|(^|\s)#{2,}\s/.test(k.chu)) them('nang', 'VTN-06', 'markdown-sot', k.chu.slice(0, 40), 'Ký hiệu markdown sót trong HTML.', 'Sửa thành thẻ đúng.', k.h2); });

  // ---------- số đo đoạn, câu ----------
  const doan = bai.khoi.filter((k) => k.loai === 'p');
  const soCau = doan.map((k) => [...k.chu.matchAll(CAU_RE)].filter((m) => demChu(m[0])).length);
  const cauDai = []; doan.forEach((k) => [...k.chu.matchAll(CAU_RE)].forEach((m) => { const c = demChu(m[0]); if (c) cauDai.push(c); }));
  const canhBao = [];
  const cb = (ma, noiDung, h2x) => canhBao.push({ ma, noi_dung: noiDung, h2: h2x || '' });
  for (let i = 0, j = 0; i < soCau.length; i = j) {
    j = i; while (j < soCau.length && soCau[j] === soCau[i]) j++;
    if (j - i >= NGUONG.chuoiDoanCungSoCau) cb('VTN-08', `${j - i} đoạn liền cùng ${soCau[i]} câu, bắt đầu «${doan[i].chu.slice(0, 50)}…» (ngưỡng tạm: ${NGUONG.chuoiDoanCungSoCau} đoạn).`, doan[i].h2);
  }
  // bộ ba: «A, B và C» với mỗi vế 1–3 chữ
  const BO_BA = /(?<![\p{L}\p{N}])((?:[\p{L}]+ ){0,2}[\p{L}]+), ((?:[\p{L}]+ ){0,2}[\p{L}]+),? (?:và|hay|cùng) ((?:[\p{L}]+ ){0,2}[\p{L}]+)(?=[.,;:!?\n]|$)/gu;
  const boBa = [...text.matchAll(BO_BA)];
  boBa.forEach((m) => them('nhe', 'VTN-07', 'bo-ba', m[0], 'Khuôn bộ ba (A, B và C). Đúng là ba thứ có thật thì giữ; ba tính từ cho đủ nhịp thì sửa.', 'Giữ một ý có chi tiết, hoặc liệt kê đủ theo nội dung thật.', h2Cua(m.index)));

  // ---------- heading ----------
  const h2s = bai.khoi.filter((k) => k.loai === 'h2');
  const laFaq = (s) => /câu hỏi thường gặp|hỏi đáp|faq|nguồn tham khảo|tài liệu tham khảo|mục lục/i.test(s);
  const h2Tinh = h2s.filter((k) => !laFaq(k.chu));
  const CAU_HOI = /\?\s*$|(^|\s)(là gì|tại sao|vì sao|làm thế nào|làm sao|như thế nào|có nên|bao nhiêu|ở đâu|khi nào|có phải)(\s|$)/iu;
  const h2Hoi = h2Tinh.filter((k) => CAU_HOI.test(k.chu));
  if (h2Tinh.length && h2Hoi.length / h2Tinh.length > NGUONG.h2CauHoiToiDa) cb('VTN-14', `${h2Hoi.length}/${h2Tinh.length} H2 dạng câu hỏi (ngưỡng tạm: không quá 1/3, không tính FAQ).`);
  for (let i = 1; i < h2Tinh.length; i++) {
    const a = thuong(h2Tinh[i - 1].chu).split(/\s+/).slice(0, 2).join(' '); const b = thuong(h2Tinh[i].chu).split(/\s+/).slice(0, 2).join(' ');
    if (a && a === b) cb('VTN-14', `Hai H2 liền cùng khuôn mở «${a}…»: «${h2Tinh[i - 1].chu}» · «${h2Tinh[i].chu}».`);
  }
  bai.khoi.filter((k) => /^h[1-6]$/.test(k.loai)).forEach((k) => {
    const w = k.chu.split(/\s+/).filter((x) => /^\p{L}/u.test(x));
    const hoa = w.filter((x) => /^\p{Lu}/u.test(x)).length;
    if (w.length >= 4 && hoa / w.length >= 0.8) them('nhe', 'VTN-14', 'viet-hoa-moi-chu', k.chu, 'Heading viết hoa mỗi chữ đầu.', 'Viết hoa như câu thường; tên riêng giữ hoa.', k.h2);
  });

  // ---------- định dạng ----------
  const chuThan = demChu(text);
  const soDam = bai.khoi.filter((k) => !/^h[1-6]$/.test(k.loai)).reduce((a, k) => a + k.dam.length, 0);
  bai.khoi.forEach((k) => k.dam.forEach((d) => { if (demChu(d) >= 8 || (k.loai === 'p' && thuong(d) === thuong(k.chu))) them('nhe', 'VTN-16', 'dam-ca-cau', d.slice(0, 60), 'In đậm cả câu.', 'Chỉ in đậm thuật ngữ lần đầu hoặc con số cần để quyết.', k.h2); }));
  const nhanDam = new Map();
  bai.khoi.filter((k) => k.loai === 'li' && k.nhanDam).forEach((k) => nhanDam.set(k.ds, (nhanDam.get(k.ds) || []).concat(k)));
  nhanDam.forEach((ds) => { if (ds.length >= 2) them('nhe', 'VTN-15', 'nhan-dam-lap', ds.map((k) => k.chu.split(':')[0]).join(' · ').slice(0, 80), `${ds.length} gạch đầu dòng cùng một danh sách mở bằng nhãn đậm kèm dấu hai chấm.`, 'Viết thành đoạn có chi tiết, hoặc bảng khi có từ ba tiêu chí.', ds[0].h2); });
  const chuDs = bai.khoi.filter((k) => k.loai === 'li').reduce((a, k) => a + demChu(k.chu), 0);
  const nhomDs = new Map(); bai.khoi.filter((k) => k.loai === 'li').forEach((k) => nhomDs.set(k.ds, (nhomDs.get(k.ds) || 0) + 1));

  // ---------- số chuẩn linh hoạt (KT) ----------
  const moc = {};
  if (tuKhoa.length) {
    const chinh = tuKhoa[0];
    const lan = (thuong(text).match(new RegExp(KHONG_CHU + chinh.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + KHONG_CHU_SAU, 'gu')) || []).length;
    moc.mat_do = { lan, tong_chu: chuThan, phan_tram: chuThan ? +(lan * 100 / chuThan).toFixed(2) : 0 };
    if (moc.mat_do.phan_tram >= MOC.matDoToiDa) cb('KT-06', `Mật độ «${chinh}» đo ${moc.mat_do.phan_tram}% (${lan} lần ÷ ${chuThan} chữ) · chuẩn dưới ${MOC.matDoToiDa}%.`);
    const h2Co = h2Tinh.filter((k) => tuKhoa.some((x) => thuong(k.chu).includes(x))).length;
    moc.h2_chua_tu_khoa = { co: h2Co, tong: h2Tinh.length, phan_tram: h2Tinh.length ? +(h2Co * 100 / h2Tinh.length).toFixed(1) : 0 };
    if (h2Tinh.length && (moc.h2_chua_tu_khoa.phan_tram < MOC.h2ChuaTuKhoa[0] || moc.h2_chua_tu_khoa.phan_tram > MOC.h2ChuaTuKhoa[1])) cb('KT-05', `${h2Co}/${h2Tinh.length} H2 chứa từ khoá chính hoặc phụ = ${moc.h2_chua_tu_khoa.phan_tram}% · chuẩn ${MOC.h2ChuaTuKhoa.join('–')}%.`);
  }
  if (yCon.length) {
    const h3s = bai.khoi.filter((k) => k.loai === 'h3');
    const co = h3s.filter((k) => yCon.some((x) => thuong(k.chu).includes(x))).length;
    moc.h3_chua_y_con = { co, tong: h3s.length, phan_tram: h3s.length ? +(co * 100 / h3s.length).toFixed(1) : 0 };
    if (h3s.length && (moc.h3_chua_y_con.phan_tram < MOC.h3ChuaYCon[0] || moc.h3_chua_y_con.phan_tram > MOC.h3ChuaYCon[1])) cb('KT-05', `${co}/${h3s.length} H3 chứa LSI = ${moc.h3_chua_y_con.phan_tram}% · chuẩn ${MOC.h3ChuaYCon.join('–')}%.`);
  }
  if (bai.meta.title != null) { moc.title = bai.meta.title.length; if (moc.title < MOC.title[0] || moc.title > MOC.title[1]) cb('KT-02', `Meta Title ${moc.title} ký tự · chuẩn ${MOC.title.join('–')}.`); }
  if (bai.meta.description != null) { moc.description = bai.meta.description.length; if (moc.description < MOC.description[0] || moc.description > MOC.description[1]) cb('KT-03', `Meta Description ${moc.description} ký tự · chuẩn ${MOC.description.join('–')}.`); }
  // số chữ mỗi H2
  const chuH2 = new Map(); bai.khoi.forEach((k) => { if (!/^h[1-6]$/.test(k.loai) && k.h2) chuH2.set(k.h2, (chuH2.get(k.h2) || 0) + demChu(k.chu)); });
  moc.so_chu_moi_h2 = Object.fromEntries(chuH2);
  if (t.soChuH2) chuH2.forEach((v, k) => { if (k !== '(trước H2 đầu)' && !laFaq(k) && (v < t.soChuH2[0] || v > t.soChuH2[1])) cb('KT-06/L-11', `H2 «${k}» có ${v} chữ · chuẩn theo brief ${t.soChuH2.join('–')}.`, k); });

  // ---------- tổng ----------
  loi = loi.sort((a, b) => (a.bat_dau < 0) - (b.bat_dau < 0) || a.bat_dau - b.bat_dau);
  const dem = (re) => loi.filter((l) => re.test(l.loai)).length;
  const tren1000 = (x) => (chuThan ? +(x * 1000 / chuThan).toFixed(1) : 0);
  const tb = (a) => (a.length ? +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(1) : 0);
  return {
    nang: loi.filter((l) => l.nang === 'nang').length, nhe: loi.filter((l) => l.nang === 'nhe').length,
    canh_bao: canhBao, loi,
    so_do: {
      chu_than_bai: chuThan, so_doan: doan.length, so_cau_moi_doan: soCau, ty_le_doan_mot_cau: doan.length ? +(soCau.filter((x) => x === 1).length / doan.length).toFixed(2) : 0,
      do_dai_cau_tb: tb(cauDai), cau_dai_nhat: cauDai.reduce((a, c) => Math.max(a, c), 0),
      so_h2: h2s.length, h2_cau_hoi: `${h2Hoi.length}/${h2Tinh.length}`, bo_ba: boBa.length,
      in_dam_tren_1000_chu: tren1000(soDam), gach_dau_dong_tren_1000_chu: tren1000(bai.khoi.filter((k) => k.loai === 'li').length),
      ty_le_chu_trong_danh_sach: chuThan ? +(chuDs / chuThan).toFixed(2) : 0, so_muc_moi_danh_sach: [...nhomDs.values()],
      van_dich_tren_1000_chu: tren1000(dem(/^van-dich$/)), sao_rong_tren_1000_chu: tren1000(dem(/^sao-rong$/)),
      ...moc,
    },
    nguon: { quy_tac: n.qtPath, ho_so: n.hsPath },
  };
}

function docTep(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const html = /\.html?$/i.test(file) || /^\s*<(!doctype|html|article|body|h1|p)\b/i.test(raw);
  const bai = html ? docHtml(raw) : docMarkdown(raw);
  bai.html = html;
  return bai;
}
const docDs = (s) => (s || '').split(/[,\n]/).map((x) => x.trim()).filter(Boolean);

module.exports = { soiBai, docHtml, docMarkdown, LOP_BAI_DAI, HAN_CHE, MOC, NGUONG };

/* ---------- bài kiểm ---------- */
function tuKiem() {
  const test = require('node:test');
  const assert = require('node:assert');
  const opt = { khongHoSo: true };
  test('1. đọc HTML: heading, đoạn, nhãn đậm, meta', () => {
    const b = docHtml('<title>Cách chọn sofa da</title><meta name="description" content="Mô tả ngắn"><h1>Sofa</h1><h2>Chọn da</h2><p>Câu một. Câu hai.</p><ul><li><strong>Bền:</strong> dùng lâu</li><li><strong>Đẹp:</strong> hợp phòng</li></ul>');
    assert.strictEqual(b.meta.title, 'Cách chọn sofa da');
    assert.deepStrictEqual(b.khoi.map((k) => k.loai), ['h1', 'h2', 'p', 'li', 'li']);
    assert.ok(b.khoi[3].nhanDam && b.khoi[4].nhanDam);
    b.html = true;
    const kq = soiBai(b, opt);
    assert.ok(kq.loi.some((l) => l.ma === 'VTN-15'), 'phải bắt gạch đầu dòng nhãn đậm lặp');
    assert.ok(kq.canh_bao.some((c) => c.ma === 'KT-02'), 'title 17 ký tự lệch số chuẩn phải ra Cảnh báo');
  });
  test('2. từ khoá được miễn lặp cụm; câu thường không bị bắt', () => {
    const md = '## Chọn sofa da thật\n\nSofa da thật bền nếu lau dầu dưỡng. Thợ kiểm sofa da thật trước khi giao.\n';
    const kq = soiBai(docMarkdown(md), { ...opt, tuKhoa: ['sofa da thật'] });
    assert.ok(!kq.loi.some((l) => l.loai === 'lap-cum'), JSON.stringify(kq.loi));
    const kq2 = soiBai(docMarkdown(md), opt);
    assert.ok(kq2.loi.some((l) => l.loai === 'lap-cum'), 'không có danh sách từ khoá thì vẫn báo lặp cụm');
  });
  test('3. lớp bài dài và ký tự cấm', () => {
    const md = 'Hy vọng bài viết đã giúp bạn. Trên đây là các mẹo — rất hay → nên đọc.\n';
    const ma = soiBai(docMarkdown(md), opt).loi.filter((l) => l.nang === 'nang').map((l) => l.ma);
    assert.ok(ma.includes('VTN-10') && ma.includes('VTN-06'), ma.join(','));
    assert.strictEqual(soiBai(docMarkdown('Bảo hành 5–7 năm tuỳ khung.\n'), opt).loi.filter((l) => l.loai === 'gach-dai' || l.id === 'gach-dai-cam').length, 0, 'khoảng số 5–7 không phải lỗi');
  });
  test('4. cụm hạn chế: lần đầu có số thì qua, lần hai là nặng', () => {
    const kq = soiBai(docMarkdown('Bí quyết nằm ở lớp mút 40 kg/m³. Bí quyết thứ hai là khung.\n'), opt);
    const hc = kq.loi.filter((l) => l.ma === 'VTN-05');
    assert.strictEqual(hc.length, 1); assert.strictEqual(hc[0].nang, 'nang');
  });
  test('5. nhịp đoạn và H2 câu hỏi ra Cảnh báo, không ra lỗi', () => {
    const p = 'Câu một ở đây. Câu hai ở đây.';
    const md = '## Sofa là gì?\n\n' + p + '\n\n' + p + '\n\n' + p + '\n\n## Tại sao chọn da?\n\nĐoạn một câu.\n\n## Lịch bảo dưỡng\n\nĐoạn khác.\n\n## Câu hỏi thường gặp\n\nHỏi.\n';
    const kq = soiBai(docMarkdown(md), opt);
    assert.ok(kq.canh_bao.some((c) => c.ma === 'VTN-08'));
    assert.ok(kq.canh_bao.some((c) => c.ma === 'VTN-14' && /2\/3/.test(c.noi_dung)), JSON.stringify(kq.canh_bao));
  });
}

/* ---------- dòng lệnh ---------- */
if (require.main === module) {
  const a = process.argv.slice(2);
  if (a.includes('--tu-kiem')) { tuKiem(); return; }
  const CO_GIA_TRI = ['--tu-khoa', '--tu-khoa-tep', '--y-con', '--quy-tac', '--ho-so', '--so-chu-h2', '--cau-toi-da'];
  const lay = (c) => { const i = a.indexOf(c); return i >= 0 ? a[i + 1] : null; };
  const file = a.find((x, i) => !x.startsWith('--') && !CO_GIA_TRI.includes(a[i - 1]));
  if (!file) { console.error('Cách dùng: node soi-van-bai-dai.cjs <bai.md|bai.html> [--tu-khoa "a,b"] [--tu-khoa-tep f] [--y-con f] [--quy-tac f] [--ho-so f] [--khong-ho-so] [--so-chu-h2 300-500] [--json] [--nghiem] | --tu-kiem'); process.exit(2); }
  let bai;
  try { bai = docTep(file); } catch (e) { console.error('Không đọc được tệp: ' + file); process.exit(2); }
  const tk = docDs(lay('--tu-khoa')).concat(lay('--tu-khoa-tep') ? docDs(fs.readFileSync(lay('--tu-khoa-tep'), 'utf8')) : []);
  const yc = lay('--y-con') ? docDs(fs.readFileSync(lay('--y-con'), 'utf8')) : [];
  const sc = lay('--so-chu-h2') ? lay('--so-chu-h2').split('-').map(Number) : null;
  const kq = soiBai(bai, { file, tuKhoa: tk, yCon: yc, quyTac: lay('--quy-tac'), hoSo: lay('--ho-so'), khongHoSo: a.includes('--khong-ho-so'), soChuH2: sc, cauToiDa: lay('--cau-toi-da') ? Number(lay('--cau-toi-da')) : null });
  if (a.includes('--json')) console.log(JSON.stringify(kq, null, 2));
  else {
    console.log('Soi văn bài dài: ' + file + (bai.html ? ' (HTML)' : ' (markdown)'));
    console.log('  Quy tắc giọng dự án: ' + (kq.nguon.quy_tac || 'không có (không kiểm được từ cấm riêng)'));
    console.log('  Tư liệu và brief:    ' + (kq.nguon.ho_so || 'không có (không kiểm được số lạ)'));
    kq.loi.forEach((l) => {
      console.log(`\n[${l.nang === 'nang' ? 'NẶNG' : 'nhẹ'}] ${l.ma} · ${l.h2 ? 'H2 «' + l.h2.slice(0, 50) + '»' : 'cả bài'} · «${String(l.chu).replace(/\s+/g, ' ').slice(0, 70)}»`);
      console.log('    ' + l.vi_sao); if (l.thay) console.log('    Sửa: ' + l.thay);
    });
    if (kq.canh_bao.length) { console.log('\nCảnh báo (số đo lệch số chuẩn. Dòng KT: viết thêm Tư vấn, đưa vào «Cần Leader SEO quyết», người duyệt quyết. Dòng VTN: ngưỡng tạm chọn, chỉ ghi số đo):'); kq.canh_bao.forEach((c) => console.log(`  Cảnh báo · ${c.ma} · ${c.noi_dung}`)); }
    const d = kq.so_do;
    console.log(`\nSố đo: ${d.chu_than_bai} chữ · ${d.so_doan} đoạn · số câu mỗi đoạn [${d.so_cau_moi_doan.join(' ')}] · đoạn một câu ${d.ty_le_doan_mot_cau} · câu TB ${d.do_dai_cau_tb} chữ, dài nhất ${d.cau_dai_nhat}`);
    console.log(`       H2 ${d.so_h2} (câu hỏi ${d.h2_cau_hoi}) · bộ ba ${d.bo_ba} · in đậm ${d.in_dam_tren_1000_chu}/1.000 chữ · gạch đầu dòng ${d.gach_dau_dong_tren_1000_chu}/1.000 chữ · chữ trong danh sách ${d.ty_le_chu_trong_danh_sach}`);
    console.log(`       văn dịch ${d.van_dich_tren_1000_chu}/1.000 chữ · câu sáo ${d.sao_rong_tren_1000_chu}/1.000 chữ` + (d.mat_do ? ` · mật độ từ khoá chính ${d.mat_do.phan_tram}%` : ''));
    console.log(kq.loi.length ? `KẾT QUẢ: ${kq.nang} lỗi nặng, ${kq.nhe} lỗi nhẹ, ${kq.canh_bao.length} cảnh báo.` : `KẾT QUẢ: không thấy lỗi; ${kq.canh_bao.length} cảnh báo.`);
  }
  process.exit(kq.nang || (a.includes('--nghiem') && kq.nhe) ? 1 : 0);
}
