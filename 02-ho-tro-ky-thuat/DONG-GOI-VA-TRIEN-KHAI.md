---
title: Đóng gói và triển khai
doc_id: VC-S04
audience: Technical Supporter (tài liệu nội bộ, không gửi cho user)
author: Thuan
version: 1.0
created: 2026-11-05
updated: 2026-11-05
status: Ban hành
language: vi
related: [VC-U01 bước 6, VC-S03, VC-K01 skill deploy-coolify]
---

# ĐÓNG GÓI VÀ TRIỂN KHAI

> **Mục đích:** chuẩn hoá công nghệ, môi trường và quy trình đưa sản phẩm vibecode từ Local lên Production. Phần user cần biết (checklist tự kiểm tra, bốn quy tắc Local/Production) nằm ở VC-U01 bước 6; tài liệu này là phần kỹ thuật bổ sung.

## 1. Công nghệ chuẩn theo loại hình

| Loại hình | Công nghệ | Cách đưa ra dùng | Ghi chú |
|---|---|---|---|
| **Web, PWA** (mặc định) | Next.js, Node.js, PostgreSQL, Prisma. Xác thực theo VC-S03 (Fado SSO, Clerk hoặc Better Auth). RustFS khi có lưu tệp | Internal: Coolify bằng skill `deploy-coolify`. Cá nhân: Vercel | Dựng khung bằng skill `init-web` |
| Phần mềm desktop | Electron hoặc công nghệ desktop khác | Gói cài đặt gửi người dùng | Chỉ khi bắt buộc: cần đóng gói, cập nhật, thử trên từng hệ điều hành |
| App di động | React Native hoặc Flutter | App Store, Google Play | Cần tài khoản cửa hàng, thiết bị thử, thời gian chờ duyệt. Luôn cân nhắc PWA trước |
| Tool | Script Node.js hoặc Python | Chạy trên máy, hoặc đặt lịch chạy tự động | Thường không cần giao diện |
| Skill | Thư mục có file `SKILL.md` | Dùng trực tiếp trong công cụ AI hỗ trợ skill (Claude Code…) | Không cần deploy |

## 2. Hai môi trường

| Tiêu chí | Local | Production |
|---|---|---|
| Địa chỉ | `http://localhost:3000` | Tên miền thật, ví dụ `kho.tencongty.com` |
| Người truy cập | Chỉ người build, trên máy đang làm | Người dùng thật, theo phân quyền |
| Mục đích | Làm, thử, sửa | Vận hành thật |
| Cơ sở dữ liệu | Supabase hoặc Neon, dữ liệu thử | PostgreSQL riêng trên Coolify, dữ liệu thật |
| Hình ảnh, tệp | Kho lưu trữ dùng lúc phát triển | RustFS triển khai trên Coolify |
| Khi sửa mã | Thấy kết quả ngay | Chỉ thay đổi sau khi deploy lại |

Hai cơ sở dữ liệu nằm ở hai nơi khác nhau và **không tự đồng bộ** theo bất kỳ chiều nào.

## 3. Quyền deploy

| Đối tượng | Tự deploy | Cách thực hiện |
|---|---|---|
| User internal | Có | Skill `deploy-coolify`, theo mục 6 |
| User external | Không | Chỉ user internal được tự deploy. User external liên hệ [điền: đầu mối phụ trách triển khai] |

## 4. Cơ sở dữ liệu: từ Supabase hoặc Neon sang PostgreSQL trên Coolify

Production luôn dùng PostgreSQL riêng trên Coolify, không dùng Supabase hay Neon.

1. **Chỉ chuyển dữ liệu cần dùng thật.** Không chuyển dữ liệu thử. Không chuyển bảng tài khoản và phân quyền (VC-S03 mục 3.5).
2. **Xuất bằng `pg_dump`** từ Supabase hoặc Neon, nạp vào PostgreSQL trên Coolify. Ưu tiên PostgreSQL ở cả hai đầu để chuyển đổi trọn vẹn.
3. **Chạy migration ở Production.** Thiếu bước này, trang sẽ thiếu bảng và lỗi khi người dùng thật thao tác.
4. **Đặt lại chuỗi kết nối** của Production trỏ vào PostgreSQL trên Coolify, không giữ địa chỉ Supabase hay Neon.
5. **Đối soát:** so sánh số bản ghi các bảng chính ở hai bên, mở thử trang Production.

## 5. Lưu trữ hình ảnh và tệp (RustFS)

Xác định ngay từ đầu dự án sản phẩm có cho tải lên hình ảnh, tài liệu, chứng từ hay không, vì quyết định này ảnh hưởng tới cách xây và cách deploy.

- **Có lưu tệp:** dùng skill tích hợp kho tệp chuẩn S3 ngay từ lúc làm. Tệp nằm trong RustFS; cơ sở dữ liệu chỉ giữ thông tin tham chiếu.
- **Không lưu tệp:** ghi rõ trong `SPEC.md` "sản phẩm không lưu hình ảnh và tệp" để AI không tự thêm.
- **Cấm** lưu thẳng hình ảnh, tài liệu vào cơ sở dữ liệu: dữ liệu phình to, chạy chậm, khó chuyển sang Production.

Khi deploy, bước đọc mã nguồn phải xác định tình huống:

| Tình huống phát hiện | Xử lý |
|---|---|
| Dự án dùng RustFS hoặc lưu trữ tệp đúng cách | Đưa RustFS vào hạ tầng Coolify cùng lúc deploy, cấu hình kết nối cho Production |
| Có hình ảnh, tệp nhưng lưu thẳng vào cơ sở dữ liệu | Dừng deploy, thông báo user sửa sang RustFS trước khi phát hành |
| Không có hình ảnh, tệp | Không cần RustFS |

## 6. Quy trình deploy bằng skill deploy-coolify

User yêu cầu AI: "Dùng skill deploy-coolify để đưa dự án này lên Production" (prompt P-11). Skill tự đọc mã nguồn, suy ra cấu hình và chỉ hỏi phần còn thiếu.

| # | Bước | Ai làm | Supporter lưu ý |
|---|---|---|---|
| 1 | Gọi skill `deploy-coolify` | User | — |
| 2 | Cung cấp nơi lưu mã nguồn, tên miền, API Token Coolify | User | Token do Admin/IT cấp theo dự án, quyền tối thiểu; thu hồi khi kết thúc hoặc nghi lộ |
| 3 | Đưa mã nguồn lên kho, cấp quyền đọc cho kho riêng tư (deploy key) | User và AI (skill `publish-to-git`) | Kiểm tra `.env` không nằm trong kho |
| 4 | Xác nhận tóm tắt: tạo PostgreSQL riêng, đặt biến môi trường, đưa RustFS vào (nếu có), chạy migration, gắn tên miền | User xác nhận, AI thực hiện | Tên miền đang được ứng dụng khác dùng: AI phải hỏi lại, không ghi đè |
| 5 | Chờ triển khai, thường vài phút | AI theo dõi | Lỗi quen thuộc AI tự đọc nhật ký và sửa; chưa được thì báo rõ đang vướng ở đâu |
| 6 | Mở địa chỉ thật, kiểm tra chức năng chính | User | Đối chiếu checklist mục 7 |

## 7. Checklist go-live kỹ thuật

Bổ sung cho checklist tự kiểm tra của user (VC-U01 bước 6):

- [ ] Migration đã chạy thành công ở Production.
- [ ] Chuỗi kết nối cơ sở dữ liệu trỏ vào PostgreSQL trên Coolify.
- [ ] Biến môi trường đầy đủ, không còn giá trị của môi trường thử; `.env` không có trong kho mã.
- [ ] RustFS đã cấu hình và thử tải lên, tải xuống (nếu có lưu tệp).
- [ ] Hướng 1: callback SSO đã đăng ký cho tên miền thật; danh sách quản trị viên đầu tiên do đội triển khai đặt; bảng tài khoản không mang từ môi trường thử.
- [ ] Hướng 2B: đã hoàn tất danh sách bắt buộc ở VC-S03 mục 5.
- [ ] Đã đối soát số bản ghi (nếu có chuyển dữ liệu).
- [ ] HTTPS hoạt động trên tên miền thật.
- [ ] Đã bật sao lưu định kỳ trên Coolify và đã thử khôi phục một lần.

## 8. Sau deploy và các lần cập nhật

- Người dùng thật chỉ nhập dữ liệu ở Production. Local chỉ để thử.
- **Chu trình cập nhật:** sửa và thử ở Local → deploy lại bằng `deploy-coolify` (skill đẩy thay đổi, chạy migration nếu có, triển khai lại) → kiểm tra Production.
- Giữ bản trước để quay về khi bản mới lỗi; migration có thay đổi phá vỡ dữ liệu cũ phải được Supporter duyệt trước.
- Ghi mỗi lần deploy vào nhật ký phiên của `BACKLOG.md`: ngày, thay đổi, commit.
- Theo dõi phản hồi người dùng trong tuần đầu sau mỗi lần phát hành lớn.

| Phiên bản | Ngày | Tác giả | Thay đổi |
|---|---|---|---|
| 1.0 | 2026-11-05 | Thuan | Bản ban hành đầu tiên |
