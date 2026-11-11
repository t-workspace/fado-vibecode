# Auth: Fado SSO + RBAC (internal)

Fado SSO là OpenID Connect / OAuth 2.0 provider, dùng **Authorization Code + PKCE**. Tài liệu gốc: https://sso.fadoai.com/sdk/docs — thử tích hợp tại https://sso.fadoai.com/sdk/demo.

Với Next.js nội bộ, dùng mô hình **confidential client / BFF**: server Next.js chạy luồng OIDC, xác thực `id_token`, giữ token trong cookie httpOnly. Trình duyệt không bao giờ thấy token thô.

Khác với skill `init-web` cũ: không có `src/` (route nằm ở `app/api/auth/…`), và Next.js 16 dùng **`proxy.ts`** thay cho `middleware.ts` (tên cũ đã deprecated; hàm export tên `proxy`).

## 1. Endpoints (issuer = `https://sso.fadoai.com/oidc`)

| Chức năng | Method | Path |
|---|---|---|
| Discovery | GET | `/.well-known/openid-configuration` |
| JWKS | GET | `/jwks.json` |
| Authorization | GET | `/authorize` |
| Token | POST | `/token` |
| User info | GET | `/userinfo` |
| Logout | GET | `/session/end` |

Thời hạn: access/id token 15 phút, auth code 60 giây, refresh token 30 ngày (xoay vòng), session 12 giờ.

## 2. Client

**Chạy thử (Local):** dùng **test client dùng chung** của công ty, đã đăng ký sẵn redirect `http://localhost:3000/api/auth/callback`, nên user không phải đăng ký gì:

```
OIDC_CLIENT_ID="test-fado"
OIDC_CLIENT_SECRET="[điền: secret của test client — lấy từ Technical Supporter hoặc tài liệu Fado SSO nội bộ]"
```

Secret của test client **không ghi trong bộ tài liệu này** vì repo tài liệu có thể được chia sẻ ra ngoài. Nếu skill được phân phối nội bộ qua kênh riêng, Technical Supporter có thể điền giá trị thật vào dòng trên trước khi đóng gói. Thiếu secret: hỏi user một lần ("Bạn xin giúp mình mã đăng nhập thử từ anh/chị hỗ trợ kỹ thuật nhé"), trong lúc chờ vẫn làm tiếp các phần khác.

**Bản thật (Production):** user (hoặc IT) đăng ký một **confidential client** (`isPublic: false`) trên Fado SSO admin. Hướng dẫn họ bằng lời: *"Để dùng tài khoản công ty đăng nhập trên trang thật, trang cần được cấp một cặp mã. Bạn hoặc bộ phận IT đăng ký giúp với tên ứng dụng và địa chỉ `https://<tên-miền>/api/auth/callback`, rồi gửi lại hai chuỗi mã cho mình."* Redirect URI và post-logout URI phải khớp **chính xác**.

## 3. Cài đặt & biến môi trường

```bash
pnpm add jose
```

`.env`:

```
OIDC_ISSUER="https://sso.fadoai.com/oidc"
OIDC_CLIENT_ID="test-fado"
OIDC_CLIENT_SECRET="<test client secret>"
OIDC_REDIRECT_URI="http://localhost:3000/api/auth/callback"
OIDC_POST_LOGOUT_REDIRECT_URI="http://localhost:3000"
SESSION_SECRET="<chuỗi ngẫu nhiên ≥ 32 byte>"
ADMIN_EMAILS="<email admin đầu tiên>"
```

`.env.example`: cùng tên biến, giá trị rỗng (giữ `OIDC_ISSUER` và hai URI localhost). Không thêm tiền tố `NEXT_PUBLIC_`: client id/secret chỉ ở server. Tự sinh `SESSION_SECRET` giúp user (`node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"`).

## 4. Luồng cần viết (Route Handlers)

| File | Việc |
|---|---|
| `app/api/auth/login/route.ts` | Sinh `code_verifier`, `state`, `nonce`; lưu vào cookie httpOnly ngắn hạn (10 phút); lưu `returnTo` (chỉ chấp nhận đường dẫn tương đối bắt đầu bằng `/`, chống open redirect); redirect tới `/authorize` với `response_type=code`, `scope=openid profile email roles offline_access`, `code_challenge` (S256), `state`, `nonce` |
| `app/api/auth/callback/route.ts` | URL này phải trùng `OIDC_REDIRECT_URI` và URI đã đăng ký. So `state` với cookie; POST `/token` (`grant_type=authorization_code`, `code`, `redirect_uri`, `code_verifier`, xác thực HTTP Basic `CLIENT_ID:CLIENT_SECRET`); verify `id_token` bằng `jose` + JWKS (issuer, audience, nonce); upsert `User` (§6); tạo session cookie; xoá cookie tạm; redirect về `returnTo` |
| `app/api/auth/logout/route.ts` | Xoá cookie, redirect tới `/session/end` với `id_token_hint`, `client_id`, `post_logout_redirect_uri` |
| `app/api/auth/me/route.ts` | Trả user hiện tại từ session (tuỳ chọn) |

PKCE:

```ts
import crypto from "crypto"

export function pkce() {
  const verifier = crypto.randomBytes(64).toString("base64url")
  const challenge = crypto.createHash("sha256").update(verifier).digest("base64url")
  return { verifier, challenge }
}
export const randomToken = () => crypto.randomBytes(32).toString("hex")
```

Token exchange:

```ts
const res = await fetch(`${env.OIDC_ISSUER}/token`, {
  method: "POST",
  headers: {
    "Content-Type": "application/x-www-form-urlencoded",
    Authorization:
      "Basic " + Buffer.from(`${env.OIDC_CLIENT_ID}:${env.OIDC_CLIENT_SECRET}`).toString("base64"),
  },
  body: new URLSearchParams({
    grant_type: "authorization_code",
    code,
    redirect_uri: env.OIDC_REDIRECT_URI,
    code_verifier: verifier,
  }),
})
const tokens = await res.json() // { access_token, id_token, refresh_token, expires_in }
```

Verify id_token:

```ts
import { createRemoteJWKSet, jwtVerify } from "jose"

const JWKS = createRemoteJWKSet(new URL(`${env.OIDC_ISSUER}/jwks.json`))

const { payload } = await jwtVerify(idToken, JWKS, {
  issuer: env.OIDC_ISSUER,
  audience: env.OIDC_CLIENT_ID,
})
if (payload.nonce !== savedNonce) throw new Error("nonce mismatch")
// payload.sub, payload.email, payload.name, payload.role, payload.module_permissions
```

## 5. Session & proxy

- **Session cookie** `session`: JWT ký bằng `SESSION_SECRET` (`jose` `SignJWT`, HS256) chứa `userId`, `role`, `exp` (12 giờ). httpOnly, `SameSite=Lax`, `Secure` ở production. Refresh token để riêng trong cookie httpOnly; khi access token hết hạn gọi `/token` với `grant_type=refresh_token` và **lưu refresh token mới** (token xoay vòng).
- Không log token, secret hay thông tin cá nhân.

`proxy.ts` ở gốc dự án — chỉ kiểm tra **lạc quan** (có cookie hay không) để chuyển hướng nhanh; kiểm tra thật nằm ở server:

```ts
import { NextResponse, type NextRequest } from "next/server"

const PUBLIC_PATHS = ["/api/auth", "/api/health"]

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  if (PUBLIC_PATHS.some((p) => pathname.startsWith(p))) return NextResponse.next()
  if (!request.cookies.has("session")) {
    const url = new URL("/api/auth/login", request.url)
    url.searchParams.set("returnTo", pathname + search)
    return NextResponse.redirect(url)
  }
  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|svg|webp|ico)$).*)"],
}
```

Landing page công khai trong cùng dự án: thêm đường dẫn của nó vào `PUBLIC_PATHS`.

## 6. User, role và phân quyền

`lib/auth.ts` (server-only) — lớp truy cập dữ liệu xác thực, mọi Server Component / Server Action / Route Handler gọi qua đây:

```ts
import "server-only"
import { cache } from "react"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { jwtVerify } from "jose"
import { db } from "@/lib/db"
import type { Role } from "@/lib/generated/prisma/client"

const key = new TextEncoder().encode(process.env.SESSION_SECRET)

export const getCurrentUser = cache(async () => {
  const token = (await cookies()).get("session")?.value
  if (!token) return null
  try {
    const { payload } = await jwtVerify(token, key)
    const user = await db.user.findUnique({ where: { id: String(payload.userId) } })
    return user?.status === "ACTIVE" ? user : null
  } catch {
    return null
  }
})

export async function requireUser() {
  const user = await getCurrentUser()
  if (!user) redirect("/api/auth/login")
  return user
}

export async function requireRole(...roles: Role[]) {
  const user = await requireUser()
  if (!roles.includes(user.role)) redirect("/forbidden")
  return user
}
```

**Khi callback:** upsert `User` theo `ssoSub` (cập nhật `email`, `name`). User mới: role mặc định `STAFF`; email nằm trong `ADMIN_EMAILS` → `ADMIN` (bootstrap admin, không hard-code trong code). Nếu SSO trả claim `role` / `module_permissions` và Technical Supporter muốn dùng làm nguồn quyền, map claim đó sang `Role` thay vì dùng role trong DB — ghi lựa chọn thành ADR ở `docs/SYSTEM_DESIGN.md` §8.1.

**Phạm vi dữ liệu** (từ `SYSTEM_DESIGN.md` §3.4; chưa có thì BRD 2.3.5 — BRD cũ: 4.3): viết hàm lọc dùng chung, ví dụ `scopeWhere(user)` trả `{ ownerId: user.id }` cho STAFF, `{ teamId: user.teamId }` cho MANAGER, `{}` cho ADMIN; mọi truy vấn danh sách đi qua hàm này. Ẩn nút trên giao diện chỉ là phụ; quyền luôn kiểm tra ở server.

**Chạy thử từng role:** seed (xem `supabase-prisma.md` §7) tạo sẵn user theo email thử với role khác nhau; user đăng nhập bằng tài khoản công ty có email tương ứng, hoặc Admin đổi role trong trang quản trị người dùng. Có trang `/forbidden` thân thiện.

## 7. Lỗi thường gặp

| Lỗi | Nguyên nhân |
|---|---|
| `redirect_uri_mismatch` | URI callback không khớp chính xác URI đã đăng ký |
| `invalid_client` | Sai loại client hoặc sai secret |
| `invalid_grant` | Code hết hạn (60 giây), đã dùng, hoặc sai `code_verifier` — đổi code ngay khi nhận |
| `state_mismatch` | Cookie tạm mất (đổi trình duyệt, chặn cookie) — bắt đầu lại luồng |
