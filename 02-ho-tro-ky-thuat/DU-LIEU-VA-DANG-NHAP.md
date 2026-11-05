---
title: Dữ liệu và đăng nhập
doc_id: VC-S03
audience: Technical Supporter (tài liệu nội bộ, không gửi cho user)
author: Thuan
version: 1.0
created: 2026-11-05
updated: 2026-11-05
status: Ban hành — mục 6 chờ xác nhận
language: vi
related: [VC-U01 mục 6, VC-U02 P-13 đến P-15, VC-S04]
---

# DỮ LIỆU VÀ ĐĂNG NHẬP

> **Mục đích:** chọn đúng hướng xác thực, phân quyền và nơi đặt dữ liệu theo đối tượng người dùng. User chỉ cần đọc VC-U01 mục 6 và dùng prompt P-13 đến P-15; tài liệu này là phần kỹ thuật phía sau.

## 1. Chọn hướng theo người dùng

| Người dùng | Hướng | Xác thực | Dữ liệu (thử → thật) | Chạy ở |
|---|---|---|---|---|
| Nhân viên công ty (một hay nhiều người) | **1. Nội bộ** | Fado SSO | Supabase/Neon → PostgreSQL trên Coolify | Coolify |
| Chỉ một mình user | **2A. Cá nhân** | Clerk | Neon | Vercel |
| Khách hàng hoặc doanh nghiệp bên ngoài | **2B. Nhiều tổ chức** | Better Auth (mặc định) | Supabase/Neon → PostgreSQL Coolify hoặc dịch vụ quản lý sẵn | Coolify hoặc dịch vụ quản lý sẵn |

## 2. Nguyên tắc chung

1. **Giai đoạn làm thử:** dùng Supabase hoặc Neon, không tự host. Chỉ dùng dữ liệu mẫu.
2. **Phân quyền nằm trong cơ sở dữ liệu của ứng dụng,** không phụ thuộc nơi xác thực. Nơi xác thực chỉ trả lời "bạn là ai".
3. **Không tự viết hệ thống đăng nhập từ đầu.**
4. **Không đưa mật khẩu, khoá bí mật vào mã nguồn.** Đặt trong biến môi trường.
5. **Kiểm tra quyền ở phía máy chủ** cho mọi trang và mọi API: người chưa được phép không truy cập được dữ liệu kể cả khi biết đường dẫn trực tiếp.

## 3. Hướng 1 — Nội bộ công ty (Fado SSO)

Fado SSO chỉ xác thực; quyền vào hệ thống do ứng dụng tự quản bằng cơ chế duyệt tài khoản. Cách làm giống nhau dù có một hay nhiều người dùng.

### 3.1 Bài toán quản trị viên đầu tiên

Người build cũng đăng nhập qua SSO như mọi người, nên lần đầu họ ở trạng thái "Chờ duyệt" và không ai duyệt được họ. **Lối ra:** người build khai báo chủ ứng dụng, đội quản lý Coolify/SSO xác nhận quản trị viên đầu tiên lúc triển khai. Người build không tự duyệt mình.

### 3.2 Giai đoạn làm thử (Supabase hoặc Neon)

- Người build khai báo email của mình là **quản trị viên thử** trong cấu hình môi trường làm thử.
- Nhờ đó tự thử được toàn bộ luồng: người mới chờ duyệt, duyệt, từ chối, khoá.
- Quyền này chỉ có hiệu lực trong cơ sở dữ liệu làm thử.

### 3.3 Giai đoạn triển khai (Coolify)

1. Người build ghi vào yêu cầu bàn giao: "Chủ ứng dụng là email abc@congty.com".
2. Đội quản lý Coolify/SSO xác nhận đúng người, rồi đặt email đó vào cấu hình môi trường của bản thật (danh sách quản trị viên đầu tiên).
3. Khi chủ ứng dụng đăng nhập SSO lần đầu, hệ thống đối chiếu email đã được SSO xác thực với danh sách này và tự duyệt làm quản trị viên.
4. Từ đó quản trị viên duyệt người khác ngay trong ứng dụng. Người mới đăng nhập ở trạng thái "Chờ duyệt" và không thấy dữ liệu nào.

Không có đường nào để người build tự nâng quyền: danh sách quản trị viên đầu tiên chỉ đội triển khai sửa được, và ứng dụng không có chức năng tự cấp quyền admin ngoài danh sách đó.

### 3.4 Quy tắc bắt buộc

- Luôn có **ít nhất 2 quản trị viên**; không cho khoá hay gỡ quản trị viên cuối cùng.
- Mỗi tài khoản lưu: email, họ tên, mã định danh từ SSO, trạng thái (Chờ duyệt / Đã duyệt / Từ chối / Tạm khoá), vai trò, người duyệt, ngày duyệt.
- Nhân viên nghỉ việc: khoá ở cả SSO và trong ứng dụng.
- Người chưa được duyệt không truy cập được dữ liệu, kể cả khi biết đường dẫn trực tiếp.

### 3.5 Khi chuyển dữ liệu sang Production

- **Rà lại bảng tài khoản và phân quyền trước khi mở.** Nếu bản dump mang theo bảng này, quyền quản trị thử sẽ đi theo sang bản thật mà không qua xác nhận của đội triển khai.
- Chỉ mang dữ liệu nghiệp vụ; tài khoản tạo lại trên bản thật theo mục 3.3.
- Đăng ký địa chỉ quay lại (callback) của SSO cho tên miền thật.
- Quy trình chuyển dữ liệu chung: VC-S04 mục 4.

## 4. Hướng 2A — Cá nhân (chỉ một mình user)

Bộ ba **Clerk + Neon + Vercel** thường chạy được trên gói miễn phí, không cần thuê máy chủ hay cơ sở dữ liệu riêng.

- **Đăng nhập:** Clerk, ví dụ đăng nhập bằng Google. Không làm tính năng quản lý nhiều người.
- **Chỉ đúng người:** ứng dụng luôn kiểm tra email đăng nhập khớp với email chủ sở hữu (đặt trong biến môi trường) rồi mới trả dữ liệu. Nếu gói Clerk cho phép, tắt đăng ký công khai để thêm một lớp bảo vệ.
- **Dữ liệu:** Neon. **Chạy ứng dụng:** Vercel.
- Không có bài toán duyệt quản trị viên.
- **Lưu ý:** gói miễn phí của Vercel thường dành cho mục đích cá nhân, phi thương mại. Sản phẩm có thu tiền hoặc phục vụ khách thì phải xem lại gói. Mở cho nhiều người: chuyển sang Hướng 2B.

## 5. Hướng 2B — Nhiều người dùng, nhiều tổ chức

Khác hẳn các hướng trên ở hai điểm: người dùng tự đăng ký, và mỗi tổ chức chỉ được thấy dữ liệu của chính mình.

| Lựa chọn | Khi dùng | Lưu ý |
|---|---|---|
| **Better Auth** (mặc định) | Thư viện đăng nhập nằm trong cơ sở dữ liệu của ứng dụng, có khái niệm tổ chức | Người đăng ký đầu tiên của mỗi công ty là quản trị viên công ty đó và mời được nhân viên |
| Clerk | Cần nhanh, dùng tính năng Organizations | Tính phí theo người dùng, khó rút dữ liệu tài khoản ra khi đổi nhà cung cấp |
| WorkOS | Khách hàng đòi SSO/SAML riêng của họ | Chi phí và độ phức tạp cao hơn |

**Bắt buộc trước khi mở cho khách thật:**

- [ ] Email xác minh tài khoản và email quên mật khẩu.
- [ ] Giới hạn số lần đăng nhập sai.
- [ ] Xác thực hai lớp cho tài khoản quản trị.
- [ ] Điều khoản sử dụng và chính sách quyền riêng tư; đối chiếu Nghị định 13/2023/NĐ-CP với bộ phận pháp chế nếu thu thập dữ liệu cá nhân.
- [ ] Kiểm tra bằng hai tổ chức thử: người của tổ chức này không thấy dữ liệu của tổ chức kia.
- [ ] Đã bật sao lưu và đã thử khôi phục.

**Điểm dừng:** với trường hợp doanh nghiệp, AI tóm tắt yêu cầu và đề nghị người có chuyên môn rà soát bảo mật và nơi đặt dữ liệu trước khi mở cho khách thật (prompt P-15).

## 6. Cần xác nhận trước khi đưa vào quy trình chính thức

| # | Nội dung | Ảnh hưởng | Người xác nhận |
|---|---|---|---|
| 1 | Fado SSO có trả về email đã xác thực và mã định danh ổn định không | Cơ chế tự duyệt theo danh sách ở mục 3.3 phụ thuộc vào điều này. Nếu SSO có sẵn nhóm hoặc vai trò, có thể dùng trực tiếp thay cho danh sách trong biến môi trường | [điền: đội quản lý SSO] |
| 2 | Giới hạn gói miễn phí hiện hành của Clerk, Neon, Vercel | Các gói thay đổi thường xuyên, chưa được tra cứu. Chưa ghi con số cụ thể vào tài liệu | [điền: người phụ trách] |

| Phiên bản | Ngày | Tác giả | Thay đổi |
|---|---|---|---|
| 1.0 | 2026-11-05 | Thuan | Bản ban hành đầu tiên, gộp từ tài liệu "Triển khai dữ liệu và đăng nhập" |
