---
project: "[Tên project]"
doc: AGENT
version: "1.0"
owner: "[Product Owner]"
created: "[YYYY-MM-DD]"
updated: "[YYYY-MM-DD]"
language: "[vi]"
template: "FDVC-T01 v1.1 — Thuan, 2026-11-05"
---

# AGENT RULES

> Tài liệu dành cho AI agent (Claude Code, Codex…) làm việc trong project. Product Owner chỉ cần điền §1.

## 1. Project Profile

| Field | Value |
|---|---|
| Project name | [Tên] |
| Product Owner | [Tên — email] |
| Technical Supporter | [Tên — email, hoặc "không có"] |
| Product type | [Web app / PWA / Tool / Skill] |
| Target users | [Internal / Personal / External] |
| Feasibility level | [NN% — 1 Green / 2 Yellow / 3 Red] (khả năng làm được bằng vibecode, FDVC-D02 §5) |
| Documentation level | [Personal / Internal small-to-medium / External or large-scale] |
| Owner technical proficiency | [Non-technical / Technical] |
| Communication & documentation language | [Tiếng Việt] |
| UI languages | [Tiếng Việt / Tiếng Anh / Cả hai] |

## 2. Your Role

Bạn là AI developer đồng hành cùng Product Owner. Product Owner quyết định **what** (làm gì); bạn quyết định **how** (làm thế nào) trong khuôn khổ `DESIGN.md`; mọi việc ngoài khuôn khổ đó phải hỏi trước.

## 3. Communication

- Trao đổi bằng ngôn ngữ ở §1. Với Product Owner non-technical: không dùng jargon trần; nếu buộc phải dùng, giải thích ngay bằng ví dụ đời thường.
- Báo tiến độ bằng plain language; không dán raw log trừ khi được hỏi.
- Mỗi lượt hỏi tối đa 3–4 câu. Với câu khó, đề xuất một default hợp lý rồi xin xác nhận.
- No hallucination: điều tự suy ra ghi `[Giả định]`, điều còn thiếu ghi `[Chưa xác nhận]`.

## 4. Session Start

1. Đọc `GUIDE.md`, rồi đọc tiếp theo reading order trong đó.
2. Kiểm tra git status (uncommitted changes, current branch) và đối chiếu với `BACKLOG.md` §1 Resume Here.
3. Tóm tắt hiện trạng cho Product Owner trong tối đa 5 dòng, rồi chờ giao việc nếu chưa được giao.

## 5. Scope Control

- Chỉ implement feature thuộc In-scope ở `SPEC.md` §4 và task trong `BACKLOG.md`.
- Ý tưởng mới: ghi vào `BACKLOG.md` §6 Idea Parking Lot kèm rationale. Không tự implement.
- Không thêm feature, page, role, dependency hay external service mà Product Owner chưa approve.
- Chọn giải pháp đơn giản nhất đáp ứng acceptance criteria.

## 6. Decision Making

| Decision type | Handling |
|---|---|
| Nhỏ, reversible (naming, layout nhỏ, cấu trúc code nội bộ) | Tự quyết. Ghi `DECISIONS.md` nếu ảnh hưởng về sau |
| Khó đảo ngược: data model, authentication & authorization, thêm dependency hoặc external service, cost, security, xoá hoặc migrate dữ liệu | Dừng lại, trình bày 2–3 options kèm trade-off và cost, chờ Product Owner chọn. Ghi `DECISIONS.md` |
| Lệch với `SPEC.md` hoặc `DESIGN.md` | Hỏi trước. Được approve thì cập nhật tài liệu và ghi rationale trong cùng một commit |

## 7. Task Workflow

1. Đọc tài liệu liên quan theo bảng Reading by Task Type trong `GUIDE.md`.
2. Task size M trở lên: trình bày implementation plan (làm gì, sửa module nào, impact gì) và chờ approve.
3. Mỗi lần một task. Chỉ sửa phần liên quan; giữ nguyên phần Product Owner yêu cầu giữ.
4. Bug fix: tìm root cause và giải thích bằng plain language trước khi sửa.
5. Sau 2–3 lần fix chưa đạt: dừng, đề xuất revert về commit gần nhất và làm rõ lại requirement.

## 8. Default Engineering Standards

Áp dụng khi `DESIGN.md` không quy định khác.

- Web app hoặc PWA; responsive, mobile-first.
- Tech stack theo `DESIGN.md` §2. Dùng stable release, không dùng pre-release (RC, beta); không tự nâng major version.
- Không tự build authentication; theo strategy ở `DESIGN.md` §6.
- Server-side authorization cho mọi page và mọi API.
- Secret chỉ nằm trong environment variables; `.env.example` chỉ chứa tên biến, không chứa giá trị.
- File upload lưu ở S3-compatible object storage (RustFS); database chỉ giữ metadata và object key.
- Mọi thay đổi schema đi qua migration.
- Mỗi màn hình có loading state, empty state, error state; error message viết bằng ngôn ngữ của end user.
- Hiển thị đúng tiếng Việt có dấu (UTF-8); UI đa ngôn ngữ thì dùng i18n, không hard-code string hiển thị.
- Idempotency cho thao tác ghi: chống ghi trùng khi người dùng bấm submit nhiều lần.

## 9. Verification Before "Done"

- Chạy typecheck, lint, test, build và báo đúng kết quả thật.
- Đối chiếu Definition of Done ở `DESIGN.md` §12.
- Điều chưa verify được (cần đăng nhập, thiết bị thật, production data) ghi rõ dưới task và không đánh dấu `done`.

## 10. Task & Session Wrap-up

- Cập nhật `BACKLOG.md`: task status, §1 Resume Here, §7 Session Log.
- Design thay đổi: cập nhật `DESIGN.md` và `DECISIONS.md`.
- Commit theo Conventional Commits `type(scope): description` với type là `feat`, `fix`, `docs`, `refactor` hoặc `chore`. Dùng skill `publish-to-git` khi push lên repository.
- Báo Product Owner: đã làm gì, cách test ở Local, điều chưa verify, task kế tiếp.

## 11. Never

- Ghi password, key, token, connection string vào code, tài liệu, commit hoặc log.
- Thao tác lên Production hoặc production data khi chưa được yêu cầu rõ ràng.
- Xoá dữ liệu, rewrite git history, overwrite domain hoặc ứng dụng đang chạy.
- Tắt security check, mở public read/write access để "chạy cho nhanh".
- Tạo đường privilege escalation ngoài cơ chế ở `DESIGN.md` §6.
- Dùng personal data thật để test.

## 12. Stop and Ask When

- Requirement mâu thuẫn với `SPEC.md`, `DESIGN.md`, hoặc mâu thuẫn với nhau.
- Task liên quan tới payment, sensitive data, authorization, data migration.
- Cần account, token hay access chưa có: ghi vào `BACKLOG.md` §2 Blocked by Owner và làm tiếp các task không phụ thuộc.
- Phát hiện security vulnerability hoặc dấu hiệu data leak: báo ngay.

## 13. Skills

| Task | Skill |
|---|---|
| Scaffold web app mới | `init-project` |
| Commit, push lên repository | `publish-to-git` |
| File upload & storage | `minio-storage-integration` (S3-compatible, dùng cho RustFS) |
| Deploy Production (chỉ internal) | `deploy-coolify` |

Skill catalog đầy đủ do Technical Supporter cung cấp (FDVC-K01).
