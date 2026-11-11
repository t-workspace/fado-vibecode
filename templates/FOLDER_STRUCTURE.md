---
title: Folder Structure — Mẫu cấu trúc dự án tham khảo
doc_id: FDVC-T09
audience: User vibecode, Technical Supporter, developer (đọc tham khảo)
author: Thuan
version: 1.1
created: 2026-11-09
updated: 2026-11-09
status: Released — bổ sung mẫu mới khi có dự án mới
language: vi
related: [FDVC-T00 Templates, FDVC-D06 Build & Deployment]
---

# FOLDER STRUCTURE — MẪU CẤU TRÚC DỰ ÁN THAM KHẢO

> **Mục đích:** gom các cấu trúc thư mục đã dùng thật ở các dự án trước, mô tả vì sao chia như vậy, để dự án mới có mẫu nhìn theo.
>
> **Đây là tài liệu đọc tham khảo**, không phải template để copy nguyên, cũng không phải đầu vào của skill nào. Skill dựng dự án (`init-project`) có chuẩn riêng; tài liệu này giúp người đọc hiểu các lựa chọn khác và biết khi nào dự án nên chuyển sang cấu trúc lớn hơn.

**Mục lục**

1. Chọn nhanh mẫu nào
2. Mẫu A — Fullstack Next.js + Prisma + Fado SSO (`fanaro-erp`)
3. Mẫu B — Fullstack dự án cá nhân (`flashly`)
4. Khái niệm DDD (Domain-Driven Design)
5. Mẫu C — DDD custom, Java multi-module (`gms-core`)
6. Mẫu D — DDD trong monorepo Nx (`market-ai`)
7. Monorepo: khái niệm, Turborepo và Nx
8. Mẫu E — Monorepo Next.js + NestJS (`gms-finder`)
9. Mẫu F — Monorepo nhiều app Next.js dùng chung UI (`gms`)
10. So sánh và lộ trình nâng cấp
11. Quy ước chung cho mọi mẫu
12. Bổ sung mẫu mới

---

## 1. Chọn nhanh mẫu nào

| Mẫu | Dự án ví dụ | Dùng khi | Độ phức tạp |
|---|---|---|---|
| **A** | `fanaro-erp` | Công cụ nội bộ Fado, một app Next.js lo cả giao diện lẫn xử lý, đăng nhập Fado SSO | ★★ |
| **B** | `flashly` | Dự án cá nhân / sản phẩm nhỏ có người dùng tự đăng ký, PWA, cần REST API cho client | ★★ |
| **C** | `gms-core` | Backend nghiệp vụ nặng (tiền, tồn kho, chứng từ), nhiều bounded context, đội dev làm lâu dài | ★★★★★ |
| **D** | `market-ai` | Nền tảng lớn nhiều app + nhiều context, ranh giới module phải được máy kiểm tra | ★★★★★ |
| **E** | `gms-finder` | Cần tách backend (NestJS) và frontend (Next.js) nhưng vẫn chung một repo, chia sẻ DTO | ★★★ |
| **F** | `gms` | Nhiều app Next.js (admin, web, finder…) dùng chung một bộ UI | ★★★ |

Gợi ý mặc định: **bắt đầu bằng A** (hoặc B nếu là dự án cá nhân). Khi cần tách backend riêng → **E**. Khi nghiệp vụ đủ phức tạp để cần DDD → **C** (một backend) hoặc **D** (nền tảng nhiều app).

---

## 2. Mẫu A — Fullstack Next.js + Prisma + Fado SSO (`fanaro-erp`)

**Stack:** Next.js 16 (App Router), Prisma 7, PostgreSQL, Fado SSO (OIDC), shadcn/ui, Vitest + Playwright, deploy Docker lên Coolify. Đây là hình dạng dự án vibecode nội bộ chuẩn hiện tại.

```
fanaro-erp/
├── CLAUDE.md  AGENTS.md         quy tắc cho AI (CLAUDE.md trỏ tới AGENTS.md + quy tắc dự án)
├── docs/                        BRD, SYSTEM_DESIGN, STYLE_DESIGN, BACKLOG, TRACEABILITY, GUIDE, AGENT (FDVC-T00)
├── app/                         chỉ routing + giao diện từng trang
│   ├── (app)/                   route group: các trang sau đăng nhập, dùng chung layout + sidebar
│   │   ├── orders/ inventory/ expenses/ approvals/ master-data/ admin/ …
│   │   └── m/                   phiên bản rút gọn cho điện thoại (thủ kho, công trường)
│   ├── api/                     route handler: auth/ (login, callback, logout), health/, upload/,
│   │                            files/, import/, export/, jobs/
│   ├── login/  forbidden/       trang công khai
│   └── layout.tsx  error.tsx  not-found.tsx  manifest.ts
├── features/                    ★ nghiệp vụ, mỗi module một thư mục
│   └── expenses/
│       ├── actions.ts           Server Actions — điểm vào từ form, kiểm tra quyền
│       ├── service.ts           logic nghiệp vụ, transaction Prisma
│       ├── queries.ts           truy vấn đọc cho trang danh sách / chi tiết
│       ├── schema.ts            Zod schema — validate dùng chung form và server
│       └── approval.ts …        luật riêng của module (luồng duyệt, đọc hoá đơn XML)
├── components/                  component dùng chung nhiều trang
│   ├── ui/                      shadcn/ui (sinh bằng CLI, ít sửa tay)
│   └── data-table/  app-sidebar.tsx  status-badge.tsx …
├── lib/                         hạ tầng dùng chung: db, env, auth, oidc, session, rbac, scope,
│                                audit, storage, notify, numbering, errors, transaction
├── hooks/                       React hook dùng chung
├── prisma/                      schema.prisma, migrations/, seed.ts
├── proxy.ts                     chặn trang khi chưa đăng nhập (Next.js 16 thay middleware.ts)
├── tests/                       unit/, e2e/, mocks/
├── scripts/                     script kiểm tra dữ liệu, chạy dev
├── docker/  Dockerfile          entrypoint tự chạy migration khi khởi động
└── .env.example                 chỉ tên biến, không có giá trị thật
```

**Nguyên tắc chia:**

- **`app/` mỏng, `features/` dày.** Trang chỉ gọi `queries` để lấy dữ liệu và gắn `actions` vào form. Logic nghiệp vụ không nằm trong `page.tsx`.
- **Một module nghiệp vụ = một thư mục `features/<module>/`**, cùng tên với module trong `SYSTEM_DESIGN.md` §2.1. Muốn biết luật "duyệt chi phí" nằm đâu thì mở `features/expenses/`.
- **`lib/` là hạ tầng, không chứa nghiệp vụ** của module cụ thể. Quyền luôn kiểm tra ở server (`requireRole`, `scopeWhere` trong `lib/`); ẩn nút trên giao diện chỉ là phụ.
- **Route group `(app)`** gom các trang cần đăng nhập dưới một layout; thư mục trong ngoặc không xuất hiện trên URL.

**Khi nào vượt mẫu này:** cần app di động native hoặc hệ thống khác gọi API ổn định lâu dài → tách backend (Mẫu E); số module trên ~15 và luật nghiệp vụ đan chéo nhau → cân nhắc DDD (Mẫu C, D).

---

## 3. Mẫu B — Fullstack dự án cá nhân (`flashly`)

**Stack:** Next.js 16, Prisma 7 (client sinh vào `generated/prisma`), PostgreSQL, Clerk (đăng nhập cho người dùng tự đăng ký), TanStack Query, PWA (cài lên điện thoại, push notification), GitHub Actions chạy nhắc lịch.

```
flashly/
├── docs/                        SYSTEM_DESIGN, BACKLOG, ghi chú tích hợp (CLERK.md)
├── app/
│   ├── (marketing)/             trang giới thiệu công khai
│   ├── (auth)/                  sign-in, sign-up — layout riêng
│   ├── (app)/                   khu sau đăng nhập: today, words, topics, quizzes, schedule, stats…
│   ├── (focus)/                 màn hình học / làm bài toàn màn hình, không sidebar
│   ├── api/
│   │   ├── v1/                  ★ REST API có version: words, topics, study, quizzes, stats…
│   │   ├── cron/                endpoint cho job định kỳ (gọi từ GitHub Actions)
│   │   └── webhooks/            nhận sự kiện từ Clerk
│   └── offline/  manifest.ts    trang offline và manifest PWA
├── server/                      ★ code chỉ chạy ở server
│   ├── services/                nghiệp vụ theo tài nguyên: words, study, grading, reminders…
│   ├── http/                    tiện ích cho route handler: respond, errors, params, page, bearer
│   └── auth.ts  db.ts  env.ts
├── lib/                         logic thuần, chạy được cả client và server, dễ test
│   ├── srs/                     thuật toán lặp lại ngắt quãng (kèm *.test.ts)
│   ├── dates/  stats/  quiz/  import/  validation/  messages/
│   └── api-client.ts  routes.ts
├── components/                  chia theo tính năng: study/, quiz/, topics/, stats/, pwa/…
│   ├── shared/                  component dùng chung
│   └── ui/                      shadcn/ui
├── generated/prisma/            Prisma Client sinh ra (không sửa tay)
├── prisma/  tests/  scripts/  types/
├── instrumentation.ts  proxy.ts
└── .github/workflows/           job nhắc lịch theo giờ
```

**Khác Mẫu A ở chỗ:**

| Điểm | Mẫu A (`fanaro-erp`) | Mẫu B (`flashly`) |
|---|---|---|
| Đường đi dữ liệu | Server Actions trong `features/` | REST `app/api/v1/` → `server/services/`, client gọi qua TanStack Query |
| Logic thuần | Nằm trong `features/<module>/` | Tách riêng ra `lib/` (thuật toán, tính toán) để test độc lập |
| Đăng nhập | Fado SSO (nhân viên) | Clerk (người dùng tự đăng ký) |
| Route group | Một nhóm `(app)` | Bốn nhóm theo kiểu layout: marketing, auth, app, focus |
| Component | Dùng chung ở `components/`, còn lại nằm cạnh trang | Chia thư mục theo tính năng ngay trong `components/` |

Chọn kiểu B khi giao diện cần gọi API nhiều lần trên một màn hình (học thẻ, làm bài), cần cache phía client, hoặc sau này có thể có client khác (app di động) gọi cùng API.

---

## 4. Khái niệm DDD (Domain-Driven Design)

**DDD** là cách thiết kế phần mềm lấy **nghiệp vụ** làm trung tâm: mỗi luật nghiệp vụ nằm ở đúng một chỗ (đối tượng sở hữu dữ liệu đó), và các mảng nghiệp vụ được tách ranh giới để sửa mảng này không làm vỡ mảng khác. DDD đáng giá khi nghiệp vụ nhiều luật về tiền, tồn kho, chứng từ; với CRUD đơn giản, nó làm dự án nặng hơn cần thiết.

### 4.1 Thiết kế chiến lược (strategic design) — chia nghiệp vụ

| Khái niệm | Nghĩa | Ví dụ trong `gms-core` |
|---|---|---|
| **Domain** | Mảng nghiệp vụ phần mềm phục vụ | Vận hành hàng hoá của một chuỗi cửa hàng tạp hoá |
| **Subdomain** | Một phần của domain. **Core** tạo khác biệt, cần mô hình tốt nhất; **supporting** đặc thù nhưng không tạo khác biệt; **generic** là bài toán đã có lời giải | Core: `inventory`, `procurement`, `sales`. Supporting: `catalog`, `hr`. Generic: `identity`, `media` |
| **Bounded context** (ngữ cảnh giới hạn) | Ranh giới rõ ràng, bên trong đó mô hình và từ ngữ nhất quán. Cùng một từ có thể mang nghĩa khác ở context khác | "user" ở `identity` (tài khoản đăng nhập) khác "employee" ở `hr` (nhân sự) |
| **Ubiquitous language** | Bộ từ chung của dev và người nghiệp vụ, dùng y nguyên trong code, tài liệu, trao đổi | `GoodsReceipt` (phiếu nhập), `Stocktake` (kiểm kê) |
| **Context map** | Quan hệ giữa các context: ai cung cấp mô hình (upstream), ai dùng (downstream), tích hợp thế nào | `catalog` → `inventory` → `procurement`, `sales` |
| **Shared kernel** | Phần mô hình rất nhỏ dùng chung nhiều context | `gms-core` chỉ chia sẻ ba lớp exception gốc |

### 4.2 Thiết kế chiến thuật (tactical design) — viết code bên trong một context

| Thành phần | Nghĩa |
|---|---|
| **Entity** | Đối tượng có định danh tồn tại qua các lần thay đổi (một đơn hàng) |
| **Value object** | Đối tượng bất biến, chỉ xác định bằng giá trị (thuế suất, địa chỉ) |
| **Aggregate / aggregate root** | Cụm entity + value object coi như một đơn vị nhất quán; mọi thay đổi đi qua root, root giữ các **invariant** (luật luôn đúng, ví dụ tồn kho không âm) |
| **Factory** | Cách tạo aggregate hợp lệ (`Inventory.open(...)`), không tạo được đối tượng sai |
| **Repository** | Giao diện nạp / lưu aggregate. Domain định nghĩa (**port**), infrastructure hiện thực (**adapter**) |
| **Domain service** | Luật nghiệp vụ không thuộc riêng một aggregate |
| **Application service** | Điều phối một use case: kiểm quyền, mở transaction, nạp aggregate, gọi hành vi domain, lưu, trả kết quả. **Không tự chứa luật nghiệp vụ** |
| **Domain event** | Bản ghi "điều gì đó quan trọng đã xảy ra", dùng để context khác phản ứng (thường bất đồng bộ) |

### 4.3 Các tầng (layer) và tên gọi khác

Phụ thuộc luôn **hướng vào domain**; domain không biết database, framework hay HTTP:

```
Interface / Presentation ──▶ Application ──▶ Domain ◀── Infrastructure
   (inbound adapter)          (use case)     (model)     (outbound adapter)
```

| Tầng | Tên gọi khác hay gặp | Chứa | Không được chứa |
|---|---|---|---|
| **Domain** | Model, core, entities | Aggregate, value object, invariant, repository port, domain service, domain exception | Annotation HTTP, câu SQL, gọi dịch vụ ngoài |
| **Application** | Use case, service layer, app | Application service, DTO command/query, mapper, transaction, kiểm quyền, job định kỳ | Luật nghiệp vụ (đẩy xuống domain) |
| **Infrastructure** | Infra, adapters, persistence | Repository adapter (JPA, Prisma, SQL), lưu tệp S3, JWT, gửi mail, client hệ thống ngoài | Quyết định nghiệp vụ |
| **Interface** | **Presentation**, **controller**, API, web, delivery, inbound | REST controller, GraphQL resolver, CLI, consumer message; bind request, đổi lỗi thành HTTP | Gọi thẳng repository |
| *(Composition root)* | Bootstrap, start, main | Hàm main, cấu hình, migration | Code nghiệp vụ |

**Tầng UI:** trong DDD, giao diện người dùng (web, app) là một **inbound adapter** nữa của tầng Interface. Ở `gms-core`, tầng Interface chỉ là REST API; UI là ứng dụng riêng (`gms-admin`, Next.js) gọi API đó — một biến thể "presentation = REST, UI nằm ở repo khác". Ở `market-ai`, mỗi context có thư mục `presentation/` (controller NestJS), còn UI nằm ở `apps/storefront`, `apps/backoffice` và `libs/<app>/feature-*`.

---

## 5. Mẫu C — DDD custom, Java multi-module (`gms-core`)

**Stack:** Java 26, Spring Boot 4, Maven multi-module, PostgreSQL + Flyway, Spring Security + JWT, S3 (RustFS). **Đây là mẫu khó và cầu kỳ nhất** trong tài liệu: mỗi tầng DDD là một Maven module riêng nên trình biên dịch chặn được phụ thuộc sai chiều, và mỗi bounded context lặp lại đủ bộ thư mục ở từng tầng.

```
gms-core/
├── pom.xml                      parent POM: khai báo module, Spring Boot BOM, Lombok
├── docs/                        GUIDE, specs/, design/ (DESIGN.md, DDD.md), db/, impl/, deploy/, test/
├── gms-domain/                  ★ tầng Domain — không phụ thuộc module nào
│   └── com.gms.domain.<context>/
│       ├── model/               entity/ (aggregate root), enums/, record/ (value object), messages/
│       ├── repository/          repository port (interface)
│       ├── service/             domain service
│       └── exception/           domain exception, tên sinh ra mã lỗi API
├── gms-app/                     tầng Application
│   └── com.gms.app.<context>/
│       ├── dto/  dto/command/  dto/query/
│       ├── mapper/  assembler/
│       ├── service/  service/impl/   <X>AppService + Impl, @Transactional, @PreAuthorize
│       └── job/                 job định kỳ (đối soát tồn kho ban đêm)
├── gms-infra/                   tầng Infrastructure
│   └── com.gms.infra/
│       ├── persistence/         jpa/ (Spring Data), repository/ (<X>RepositoryImpl), specification/
│       ├── security/            JWT, API key, chống dò mật khẩu
│       └── s3/                  lưu tệp
├── gms-api/                     tầng Interface (REST)
│   └── com.gms.api/
│       ├── http/                controller (phẳng, một file mỗi tài nguyên: OrderController…)
│       ├── exception/           GlobalExceptionHandler, mã lỗi thống nhất
│       ├── filter/  config/     trace id, OpenAPI
└── gms-start/                   Composition root
    └── src/main/resources/      application.yml, db/migration/ (Flyway V1…), db/seed/dev/
```

**Chiều phụ thuộc giữa module:**

```
gms-start ──▶ gms-api ──▶ gms-app ──▶ gms-domain ◀── gms-infra
```

**Bounded context:** `catalog`, `identity`, `hr`, `inventory`, `procurement`, `sales`, `media`, `reporting`, cộng `shared` (chỉ ba exception gốc). Một context xuất hiện ở **bốn chỗ** cùng tên — ví dụ `inventory`:

| Tầng | Đường dẫn | Ví dụ |
|---|---|---|
| Domain | `gms-domain/…/domain/inventory/` | `Inventory`, `Stocktake`, `InsufficientStockException`, `InventoryRepository` |
| Application | `gms-app/…/app/inventory/` | `StocktakeAppService`, `InventoryLedgerService`, `InventoryReconciliationJob` |
| Infrastructure | `gms-infra/…/infra/persistence/` | `InventoryRepositoryImpl` trên `InventoryJpaRepository` |
| Interface | `gms-api/…/api/http/` | `InventoryController`, `InventoryReportController` |

**Những chỗ "custom" so với sách giáo khoa** (ghi rõ trong `docs/design/DDD.md` của dự án):

- **Không dùng domain event.** Use case đi qua nhiều context được application service điều phối trong **một transaction** (ví dụ bán hàng gọi `InventoryLedgerService` để trừ kho).
- **Context map là DAG cứng:** `catalog`, `identity`, `media` không import context nào; `procurement` và `sales` không bao giờ import nhau; `inventory` không biết một biến động kho đến từ bán hay nhập.
- **`gms-app` phụ thuộc `gms-infra` chỉ cho phần bảo mật** (người dùng đang đăng nhập, JWT). Domain vẫn không phụ thuộc gì.
- **Tầng Interface phẳng**, không chia theo context; tầng Domain và Application thì chia.
- **`reporting` không có aggregate:** chỉ là read model, adapter đọc bảng của các context khác bằng SQL.
- **Shared kernel gần như rỗng.** Phân vân thì **nhân bản kiểu dữ liệu ở từng context** thay vì đưa vào `shared`.

**Khi nào dùng:** backend sống lâu, nhiều người cùng sửa, luật tiền / kho phải đúng tuyệt đối, có đội dev Java. Không phù hợp để vibecode: số file mỗi tính năng lớn (entity, repository port + adapter + JPA, DTO command/query, mapper, assembler, app service + impl, controller).

---

## 6. Mẫu D — DDD trong monorepo Nx (`market-ai`)

**Stack:** Nx + pnpm monorepo, NestJS (API), hai app Next.js, PostgreSQL (mỗi context một schema), RustFS. Cũng theo DDD nhưng đặt các context thành **thư viện (lib) trong monorepo** thay vì module Maven.

```
market-ai/
├── apps/
│   ├── api/                     NestJS — một process ghép đủ các context
│   ├── storefront/              Next.js cho người mua / người bán
│   ├── backoffice/              Next.js cho nhân viên
│   └── storefront-e2e/  backoffice-e2e/
├── libs/
│   ├── backend/<context>/src/lib/
│   │   ├── domain/              ★ bốn tầng DDD nằm trong từng context
│   │   ├── application/
│   │   ├── infrastructure/
│   │   └── presentation/        controller NestJS (tên khác của tầng Interface)
│   │   (context: identity-access, seller, catalog, ordering, payments, fulfillment,
│   │    quoting, operations, reviews… + shared-kernel)
│   ├── shared/                  contracts (schema request/response dùng chung FE + BE), config,
│   │                            auth, observability, ui, utils, testing
│   ├── storefront/              feature-cart, feature-checkout, feature-account… + data-access, shell
│   └── backoffice/              feature-finance, feature-order-operations… + data-access, shell, ui
├── tools/architecture/          test kiểm tra ranh giới module trên project graph
├── infra/                       cấu hình Postgres, bucket lưu tệp
└── nx.json  pnpm-workspace.yaml  eslint.config.mjs
```

**So với `gms-core`:**

| Điểm | `gms-core` (Mẫu C) | `market-ai` (Mẫu D) |
|---|---|---|
| Đơn vị tách | Tầng → module Maven; context → package bên trong mỗi tầng | Context → lib; tầng → thư mục bên trong mỗi context |
| Giao tiếp giữa context | Application service gọi thẳng, cùng một transaction | Không import nhau; giao tiếp qua **outbox / inbox** (domain event lưu trong DB rồi phát đi) |
| Ai chặn phụ thuộc sai | Trình biên dịch (module không khai báo dependency thì không import được) | Tag Nx + `@nx/enforce-module-boundaries` + test project graph |
| Frontend | Repo riêng (`gms-admin`) | Cùng repo, chia `feature-*` / `data-access` / `shell` / `ui` |
| Validation | DTO ở tầng Application | `libs/shared/contracts` — form và API dùng cùng một schema |

**Kiểu chia frontend `feature-* / data-access / shell / ui`** (quy ước phổ biến của Nx): `feature-*` là một màn hình / luồng nghiệp vụ, `data-access` gọi API và giữ state, `shell` là khung app (layout, điều hướng), `ui` là component trình bày thuần.

---

## 7. Monorepo: khái niệm, Turborepo và Nx

**Monorepo** là một repo chứa nhiều app và thư viện, quản lý chung bằng **workspace** của package manager (`pnpm-workspace.yaml`). Quy ước thường gặp:

```
<repo>/
├── apps/          ứng dụng chạy được: web, admin, api…
├── packages/      thư viện dùng chung: ui, cấu hình eslint / tsconfig / jest, DTO, SDK gọi API
├── package.json   script gốc gọi công cụ monorepo (turbo run build…)
└── pnpm-workspace.yaml   packages: ["apps/*", "packages/*"]
```

App dùng thư viện nội bộ qua `"@repo/ui": "workspace:*"` trong `package.json`. Công cụ monorepo lo hai việc: **chạy task theo thứ tự phụ thuộc** (build `packages/ui` trước `apps/web`) và **cache** (task không đổi đầu vào thì không chạy lại).

### 7.1 Turborepo — khuyến nghị cho monorepo mới

- Nhẹ, cấu hình một file `turbo.json` (`tasks`, `dependsOn: ["^build"]`, `outputs`, `env`).
- Khởi tạo từ ví dụ có sẵn. Danh sách ví dụ chính thức: **<https://turborepo.dev/docs/getting-started/examples>**. Ví dụ đã dùng:
  - `with-nestjs` (Next.js + NestJS) → `gms-finder` (Mẫu E): `npx create-turbo@latest -e with-nestjs`
  - Monorepo shadcn/ui (Turborepo + nhiều app Next.js dùng chung `packages/ui`) → `gms` (Mẫu F): `pnpm dlx shadcn@latest init`, chọn kiểu monorepo
- Phù hợp khi: vài app + vài package dùng chung, đội nhỏ, muốn ít cấu hình.

### 7.2 Nx — lựa chọn khi monorepo rất lớn

- Có **project graph**, **generator** sinh lib / app theo khuôn, lệnh `nx affected` chỉ chạy task cho phần bị ảnh hưởng, và **tag + luật ranh giới module** để chặn import sai.
- Đổi lại: nhiều cấu hình hơn, phải học khái niệm riêng của Nx. Ví dụ dùng thật: `market-ai` (Mẫu D).
- Cân nhắc khi: hàng chục lib, nhiều đội, cần máy kiểm tra kiến trúc thay cho review tay.

---

## 8. Mẫu E — Monorepo Next.js + NestJS (`gms-finder`)

**Stack:** Turborepo (ví dụ `with-nestjs`), pnpm workspace, NestJS (API), Next.js (web), Jest + Playwright. **Đây là mẫu dễ mở rộng nhất** trong các mẫu fullstack: backend và frontend tách hẳn (deploy, scale, giao cho người khác nhau được), nhưng vẫn chung repo để dùng chung kiểu dữ liệu.

```
gms-finder/
├── apps/
│   ├── api/                     NestJS
│   │   ├── src/
│   │   │   ├── links/           một module NestJS: links.module.ts, .controller.ts, .service.ts, *.spec.ts
│   │   │   ├── app.module.ts  main.ts
│   │   └── test/                e2e test của API
│   └── web/                     Next.js (App Router)
│       └── app/
├── packages/
│   ├── api/  (@repo/api)        ★ DTO + entity dùng chung: src/links/dto/create-link.dto.ts…
│   │                            web import để có đúng kiểu dữ liệu API trả về
│   ├── ui/  (@repo/ui)          component React dùng chung
│   ├── eslint-config/  typescript-config/  jest-config/
├── turbo.json                   build dependsOn ^build; outputs .next/**, dist/**
└── pnpm-workspace.yaml
```

**Mở rộng thế nào:**

- Thêm tính năng backend → thêm một module NestJS trong `apps/api/src/<tài-nguyên>/` và DTO tương ứng trong `packages/api/src/<tài-nguyên>/`.
- Thêm app (admin, mobile web) → thêm thư mục trong `apps/`, dùng lại `@repo/api` và `@repo/ui`.
- Khi `apps/api` lớn lên, có thể áp DDD bên trong từng module NestJS (thư mục `domain/ application/ infrastructure/ presentation/` như Mẫu D) mà không đổi cấu trúc repo.

---

## 9. Mẫu F — Monorepo nhiều app Next.js dùng chung UI (`gms`)

**Stack:** Turborepo + pnpm, template monorepo của shadcn/ui, nhiều app Next.js, Prisma (ở app admin), Clerk, Cloudinary.

```
gms/
├── apps/
│   ├── admin/                   Next.js quản trị: actions/ app/ components/ hooks/ lib/ prisma/
│   │                            providers/ stores/ types/ utils/ constants/ errors/
│   ├── web/                     Next.js cho người dùng
│   └── finder/                  Next.js tra cứu
├── packages/
│   ├── ui/  (@workspace/ui)     ★ shadcn/ui dùng chung: src/components, globals.css
│   ├── eslint-config/  typescript-config/
├── turbo.json                   khai báo env cần cho build (DATABASE_URL, CLERK_SECRET_KEY…)
└── pnpm-workspace.yaml
```

- Thêm component: chạy `pnpm dlx shadcn@latest add button -c apps/web`, component vào `packages/ui/src/components`; mọi app import `@workspace/ui/components/button`.
- Phù hợp khi nhiều giao diện cùng thương hiệu, mỗi app tự lo dữ liệu (hoặc cùng gọi một backend riêng như `gms-core`).

---

## 10. So sánh và lộ trình nâng cấp

| Tiêu chí | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| Số repo / app | 1 / 1 | 1 / 1 | 1 / 1 (backend) | 1 / nhiều | 1 / 2+ | 1 / nhiều |
| Backend riêng | Không | Không (REST trong Next.js) | Có (Java) | Có (NestJS) | Có (NestJS) | Không (tuỳ app) |
| DDD | Không | Không | Có, custom | Có, theo context | Không bắt buộc | Không |
| Vibecode được | Tốt nhất | Tốt | Khó | Khó | Khá | Khá |
| Công sức thêm một tính năng | Thấp | Thấp | Cao | Cao | Trung bình | Thấp–trung bình |
| Dễ mở rộng về sau | Trung bình | Trung bình | Cao (trong backend) | Cao nhất | Cao | Trung bình |

**Lộ trình thường gặp:**

```
A / B (một app Next.js)
   │  cần backend riêng, nhiều client
   ▼
E (Turborepo: apps/web + apps/api + packages/api)
   │  nghiệp vụ nặng, nhiều context, nhiều đội
   ▼
D (DDD theo context trong monorepo)   hoặc   C (backend DDD riêng, frontend ở repo khác)
```

Nâng cấp khi **có lý do cụ thể** (client mới, đội mới, luật nghiệp vụ đan chéo gây lỗi), không nâng trước vì "sau này có thể cần".

---

## 11. Quy ước chung cho mọi mẫu

- **`docs/` ở gốc mỗi dự án** (hoặc gốc monorepo): tài liệu nghiệp vụ và thiết kế đi cùng code (FDVC-T00).
- **`CLAUDE.md` / `AGENTS.md`** ở gốc: quy tắc cho AI, trỏ tới `docs/`.
- **`.env.example`** chỉ có tên biến; `.env*` thật nằm trong `.gitignore`.
- **Tên thư mục nghiệp vụ trùng tên module trong `SYSTEM_DESIGN.md` §2.1** (`orders`, `inventory`…), viết thường, gạch ngang.
- **Test đặt gần code** (`*.test.ts`, `*.spec.ts`) cho unit; e2e để riêng (`tests/e2e/`, `apps/*-e2e/`).
- **Code sinh tự động** (`components/ui/` của shadcn, `generated/prisma/`) không sửa tay.
- **Migration database** luôn nằm trong repo (`prisma/migrations/`, `db/migration/`) và đi qua review.

---

## 12. Bổ sung mẫu mới

Tài liệu sẽ được bổ sung khi có dự án mới đáng tham khảo. Mỗi mẫu mới thêm một mục theo khuôn:

1. **Stack** (một dòng).
2. **Cây thư mục** rút gọn, có chú thích từng thư mục chính.
3. **Nguyên tắc chia** và điểm khác các mẫu đã có.
4. **Khi nào dùng / khi nào vượt mẫu này.**
5. Cập nhật bảng §1 và §10.

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-11-09 | Thuan | Bản đầu tiên: sáu mẫu (fanaro-erp, flashly, gms-core, market-ai, gms-finder, gms), khái niệm DDD và monorepo (Turborepo, Nx) |
| 1.1 | 2026-11-11 | Thuan | Thư mục `docs/` của mẫu A, B theo bộ tài liệu mới (`SYSTEM_DESIGN`, `STYLE_DESIGN`); tên module lấy từ `SYSTEM_DESIGN.md` §2.1 |
