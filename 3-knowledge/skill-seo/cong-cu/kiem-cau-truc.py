#!/usr/bin/env python3
"""Kiểm cấu trúc mọi agents/*/*/SKILL.md theo KHUON-SKILL.md.
Chạy:  python3 cong-cu/kiem-cau-truc.py   (in lỗi; mã thoát 1 nếu có lỗi)
"""
import os, re, sys, glob

D = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MUC = ["Khi nào dùng", "Đầu vào", "Cách làm", "Tiêu chuẩn đầu ra", "Đầu ra"]
loi = []

def kiem(p):
    s = open(p, encoding="utf-8").read()
    thu_muc = os.path.basename(os.path.dirname(p))
    rel = os.path.relpath(p, D)
    def L(x): loi.append(f"{rel}: {x}")
    m = re.match(r"---\n(.*?)\n---\n", s, re.S)
    if not m: return L("thiếu frontmatter")
    dong = [d for d in m.group(1).split("\n") if d.strip()]
    khoa = [d.split(":", 1)[0] for d in dong]
    if khoa != ["name", "description"]: L(f"frontmatter phải chỉ có name + description, đang có {khoa}")
    ten = dong[0].split(":", 1)[1].strip() if dong else ""
    if ten != thu_muc: L(f"name «{ten}» khác tên thư mục «{thu_muc}»")
    than = s[m.end():]
    if not re.search(r"^\*\*Agent MSC:\*\* .+ · \*\*Luồng:\*\* .+ · \*\*Người duyệt:\*\* .+ · \*\*Gốc:\*\* .+$", than, re.M):
        L("thiếu dòng thông tin Agent MSC · Luồng · Người duyệt · Gốc")
    for cam in ["Account", "SLA", "Lark", "D+"]:
        if cam in than: L(f"còn chữ «{cam}» của SEODO")
    if "CEO" in than.replace("chỗ ghi CEO", ""): L("còn chữ «CEO» ngoài dòng quy đổi")
    tk = re.search(r"^\*\*Tham khảo:\*\*(.*)$", than, re.M)
    if tk and len(re.findall(r"\]\(https?://", tk.group(1))) > 3: L("dòng Tham khảo quá 3 nguồn")
    h2 = re.findall(r"^## (.+?)\s*$", than, re.M)
    if h2 != MUC: L(f"mục cấp 2 phải đúng {MUC}, đang có {h2}")
    if "- [ ]" not in than: L("thiếu checklist - [ ]")
    dv = than.split("## Đầu vào",1)[-1].split("## Cách làm",1)[0]
    if "dừng" not in dv and "ai cấp" not in dv: L("mục Đầu vào thiếu câu chốt thiếu đầu vào (dừng / nêu thiếu gì, ai cấp)")
    if "Tự chấm từng dòng" not in than: L("thiếu câu chốt «Tự chấm từng dòng»")
    # Bản MSC: kiểm dòng Agent MSC, chữ còn sót của SEODO, đường dẫn tham chiếu.
    for dd in re.findall(r"\.\./\.\./\.\./([^\s`)»*]+?\.(?:md|csv|txt))", than):
        if "<" in dd: continue
        if not os.path.exists(os.path.join(D, dd)): L(f"đường dẫn không có thật: ../../../{dd}")

ds = sorted(glob.glob(os.path.join(D, "agents", "*", "*", "SKILL.md")))
for p in ds: kiem(p)
print(f"Đã kiểm {len(ds)} skill, {len(loi)} lỗi")
for x in loi: print(" -", x)
sys.exit(1 if loi else 0)
