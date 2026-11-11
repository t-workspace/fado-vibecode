# Enterprise Baseline

Áp dụng trên khung đã dựng. Mỗi mục độc lập; chọn theo mức "thử nhanh" hay "sản phẩm thật" (SKILL.md Bước 6). Mặc định không thêm công cụ dự án chưa dùng.

| Mục | Thử nhanh | Sản phẩm thật |
|---|---|---|
| 1. Kiểm tra biến môi trường | ✅ | ✅ |
| 2. Chất lượng code | Có sẵn từ template | ✅ đủ |
| 3. Trang lỗi, trang trống, health | ✅ | ✅ |
| 4. Bảo mật | Tối thiểu | ✅ đủ |
| 5. Kiểm thử | — | ✅ |
| 6. Docker + entrypoint | — | ✅ (bắt buộc trước `deploy-coolify`) |
| 7. GitLab CI | — | ✅ |
| 8. README | ✅ ngắn | ✅ |

## 1. Kiểm tra biến môi trường (làm đầu tiên)

```bash
pnpm add @t3-oss/env-nextjs zod
```

`lib/env.ts` khai báo mọi biến bằng Zod (`DATABASE_URL`, `OIDC_*`, `SESSION_SECRET`, `ADMIN_EMAILS`…), import vào `next.config.ts` để build báo lỗi ngay khi thiếu cấu hình. Code đọc biến qua `env.X`, không dùng `process.env.X!` rải rác (ngoại lệ: `prisma.config.ts` và `lib/db.ts` ở thời điểm build image). Cho phép bỏ qua kiểm tra khi build Docker bằng `SKIP_ENV_VALIDATION=1` vì biến runtime chỉ có khi container chạy.

## 2. Chất lượng code

Template đã có ESLint, Prettier (`.prettierrc`), TypeScript strict. Bổ sung:

- `tsconfig.json`: thêm `"noUncheckedIndexedAccess": true`.
- `pnpm add -D prettier-plugin-tailwindcss` nếu template chưa có.
- Scripts: `"typecheck": "tsc --noEmit"`, `"format": "prettier --write ."`.
- Git hook (sản phẩm thật): `pnpm add -D husky lint-staged`, `pnpm exec husky init`, pre-commit chạy `lint-staged` (eslint --fix + prettier trên file đã stage).

## 3. Trang lỗi, trạng thái, health

- `app/error.tsx`, `app/global-error.tsx`, `app/not-found.tsx`, `app/loading.tsx`, `app/forbidden/page.tsx` — chữ tiếng Việt thân thiện, theo `docs/STYLE_DESIGN.md` §6–7.
- `app/api/health/route.ts` trả `{ status: "ok" }` và thử `SELECT 1` qua Prisma khi có database. Coolify dùng route này để kiểm tra ứng dụng sống.

## 4. Bảo mật

- **Header** trong `next.config.ts` (`headers()`): `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` tối thiểu. CSP dùng nonce khi Technical Supporter yêu cầu.
- **Validate mọi input** của Server Action và Route Handler bằng Zod; không tin dữ liệu từ client.
- **Phân quyền ở server**: `requireRole()` + `scopeWhere()` (xem `fado-sso.md` §6) trong mọi action và truy vấn.
- **Audit log** cho thao tác nhạy cảm (duyệt, xoá, đổi quyền, sửa số tiền): bảng `AuditLog` (`actorId`, `action`, `entity`, `entityId`, `before`, `after`, `createdAt`).
- **Giới hạn tần suất** cho route đăng nhập và các API nhận dữ liệu từ ngoài (in-memory cho một instance).
- `pnpm audit` trong CI. Không log token, secret, thông tin cá nhân.

## 5. Kiểm thử

```bash
pnpm add -D vitest @vitejs/plugin-react @testing-library/react @testing-library/jest-dom jsdom @playwright/test
```

- Vitest cho hàm nghiệp vụ (tính tiền, chuyển trạng thái, phân quyền) — đây là chỗ đáng test nhất.
- Playwright: một smoke test (trang chủ chuyển hướng tới đăng nhập; `/api/health` trả ok).
- Scripts: `test`, `test:watch`, `test:e2e`.

## 6. Docker + entrypoint (cho `deploy-coolify`)

`next.config.ts`: `output: "standalone"`.

`Dockerfile`:

```dockerfile
FROM node:24-alpine AS base
RUN corepack enable
WORKDIR /app

FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY prisma ./prisma
COPY prisma.config.ts ./
RUN pnpm install --frozen-lockfile

FROM base AS build
ENV SKIP_ENV_VALIDATION=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN pnpm db:generate && pnpm build

FROM base AS runner
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0
RUN addgroup -S app && adduser -S app -G app
COPY --from=build /app/public ./public
COPY --from=build --chown=app:app /app/.next/standalone ./
COPY --from=build --chown=app:app /app/.next/static ./.next/static
COPY --from=build /app/prisma ./prisma
COPY --from=build /app/prisma.config.ts ./prisma.config.ts
ARG PRISMA_VERSION=7.10.1
RUN npm install --no-save --no-package-lock prisma@${PRISMA_VERSION} dotenv
COPY docker/entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh
USER app
EXPOSE 3000
ENTRYPOINT ["/entrypoint.sh"]
```

`PRISMA_VERSION` phải trùng phiên bản `prisma` trong `package.json`.

`docker/entrypoint.sh` (xuống dòng LF — `.gitattributes` đã ép):

```sh
#!/bin/sh
set -e
npx prisma migrate deploy
exec node server.js
```

`set -e`: migration lỗi thì container dừng trước khi nhận truy cập, không chạy trên cấu trúc bảng dở dang. Dự án không có database: bỏ dòng migrate và các dòng `prisma` trong Dockerfile.

**Kiểm tra trước lần deploy đầu:** máy user không có Docker, nên nhờ Technical Supporter build thử (`docker build .`) hoặc để lần deploy đầu trên Coolify đóng vai bước kiểm tra, theo dõi log build cùng skill `deploy-coolify`.

## 7. GitLab CI

Công ty dùng GitLab. `.gitlab-ci.yml` chạy trên merge request và nhánh `main`:

```yaml
image: node:24-alpine

stages: [check]

check:
  stage: check
  variables:
    SKIP_ENV_VALIDATION: "1"
  before_script:
    - corepack enable
    - pnpm install --frozen-lockfile
  script:
    - pnpm lint
    - pnpm typecheck
    - pnpm test --run
    - pnpm build
  rules:
    - if: $CI_PIPELINE_SOURCE == "merge_request_event"
    - if: $CI_COMMIT_BRANCH == "main"
```

Dự án cá nhân dùng GitHub: chuyển tương đương sang GitHub Actions.

## 8. README

`README.md` (thay README mặc định của template): sản phẩm làm gì (một câu), yêu cầu máy (Node LTS, pnpm), `cp .env.example .env`, `pnpm install`, `pnpm db:migrate:dev`, `pnpm db:seed`, `pnpm dev`, danh sách biến môi trường (chỉ tên và mô tả), cách deploy (skill `deploy-coolify`). Tài liệu nghiệp vụ ở `docs/`.
