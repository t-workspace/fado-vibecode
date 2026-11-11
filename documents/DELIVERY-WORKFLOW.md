---
title: Vibecode Delivery Workflow
doc_id: FDVC-D01
audience: Technical Supporter (internal, không gửi cho user)
author: Thuan
version: 1.1
created: 2026-11-06
updated: 2026-11-11
status: Draft — chờ review
language: vi
related: [FDVC-S01 Requirements Engineering, FDVC-S02 Proposal, FDVC-S03 Project Charter, FDVC-S04 BRD, FDVC-S05 Traceability, FDVC-D02, FDVC-D04, FDVC-D06, FDVC-K01 Skill Catalog, FDVC-T00 Project Docs Template]
---

# VIBECODE DELIVERY WORKFLOW

> **Purpose:** quy trình end-to-end một project vibecode, từ lúc nhận yêu cầu tới khi chạy trên Production và bắt đầu vòng cải tiến tiếp theo. Tài liệu chỉ rõ ở mỗi chặng **ai làm, AI làm gì bằng skill nào, tài liệu nào sinh ra và điều kiện để sang chặng sau**.
>
> **Viết tắt:** **VC** = Vibecoder (người yêu cầu, Product Owner), **TS** = Technical Supporter, **AI** = AI agent của VC hoặc TS (Claude Code…), **CR** = Change Request, **RTM** = Requirements Traceability Matrix.

## 0. Decision Rights

| Loại quyết định | Người quyết | Người tư vấn |
|---|---|---|
| Nghiệp vụ: làm gì, cho ai, quy tắc nào, ưu tiên nào | **VC** | TS, AI |
| Thẩm định yêu cầu và phương án (PROPOSAL Verified) | **TS** | AI |
| Phạm vi, nguồn lực, phê duyệt Charter | **Sponsor** (dự án nhỏ: VC kiêm) | TS |
| Kỹ thuật, bảo mật, dữ liệu thật, chi phí hạ tầng | **TS** | AI |
| Cách implement trong phạm vi đã duyệt | **AI** | TS (khi review) |
| Phát hành lên Production | **VC và TS cùng đồng ý** | AI (báo cáo pre-release-check) |

AI **chỉ tư vấn**: AI không tự chốt một xung đột giữa VC và TS. Xung đột chưa giải quyết được ghi câu hỏi mở (`Q-xx`) hoặc ADR trong `SYSTEM_DESIGN.md` §8 (`ADR-xxx`) kèm người quyết và hạn trả lời.

## 1. Overview

Năm chặng, mỗi chặng một skill chính và một gate:

```
1 Requirements & Proposal → 2 Agreement → 3 Design → 4 Implementation ⟲ → 5 Release → 6 Feedback & Change
  handle-requirements        generate-docs   design-docs   init-project +      pre-release-check   ┐
  PROPOSAL.md                CHARTER, BRD,   SYSTEM_DESIGN vibecode theo UC    deploy-coolify      │
  (TS thẩm định)             TRACEABILITY    STYLE_DESIGN  (hội thoại)         AS-BUILT            │
                                             BACKLOG                                               │
                             (phê duyệt)     (TS rà)                                                │
        ↑                                                       ↑                                   │
        └────────── yêu cầu lớn: PROPOSAL v1.x ────────────────┴──── nhỏ / vừa: vào thẳng BACKLOG ─┘
```

```mermaid
flowchart TD
  classDef vc fill:#EEEDFE,stroke:#534AB7,color:#3C3489
  classDef ts fill:#E1F5EE,stroke:#0F6E56,color:#085041
  classDef ai fill:#F1EFE8,stroke:#5F5E5A,color:#444441
  classDef doc fill:#FAEEDA,stroke:#854F0B,color:#633806

  subgraph P1["1 · Requirements & Proposal"]
    A1["AI: handle-requirements — phỏng vấn hoặc phân tích yêu cầu thô, Legal Gate, phương án, khả thi hai phía"]:::ai
    V1["VC: kể vấn đề, trả lời, xác nhận"]:::vc
    D1[/"PROPOSAL v0.x Draft"/]:::doc
    T1{"TS thẩm định?"}
    D1b[/"PROPOSAL v1.0 Verified"/]:::doc
  end
  A1 <-->|"hỏi đáp"| V1
  A1 --> D1 --> T1
  T1 -- "Cần sửa" --> A1
  T1 -- "Verified" --> D1b

  subgraph P2["2 · Agreement"]
    A2["AI (TS chạy): generate-docs"]:::ai
    D2[/"PROJECT_CHARTER, BRD, TRACEABILITY — Draft"/]:::doc
    T2["TS: đọc lướt, sửa theo danh sách cần duyệt"]:::ts
    V2["VC: đọc Charter §1–3, §6; BRD Phần 2, 5"]:::vc
    G2{"Sponsor + TS phê duyệt?"}
    D2b[/"Charter Approved · BRD v1.0 Baseline"/]:::doc
  end
  D1b --> A2 --> D2 --> T2 & V2
  T2 & V2 --> G2
  G2 -- "Chưa" --> A2
  G2 -- "Đạt" --> D2b

  subgraph P3["3 · Design"]
    A3["AI (TS chạy): design-docs"]:::ai
    D3[/"SYSTEM_DESIGN, STYLE_DESIGN, BACKLOG theo UC; RTM cột Design, Task"/]:::doc
    T3["TS: rà kỹ thuật (dữ liệu, phân quyền, tích hợp, bảo mật)"]:::ts
    V3["VC: duyệt STYLE_DESIGN (giao diện, màu)"]:::vc
  end
  D2b --> A3 --> D3 --> T3 & V3

  subgraph P4["4 · Implementation"]
    A4["AI: init-project — chỉ nền tảng"]:::ai
    L1["VC: 'làm UC-001', 'tới đâu rồi?', 'tiếp tục'"]:::vc
    G4{"Thay đổi lớn?"}
    L2["AI: code theo UC, test theo AC, cập nhật BACKLOG + RTM"]:::ai
    L3["VC: thử, nghiệm thu từng chức năng"]:::vc
    G4b{"Đủ cho một release?"}
  end
  T3 & V3 --> A4 --> L1 --> G4
  G4 -- "Không" --> L2 --> L3 --> G4b
  G4b -- "Chưa" --> L1
  G4 -- "Có" --> A1

  subgraph P5["5 · Release"]
    Q1["AI: pre-release-check"]:::ai
    Q2["VC: UAT · TS: đánh giá"]:::ts
    Y1["AI: deploy-coolify, AS-BUILT + RTM"]:::ai
  end
  G4b -- "Đủ" --> Q1 --> Q2 --> Y1

  subgraph P6["6 · Feedback & Change"]
    F1["VC: dùng thật, gửi feedback"]:::vc
    G6{"Loại thay đổi?"}
  end
  Y1 --> F1 --> G6
  G6 -- "Nhỏ / vừa" --> L1
  G6 -- "Lớn" --> A1
```

## 2. RACI by Phase

R = làm chính · A = quyết định, ký duyệt · C = tư vấn, review · I = được thông báo

| Phase | VC | TS | Sponsor | AI | Output |
|---|---|---|---|---|---|
| 1. Requirements & Proposal | C (nghiệp vụ), A (đồng ý nội dung) | **A** (thẩm định) | I | R (`handle-requirements`) | `PROPOSAL.md` v1.0 Verified |
| 2. Agreement | A (nghiệp vụ trong BRD) | R (chạy skill, sửa), **A** | **A** (Charter) | R (`generate-docs`) | `PROJECT_CHARTER.md` Approved, `BRD.md` v1.0 Baseline, `TRACEABILITY.md` |
| 3. Design | C (duyệt STYLE_DESIGN) | R, **A** (kỹ thuật) | I | R (`design-docs`) | `SYSTEM_DESIGN.md`, `STYLE_DESIGN.md`, `BACKLOG.md`, `GUIDE.md`, `AGENT.md` |
| 4. Implementation | **A**, R (giao việc, nghiệm thu) | C (CR lớn, chỗ khó) | I | R (`init-project`, vibecode) | Code; `SYSTEM_DESIGN.md`, `BACKLOG.md` / `TRACEABILITY.md` / `CHANGELOG.md` cập nhật |
| 5. Release | **A** (UAT) | **A** (go-live) | I | R (`pre-release-check`, `deploy-coolify`) | Git tag `vX.Y`, Production, `AS-BUILT-vX.Y.md` |
| 6. Feedback & Change | R | A (phân loại) | A (thay đổi phạm vi) | R | Backlog vòng mới hoặc PROPOSAL v1.x |

## 3. Phase Details

### 3.0 Project folder

Một thư mục mang tên dự án chứa cả tài liệu lẫn code, cũng là repo GitLab và là thư mục mở AI tool. Thư mục có từ chặng 1 và lớn dần:

```
nghi-phep/                    ← mở AI tool tại đây; repo GitLab nghi-phep → Coolify
├── CLAUDE.md  AGENTS.md      ← sinh ở chặng 4 (init-project)
├── docs/                     ← không vào image Docker (.dockerignore)
│   ├── PROPOSAL.md           ← chặng 1; có phiên bản, đổi khi có yêu cầu lớn
│   ├── PROJECT_CHARTER.md    ← chặng 2; Approved
│   ├── BRD.md                ← chặng 2; v1.0 Baseline, chỉ đọc
│   ├── TRACEABILITY.md       ← chặng 2 tạo; sống suốt dự án
│   ├── GUIDE.md  AGENT.md  SYSTEM_DESIGN.md  STYLE_DESIGN.md  BACKLOG.md   ← chặng 3
│   │   (dự án rất lớn: thêm DATABASE_DESIGN, API_DESIGN, SECURITY_DESIGN, decisions/)
│   ├── CHANGELOG.md          ← thay đổi loại Vừa ở chặng 4
│   └── releases/             ← chặng 5: PRE-RELEASE-*, DEPLOYMENT, AS-BUILT-vX.Y
├── app/  components/  lib/  prisma/  proxy.ts
└── Dockerfile  docker/entrypoint.sh
```

Tên dự án viết thường, không dấu, nối gạch ngang; dùng chung cho thư mục, `package.json`, repo GitLab, ứng dụng Coolify. **Dự án nội bộ** giữ toàn bộ `docs/` trong repo (GitLab công ty, private). **Repo sẽ bàn giao ra ngoài công ty** (hiếm): PROPOSAL, Charter, BRD có ước lượng và chi phí do TS giữ riêng. Next.js chỉ phục vụ công khai thư mục `public/`, nên `docs/` không lộ ra web.

### 3.1 Phase 1 — Requirements & Proposal

| | |
|---|---|
| **Input** | Nhu cầu ban đầu của VC, theo một trong hai dạng: (a) VC kể bằng lời, AI phỏng vấn; (b) yêu cầu thô VC gửi (tin nhắn, email, phiếu FDVC-T08, Excel, mô tả dài), AI phân tích rồi chỉ hỏi phần thiếu. Kèm tài liệu, biểu mẫu, 3–5 dòng dữ liệu mẫu đã ẩn thông tin nhạy cảm |
| **Steps** | 1. TS cài skill `handle-requirements` vào AI của VC (hoặc TS tự chạy cùng VC). 2. AI kiểm tra **Legal Gate** ngay lượt đầu (FDVC-S01 §V.1): vi phạm pháp luật → ngưng, đây là nhánh dừng duy nhất. 3. AI khai thác theo nhóm, **vấn đề trước, tính năng sau**: mỗi vấn đề `PP-xx` có hậu quả đo được, mỗi mục tiêu `BO-xx` có MOV. 4. AI lập danh sách yêu cầu `REQ-xx`, mỗi yêu cầu có phương án và kết luận khả thi theo năm khía cạnh từ hai phía (FDVC-S01 §V.2), % làm được bằng vibecode, ước lượng; thống nhất cách hợp tác (kênh, thay đổi yêu cầu, chuyển giao, kiểm thử, nghiệm thu). 5. AI ghi `docs/PROPOSAL.md` (FDVC-S02) Draft. 6. TS thẩm định theo checklist PROPOSAL §4; cần sửa thì gọi lại skill |
| **Output** | `PROPOSAL.md` **v1.0 Verified** |
| **Gate** | Legal Gate Đạt; mỗi REQ gắn với PP / BO, có phương án, kết luận khả thi, mức A–E, phase; yêu cầu mức C, D, E có từ hai phương án; Phần 3 hợp tác được hai bên đồng ý; câu hỏi chặn Phase 1 có người và hạn trả lời |
| **Skill** | `handle-requirements` 2.0.0 (thay `brd-analyst`) |

### 3.2 Phase 2 — Agreement

| | |
|---|---|
| **Input** | `PROPOSAL.md` v1.0 Verified |
| **Steps** | 1. TS chạy skill `generate-docs`: AI phân rã từng REQ thành Use Case, FR, Business Rule, NFR, Acceptance Criteria (Given – When – Then), ghi `PROJECT_CHARTER.md` (FDVC-S03, 9 mục), `BRD.md` (FDVC-S04, 7 phần), `TRACEABILITY.md` (FDVC-S05) và **danh sách cần duyệt**. 2. TS đọc lướt, tập trung vào danh sách cần duyệt (quyết định khi phân rã, giả định, câu hỏi, ô chưa xác nhận của Charter), sửa trực tiếp hoặc nhờ AI sửa. 3. VC đọc Charter §1–3, §6 và BRD Phần 2, 5 (đúng nghiệp vụ chưa). 4. Sponsor phê duyệt Charter; VC và TS phê duyệt BRD. 5. Báo AI chốt trạng thái |
| **Output** | `PROJECT_CHARTER.md` v1.0 **Approved**, `BRD.md` v1.0 **Baseline** (chỉ đọc từ đây), `TRACEABILITY.md` Status `Đã thống nhất` |
| **Gate** | Ma trận truy vết không có ô trống ở cột bắt buộc (mỗi REQ trong phạm vi có FR / NFR; mỗi FR có REQ, UC, BO, AC); phạm vi giống nhau ở PROPOSAL, Charter, BRD; đủ chữ ký phê duyệt |
| **Skill** | `generate-docs` 1.0.0 |

### 3.3 Phase 3 — Design

| | |
|---|---|
| **Input** | Charter Approved, BRD v1.0 Baseline, `TRACEABILITY.md` |
| **Steps** | 1. TS chạy skill `design-docs`: copy template `templates/project-docs/docs/`, sinh `SYSTEM_DESIGN.md` (một file 10 phần: kiến trúc, thiết kế nghiệp vụ theo module, bảo mật và phân quyền, database, API, quy chuẩn, ma trận truy vết thiết kế, ADR; chỉ tách khi dự án rất lớn), `STYLE_DESIGN.md` theo loại hệ thống, BACKLOG **chia theo use case** (mỗi epic một UC, mỗi task ghi FR và các AC phải đạt), GUIDE, AGENT; điền cột Design, Task của `TRACEABILITY.md`. 2. TS rà kỹ thuật theo danh sách skill đưa ra: module, luồng và trạng thái, invariant, phân quyền và phạm vi dữ liệu, mô hình dữ liệu, tích hợp, bảo mật, các ADR Proposed. 3. VC duyệt `STYLE_DESIGN.md`: chọn màu chủ đạo, xác nhận danh sách màn hình |
| **Output** | Bộ tài liệu thiết kế trong `docs/`, `SYSTEM_DESIGN.md` được TS duyệt, `STYLE_DESIGN.md` được VC duyệt |
| **Gate** | `SYSTEM_DESIGN.md` §7 phủ đủ mọi FR Phase 1 và mọi mục BRD có nội dung (BRD Coverage); mọi dòng Phase 1 của RTM có Design và Task; TS duyệt SYSTEM_DESIGN |
| **Skill** | `design-docs` 3.0.0 (thay `brd-to-docs`) |

### 3.4 Phase 4 — Implementation

**3.4.1 Dựng nền tảng — `init-project`.** Chỉ dựng phần nền để bước này chạy nhanh và ít hỏng; chức năng nghiệp vụ làm ở 3.4.2:

| Hạng mục | Chuẩn |
|---|---|
| Khung | `create-next-app .` + shadcn/ui ngay trong thư mục dự án (đã có `docs/`); Next.js App Router, Tailwind 4, font **Inter** (subset `vietnamese`), icon **lucide**, pnpm, bản ổn định mới nhất |
| Phong cách | Áp dụng token, bố cục, component của **`docs/STYLE_DESIGN.md`** (VC xác nhận màu chủ đạo nếu còn giả định); app shell, trang tổng quan, menu theo danh sách màn hình (trang chưa làm hiển thị "sắp có") |
| Authentication | Fado SSO (BFF, `proxy.ts`), Strategy 1 hoặc 1A theo FDVC-D05 |
| Authorization | Khung `requireRole()` và `scopeWhere()` theo `SYSTEM_DESIGN.md` §3; seed một user thử cho mỗi role |
| Database | Supabase hosted dùng như PostgreSQL qua Prisma 7; **chỉ bảng người dùng** và migration đầu tiên. Bảng nghiệp vụ tạo cùng use case dùng nó |
| Chất lượng, đóng gói | Kiểm tra cấu hình, trang lỗi, `api/health`, header bảo mật, test runner với một smoke test, CI, `Dockerfile` + `docker/entrypoint.sh` tự `prisma migrate deploy` |
| Git | Commit đầu; TS gắn remote GitLab ngay ở bước này |

**3.4.2 Vibecode theo use case.** `BACKLOG.md` là nguồn điều phối; mỗi lần làm một task của một use case, xong khi các AC của nó đạt. VC nói tự nhiên, AI hiểu theo `AGENT.md` §7.1:

| VC nói | AI làm |
|---|---|
| "Đang làm tới đâu rồi?" | Báo theo use case từ `BACKLOG.md` §1 và `TRACEABILITY.md` mục 4 |
| "Tiếp tục" | Làm task `todo` kế tiếp, nói trước UC, FR, AC sẽ đạt |
| "Làm chức năng gửi đơn" / "Làm UC-002" | Tìm UC, FR, AC; task lớn thì trình bày plan chờ đồng ý |
| "Thêm cho mình …" | Phân loại thay đổi trước khi làm (bảng dưới) |

Sau mỗi task: test mang ID AC, cập nhật `BACKLOG.md`, cột Code / Test / Status của `TRACEABILITY.md`, lưu mốc bằng `publish-to-git` (FDVC-G01 bước 5).

**Phân loại thay đổi** (giống PROPOSAL §3.3):

| Loại | Ví dụ | Xử lý |
|---|---|---|
| **Nhỏ** | Sửa giao diện, đổi nhãn, thêm cột hiển thị, sửa lỗi | AI làm luôn, ghi `BACKLOG.md` |
| **Vừa** | Đổi một luồng trong chức năng đã có, thêm trường dữ liệu, thêm báo cáo đơn giản | AI làm, ghi 1 dòng `CHANGELOG.md` (`FR-xxx`, trước, sau, lý do) và mục 3 `TRACEABILITY.md` |
| **Lớn** | Chức năng hay module mới, vai trò mới, tích hợp mới, dữ liệu nhạy cảm, đổi cách đăng nhập | **Dừng.** AI nêu tác động theo `TRACEABILITY.md`; quay lại chặng 1 bằng `handle-requirements` chế độ bổ sung (REQ mới, PROPOSAL v1.x) → TS thẩm định → `generate-docs` cập nhật BRD v1.x, Charter nếu đổi phạm vi → `design-docs` cập nhật (FDVC-S05 §IX.4). Để sau → Idea Parking Lot |

Ghi delta **ngay khi thay đổi xảy ra** là cách chính để chống lệch BRD. Đợi tới lúc deploy mới đối chiếu thì AI phải đoán lại lịch sử và rất dễ sót.

| | |
|---|---|
| **Gate sang 5** | Đủ chức năng cho một release; mọi AC của FR P0 trong release đạt (RTM Status `Đạt`); không còn CR lớn đang chờ |
| **Skill** | `init-project` 1.2.0, `publish-to-git` |

### 3.5 Phase 5 — Release

**5.1 Pre-deploy.** AI chạy `pre-release-check` (security check, P-10, go-live checklist FDVC-D06 §7, báo cáo `docs/releases/PRE-RELEASE-*.md`); VC làm UAT với dữ liệu gần thật và từng role, theo AC; TS đánh giá tổng quan. Có lỗi chặn → quay lại 3.4.2. Hai bên thống nhất → AI tag `vX.Y`, push bằng `publish-to-git`.

**5.2 Deploy & As-built.** AI deploy bằng `deploy-coolify`; TS rà Production (domain, database riêng, env vars, SSO, phân quyền); AI sinh `README.md` và `AS-BUILT-vX.Y.md` (RTM lấy từ `TRACEABILITY.md`, xem §4).

| | |
|---|---|
| **Gate** | Không còn finding mức Cao; VC đồng ý UAT; TS đồng ý go-live; Production chạy đúng như UAT; AS-BUILT được TS duyệt, VC xác nhận |
| **Skill** | `pre-release-check` 1.0.1, `publish-to-git`, `deploy-coolify` 1.0.0, `as-built-report` (cần xây) |

### 3.6 Phase 6 — Feedback & Change

VC thu feedback từ người dùng thật; TS phân loại theo bảng ở 3.4.2. Nhỏ / vừa quay lại 3.4.2. Lớn (module mới, đối tượng người dùng mới) quay lại chặng 1 dưới dạng **bổ sung PROPOSAL**: chỉ khai thác phần mới, ID tiếp nối, phân tích tác động trên `TRACEABILITY.md`, không làm lại từ đầu.

## 4. Requirements Drift Control — AS-BUILT

**Vấn đề:** trong quá trình vibecode, VC thay đổi linh hoạt nên sản phẩm thật lệch dần khỏi BRD. Sau vài vòng, BRD không còn mô tả đúng sản phẩm.

**Tên tài liệu đề xuất:** **As-Built Report** (`AS-BUILT-vX.Y.md`): báo cáo hiện trạng thực tế của sản phẩm tại một release. Thuật ngữ mượn từ "as-built drawing" trong xây dựng: bản vẽ hoàn công, ghi lại công trình thực tế đã xây, khác bản thiết kế ở đâu.

**Nguyên tắc ba lớp tài liệu:**

| Lớp | File | Tính chất |
|---|---|---|
| Baseline (đã ký) | `BRD.md` vX.Y | Chỉ đọc giữa hai lần re-baseline. Là mốc để so sánh |
| Living (đang chạy) | `TRACEABILITY.md`, `SYSTEM_DESIGN.md`, `STYLE_DESIGN.md`, `BACKLOG.md`, `CHANGELOG.md` | Cập nhật liên tục ở Phase 4. `SYSTEM_DESIGN.md` luôn mô tả đúng thiết kế hiện tại (Change Log §9.1); `TRACEABILITY.md` nối từng AC với code và test |
| Snapshot (mỗi release) | `AS-BUILT-vX.Y.md` | Chụp lại hiện trạng tại release, so với baseline |

**Cách đối chiếu (thực hiện cả hai, theo thứ tự):**

1. **Đối chiếu trực tiếp — mỗi release.** AI lập RTM từ `TRACEABILITY.md` (đã có cột Code, Test, Status) + `CHANGELOG.md`, so với `BRD.md` baseline:

   | BRD ref | Requirement ID | Status | Thực tế đã build | Lý do / Decision | Duyệt |
   |---|---|---|---|---|---|
   | 2.3.1 Module A | FR-001 | Đúng BRD | … | — | — |
   | Phần 3 | BR-003 | Thay đổi | Ngưỡng duyệt 10tr → 20tr | Yêu cầu của kế toán, ADR-004 | VC |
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
| 1 | `handle-requirements` | **Có (2.0.1)** — `skills/dist/` | Thay `brd-analyst`. Phỏng vấn hoặc phân tích yêu cầu thô; Legal Gate; vấn đề trước tính năng sau; REQ có phương án, khả thi năm khía cạnh hai phía, % vibecode; thống nhất cách hợp tác; chế độ bổ sung yêu cầu có phân tích tác động. Ra `PROPOSAL.md` |
| 2 | `generate-docs` | **Có (1.0.1)** — `skills/dist/` | PROPOSAL Verified → `PROJECT_CHARTER.md`, `BRD.md`, `TRACEABILITY.md`; phân rã REQ thành UC, FR, BR, NFR, AC; danh sách cần duyệt; chốt Approved / Baseline; chế độ cập nhật khi PROPOSAL có phiên bản mới |
| 3 | `design-docs` | **Có (3.0.0)** — `skills/dist/` | Thay `brd-to-docs`. BRD Baseline → `SYSTEM_DESIGN.md` (một file, tách chỉ khi rất lớn), `STYLE_DESIGN.md` theo loại hệ thống, BACKLOG theo use case, GUIDE, AGENT; cột Design, Task của RTM; danh sách điểm kỹ thuật cho TS |
| 4 | `init-project` | **Có (1.3.0)** — `skills/dist/` | Chỉ dựng nền tảng: khung, áp dụng `STYLE_DESIGN.md`, menu theo danh sách màn hình, Fado SSO, khung RBAC, database với bảng người dùng, nền chất lượng và Dockerfile |
| 4, 5 | `publish-to-git` | Có sẵn | Lưu mốc sau mỗi chức năng; tag release |
| 5 | `pre-release-check` | **Có (1.0.2)** — `skills/dist/` | Script tĩnh S01–S15 + lint/typecheck/test/build/audit + checklist công ty; kết luận 3 mức, chỉ đọc và báo cáo |
| 5 | `deploy-coolify` | **Có (1.0.1)** — `skills/dist/` | Cổng `pre-release-check` + tag `vX.Y`, PostgreSQL riêng, biến bản thật, kiểm tra trên tên miền thật, ghi `DEPLOYMENT.md` |
| 5 | `as-built-report` | **Cần xây** | Sinh AS-BUILT từ `TRACEABILITY.md` + CHANGELOG, đề xuất re-baseline |

## 6. Open Issues

- [ ] Chạy eval `handle-requirements`, `generate-docs`, `design-docs` trên 2–3 dự án thật trước khi phân phối rộng.
- [ ] **Secret Fado SSO test client** cho `init-project` (`references/fado-sso.md` §2): điền trước khi phân phối skill qua kênh nội bộ.
- [ ] **Ứng dụng BA chat** (FDVC-R03, R04) vẫn sinh BRD trực tiếp với token `[[BRD_READY]]`: cần quyết định chuyển sang PROPOSAL hay giữ cho kênh chat.
- [ ] **Ngưỡng re-baseline** (§4) cần TS hiệu chỉnh sau 2–3 project thực tế.
- [ ] Dự án rất nhỏ (cá nhân, mức Xanh) có được gộp chặng 1–2 (PROPOSAL rút gọn, bỏ Charter) không — cần chốt.
- [ ] Đầu mối nhận hồ sơ của sản phẩm có user ngoài công ty (FDVC-D05 §5–6).
- [x] ~~Cập nhật FDVC-K01 và FDVC-G01 cho khớp workflow~~ → cập nhật cùng bản 1.0.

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
| 1.0 | 2026-11-11 | Thuan | Viết lại theo quy trình mới: 1 Requirements & Proposal (`handle-requirements` → `PROPOSAL.md`, TS thẩm định) → 2 Agreement (`generate-docs` → PROJECT_CHARTER, BRD, TRACEABILITY, phê duyệt) → 3 Design (`design-docs`, TS rà kỹ thuật) → 4 Implementation (`init-project` chỉ nền tảng, vibecode theo use case bằng hội thoại) → 5 Release → 6 Feedback & Change; thêm Sponsor vào decision rights và RACI; yêu cầu lớn quay lại chặng 1 dưới dạng PROPOSAL v1.x; AS-BUILT lấy RTM từ `TRACEABILITY.md`; bỏ skill `review-docs` (thay bằng danh sách cần duyệt của `generate-docs`) |
| 1.1 | 2026-11-11 | Thuan | Chặng 3 theo `design-docs` 3.0.0: `SYSTEM_DESIGN.md` (gộp SPEC, DESIGN, DECISIONS; ADR ở §8), `STYLE_DESIGN.md` do chặng 3 sinh (VC duyệt giao diện thay cho xác nhận SPEC); gate chặng 3 dựa trên §7 Design Traceability; `init-project` 1.3.0 áp dụng `STYLE_DESIGN.md` |
