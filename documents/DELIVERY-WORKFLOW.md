---
title: Vibecode Delivery Workflow
doc_id: FDVC-D01
audience: Technical Supporter (internal, không gửi cho user)
author: Thuan
version: 0.9
created: 2026-11-06
updated: 2026-11-11
status: Draft — chờ review
language: vi
related: [FDVC-D02, FDVC-D04, FDVC-D06, FDVC-R03 BA Assistant, FDVC-K01 Skill Catalog, FDVC-T00 Project Docs Template]
---

# VIBECODE DELIVERY WORKFLOW

> **Purpose:** quy trình end-to-end một project vibecode, từ lúc lấy yêu cầu tới khi chạy trên Production và bắt đầu vòng cải tiến tiếp theo. Tài liệu chỉ rõ ở mỗi chặng **ai làm, AI làm gì, tài liệu nào sinh ra và điều kiện để sang chặng sau**.
>
> **Viết tắt:** **VC** = Vibecoder (Product Owner), **TS** = Technical Supporter, **AI** = AI agent của VC (Claude Code…), **CR** = Change Request, **RTM** = Requirements Traceability Matrix.

## 0. Decision Rights

| Loại quyết định | Người quyết | Người tư vấn |
|---|---|---|
| Nghiệp vụ: làm gì, cho ai, quy tắc nào, ưu tiên nào | **VC** | TS, AI |
| Kỹ thuật, bảo mật, dữ liệu thật, chi phí hạ tầng | **TS** | AI |
| Cách implement trong phạm vi đã duyệt | **AI** | TS (khi review) |
| Phát hành lên Production | **VC và TS cùng đồng ý** | AI (báo cáo security check) |

AI review **chỉ có tính tư vấn**: AI không tự chốt một xung đột giữa VC và TS. Xung đột chưa giải quyết được ghi vào `DECISIONS.md` (`D-xxx`).

## 1. Overview

```
1 Elicitation → 2 Review & Baseline → 3 Workspace Setup → 4 Vibecode Loop ⟲ → 5.1 Pre-deploy → 5.2 Deploy & As-built → 6 Feedback
                                                              ↑                                                              │
                                                              └──────────── nhỏ / vừa ───────────────────────────────────────┤
1 Elicitation ←──────────────────────────────── lớn (module mới, role mới, tích hợp mới) ─────────────────────────────────────┘
```

```mermaid
flowchart TD
  classDef vc fill:#EEEDFE,stroke:#534AB7,color:#3C3489
  classDef ts fill:#E1F5EE,stroke:#0F6E56,color:#085041
  classDef ai fill:#F1EFE8,stroke:#5F5E5A,color:#444441
  classDef doc fill:#FAEEDA,stroke:#854F0B,color:#633806

  subgraph P1["1 · Elicitation"]
    S0["TS: B0 profiling, Legal Gate, ước nhanh % khả năng"]:::ts
    S1["TS: cài skill brd-analyst vào AI của VC"]:::ts
    A1["AI: hỏi theo nhóm, sinh BRD, chấm % khả năng làm được"]:::ai
    V1["VC: trả lời bằng ngôn ngữ nghiệp vụ"]:::vc
    D1[/"BRD v0.x — Draft (có %)"/]:::doc
  end
  S0 --> S1 --> A1
  A1 <-->|"hỏi đáp"| V1
  A1 --> D1

  subgraph P2["2 · Review & Baseline"]
    R1["TS: review + feedback"]:::ts
    R2["AI: skill review-docs"]:::ai
    R3["VC: feedback nghiệp vụ"]:::vc
    M2["TS: tổng hợp 3 nguồn, xử lý xung đột"]:::ts
    G2{"VC + TS sign-off?"}
    E2["AI: chỉnh BRD theo feedback"]:::ai
    D2[/"BRD v1.0 — Baseline"/]:::doc
  end
  D1 --> R1 & R2 & R3
  R1 & R2 & R3 --> M2 --> G2
  G2 -- "Chưa" --> E2 --> D1
  G2 -- "Đạt" --> D2

  subgraph P3["3 · Workspace Setup"]
    W1["TS: kiểm tra thư mục dự án có docs/BRD.md"]:::ts
    W2["AI: brd-to-docs — BRD → SPEC, DESIGN, BACKLOG…"]:::ai
    W3["AI: init-project — shadcn Next.js, STYLE.md, Fado SSO, RBAC, DB"]:::ai
    W4["TS: tạo repo GitLab, gắn remote, push commit đầu"]:::ts
  end
  D2 --> W1 --> W2 --> W3 --> W4

  subgraph P4["4 · Vibecode Loop"]
    L1["VC: chọn / thêm / bớt việc trong BACKLOG"]:::vc
    G4{"Thay đổi lớn so với BRD?"}
    L5["TS: duyệt CR, ghi CHANGELOG"]:::ts
    L2["AI: code, cập nhật SPEC + BACKLOG"]:::ai
    L3["VC: thử, nghiệm thu"]:::vc
    L4["AI: lưu mốc publish-to-git"]:::ai
    G4b{"Đủ cho một release?"}
  end
  W4 --> L1 --> G4
  G4 -- "Có" --> L5
  L5 -- "Duyệt" --> L2
  L5 -- "Từ chối / để sau" --> L1
  G4 -- "Không" --> L2 --> L3 --> L4 --> G4b
  G4b -- "Chưa" --> L1

  subgraph P5a["5.1 · Pre-deploy"]
    Q1["AI: security check + go-live checklist"]:::ai
    Q2["TS: đánh giá tổng quan"]:::ts
    Q3["VC: UAT"]:::vc
    G5{"Hai bên thống nhất?"}
    Q4["AI: merge, tag release vX.Y, push"]:::ai
  end
  G4b -- "Đủ" --> Q1 --> Q2 & Q3
  Q2 & Q3 --> G5
  G5 -- "Chưa: cần sửa" --> L1
  G5 -- "Đạt" --> Q4

  subgraph P5b["5.2 · Deploy & As-built"]
    Y1["AI: deploy-coolify"]:::ai
    Y2["TS: rà soát Production"]:::ts
    Y3["AI: README + AS-BUILT + RTM"]:::ai
    D5[/"AS-BUILT vX.Y"/]:::doc
    G5b{"Cần re-baseline BRD?"}
    D5b[/"BRD vX.(Y+1) — hợp nhất"/]:::doc
  end
  Q4 --> Y1 --> Y2 --> Y3 --> D5 --> G5b
  G5b -- "Có" --> D5b

  subgraph P6["6 · Feedback"]
    F1["VC: dùng thật, gửi feedback"]:::vc
    G6{"Quy mô?"}
  end
  G5b -- "Không" --> F1
  D5b --> F1
  F1 --> G6
  G6 -- "Nhỏ / vừa" --> L1
  G6 -- "Lớn" --> S0
```

## 2. RACI by Phase

R = làm chính · A = quyết định, ký duyệt · C = tư vấn, review · I = được thông báo

| Phase | VC | TS | AI | Output |
|---|---|---|---|---|
| 1. Elicitation | C (cung cấp nghiệp vụ) | A, R (dẫn dắt) | R (hỏi, soạn BRD) | `BRD.md` v0.x Draft |
| 2. Review & Baseline | **A** (nghiệp vụ) | **A**, R (tổng hợp) | C (review-docs) | `BRD.md` v1.0 Baseline |
| 3. Workspace Setup | C (chọn màu, xác nhận phong cách) | A, R | R (sinh docs, init-project) | Thư mục dự án có code + `docs/` (kèm `STYLE.md`), repo GitLab |
| 4. Vibecode Loop | **A**, R | C (chỉ CR lớn) | R | Code, `SPEC.md`/`BACKLOG.md`/`CHANGELOG.md` cập nhật |
| 5.1 Pre-deploy | **A** (UAT) | **A** (go-live) | R (security check, release) | Git tag `vX.Y` |
| 5.2 Deploy & As-built | C (kiểm tra bản thật) | A | R | Production, `README.md`, `AS-BUILT-vX.Y.md` |
| 6. Feedback | R | A (phân loại) | R (ghi BACKLOG) | Backlog vòng mới |

## 3. Phase Details

### 3.1 Phase 1 — Elicitation

| | |
|---|---|
| **Input** | Nhu cầu ban đầu của VC; tài liệu, biểu mẫu, 3–5 dòng dữ liệu mẫu đã ẩn thông tin nhạy cảm |
| **Steps** | 1. TS làm B0 profiling, kiểm tra **Legal Gate** và ước nhanh % khả năng làm được (FDVC-D02 §1, §5.0, §5). **Nhánh dừng duy nhất:** mục đích dự án vi phạm pháp luật (quân sự, bí mật nhà nước, lừa đảo, dữ liệu cá nhân trái phép…, FDVC-S01 §V.1) → ngưng, không lập BRD. Mọi yêu cầu còn lại, kể cả scope lớn, có user ngoài công ty hay có một phần cần điều chỉnh vì pháp lý / bảo mật, đều đi tiếp tới BRD. 2. TS cài skill `brd-analyst` vào AI của VC. 3. AI hỏi theo nhóm (2–4 câu mỗi lượt), VC trả lời; TS có thể ngồi cùng hoặc đọc transcript. 4. AI sinh `BRD.md` theo chuẩn 7 phần FDVC-S03, phủ toàn bộ scope (Phase 1 chi tiết, phase sau ở mức chức năng), có Use Case, Business Rules, Acceptance Criteria dạng Given – When – Then và ma trận truy vết, ghi MOV, SWOT, thu hồi vốn (mục 6.5), chấm % khả năng làm được cho Phase 1 và toàn bộ scope, ghi phần nào cần TS / dev team |
| **Mode** | Khả năng từ 70% (Xanh): **BRD Lite** (Overview, Features, Business Rules, Feasibility %, Open Questions). Dưới 70% (Vàng/Đỏ): **BRD Full** |
| **Output** | `BRD.md` v0.x, status `Draft`, có % khả năng làm được |
| **Gate** | BRD có đủ mục bắt buộc theo quy mô (FDVC-S03); ma trận truy vết 7.4 không có FR thiếu UC, BO hoặc AC; mọi phần VC nêu có mặt trong BRD (Phase 1 hoặc Phase sau); có % và mức A–E từng hạng mục; mọi suy diễn của AI gắn `[Giả định]`, thông tin thiếu gắn `[Chưa xác nhận]` |
| **Skill** | `brd-analyst` 1.2.0 (`skills/dist/brd-analyst.skill`) |

### 3.2 Phase 2 — Review & Baseline

Ba nguồn review độc lập rồi **đối chiếu**:

| Nguồn | Tập trung vào |
|---|---|
| VC | Đúng nghiệp vụ chưa, có thiếu luồng hay quy tắc nào, ưu tiên đúng chưa |
| TS | Legal Gate, MOV và thu hồi vốn (cung cấp đơn giá nếu AI ghi `[Chưa xác nhận]`), % khả năng làm được và mức A–E từng hạng mục (chốt người làm cho hạng mục C, D), phạm vi Phase 1 (tối đa 5 feature P0), auth, dữ liệu nhạy cảm, tích hợp |
| AI (`review-docs`) | Tính nhất quán nội bộ, mục còn trống, `[Giả định]` chưa được xác nhận, feature thiếu acceptance criteria, mâu thuẫn giữa các mục |

**Quy tắc tổng hợp:**
1. TS lập bảng feedback gộp: mỗi dòng ghi nguồn, mục BRD, nội dung, đề xuất xử lý.
2. Xung đột nghiệp vụ → VC quyết. Xung đột kỹ thuật, bảo mật → TS quyết. Không chốt được → ghi `D-xxx` trong `DECISIONS.md` kèm owner và hạn trả lời.
3. AI chỉnh BRD, tăng version `v0.(x+1)`, lặp đến khi đạt gate.

| | |
|---|---|
| **Output** | `BRD.md` **v1.0**, status `Baseline`, có tên người duyệt và ngày duyệt. Từ đây BRD **chỉ đọc**, mọi thay đổi đi qua CR |
| **Gate** | VC và TS cùng sign-off; checklist FDVC-D02 §2.3 đạt; không còn open question chặn Phase 1 |
| **Skill** | `review-docs` (cần xây) |

### 3.3 Phase 3 — Workspace Setup

**3.3.1 Project folder.** Một thư mục mang tên dự án chứa cả code lẫn `docs/`, cũng là repo GitLab và là thư mục mở AI tool. Thư mục này có từ Phase 1 (skill `brd-analyst` ghi `docs/BRD.md` vào đó) và lớn dần qua các phase:

```
fanaro-erp/                   ← mở AI tool tại đây; repo GitLab fanaro-erp → Coolify
├── CLAUDE.md  AGENTS.md      ← CLAUDE.md: "@AGENTS.md" + quy tắc dự án; AGENTS.md do Next.js sinh
├── docs/                     ← không vào image Docker (.dockerignore)
│   ├── BRD.md                ← v1.0 baseline, chỉ đọc
│   ├── GUIDE.md  AGENT.md
│   ├── SPEC.md  DESIGN.md  STYLE.md  BACKLOG.md  DECISIONS.md
│   ├── CHANGELOG.md          ← delta so với BRD, ghi liên tục ở Phase 4
│   └── releases/
│       └── AS-BUILT-v1.0.md  ← sinh ở Phase 5.2
├── app/  components/  lib/  prisma/  proxy.ts
└── Dockerfile  docker/entrypoint.sh
```

| Mốc | Thư mục có gì |
|---|---|
| Phase 1 | `docs/BRD.md` (chưa có git) |
| Phase 3 | Code, đủ `docs/`, git + commit đầu, remote GitLab |
| Phase 5.2 | Thêm `README.md` hoàn chỉnh, `docs/releases/AS-BUILT-*.md`, tag release |

Tên dự án viết thường, không dấu, nối gạch ngang; dùng chung cho thư mục, `package.json`, repo GitLab, ứng dụng Coolify. **Dự án nội bộ** giữ cả BRD trong repo (repo GitLab công ty, private). **Repo sẽ bàn giao ra ngoài công ty** (trường hợp hiếm): BRD bản có ước lượng do TS giữ riêng, trong repo chỉ giữ SPEC và các file còn lại. Next.js chỉ phục vụ công khai thư mục `public/`, nên `docs/` không lộ ra web.

**3.3.2 Generate docs from BRD.** Dùng skill `brd-to-docs` (chạy **trước** `init-project`): skill copy template `templates/project-docs/docs/` (trừ `STYLE.md`), điền từ BRD theo mapping trong skill, chọn độ chi tiết theo quy mô, và dừng hỏi lại nếu BRD chưa phải v1.0 Baseline. Kết quả có thêm **Appendix A — BRD Coverage** cuối `SPEC.md` để kiểm tra gate "SPEC map đủ mọi mục BRD". Mỗi feature trong `SPEC.md` mang ID `FR-xxx`, mỗi business rule mang `BR-xxx`, mỗi tiêu chí nghiệm thu mang `AC-xxx`, đúng ID và nguồn mục BRD tương ứng (BRD cũ giữ `F-xx`, `BR-xx`): đây là gốc của traceability ở Phase 5.2.

**3.3.3 Init app & style.** Dùng skill `init-project` (thay `init-web`):

| Hạng mục | Chuẩn |
|---|---|
| Dựng khung | `pnpm dlx shadcn@latest init -t next -n <tên-dự-án> --no-monorepo -d` từ thư mục cha. Thư mục đã có `docs/` thì skill tạm chuyển `docs/` ra ngoài rồi đưa lại (lệnh dựng từ chối thư mục đã tồn tại) |
| Framework | Next.js (App Router, không `src/`), shadcn Base UI, Tailwind 4, font **Inter** (subset `vietnamese`), icon **lucide**, pnpm. Luôn bản ổn định mới nhất |
| Phong cách | Chốt theo loại hình (ERP, CRM, CMS, dashboard, landing page…) thành **`docs/STYLE.md`**: màu chủ đạo, radius, mật độ, bố cục, component. Áp ngay vào `app/globals.css` và app shell |
| Authentication | Fado SSO (BFF, `proxy.ts` của Next.js 16), Strategy 1 hoặc 1A theo FDVC-D05 |
| Authorization | Role và data scope lấy từ `SPEC.md` §3 / BRD 2.3.5; seed user thử cho từng role |
| Database (Local) | Supabase hosted, **chỉ dùng như PostgreSQL** qua Prisma 7 + `@prisma/adapter-pg`. Không dùng Supabase Auth, Storage, RLS hay Realtime vì Production chạy PostgreSQL riêng trên Coolify (FDVC-D06 §2, §4) |
| Đóng gói | `Dockerfile` + `docker/entrypoint.sh` chạy `prisma migrate deploy` trước khi phục vụ, để `deploy-coolify` dùng ngay |
| Git | Lệnh dựng tự `git init` + commit đầu; gắn remote GitLab **ngay tại phase này**, không đợi tới pre-deploy |

| | |
|---|---|
| **Output** | Dự án chạy được ở Local, giao diện đúng `STYLE.md`, đăng nhập được bằng từng role thử, repo GitLab có commit đầu |
| **Gate** | AI đọc được `docs/GUIDE.md` và `docs/STYLE.md`; `SPEC.md` map đủ mọi mục BRD; `pnpm build` thành công; app chạy `localhost` |
| **Skill** | `brd-to-docs` 1.0.2 (`skills/dist/brd-to-docs.skill`) cho 3.3.2; `init-project` 1.1.0 (`skills/dist/init-project.skill`) cho 3.3.3 |

### 3.4 Phase 4 — Vibecode Loop

`BACKLOG.md` là nguồn điều phối duy nhất. VC được thêm, bớt, đổi thứ tự việc; AI cập nhật `SPEC.md`, `BACKLOG.md` và lưu mốc git sau mỗi việc đạt (FDVC-G01 bước 5).

**Phân loại thay đổi so với BRD baseline:**

| Loại | Ví dụ | Xử lý |
|---|---|---|
| **Nhỏ** | Sửa giao diện, đổi nhãn, thêm cột hiển thị, sửa lỗi | AI làm luôn, ghi `BACKLOG.md` |
| **Vừa** | Đổi một luồng trong feature đã có, thêm trường dữ liệu, thêm báo cáo đơn giản | AI làm, **ghi 1 dòng `CHANGELOG.md`** (`FR-xxx`, trước, sau, lý do) |
| **Lớn** | Feature hay module mới, role mới, tích hợp hệ thống mới, dữ liệu nhạy cảm, đổi cách đăng nhập | **Dừng**, TS duyệt CR trước. Duyệt → ghi `CHANGELOG.md` + `D-xxx`. Để sau → đưa vào "Idea Parking Lot" (FDVC-D02 §3.1) |

Ghi delta **ngay khi thay đổi xảy ra** là cách chính để chống lệch BRD. Nếu đợi tới lúc deploy mới đối chiếu, AI phải đoán lại lịch sử và rất dễ sót.

| | |
|---|---|
| **Gate sang 5.1** | Đủ feature cho một release; mọi feature trong release đạt Definition of Done (FDVC-D04 §6); không còn CR lớn đang chờ |

### 3.5 Phase 5.1 — Pre-deploy

1. AI chạy security check: secrets trong code, `.env` bị commit, authorization từng API theo role, input validation, dependency có lỗ hổng, dữ liệu thử lẫn vào seed Production.
2. AI chạy self-check P-10 và go-live checklist FDVC-D06 §7, xuất báo cáo.
3. VC làm UAT với dữ liệu gần thật và từng role.
4. TS đọc báo cáo, đánh giá tổng quan, trao đổi với VC. Có lỗi chặn → quay lại Phase 4.
5. Hai bên thống nhất → AI merge, tag `vX.Y`, push bằng `publish-to-git`.

| | |
|---|---|
| **Output** | Báo cáo security check + checklist, git tag `vX.Y` |
| **Gate** | Không còn finding mức Cao; VC đồng ý UAT; TS đồng ý go-live |
| **Skill** | `pre-release-check` 1.0.1 (`skills/dist/pre-release-check.skill`: security check + P-10 + FDVC-D06 §7, báo cáo `docs/releases/PRE-RELEASE-*.md`), `publish-to-git` |

### 3.6 Phase 5.2 — Deploy & As-built

1. AI deploy bằng `deploy-coolify`.
2. TS rà soát Production: domain, database riêng, env vars, đăng nhập SSO, phân quyền.
3. AI sinh hai tài liệu:

| File | Nằm ở | Đối tượng | Nội dung |
|---|---|---|---|
| `README.md` | `app/` | Người vận hành, dev tiếp quản | Chạy Local, danh sách env vars (không ghi giá trị), migration, cách deploy lại |
| `AS-BUILT-vX.Y.md` | `docs/releases/` | VC, TS, stakeholder | Báo cáo bàn giao: thông tin deploy + **RTM đối chiếu BRD** + known issues |

| | |
|---|---|
| **Gate** | Production chạy đúng như UAT; `AS-BUILT` được TS duyệt và VC xác nhận |
| **Skill** | `deploy-coolify` 1.0.0 (`skills/dist/deploy-coolify.skill`: chặn khi chưa có báo cáo `pre-release-check` / tag, PostgreSQL riêng, SSO client bản thật, ghi `docs/releases/DEPLOYMENT.md`), `as-built-report` (cần xây) |

### 3.7 Phase 6 — Feedback & Next Cycle

VC thu feedback từ người dùng thật. TS phân loại theo bảng ở §3.4: nhỏ/vừa quay lại Phase 4 (AI ghi vào `BACKLOG.md` kèm `FR-xxx` liên quan); lớn (module mới, đối tượng người dùng mới) quay lại Phase 1 dưới dạng **BRD amendment**: chỉ khai thác phần mới, không làm lại từ đầu.

## 4. Requirements Drift Control — AS-BUILT

**Vấn đề:** trong quá trình vibecode, VC thay đổi linh hoạt nên sản phẩm thật lệch dần khỏi BRD. Sau vài vòng, BRD không còn mô tả đúng sản phẩm.

**Tên tài liệu đề xuất:** **As-Built Report** (`AS-BUILT-vX.Y.md`): báo cáo hiện trạng thực tế của sản phẩm tại một release. Thuật ngữ mượn từ "as-built drawing" trong xây dựng: bản vẽ hoàn công, ghi lại công trình thực tế đã xây, khác bản thiết kế ở đâu.

**Nguyên tắc ba lớp tài liệu:**

| Lớp | File | Tính chất |
|---|---|---|
| Baseline (đã ký) | `BRD.md` vX.Y | Chỉ đọc giữa hai lần re-baseline. Là mốc để so sánh |
| Living (đang chạy) | `SPEC.md`, `BACKLOG.md`, `CHANGELOG.md` | Cập nhật liên tục ở Phase 4. `SPEC.md` luôn mô tả đúng sản phẩm hiện tại |
| Snapshot (mỗi release) | `AS-BUILT-vX.Y.md` | Chụp lại hiện trạng tại release, so với baseline |

**Cách đối chiếu (thực hiện cả hai, theo thứ tự):**

1. **Đối chiếu trực tiếp — mỗi release.** AI lập RTM từ `SPEC.md` + `CHANGELOG.md` so với `BRD.md` baseline:

   | BRD ref | SPEC ID | Status | Thực tế đã build | Lý do / Decision | Duyệt |
   |---|---|---|---|---|---|
   | 2.3.1 Module A | FR-001 | Đúng BRD | … | — | — |
   | Phần 3 | BR-003 | Thay đổi | Ngưỡng duyệt 10tr → 20tr | Yêu cầu của kế toán, D-004 | VC |
   | 2.3.1 Module B | FR-005 | Bỏ | — | Không còn nhu cầu | VC, TS |
   | — | FR-009 | Phát sinh mới | Xuất Excel theo tháng | CR-02 | TS |
   | 2.3.4 | FR-007 | Hoãn | — | Chuyển Phase 2 | VC |

   Status chỉ dùng năm giá trị: `Đúng BRD`, `Thay đổi`, `Bỏ`, `Phát sinh mới`, `Hoãn`.

2. **Dung hợp — khi cần re-baseline.** Gộp các delta đã duyệt vào BRD, tăng version (`v1.0 → v1.1`; tăng major khi đổi phạm vi lớn), ký lại. Re-baseline khi có ít nhất một điều kiện:
   - Có thay đổi loại Lớn đã được duyệt trong release.
   - Từ 30% số dòng RTM có status khác `Đúng BRD` trở lên `[Giả định — TS hiệu chỉnh ngưỡng]`.
   - Chuẩn bị bàn giao cho người khác, cho dev team, hoặc cho đội phát triển.

   Không thoả điều kiện nào → giữ BRD cũ, `AS-BUILT` là bản mô tả hiện trạng có hiệu lực.

**Cấu trúc `AS-BUILT-vX.Y.md`:**

```markdown
# AS-BUILT — [Tên sản phẩm] vX.Y
1. Release info: version, git tag, ngày deploy, URL Production, người duyệt
2. Summary: số feature theo từng status, so với BRD vX.Y
3. Requirements Traceability Matrix (bảng ở trên)
4. Changes since last release: tóm tắt từ CHANGELOG.md
5. Environment: database, storage, SSO, env vars (tên, không ghi giá trị)
6. Known issues & limitations
7. Recommendation: có cần re-baseline BRD không, lý do
```

## 5. Skill Map

| Phase | Skill | Status | Ghi chú |
|---|---|---|---|
| 1 | `brd-analyst` | **Có (1.2.0)** — `skills/dist/` | Ba quy mô S / M / L; Legal Gate (chỉ ngưng khi vi phạm pháp luật); MOV, SWOT, thu hồi vốn; chấm % khả năng làm được (mức A–E từng hạng mục, dự án hợp pháp không có kết luận "không làm được"); B0 profiling, 3 foundation decisions, P0/P1/P2, acceptance criteria, ID truy vết |
| 2 | `review-docs` | **Cần xây** | Checklist FDVC-D02 §2.3 + kiểm tra nhất quán, xuất bảng feedback |
| 3 | `brd-to-docs` | **Có (1.0.2)** — `skills/dist/` | Thay đề xuất `init-workspace` / `init-docs`: sinh SPEC, DESIGN, BACKLOG, DECISIONS, GUIDE, AGENT từ BRD v1.0, giữ ID, Appendix BRD Coverage, cập nhật khi BRD re-baseline. `CLAUDE.md` và `STYLE.md` do `init-project` lo |
| 3 | `init-project` | **Có (1.1.0)** — `skills/dist/` | Thay `init-web`: `create-next-app .` + shadcn/ui ngay trong thư mục dự án, `STYLE.md` theo loại hình, Fado SSO + RBAC theo SPEC, Supabase + Prisma 7, Dockerfile tự migrate; sản phẩm có user ngoài công ty thì dừng, chuyển TS |
| 4, 5.1 | `publish-to-git` | Có sẵn | Lưu mốc ở Phase 4; tag release ở 5.1 |
| 5.1 | `pre-release-check` | **Có (1.0.1)** — `skills/dist/` | Script tĩnh S01–S15 + lint/typecheck/test/build/audit + checklist công ty A–G + `security-review` / `code-review` khi có thay đổi đang chờ; kết luận 3 mức, chỉ đọc và báo cáo |
| 5.2 | `deploy-coolify` | **Có (1.0.0)** — `skills/dist/` | Thay bản tổ chức dựa trên `init-web`: cổng `pre-release-check` + tag `vX.Y`, đọc cấu hình từ scaffold `init-project`, kế hoạch chờ VC đồng ý, PostgreSQL riêng trên Coolify, biến bản thật không dùng lại giá trị Local, ghim commit của tag, kiểm tra trên tên miền thật, ghi `DEPLOYMENT.md` + Session Log |
| 5.2 | `as-built-report` | **Cần xây** | Sinh RTM từ BRD + SPEC + CHANGELOG, đề xuất re-baseline |

## 6. Open Issues

- [x] ~~**Bottleneck Phase 3:** hiện chỉ TS (Thuan) khởi tạo~~ → `brd-to-docs` + `init-project` cho phép Supporter khác (hoặc user) tự làm Phase 3. Còn mở: chạy eval `brd-to-docs` trên 2–3 BRD thật trước khi phân phối rộng.
- [x] ~~Design style chuẩn vibecode~~ → `docs/STYLE.md` (FDVC-T07) do `init-project` chốt theo preset loại hình. Còn mở: [điền: màu thương hiệu Fado nếu muốn mọi sản phẩm nội bộ dùng chung].
- [ ] **Secret Fado SSO test client** cho `init-project` (`references/fado-sso.md` §2): điền trước khi phân phối skill qua kênh nội bộ.
- [ ] **Nơi lưu `docs/`:** repo GitLab private riêng hay thư mục đồng bộ — [điền].
- [ ] **Ngưỡng re-baseline** (§4) cần TS hiệu chỉnh sau 2–3 project thực tế.
- [ ] **Mức Xanh có bắt buộc BRD không:** đề xuất BRD Lite; cần chốt có cho phép bỏ qua BRD, đi thẳng `SPEC.md` (Method 1, 2 ở FDVC-D02) hay không.
- [ ] Đầu mối nhận BRD của sản phẩm có user ngoài công ty (FDVC-D05 §5–6).
- [ ] Cập nhật FDVC-K01 (Skill Catalog) và FDVC-G01 (User guide) cho khớp workflow này sau khi được duyệt.

| Version | Date | Author | Changes |
|---|---|---|---|
| 0.1 | 2026-11-06 | Thuan | Bản nháp đầu tiên: 6 phase theo 3 vai trò, RACI, phân loại thay đổi, cơ chế AS-BUILT + RTM chống lệch BRD, skill map |
| 0.2 | 2026-11-06 | Thuan | Gộp `docs/` vào thư mục dự án (một repo); Phase 3 dùng `init-project` thay `init-web`; thêm `STYLE.md` |
| 0.3 | 2026-11-06 | Thuan | Phase 3.3.2 dùng skill `brd-to-docs` (thay `init-workspace` cần xây) |
| 0.4 | 2026-11-09 | Thuan | Chuyển sang cấu trúc FDVC (mã tài liệu, đường dẫn mới); chỉ phục vụ nội bộ Fado: bỏ nhánh external ở Phase 3, 5, open issues |
| 0.5 | 2026-11-09 | Thuan | Phase 5.1 dùng skill `pre-release-check` 1.0.0 |
| 0.6 | 2026-11-09 | Thuan | Phase 5.2 dùng skill `deploy-coolify` 1.0.0 của bộ tài liệu |
| 0.7 | 2026-11-09 | Thuan | Phase 1 bỏ nhánh "Không khả thi → dừng": mọi yêu cầu đều lập BRD phủ toàn bộ scope và chấm % khả năng làm được (FDVC-D02 §5); `brd-analyst` 1.1.0 |
| 0.8 | 2026-11-10 | Thuan | Phase 1 thêm Legal Gate là nhánh dừng duy nhất (FDVC-S01 §V.1); BRD ghi MOV, SWOT, thu hồi vốn; `brd-analyst` 1.2.0 |
| 0.9 | 2026-11-11 | Thuan | BRD theo chuẩn 7 phần FDVC-S03: ID `FR-xxx`, `BR-xxx`, `AC-xxx` trong CHANGELOG và RTM; số mục BRD trong RTM theo cấu trúc mới; `brd-analyst` 1.3.0, `brd-to-docs` 1.1.0 |
