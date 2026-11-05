---
title: Bộ tài liệu Vibecoding — Bản đồ tài liệu
doc_id: VC-00
audience: Tất cả (User vibecode, Technical Supporter, AI)
author: Thuan
version: 1.0
created: 2026-11-05
updated: 2026-11-05
status: Ban hành
language: vi
---

# BỘ TÀI LIỆU VIBECODING

Bộ tài liệu giúp người làm nghiệp vụ tự xây dựng công cụ phần mềm bằng AI (ưu tiên **Web** và **PWA**), có đội hỗ trợ kỹ thuật đồng hành. Tài liệu viết theo lối hybrid: người đọc hiểu được, AI đọc và làm theo được.

## 1. Ai đọc file nào

| Thư mục | Đối tượng | Gửi cho User? | Nội dung |
|---|---|---|---|
| [01-huong-dan-nguoi-dung](01-huong-dan-nguoi-dung/) | User vibecode | **Có** | Hướng dẫn chính, thư viện prompt, từ điển thuật ngữ |
| [02-ho-tro-ky-thuat](02-ho-tro-ky-thuat/) | Technical Supporter | Không | Lấy yêu cầu, chuẩn hồ sơ dự án, dữ liệu và đăng nhập, đóng gói và triển khai |
| [03-mau-ho-so-du-an](03-mau-ho-so-du-an/) | AI, User, Supporter | **Có** (chép vào dự án) | Bộ mẫu thư mục `docs/` cho mỗi dự án |
| [04-skill](04-skill/) | User, Supporter | **Có** | Danh sách skill dùng trong quy trình |
| [05-tro-ly-ba](05-tro-ly-ba/) | Supporter, hệ thống AI | Không | System prompt của trợ lý AI Business Analyst (tạo BRD) |

## 2. Cấu trúc

```
vibecode/
├── README.md                                 VC-00  Bản đồ tài liệu (file này)
├── 01-huong-dan-nguoi-dung/
│   ├── HUONG-DAN-VIBECODING.md               VC-U01 Tài liệu chính cho User
│   ├── MAU-PROMPT.md                         VC-U02 Thư viện prompt P-00 đến P-16
│   └── TU-DIEN.md                            VC-U03 Từ điển thuật ngữ
├── 02-ho-tro-ky-thuat/
│   ├── LAY-YEU-CAU.md                        VC-S01 Quy trình lấy yêu cầu, nhận diện hệ thống, đánh giá khả thi
│   ├── BO-TAI-LIEU-DU-AN.md                  VC-S02 Chuẩn hồ sơ dự án, nhóm tài liệu A–G
│   ├── DU-LIEU-VA-DANG-NHAP.md               VC-S03 Ba hướng xác thực, phân quyền, dữ liệu
│   └── DONG-GOI-VA-TRIEN-KHAI.md             VC-S04 Công nghệ chuẩn, Local/Production, deploy
├── 03-mau-ho-so-du-an/
│   ├── README.md                             VC-T00 Cách dùng bộ mẫu
│   └── docs/
│       ├── AGENT.md                          VC-T01 Quy tắc làm việc cho AI
│       ├── GUIDE.md                          VC-T02 Thứ tự đọc hồ sơ
│       ├── SPEC.md                           VC-T03 Đặc tả nghiệp vụ
│       ├── DESIGN.md                         VC-T04 Thiết kế kỹ thuật và giao diện
│       ├── BACKLOG.md                        VC-T05 Theo dõi tiến độ
│       └── DECISIONS.md                      VC-T06 Nhật ký quyết định (dự án vừa trở lên)
├── 04-skill/
│   └── DANH-SACH-SKILL.md                    VC-K01 Danh mục skill
└── 05-tro-ly-ba/
    ├── README.md                             VC-B01 Cách vận hành trợ lý BA
    └── BRD-PROMPT.md                         VC-B02 System prompt (giữ nguyên bản v2)
```

## 3. Lộ trình đọc

**User vibecode:** `HUONG-DAN-VIBECODING.md` → dùng `MAU-PROMPT.md` khi làm → tra `TU-DIEN.md` khi gặp thuật ngữ lạ.

**Technical Supporter (nhận dự án mới):**
1. `LAY-YEU-CAU.md`: phân loại người được hỗ trợ, chọn cách lấy yêu cầu, đánh giá khả thi.
2. `BO-TAI-LIEU-DU-AN.md`: chọn mức hồ sơ theo quy mô.
3. `DU-LIEU-VA-DANG-NHAP.md`: chọn hướng xác thực.
4. `DONG-GOI-VA-TRIEN-KHAI.md`: chuẩn bị đưa lên Production.

**AI (trong một dự án):** đọc `docs/GUIDE.md` của dự án và làm theo thứ tự trong đó.

## 4. Quy ước chung

| Quy ước | Ý nghĩa |
|---|---|
| Khối metadata đầu file | `doc_id`, `author`, `version`, `created`, `updated`, `status`. Mọi file tài liệu đều có |
| Phiên bản `X.Y` | Tăng `Y` khi bổ sung, chỉnh sửa; tăng `X` khi đổi cấu trúc hoặc quy trình |
| `[điền: ...]` | Chỗ trống người dùng tài liệu cần điền |
| `[Giả định]` | Nội dung AI hoặc Supporter tự suy ra, chưa được chủ dự án xác nhận |
| `[Chưa xác nhận]` | Thông tin còn thiếu, cần hỏi lại |
| Mã `P-xx` | Mã prompt trong `MAU-PROMPT.md` |
| Mã `VC-xxx` | Mã tài liệu, dùng khi dẫn chiếu chéo |

## 5. Việc cần điền trước khi phát hành bộ tài liệu

- [ ] Kênh liên hệ hỗ trợ, giờ làm việc, cam kết phản hồi (`HUONG-DAN-VIBECODING.md` mục 10).
- [ ] Đầu mối phụ trách triển khai cho user external (`HUONG-DAN-VIBECODING.md` mục 4, `DONG-GOI-VA-TRIEN-KHAI.md` mục 3).
- [ ] Cách nhận từng skill (`DANH-SACH-SKILL.md`).
- [ ] Xác nhận Fado SSO trả về email đã xác thực và mã định danh ổn định (`DU-LIEU-VA-DANG-NHAP.md` mục 6).
- [ ] Giới hạn gói miễn phí hiện hành của Clerk, Neon, Vercel (`DU-LIEU-VA-DANG-NHAP.md` mục 6).
- [ ] Tệp `core.md` mà trợ lý BA tham chiếu (`05-tro-ly-ba/README.md` mục 4).

## 6. Lịch sử phiên bản

| Phiên bản | Ngày | Tác giả | Thay đổi |
|---|---|---|---|
| 1.0 | 2026-11-05 | Thuan | Tái cấu trúc từ bản nháp tổng hợp: tách theo đối tượng đọc, gộp nội dung trùng lặp, chuẩn hoá bộ mẫu hồ sơ dự án, tách prompt trợ lý BA, bổ sung danh mục skill |
