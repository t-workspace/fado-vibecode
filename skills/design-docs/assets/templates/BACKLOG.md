---
project: "[Tên project]"
doc: BACKLOG
owner: "[Product Owner]"
created: "[YYYY-MM-DD]"
updated: "[YYYY-MM-DD]"
language: "[vi]"
template: "FDVC-T05 v1.3 — Thuan, 2026-11-11"
---

# BACKLOG — [Tên project]

> Gợi ý: dự án cá nhân (một người dùng cho chính mình) có thể dùng format Lite dưới đây khi người dùng muốn. Thay toàn bộ nội dung file bằng format Lite và bỏ các section còn lại.
>
> ```markdown
> ## Done
> - [x] Trang danh sách đơn hàng
> ## In Progress
> - [ ] Filter đơn theo trạng thái (chưa test trên mobile)
> ## To Do
> - [ ] Export danh sách ra Excel
> ```

## 0. How to Use

- **Session start:** đọc `GUIDE.md`, kiểm tra git status, đọc §1 và §2.
- **During session:** cập nhật task status ngay khi bắt đầu và khi xong; điều chưa verify ghi ngay dưới task.
- **Milestone end:** đạt Definition of Done (`SYSTEM_DESIGN.md` §6.9), commit, cập nhật §1 và §7.

| Convention | Values |
|---|---|
| Status | `todo` chưa làm · `doing` đang làm (ghi chú dở ở đâu) · `done` xong và đã verify · `blocked` bị block (xem §2) |
| Priority | `P0` must-have của phase · `P1` should-have · `P2` nice-to-have |
| Size | `S` tối đa nửa ngày · `M` khoảng 1 ngày · `L` 2–3 ngày |

## 1. Resume Here

- **Last updated:** [YYYY-MM-DD], session [n].
- **Current status:** [Ví dụ: M0–M2 done. Đang làm M3]
- **Verified:** [Ví dụ: typecheck, lint, test (42 test cases), build đều pass]
- **Not yet verified:** [Ví dụ: trang Overview với production data, cần đăng nhập (xem O-01)]
- **Next task:** [M3-01]

## 2. Blocked by Owner (Chờ chủ dự án)

| ID | Item | Impact | Needed before |
|---|---|---|---|
| O-01 | [Đăng nhập một lần trong trình duyệt preview] | [AI không tự test được UI sau đăng nhập] | [M2] |

## 3. Phase 1

Definition of Done chung: `SYSTEM_DESIGN.md` §6.9.

### Epic M0 — Project Setup

| ID | Task | Feature | Priority | Size | Depends on | Status |
|---|---|---|---|---|---|---|
| M0-01 | Scaffold project bằng `init-project`, áp dụng `STYLE_DESIGN.md` | — | P0 | S | — | todo |
| M0-02 | Setup dev database và initial migration (bảng người dùng, `SYSTEM_DESIGN.md` §4) | — | P0 | S | M0-01 | todo |

### Epic M1 — [UC-001 Tên use case]

> Gợi ý: mỗi epic là một use case (hoặc nhóm use case liên quan). Mỗi task là một lát cắt nghiệm thu được, ghi các AC phải đạt và thành phần thiết kế (API, SCR) theo `SYSTEM_DESIGN.md` §7.1.

| ID | Task | Feature | Priority | Size | Depends on | Status |
|---|---|---|---|---|---|---|
| M1-01 | [Màn hình gửi đơn + chặn vượt ngày phép (AC-001, AC-002; BR-001; API-001, SCR-002)] | [FR-001] | P0 | M | M0-02 | todo |

## 4. Phase 2

> Gợi ý: chỉ gom theo epic, chưa breakdown task, để có roadmap mà chưa tốn effort.

- [Epic: mô tả ngắn]

## 5. Phase 3

- [Epic: mô tả ngắn]

## 6. Idea Parking Lot (Ý tưởng chưa xếp giai đoạn)

| Idea | Proposed by | Rationale | Notes |
|---|---|---|---|
| [Thêm biểu đồ thống kê] | [AI] | [Manager muốn xem xu hướng] | [Chờ Product Owner xếp phase] |

## 7. Session Log

| Session | Date | Work done | Commit |
|---|---|---|---|
| 1 | [YYYY-MM-DD] | [Scaffold project, setup dev database] | [feat(init): scaffold project] |

## 8. Spec Changes

| Date | Change | Rationale | Decision |
|---|---|---|---|
| [YYYY-MM-DD] | [Mô tả] | [Lý do] | [ADR-xxx] |

## 9. Open Questions

| ID | Question | Default assumption | Status |
|---|---|---|---|
| Q-01 | [Dừng chờ approve sau mỗi milestone hay chạy liên tục?] | [Dừng chờ approve sau mỗi milestone] | [Open] |
