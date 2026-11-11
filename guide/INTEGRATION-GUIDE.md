---
title: Integration Guide — Fado SSO, RustFS, Third-party
doc_id: FDVC-G04
audience: User vibecode, Technical Supporter
author: Thuan
version: 1.2
created: 2026-11-09
updated: 2026-11-09
status: Draft
language: vi
related: [FDVC-G03 PROJECT-INIT, FDVC-D05 AUTH-AND-DATA, FDVC-D06 BUILD-AND-DEPLOYMENT, FDVC-R01 PROMPT-LIBRARY]
---

# INTEGRATION GUIDE

> **Dùng khi:** dự án cần đăng nhập bằng tài khoản công ty (Fado SSO), lưu hình ảnh / tệp (RustFS), hoặc kết nối hệ thống bên ngoài (MISA, cổng thanh toán, API khác).
>
> **Điều kiện:** dự án đã khởi tạo xong theo [PROJECT-INIT.md](PROJECT-INIT.md).
>
> **Vai trò:** bạn chuẩn bị thông tin và tài khoản, giao việc cho AI, kiểm tra kết quả. AI viết mã. Technical Supporter cấp thông tin bí mật và rà soát trước khi lên bản thật.

## 0. Overview & Ground Rules

| Tích hợp | Khi nào cần | Bạn chuẩn bị | Ai cấp | Mức |
|---|---|---|---|---|
| **Fado SSO** | Nhân viên công ty đăng nhập | Email admin đầu tiên; đăng ký mã ứng dụng khi lên bản thật | Supporter / IT | 🟢 |
| **RustFS** | Có upload ảnh, chứng từ, tài liệu | Loại tệp, dung lượng tối đa, ai được xem | Supporter | 🟢–🟡 |
| **MISA** | Đẩy chứng từ, hoá đơn sang kế toán | Tài khoản MISA, mã kết nối API, bảng đối chiếu dữ liệu | Kế toán trưởng / IT | 🔴 |
| **Thanh toán online** | Nhân viên tạo yêu cầu thanh toán / mã QR gửi khách, hệ thống tự ghi nhận đã thu | Hợp đồng với cổng thanh toán, mã merchant, tài khoản thử (sandbox) | Kế toán / Supporter | 🔴 |
| **API khác** | Lấy / gửi dữ liệu với hệ thống khác | Tài liệu API, tài khoản thử, người liên hệ bên kia | Chủ hệ thống đó | 🟡–🔴 |

🟢 tự làm theo tài liệu · 🟡 làm cùng Supporter rà soát · 🔴 Supporter thiết kế cùng từ đầu, không tự đưa lên bản thật.

**Bảy nguyên tắc chung cho mọi tích hợp**

1. **Bí mật chỉ nằm trong `.env`.** Mã ứng dụng, khoá API, mật khẩu không ghi vào code, `docs/` hay tin nhắn. Mỗi biến mới thêm tên (không có giá trị) vào `.env.example`.
2. **Chỉ gọi từ server.** Không thêm tiền tố `NEXT_PUBLIC_` cho biến bí mật; trình duyệt không bao giờ được thấy khoá.
3. **Làm với môi trường thử (sandbox / test) trước,** chỉ chuyển sang thông tin thật khi Supporter đồng ý.
4. **Không tin dữ liệu từ bên ngoài:** kiểm tra chữ ký, kiểm tra số tiền, kiểm tra định dạng trước khi lưu.
5. **Gọi lặp không gây hại (idempotent):** cùng một thông báo gửi tới hai lần thì chỉ xử lý một lần.
6. **Có nhật ký:** ghi lại mỗi lần gửi / nhận (thời điểm, mã giao dịch, kết quả), không ghi khoá bí mật hay thông tin cá nhân.
7. **Ghi vào hồ sơ:** mỗi tích hợp có một dòng ở `docs/SYSTEM_DESIGN.md` §2.8 Module Integration (phiếu đầy đủ ở mục 3.4 dán ngay dưới bảng) và một ADR ở §8.

---

## 1. Fado SSO

Đăng nhập bằng tài khoản công ty. Fado SSO chỉ **xác nhận bạn là ai**; **bạn được làm gì** (vai trò, phạm vi dữ liệu) do ứng dụng tự quản.

### 1.1 Cách hoạt động

```
Người dùng mở trang ─► proxy.ts thấy chưa đăng nhập ─► /api/auth/login
   ─► chuyển sang sso.fadoai.com, nhập tài khoản công ty
   ─► quay về /api/auth/callback ─► server kiểm tra, tạo phiên đăng nhập (cookie)
   ─► vào trang ban đầu, server kiểm tra vai trò trước khi trả dữ liệu
```

Chuẩn kỹ thuật: OpenID Connect, Authorization Code + PKCE, server Next.js giữ token trong cookie httpOnly (trình duyệt không thấy token). Tài liệu gốc: https://sso.fadoai.com/sdk/docs — thử luồng đăng nhập: https://sso.fadoai.com/sdk/demo.

### 1.2 Chuẩn bị

| Môi trường | Cần gì | Lấy ở đâu |
|---|---|---|
| **Local** (chạy thử) | Test client dùng chung `test-fado`, đã đăng ký sẵn địa chỉ `http://localhost:3000/api/auth/callback` | Xin **secret** của test client từ Technical Supporter |
| **Production** (bản thật) | Một client riêng cho ứng dụng (loại confidential), đăng ký đúng địa chỉ `https://<tên-miền>/api/auth/callback` | Bạn hoặc IT đăng ký trên Fado SSO admin, gửi lại `client_id` và `client_secret` cho người triển khai |

### 1.3 Biến môi trường (`.env`)

```env
OIDC_ISSUER="https://sso.fadoai.com/oidc"
OIDC_CLIENT_ID="test-fado"
OIDC_CLIENT_SECRET="<secret do Supporter cấp>"
OIDC_REDIRECT_URI="http://localhost:3000/api/auth/callback"
OIDC_POST_LOGOUT_REDIRECT_URI="http://localhost:3000"
SESSION_SECRET="<chuỗi ngẫu nhiên, AI tự sinh>"
ADMIN_EMAILS="<email của bạn>"
```

`ADMIN_EMAILS` là danh sách admin đầu tiên. Ở bản thật, **đội triển khai** đặt biến này sau khi xác minh đúng người; bạn không tự đặt.

### 1.4 Giao việc cho AI

> *"Tích hợp đăng nhập Fado SSO cho dự án nội bộ theo chuẩn skill init-project: luồng OIDC có PKCE ở `app/api/auth/` (login, callback, logout), session cookie httpOnly, `proxy.ts` chặn trang khi chưa đăng nhập, hàm `requireUser()` và `requireRole()` kiểm tra ở server. Vai trò lấy theo `docs/SYSTEM_DESIGN.md` §3. Email trong ADMIN_EMAILS là ADMIN, người mới mặc định [vai trò thấp nhất]. Tạo dữ liệu thử mỗi vai trò một tài khoản."*

Các file AI sẽ tạo: `app/api/auth/login|callback|logout/route.ts`, `lib/auth.ts`, `proxy.ts`, trang `/forbidden`, bảng `User` có `ssoSub`, `role`, `status`.

### 1.5 Kiểm tra

- [ ] Mở `http://localhost:3000` → tự chuyển sang trang đăng nhập Fado SSO.
- [ ] Đăng nhập xong quay về đúng trang đang mở dở.
- [ ] Email trong `ADMIN_EMAILS` vào được trang quản trị; tài khoản thường thì không (thấy trang `/forbidden`).
- [ ] Nhân viên chỉ thấy dữ liệu trong phạm vi của mình (thử bằng **hai tài khoản khác vai trò**).
- [ ] Đăng xuất → mở lại trang → phải đăng nhập lại.

### 1.6 Lỗi thường gặp

| Lỗi | Nguyên nhân | Cách xử lý |
|---|---|---|
| `redirect_uri_mismatch` | Địa chỉ callback không khớp **chính xác** địa chỉ đã đăng ký | So từng ký tự: `http`/`https`, cổng, dấu `/` cuối |
| `invalid_client` | Sai `client_id` / `client_secret` | Xin lại secret, kiểm tra `.env` |
| `invalid_grant` | Mã đăng nhập hết hạn (60 giây) hoặc đã dùng | Đăng nhập lại từ đầu |
| `state_mismatch` | Trình duyệt chặn cookie hoặc đổi trình duyệt giữa chừng | Bật cookie, thử lại trên một trình duyệt |
| Đăng nhập xong vẫn bị đẩy ra | Tài khoản bị tạm khoá trong ứng dụng, hoặc thiếu `SESSION_SECRET` | Kiểm tra trạng thái user, biến `.env` |

---

## 2. RustFS — lưu hình ảnh và tệp

RustFS là kho lưu tệp của công ty, tương thích chuẩn **S3** (giống Amazon S3, MinIO). Tệp nằm trong RustFS; **cơ sở dữ liệu chỉ lưu thông tin về tệp** (tên, loại, dung lượng, mã tệp).

### 2.1 Khái niệm cần biết

| Thuật ngữ | Nghĩa |
|---|---|
| Bucket | "Ngăn tủ" chứa tệp, thường một bucket cho một dự án |
| Object key | Đường dẫn của tệp trong bucket, ví dụ `orders/2026/11/<mã>.pdf` |
| Presigned URL | Đường link tạm thời (vài phút) cho phép tải lên hoặc xem một tệp, không lộ khoá |
| Private bucket | Không ai xem được tệp nếu không có link tạm do server cấp (mặc định nên dùng) |

### 2.2 Chuẩn bị

- **Thông tin kết nối RustFS** cho Local: [điền: bucket RustFS dùng thử do Supporter cấp, hoặc cách Supporter chỉ định]. Bản thật do `deploy-coolify` tạo khi triển khai.
- **Quyết định nghiệp vụ** (đã chốt ở `docs/BRD.md` 4.2, thiết kế chi tiết ở `docs/SYSTEM_DESIGN.md`): loại tệp nào được phép (ảnh, PDF, Excel…), dung lượng tối đa mỗi tệp, ai được xem / tải / xoá, tệp có công khai không (ví dụ ảnh sản phẩm trên trang giới thiệu) hay riêng tư (chứng từ, hợp đồng).

### 2.3 Biến môi trường (`.env`)

```env
S3_ENDPOINT="https://<địa-chỉ-rustfs>"
S3_REGION="us-east-1"
S3_ACCESS_KEY="<access key>"
S3_SECRET_KEY="<secret key>"
S3_BUCKET="fanaro-erp"
S3_FORCE_PATH_STYLE="true"
```

Tên biến có thể khác một chút theo skill tích hợp; giữ đúng tên AI đã ghi trong `.env.example`.

### 2.4 Chọn cách tải tệp lên

| Cách | Dùng khi | Ưu / nhược |
|---|---|---|
| **Qua server** (proxy) | Tệp nhỏ (≤ 10 MB): ảnh đại diện, chứng từ | Đơn giản, kiểm soát chặt; server chịu tải truyền tệp |
| **Link tạm trực tiếp** (presigned URL) | Tệp lớn: video, bản vẽ, tệp nén | Nhanh, nhẹ cho server; cần xác nhận tệp sau khi tải lên |

Không chắc → chọn **qua server**.

### 2.5 Giao việc cho AI

> *"Dùng skill minio-storage-integration tích hợp RustFS (S3-compatible) để [mô tả: ví dụ đính kèm chứng từ PDF, ảnh vào đơn hàng]. Cho phép [loại tệp], tối đa [dung lượng] MB mỗi tệp. Bucket riêng tư, xem tệp qua link tạm do server cấp. Chỉ [vai trò] được tải lên và xoá. Lưu thông tin tệp vào bảng riêng có object key, tên gốc, loại, dung lượng, người tải lên. Xoá bản ghi thì xoá luôn tệp."*

(Tương đương mẫu **P-16** trong [PROMPT-LIBRARY](../references/PROMPT-LIBRARY.md).)

### 2.6 Kiểm tra

- [ ] Tải lên, xem, tải về, xoá đều chạy.
- [ ] Tệp sai loại hoặc quá dung lượng bị từ chối với thông báo dễ hiểu.
- [ ] Copy link xem tệp, mở ở trình duyệt khác sau khi hết hạn → không xem được.
- [ ] Người không có quyền không xem / xoá được tệp của người khác.
- [ ] Không có ảnh, tệp nào lưu thẳng vào cơ sở dữ liệu (trường hợp này **sẽ bị dừng khi triển khai**).
- [ ] Tên tệp tiếng Việt có dấu, có dấu cách vẫn tải lên và tải về đúng tên.

---

## 3. Third-party Integration

### 3.1 Các kiểu tích hợp

| Kiểu | Cách chạy | Ví dụ | Lưu ý |
|---|---|---|---|
| **Gọi API (REST)** | Ứng dụng của mình gọi sang hệ thống kia | Lấy tỷ giá, tra mã số thuế, đẩy đơn sang MISA | Có thời gian chờ (timeout), thử lại có giới hạn |
| **Webhook / IPN** | Hệ thống kia **gọi ngược** vào ứng dụng của mình khi có sự kiện | Cổng thanh toán báo "đã trả tiền" | Bắt buộc kiểm tra chữ ký; trả lời nhanh; xử lý trùng |
| **Đồng bộ theo lịch** | Chạy định kỳ (mỗi giờ, mỗi đêm) | Đồng bộ danh mục hàng hoá, khách hàng | Ghi mốc lần đồng bộ cuối; có báo cáo lỗi |
| **Chuyển hướng / nhúng** | Đưa người dùng sang trang của bên kia rồi quay về | Trang thanh toán, đăng nhập bên thứ ba | Không tin kết quả trên đường link quay về |
| **Nhập / xuất tệp** | Excel, CSV, XML theo mẫu | Xuất bảng lương, nhập tồn kho đầu kỳ | Kiểm tra từng dòng, báo dòng lỗi |

### 3.2 MISA (kế toán, hoá đơn điện tử)

Các nhu cầu thường gặp: đẩy chứng từ bán hàng / mua hàng sang **MISA AMIS Kế toán**; phát hành **hoá đơn điện tử** (MISA meInvoice); đồng bộ danh mục khách hàng, hàng hoá, kho.

Mức 🔴: liên quan sổ sách kế toán và hoá đơn có giá trị pháp lý. **Làm cùng Technical Supporter và kế toán trưởng từ đầu.**

**Chuẩn bị**

1. **Gói MISA công ty đang dùng** và việc gói đó có hỗ trợ kết nối API không (hỏi kế toán trưởng / MISA).
2. **Thông tin kết nối** do MISA cấp (mã ứng dụng, khoá, mã đơn vị…) — cho **môi trường thử** trước.
3. **Tài liệu API chính thức** của sản phẩm MISA đó (MISA cung cấp khi đăng ký kết nối).
4. **Bảng đối chiếu dữ liệu**, kế toán duyệt:

   | Trường trong ứng dụng | Trường trong MISA | Quy tắc |
   |---|---|---|
   | Mã khách hàng | Mã đối tượng | Phải tồn tại trong MISA trước |
   | Mã hàng | Mã vật tư hàng hoá | Trùng khớp tuyệt đối |
   | Thuế suất | Thuế suất GTGT | 0% / 5% / 8% / 10% / KCT |
   | … | … | … |

**Quy tắc khi làm**

- Mỗi chứng từ đẩy sang lưu **trạng thái đồng bộ** (chờ / thành công / lỗi + nội dung lỗi) và mã chứng từ phía MISA.
- Có nút **gửi lại** cho chứng từ lỗi; không gửi trùng chứng từ đã thành công.
- Hoá đơn điện tử: chỉ phát hành khi đã có người duyệt; sai sót xử lý theo nghiệp vụ điều chỉnh / thay thế, không xoá.
- Cuối ngày / cuối tháng **đối soát** số lượng và tổng tiền giữa ứng dụng và MISA.

### 3.3 Thanh toán online

Cổng thanh toán phổ biến ở Việt Nam: VNPay, MoMo, ZaloPay, PayOS (chuyển khoản VietQR). Mức 🔴: **không tự đưa lên bản thật**, Supporter phải rà soát.

**Phạm vi trong FDVC:** công cụ nội bộ để **nhân viên** tạo yêu cầu thanh toán hoặc mã QR gửi khách (qua tin nhắn, in trên phiếu), rồi tự ghi nhận khi khách đã trả và đối soát. Trang web cho **khách tự đăng nhập, tự đặt hàng, tự thanh toán** là sản phẩm có người dùng ngoài công ty: vẫn lập BRD (mẫu P-15), phần cho khách do đội phát triển làm chính, phần nội bộ đi kèm bạn vẫn tự làm được.

**Luồng chuẩn**

```
① Tạo đơn hàng, trạng thái "Chờ thanh toán", số tiền tính ở SERVER
② Server tạo yêu cầu thanh toán có chữ ký (mã đơn, số tiền, hạn thanh toán)
③ Gửi khách link thanh toán hoặc mã QR
④ Khách trả tiền
⑤ Cổng thanh toán gọi IPN/Webhook vào server ──► kiểm tra chữ ký, mã đơn, SỐ TIỀN
                                                 ──► cập nhật "Đã thanh toán" (chỉ một lần)
⑥ Màn hình đơn hàng (và trang kết quả nếu có) ──► chỉ HIỂN THỊ trạng thái đã lưu ở bước ⑤
```

> ⚠️ Lỗi nghiêm trọng hay gặp: đánh dấu "Đã thanh toán" dựa trên đường link quay về ở bước ⑥. Đường link này người dùng sửa được. **Chỉ tin kết quả ở bước ⑤ sau khi kiểm tra chữ ký.**

**Chuẩn bị:** hợp đồng / tài khoản merchant, thông tin kết nối **sandbox**, tài liệu tích hợp của cổng, địa chỉ IPN phải là địa chỉ công khai (bản thật: `https://<tên-miền>/api/payments/<cổng>/ipn`; khi chạy thử ở Local cần Supporter hỗ trợ cách nhận IPN).

**Biến môi trường (ví dụ):**

```env
PAYMENT_PROVIDER="vnpay"
PAYMENT_MERCHANT_CODE="<mã merchant sandbox>"
PAYMENT_SECRET_KEY="<khoá bí mật sandbox>"
PAYMENT_API_URL="<địa chỉ sandbox của cổng>"
PAYMENT_RETURN_URL="http://localhost:3000/payment/result"
```

**Kiểm tra trước khi phát hành**

- [ ] Thanh toán thành công, thất bại, khách huỷ, quá hạn: mỗi trường hợp đều đúng trạng thái.
- [ ] Gửi lại cùng một IPN hai lần → đơn chỉ cộng tiền một lần.
- [ ] Sửa số tiền hoặc chữ ký trong IPN → bị từ chối.
- [ ] Số tiền là số nguyên VND, khớp đúng số tiền đơn hàng.
- [ ] Có báo cáo đối soát giao dịch với cổng thanh toán; có quy trình hoàn tiền.

### 3.4 API khác — mở rộng

Với mọi hệ thống khác (vận chuyển, ngân hàng, Zalo OA, email/SMS, hệ thống nội bộ…), trước khi giao cho AI hãy điền **phiếu tích hợp** dưới đây và lưu vào `docs/SYSTEM_DESIGN.md` §2.8:

```markdown
### Integration: <Tên hệ thống>
- Mục đích nghiệp vụ: <lấy/gửi dữ liệu gì, để làm gì>
- Kiểu tích hợp: <Gọi API / Webhook / Đồng bộ theo lịch / Chuyển hướng / Nhập-xuất tệp>
- Tài liệu API: <link>
- Cách xác thực: <API key / OAuth2 / chữ ký HMAC / IP whitelist>
- Môi trường thử (sandbox): <có/không, địa chỉ>
- Giới hạn: <số lần gọi mỗi phút, dung lượng>
- Dữ liệu trao đổi: <các trường chính, bảng đối chiếu>
- Khi lỗi: <thử lại mấy lần, báo ai, hiển thị gì cho người dùng>
- Người liên hệ phía bên kia: <tên, kênh liên hệ>
- Biến môi trường: <tên các biến, không ghi giá trị>
```

**Giao việc cho AI:**

> *"Đọc phiếu tích hợp <tên> ở docs/SYSTEM_DESIGN.md §2.8. Chưa viết mã, đề xuất phương án tích hợp trước: các file sẽ tạo, biến môi trường cần thêm, cách xử lý lỗi và gọi trùng. Toàn bộ lời gọi ra ngoài đặt trong `lib/integrations/<tên>.ts`, chỉ chạy ở server, có timeout và ghi nhật ký."*

Đọc phương án, hỏi Supporter nếu có điểm chưa rõ, rồi mới cho AI làm.

---

## 4. Checklist trước khi lên Production

- [ ] Mọi biến bí mật nằm trong `.env`, có tên trong `.env.example`, **không** có trong git.
- [ ] Đã chuyển từ thông tin thử sang thông tin thật **do Supporter / đội triển khai đặt** trên Coolify.
- [ ] Fado SSO: đã đăng ký client riêng với địa chỉ callback của tên miền thật.
- [ ] RustFS: đã thử tải lên / tải về trên bản thật.
- [ ] Bên thứ ba: đã đăng ký địa chỉ IPN / webhook của tên miền thật; đã chạy thử một giao dịch nhỏ thật.
- [ ] Mỗi tích hợp có dòng ở `docs/SYSTEM_DESIGN.md` §2.8 và ADR ở §8.
- [ ] Tích hợp mức 🔴 đã được Technical Supporter rà soát và đồng ý.

---

**Tài liệu liên quan:** [Khởi tạo dự án](PROJECT-INIT.md) · [Cài đặt môi trường](SETUP-ENVIRONMENT.md) · [Thư viện prompt](../references/PROMPT-LIBRARY.md) · [Auth & Data (Supporter)](../documents/AUTH-AND-DATA.md) · [Build & Deployment (Supporter)](../documents/BUILD-AND-DEPLOYMENT.md)

| Phiên bản | Ngày | Tác giả | Thay đổi |
|---|---|---|---|
| 1.0 | 2026-11-09 | Thuan | Bản đầu tiên: Fado SSO, RustFS, MISA, thanh toán online, API mở rộng |
| 1.1 | 2026-11-09 | Thuan | Thanh toán: trang cho khách tự thanh toán vẫn lập BRD (P-15), đội phát triển làm phần cho khách |
| 1.2 | 2026-11-11 | Thuan | Phiếu tích hợp và quyết định ghi vào `SYSTEM_DESIGN.md` §2.8, §8 (thay DESIGN, DECISIONS) |
