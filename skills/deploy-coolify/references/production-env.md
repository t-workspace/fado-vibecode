# Production Environment — biến, SSO, lưu tệp, dữ liệu

Nguyên tắc: **bản thật không dùng lại giá trị nào của bản thử** trừ khi người dùng xác nhận nó giống hệt (FDVC-D05 §3.5, FDVC-D06 §4, §7). `.env` ở máy chỉ để biết *tên* biến, không để lấy giá trị.

## 1. Nguồn của từng biến (dự án `init-project`)

| Biến | Giá trị ở Production | Ai cung cấp | Cách ghi vào `prod.env` |
|---|---|---|---|
| `DATABASE_URL` | Địa chỉ **nội bộ** của PostgreSQL vừa tạo trên Coolify | Coolify | `coolify.mjs db-url <db_uuid> --out` |
| `OIDC_ISSUER` | `https://sso.fadoai.com/oidc` (giống bản thử, trừ khi TS nói khác) | Mặc định | `printf` |
| `OIDC_CLIENT_ID` | Client **bản thật** đăng ký cho tên miền này, không phải `test-fado` | IT / Fado SSO admin (§2) | Người dùng dán vào file, hoặc bạn ghi từ chat |
| `OIDC_CLIENT_SECRET` | Secret của client bản thật | IT / Fado SSO admin (§2) | Như trên; không nhắc lại giá trị |
| `OIDC_REDIRECT_URI` | `https://<tên-miền>/api/auth/callback` | Suy từ tên miền | `printf` |
| `OIDC_POST_LOGOUT_REDIRECT_URI` | `https://<tên-miền>` | Suy từ tên miền | `printf` |
| `SESSION_SECRET` | Chuỗi ngẫu nhiên **mới** ≥ 32 byte | Bạn sinh | `coolify.mjs secret SESSION_SECRET --out` |
| `ADMIN_EMAILS` | Email công ty của (những) người quản trị đầu tiên, phân cách dấu phẩy | Người dùng xác nhận; "do đội deploy đặt" (FDVC-D06 §7) | `printf` |
| `S3_*` / `RUSTFS_*` (tên theo dự án) | Endpoint, bucket, access key của RustFS bản thật | TS / IT (§3) | Người dùng dán hoặc bạn ghi từ chat |
| Khoá tích hợp (MISA, ngân hàng, email…) | Khoá **bản thật**, thường khác khoá thử | Người phụ trách hệ thống đó | Hỏi riêng từng khoá |
| `NODE_ENV`, `PORT`, `HOSTNAME` | Dockerfile đã đặt | — | Không đặt |
| `SKIP_ENV_VALIDATION` | Không đặt ở runtime | — | Không đặt |

Biến có trong `lib/env.ts` mà không có trong bảng: hỏi người dùng ý nghĩa và giá trị bản thật. Biến có trong `.env` mà code không dùng: bỏ.

Biến có giá trị mặc định trong `lib/env.ts` (ví dụ `ADMIN_EMAILS` default `""`) vẫn phải đặt rõ ở Production; mặc định rỗng nghĩa là không ai quản trị được.

## 2. Fado SSO cho bản thật

Bản thử dùng client `test-fado` (public, chỉ cho `localhost`). Bản thật cần **confidential client** riêng, đăng ký trên Fado SSO admin. Tên miền phải chốt trước, vì địa chỉ callback phải khớp từng ký tự.

Câu nhắn mẫu cho người dùng gửi IT / người quản trị Fado SSO:

> Nhờ anh/chị đăng ký giúp em một ứng dụng trên Fado SSO cho bản thật:
> - Tên ứng dụng: `<Tên sản phẩm>` (`<tên-dự-án>`)
> - Loại: confidential client
> - Redirect URI: `https://<tên-miền>/api/auth/callback`
> - Post-logout redirect URI: `https://<tên-miền>`
> - Scope: `openid profile email roles offline_access`
>
> Rồi gửi lại em Client ID và Client Secret qua kênh riêng (không gửi trong nhóm chat chung).

Đổi tên miền sau này → phải đăng ký lại hai địa chỉ trên, rồi cập nhật `OIDC_REDIRECT_URI`, `OIDC_POST_LOGOUT_REDIRECT_URI`.

Chưa có client bản thật khi mọi thứ khác đã xong: có thể triển khai để kiểm tra `/api/health`, nhưng **không** báo người dùng là đã go-live và không đặt `test-fado` thay thế.

## 3. Lưu tệp (RustFS)

Chỉ khi Bước 1 thấy dự án lưu tệp đúng chuẩn (S3 SDK, database chỉ giữ metadata và object key). Tệp lưu thẳng trong database → dừng từ Bước 1.

| Cách | Khi nào | Việc của bạn |
|---|---|---|
| RustFS dùng chung của công ty | Mặc định nếu TS xác nhận có | Nhờ TS / IT tạo bucket `<tên-dự-án>` và một access key chỉ có quyền trên bucket đó; ghi endpoint, bucket, key vào `prod.env` theo đúng tên biến dự án dùng |
| RustFS riêng trên Coolify | TS đồng ý, chưa có RustFS chung | Đưa vào kế hoạch Bước 3; tạo bằng dịch vụ có sẵn của Coolify (`api GET services` / giao diện) cùng dự án và môi trường; bucket và key riêng; không mở giao diện quản trị ra ngoài |

Sau khi triển khai: thử tải lên một tệp nhỏ rồi tải xuống trên bản thật (§5). Đường dẫn tệp trả về cho trình duyệt phải đi qua ứng dụng hoặc presigned URL, không lộ access key.

## 4. Mang dữ liệu từ bản thử sang (chỉ khi cần)

Mặc định **không**: dữ liệu ở Supabase là dữ liệu thử. Chỉ làm khi người dùng xác nhận đã nhập dữ liệu thật cần giữ, và có TS tham gia (FDVC-D06 §4).

1. Liệt kê bảng nghiệp vụ cần mang theo. **Không mang:** bảng người dùng, vai trò, phiên đăng nhập (`User`, `Session`…), `_prisma_migrations`, bảng log.
2. Triển khai lần đầu xong (migration đã tạo bảng trống) mới chép dữ liệu.
3. Xuất từ Supabase: `pg_dump --data-only --table=<bảng> ...` (chỉ các bảng ở bước 1).
4. Nạp vào database trên Coolify: TS làm, vì cần mở truy cập tạm thời vào database hoặc chạy từ máy chủ. Bạn chuẩn bị danh sách bảng và lệnh, không tự mở cổng database.
5. Đối chiếu số dòng từng bảng hai bên; ghi kết quả vào `DEPLOYMENT.md`.
6. Dữ liệu có tham chiếu tới người dùng (`ownerId`…): người dùng bản thật có id mới sau khi đăng nhập SSO lần đầu → cần TS ánh xạ lại theo email. Nói rõ điều này với người dùng trước khi đồng ý mang dữ liệu.

## 5. Bước tự thử trên bản thật (Bước 9)

Đưa người dùng danh sách ngắn, theo vai trò trong `SYSTEM_DESIGN.md` §3.2 (hoặc BRD 2.1.1):

1. Mở `https://<tên-miền>` → thấy trang đăng nhập công ty, ổ khoá HTTPS trên thanh địa chỉ.
2. Người trong `ADMIN_EMAILS` đăng nhập → vào được trang quản trị người dùng.
3. Một đồng nghiệp khác đăng nhập lần đầu → ở trạng thái chờ duyệt, không thấy dữ liệu. Người quản trị duyệt và gán vai trò → người đó thấy đúng phần của vai trò mình.
4. Tạo một bản ghi thật nhỏ (ví dụ một đơn), tải lại trang vẫn còn.
5. Có lưu tệp: tải lên một tệp, mở lại được.
6. Đăng xuất → về trang chủ, vào lại phải đăng nhập.

Mục nào không đạt: ghi lại, đối chiếu bảng lỗi `coolify-api.md` §9, sửa, triển khai lại. Không xoá bản ghi thử ở bước 4 nếu người dùng muốn giữ làm dữ liệu thật.
